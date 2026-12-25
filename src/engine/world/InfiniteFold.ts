import * as THREE from "three";
import type { StudioMaterialLibrary } from "./MaterialLibrary";

export type InfiniteFoldState = "monolith" | "unfold" | "shear" | "portal";

export interface InfiniteFoldRig {
  root: THREE.Group;
  voidCore: THREE.Group;
  foldWings: THREE.Group[];
  slidingPanels: THREE.Group[];
  fragments: THREE.Group;
  voidShaderPlane: THREE.Mesh;
  voidLight: THREE.PointLight;
  update: (params: {
    elapsed: number;
    dt: number;
    scroll: number;
    pointerX: number;
    pointerY: number;
    state: InfiniteFoldState;
    introProgress: number;
    cameraPos: THREE.Vector3;
  }) => void;
  dispose: () => void;
}

/**
 * Creates a chamfered architectural panel with an asymmetric notched cutout.
 */
function createFoldedPanelGeometry(
  width: number,
  height: number,
  depth: number,
  chamfer = 0.14
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh - chamfer);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(-hw, hh);
  shape.lineTo(-hw, -hh + chamfer);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * Creates a stepped rectangular portal frame (open center) with exact inward chamfer.
 */
function createPortalApertureGeometry(
  outerW: number,
  outerH: number,
  thickness: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = outerW / 2;
  const hh = outerH / 2;
  const c = 0.22;

  const outer = new THREE.Shape();
  outer.moveTo(-hw + c, -hh);
  outer.lineTo(hw - c, -hh);
  outer.lineTo(hw, -hh + c);
  outer.lineTo(hw, hh - c);
  outer.lineTo(hw - c, hh);
  outer.lineTo(-hw + c, hh);
  outer.lineTo(-hw, hh - c);
  outer.lineTo(-hw, -hh + c);
  outer.closePath();

  const ihw = hw - thickness;
  const ihh = hh - thickness;
  const ic = Math.max(0.05, c - thickness * 0.5858);

  const inner = new THREE.Path();
  inner.moveTo(-ihw + ic, -ihh);
  inner.lineTo(-ihw, -ihh + ic);
  inner.lineTo(-ihw, ihh - ic);
  inner.lineTo(-ihw + ic, ihh);
  inner.lineTo(ihw - ic, ihh);
  inner.lineTo(ihw, ihh - ic);
  inner.lineTo(ihw, -ihh + ic);
  inner.lineTo(ihw - ic, -ihh);
  inner.closePath();
  outer.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.014,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/**
 * Builds THE INFINITE FOLD:
 * Zero spheres, zero orbital rings. Constructed purely from monumental
 * folding metallic planes, sliding interlocking monoliths, nested void portals,
 * suspended architectural shards, and deep-plum volumetric void light.
 */
export function createInfiniteFold(
  materials: StudioMaterialLibrary
): InfiniteFoldRig {
  const geos: THREE.BufferGeometry[] = [];
  const customMats: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    customMats.push(m);
    return m;
  };

  const root = new THREE.Group();

  // 1. CENTRAL DIMENSIONAL VOID CORE (3 nested receding architectural frames)
  const voidCore = new THREE.Group();
  const frameOuter = new THREE.Mesh(
    trackGeo(createPortalApertureGeometry(2.15, 3.15, 0.16, 0.28)),
    materials.obsidian
  );
  const frameMid = new THREE.Mesh(
    trackGeo(createPortalApertureGeometry(1.75, 2.75, 0.06, 0.34)),
    materials.champagneTitanium
  );
  frameMid.position.z = -0.18;

  const frameInner = new THREE.Mesh(
    trackGeo(createPortalApertureGeometry(1.38, 2.38, 0.09, 0.24)),
    materials.darkChrome
  );
  frameInner.position.z = -0.42;

  const voidLight = new THREE.PointLight("#E8D4B4", 3.2, 8.5, 1.6);
  voidLight.position.set(0, 0, -0.5);

  voidCore.add(frameOuter, frameMid, frameInner, voidLight);
  root.add(voidCore);

  // Deep Plum & Champagne dimensional void shader recessed inside the core
  const voidPlaneGeo = trackGeo(new THREE.PlaneGeometry(1.85, 2.85));
  const voidShaderMat = trackMat(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpen: { value: 0.4 },
        uPlum: { value: new THREE.Color("#4A253D") },
        uChampagne: { value: new THREE.Color("#D2BE9E") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uOpen;
        uniform vec3 uPlum;
        uniform vec3 uChampagne;
        void main() {
          vec2 p = abs(vUv - 0.5) * 2.0;
          float boxDist = max(p.x, p.y);
          float slit = smoothstep(0.95, 0.15, boxDist);
          float pulse = 0.5 + 0.5 * sin(p.y * 5.0 - uTime * 0.5);
          vec3 col = mix(uPlum, uChampagne, pulse * 0.35 + (1.0 - boxDist) * 0.25);
          float alpha = slit * (0.22 + uOpen * 0.38);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
  );
  const voidShaderPlane = new THREE.Mesh(voidPlaneGeo, voidShaderMat);
  voidShaderPlane.position.z = -0.56;
  voidCore.add(voidShaderPlane);

  // 2. SIX HINGED FOLDING ARCHITECTURAL WINGS
  const foldWings: THREE.Group[] = [];
  const wingSlabGeo = trackGeo(createFoldedPanelGeometry(1.35, 2.8, 0.08, 0.22));
  const wingRibGeo = trackGeo(new THREE.BoxGeometry(0.06, 2.92, 0.15));
  const wingGlassGeo = trackGeo(new THREE.BoxGeometry(0.92, 2.15, 0.02));
  const wingGlassEdgeGeo = trackGeo(new THREE.EdgesGeometry(wingGlassGeo, 1));

  const wingConfigs: Array<{
    pivotPos: [number, number, number];
    baseRotY: number;
    baseRotZ: number;
    mat: THREE.Material;
    scale: number;
  }> = [
    { pivotPos: [-1.1, 0.12, 0.15], baseRotY: 0.55, baseRotZ: 0.06, mat: materials.obsidian, scale: 1.0 },
    { pivotPos: [1.1, -0.12, 0.15], baseRotY: -0.55, baseRotZ: -0.06, mat: materials.darkChrome, scale: 1.0 },
    { pivotPos: [-0.95, 0.45, -0.25], baseRotY: 0.85, baseRotZ: -0.18, mat: materials.champagneTitanium, scale: 0.78 },
    { pivotPos: [0.95, -0.45, -0.25], baseRotY: -0.85, baseRotZ: 0.18, mat: materials.satinSilver, scale: 0.78 },
    { pivotPos: [0.0, 1.48, 0.05], baseRotY: 0.18, baseRotZ: Math.PI / 2 - 0.12, mat: materials.obsidian, scale: 0.72 },
    { pivotPos: [0.0, -1.48, -0.05], baseRotY: -0.18, baseRotZ: -Math.PI / 2 + 0.12, mat: materials.brushedMetal, scale: 0.72 },
  ];

  for (const cfg of wingConfigs) {
    const pivot = new THREE.Group();
    pivot.position.set(cfg.pivotPos[0], cfg.pivotPos[1], cfg.pivotPos[2]);
    pivot.rotation.set(0, cfg.baseRotY, cfg.baseRotZ);
    pivot.scale.setScalar(cfg.scale);

    const panel = new THREE.Mesh(wingSlabGeo, cfg.mat);
    panel.position.x = cfg.pivotPos[0] < 0 ? -0.52 : 0.52;

    const rib = new THREE.Mesh(wingRibGeo, materials.champagneTitanium);
    const glass = new THREE.Mesh(wingGlassGeo, materials.smokedGlass);
    glass.position.set(panel.position.x, 0, 0.07);
    const glassWire = new THREE.LineSegments(wingGlassEdgeGeo, materials.hairlineChampagne);
    glassWire.position.copy(glass.position);

    pivot.add(panel, rib, glass, glassWire);
    root.add(pivot);
    foldWings.push(pivot);
  }

  // 3. FOUR SLIDING INTERLOCKING MONOLITH PANELS
  const slidingPanels: THREE.Group[] = [];
  const slideTallGeo = trackGeo(createFoldedPanelGeometry(0.42, 3.85, 0.16, 0.12));
  const slideWideGeo = trackGeo(createFoldedPanelGeometry(3.45, 0.34, 0.14, 0.1));

  const slideSpecs: Array<{
    geo: THREE.BufferGeometry;
    mat: THREE.Material;
    pos: [number, number, number];
    rotZ: number;
  }> = [
    { geo: slideTallGeo, mat: materials.obsidian, pos: [-0.62, 0.1, 0.42], rotZ: -0.08 },
    { geo: slideTallGeo, mat: materials.champagneTitanium, pos: [0.68, -0.15, -0.32], rotZ: 0.08 },
    { geo: slideWideGeo, mat: materials.darkChrome, pos: [0.1, 0.86, 0.32], rotZ: 0.05 },
    { geo: slideWideGeo, mat: materials.satinSilver, pos: [-0.1, -0.88, -0.28], rotZ: -0.05 },
  ];

  for (const s of slideSpecs) {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(s.geo, s.mat);
    g.add(mesh);
    g.position.set(s.pos[0], s.pos[1], s.pos[2]);
    g.rotation.z = s.rotZ;
    root.add(g);
    slidingPanels.push(g);
  }

  // 4. SUSPENDED ARCHITECTURAL FRAGMENTS (Sharp Asymmetric Shards — Zero Spheres)
  const fragments = new THREE.Group();
  const shardGeo = trackGeo(createFoldedPanelGeometry(0.18, 0.72, 0.08, 0.06));
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + 0.2;
    const distX = Math.cos(angle) * (2.45 + (i % 2) * 0.45);
    const distY = Math.sin(angle) * (2.05 + (i % 3) * 0.35);
    const shard = new THREE.Mesh(
      shardGeo,
      i % 3 === 0
        ? materials.champagneTitanium
        : i % 3 === 1
        ? materials.satinSilver
        : materials.obsidian
    );
    shard.position.set(distX, distY, Math.sin(angle * 2) * 0.65);
    shard.rotation.set(0.25 * i, angle * 0.5, 0.35 * (i % 2 === 0 ? 1 : -1));
    shard.scale.setScalar(0.55 + (i % 3) * 0.28);
    fragments.add(shard);
  }
  root.add(fragments);

  // Smooth state interpolation trackers
  let curFold = 0.25;
  let curShear = 0.0;
  let curSeparation = 0.0;

  return {
    root,
    voidCore,
    foldWings,
    slidingPanels,
    fragments,
    voidShaderPlane,
    voidLight,
    update: ({ elapsed, dt, scroll, pointerX, pointerY, state, introProgress }) => {
      const damp = 1 - Math.exp(-4.2 * dt);

      // Laboratory section (around scroll 0.52..0.68) separates structural components
      const labSeparation =
        Math.max(0, 1 - Math.abs(scroll - 0.6) / 0.14) * 0.85;
      const convergenceAlign = Math.max(0, (scroll - 0.78) / 0.22);

      const targetFold =
        state === "unfold"
          ? 0.92
          : state === "portal"
          ? 1.0
          : state === "shear"
          ? 0.45
          : 0.22 + convergenceAlign * 0.78;

      const targetShear =
        state === "shear" ? 0.95 : state === "unfold" ? 0.25 : 0.12 * (1 - convergenceAlign);

      const targetSeparation = labSeparation;

      curFold += (targetFold - curFold) * damp;
      curShear += (targetShear - curShear) * damp;
      curSeparation += (targetSeparation - curSeparation) * damp;

      // Subtle slow continuous breathing of the architecture
      const breathe = Math.sin(elapsed * 0.32) * 0.06;

      // Root subtle pointer tilt
      root.rotation.y = -0.26 + pointerX * 0.18 + scroll * 0.85 * (1 - convergenceAlign);
      root.rotation.x = 0.06 - pointerY * 0.1 + breathe * 0.3;

      // Void core depth & illumination
      voidLight.intensity = (2.8 + curFold * 1.8) * introProgress;
      voidShaderMat.uniforms.uTime.value = elapsed;
      voidShaderMat.uniforms.uOpen.value = curFold;

      // Fold & unfold wings around their hinge spines
      for (let i = 0; i < foldWings.length; i++) {
        const wing = foldWings[i];
        const cfg = wingConfigs[i];
        const sign = i % 2 === 0 ? 1 : -1;
        wing.rotation.y =
          cfg.baseRotY + sign * (curFold * 0.62 + breathe) + curShear * 0.25 * sign;
        wing.position.set(
          cfg.pivotPos[0] * (1 + curSeparation * 0.65),
          cfg.pivotPos[1] * (1 + curSeparation * 0.45),
          cfg.pivotPos[2] + curSeparation * 0.4 * sign
        );
      }

      // Slide monolith panels past one another
      for (let i = 0; i < slidingPanels.length; i++) {
        const panel = slidingPanels[i];
        const base = slideSpecs[i];
        const dir = i % 2 === 0 ? 1 : -1;
        if (i < 2) {
          panel.position.x =
            base.pos[0] + dir * (curFold * 0.48 + curSeparation * 0.9);
          panel.position.y =
            base.pos[1] + dir * (curShear * 0.55 + Math.sin(elapsed * 0.24 + i) * 0.12);
        } else {
          panel.position.y =
            base.pos[1] + dir * (curFold * 0.42 + curSeparation * 0.75);
          panel.position.x =
            base.pos[0] + dir * (curShear * 0.65 + Math.cos(elapsed * 0.22 + i) * 0.14);
        }
      }

      // Fragments drift slowly in architectural suspension
      fragments.rotation.z = elapsed * 0.025;
      fragments.rotation.y = -elapsed * 0.04 + pointerX * 0.14;
      fragments.scale.setScalar(1 + curFold * 0.14 + curSeparation * 0.45);
    },
    dispose: () => {
      for (const g of geos) g.dispose();
      for (const m of customMats) m.dispose();
    },
  };
}
