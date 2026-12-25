import * as THREE from "three";
import type { StudioMaterialLibrary } from "./MaterialLibrary";

export interface ArchitecturalEnvironmentRig {
  group: THREE.Group;
  update: (scroll: number) => void;
  dispose: () => void;
}

/**
 * Monumental dark chamber architecture: flanking obsidian pillars,
 * reflective architectural floor plane, and stepped rectangular datum plinths
 * (zero circular rings).
 */
export function createArchitecturalEnvironment(
  materials: StudioMaterialLibrary
): ArchitecturalEnvironmentRig {
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  const group = new THREE.Group();

  // Reflective dark obsidian architectural floor plane
  const floorGeo = trackGeo(new THREE.PlaneGeometry(38, 38));
  const floorMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: "#09090C",
      metalness: 0.58,
      roughness: 0.3,
      envMapIntensity: 0.7,
    })
  );
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.set(0, -2.7, 0);
  group.add(floorMesh);

  // Architectural rectangular floor threshold lines (replaces circular floor ring)
  const lineEdgesGeo = trackGeo(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(5.8, 0.02, 5.8))
  );
  const floorDatum = new THREE.LineSegments(
    lineEdgesGeo,
    trackMat(
      new THREE.LineBasicMaterial({
        color: "#D2BE9E",
        transparent: true,
        opacity: 0.2,
      })
    )
  );
  floorDatum.position.set(0, -2.68, 0);
  group.add(floorDatum);

  // Monumental obsidian chamber pillars
  const pillarGeo = trackGeo(new THREE.BoxGeometry(0.48, 10.5, 0.85));
  const pillarPositions: Array<[number, number, number]> = [
    [-5.4, 1.8, -5.6],
    [5.4, 1.8, -5.6],
    [-8.0, 1.8, -9.2],
    [8.0, 1.8, -9.2],
  ];
  for (const [x, y, z] of pillarPositions) {
    const pillar = new THREE.Mesh(pillarGeo, materials.obsidian);
    pillar.position.set(x, y, z);
    group.add(pillar);
  }

  return {
    group,
    update: (scroll) => {
      group.position.z = scroll * 1.4;
    },
    dispose: () => {
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
    },
  };
}
