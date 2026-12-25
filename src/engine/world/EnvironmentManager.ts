import * as THREE from "three";

export interface EnvironmentRig {
  envMap: THREE.Texture;
  keyLight: THREE.DirectionalLight;
  silverRimLight: THREE.PointLight;
  plumLight: THREE.PointLight;
  ambientLight: THREE.AmbientLight;
  updateLightingForPhase: (
    scrollProgress: number,
    pointerX: number,
    pointerY: number,
    introProgress: number
  ) => void;
  dispose: () => void;
}

/**
 * Coordinates the procedural PMREM darkroom environment map and section-aware
 * lighting transitions from nocturnal Genesis through bright open Convergence.
 */
export function createEnvironmentManager(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): EnvironmentRig {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#07070A");

  const strips: Array<{
    size: [number, number, number];
    pos: [number, number, number];
    rot: [number, number, number];
    color: string;
    intensity: number;
  }> = [
    {
      size: [14, 3.0, 0.2],
      pos: [-7.5, 6.8, 5.2],
      rot: [0.55, 0.72, 0.2],
      color: "#E8D5B7",
      intensity: 4.8,
    },
    {
      size: [1.8, 13, 0.2],
      pos: [9.0, 2.2, -3.5],
      rot: [0, -1.05, 0],
      color: "#CFD5DE",
      intensity: 3.8,
    },
    {
      size: [10, 1.4, 0.2],
      pos: [0, 10, 0],
      rot: [Math.PI / 2, 0, 0.35],
      color: "#F3EFE6",
      intensity: 3.2,
    },
    {
      size: [9, 2.6, 0.2],
      pos: [-6.5, -5.2, -4.8],
      rot: [-0.45, 0.65, 0],
      color: "#594058",
      intensity: 2.0,
    },
    {
      size: [7, 1.8, 0.2],
      pos: [6.0, -6.0, 4.0],
      rot: [-0.5, -0.7, 0],
      color: "#2B1928",
      intensity: 1.6,
    },
  ];

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  for (const s of strips) {
    const g = new THREE.BoxGeometry(s.size[0], s.size[1], s.size[2]);
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(s.color).multiplyScalar(s.intensity),
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
    mesh.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
    envScene.add(mesh);
    geos.push(g);
    mats.push(m);
  }

  const target = pmrem.fromScene(envScene, 0.035);
  const envMap = target.texture;
  scene.environment = envMap;

  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  pmrem.dispose();

  const keyLight = new THREE.DirectionalLight("#F3E5CE", 0.4);
  keyLight.position.set(-4.8, 5.4, 5.2);

  const silverRimLight = new THREE.PointLight("#CFD6E2", 1.0, 18, 1.45);
  silverRimLight.position.set(4.2, -1.4, 3.8);

  const plumLight = new THREE.PointLight("#7C486C", 1.0, 15, 1.5);
  plumLight.position.set(-3.6, -2.2, -2.0);

  const ambientLight = new THREE.AmbientLight("#2B212A", 0.35);

  scene.add(keyLight, silverRimLight, plumLight, ambientLight);

  return {
    envMap,
    keyLight,
    silverRimLight,
    plumLight,
    ambientLight,
    updateLightingForPhase: (scrollProgress, pointerX, pointerY, introProgress) => {
      // Smoothly illuminate from dormant darkroom into luminous Convergence
      const convergenceLift = Math.max(0, (scrollProgress - 0.78) / 0.22);
      keyLight.intensity = (2.8 + convergenceLift * 1.1) * introProgress;
      silverRimLight.intensity = (10.5 + convergenceLift * 3.5) * introProgress;
      plumLight.intensity = (7.8 - convergenceLift * 2.5) * introProgress;
      ambientLight.intensity = (0.85 + convergenceLift * 0.55) * introProgress;

      keyLight.position.x = -4.8 + pointerX * 1.5;
      keyLight.position.y = 5.4 + pointerY * 1.1;
    },
    dispose: () => {
      target.dispose();
    },
  };
}
