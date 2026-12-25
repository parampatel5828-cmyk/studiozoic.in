import * as THREE from "three";

export interface StudioMaterialLibrary {
  obsidian: THREE.MeshStandardMaterial;
  darkChrome: THREE.MeshStandardMaterial;
  smokedGlass: THREE.MeshPhysicalMaterial;
  champagneTitanium: THREE.MeshPhysicalMaterial;
  satinSilver: THREE.MeshStandardMaterial;
  brushedMetal: THREE.MeshStandardMaterial;
  translucentGraphite: THREE.MeshPhysicalMaterial;
  hairlineChampagne: THREE.LineBasicMaterial;
  hairlineSilver: THREE.LineBasicMaterial;
  dispose: () => void;
}

/**
 * Reusable material library establishing controlled contrast across
 * matte mineral surfaces, smoked glass, dark chrome, and champagne titanium.
 */
export function createMaterialLibrary(): StudioMaterialLibrary {
  const obsidian = new THREE.MeshStandardMaterial({
    color: "#111116",
    metalness: 0.42,
    roughness: 0.64,
    envMapIntensity: 0.9,
  });

  const darkChrome = new THREE.MeshStandardMaterial({
    color: "#1B1B22",
    metalness: 0.9,
    roughness: 0.22,
    envMapIntensity: 1.55,
  });

  const smokedGlass = new THREE.MeshPhysicalMaterial({
    color: "#1A1520",
    metalness: 0.18,
    roughness: 0.08,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.9,
  });

  const champagneTitanium = new THREE.MeshPhysicalMaterial({
    color: "#D2BE9E",
    metalness: 0.94,
    roughness: 0.19,
    clearcoat: 0.38,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.85,
  });

  const satinSilver = new THREE.MeshStandardMaterial({
    color: "#C1C6CE",
    metalness: 0.88,
    roughness: 0.3,
    envMapIntensity: 1.45,
  });

  const brushedMetal = new THREE.MeshStandardMaterial({
    color: "#6C6E76",
    metalness: 0.82,
    roughness: 0.42,
    envMapIntensity: 1.15,
  });

  const translucentGraphite = new THREE.MeshPhysicalMaterial({
    color: "#1D1C24",
    metalness: 0.12,
    roughness: 0.32,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    envMapIntensity: 1.1,
  });

  const hairlineChampagne = new THREE.LineBasicMaterial({
    color: "#D2BE9E",
    transparent: true,
    opacity: 0.36,
  });

  const hairlineSilver = new THREE.LineBasicMaterial({
    color: "#C1C6CE",
    transparent: true,
    opacity: 0.22,
  });

  return {
    obsidian,
    darkChrome,
    smokedGlass,
    champagneTitanium,
    satinSilver,
    brushedMetal,
    translucentGraphite,
    hairlineChampagne,
    hairlineSilver,
    dispose: () => {
      obsidian.dispose();
      darkChrome.dispose();
      smokedGlass.dispose();
      champagneTitanium.dispose();
      satinSilver.dispose();
      brushedMetal.dispose();
      translucentGraphite.dispose();
      hairlineChampagne.dispose();
      hairlineSilver.dispose();
    },
  };
}
