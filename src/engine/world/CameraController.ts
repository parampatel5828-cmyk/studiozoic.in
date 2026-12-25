import * as THREE from "three";

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function smoothStep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export interface CameraTargetState {
  camPos: THREE.Vector3;
  lookAt: THREE.Vector3;
  corePos: THREE.Vector3;
  coreScale: number;
  canvasOpacity: number;
}

/**
 * Unified state-based CameraController with tighter monumental Genesis framing
 * and dramatic architectural depth transitions.
 */
export class CameraController {
  private camPos = new THREE.Vector3(0, 0.2, 8.6);
  private lookAt = new THREE.Vector3(0.6, 0, -1.2);
  private corePos = new THREE.Vector3(1.15, -0.04, -1.2);
  private coreScale = 0.96;
  private canvasOpacity = 1;

  update(params: {
    dt: number;
    scroll: number;
    pointerX: number;
    pointerY: number;
    isWide: boolean;
    introProgress: number;
  }): CameraTargetState {
    const { dt, scroll, pointerX, pointerY, isWide, introProgress } = params;
    const damp = 1 - Math.exp(-4.6 * dt);

    const originChamberPhase = smoothStep(0.08, 0.2, scroll);
    const midDimPhase = smoothStep(0.24, 0.42, scroll);
    const convergencePhase = smoothStep(0.8, 0.96, scroll);

    // Closer monumental offset in Hero so Core intersects typography dramatically
    const heroOffsetX = isWide ? 1.15 : 0.3;

    const targetCoreX =
      heroOffsetX * (1 - originChamberPhase) +
      -1.38 * originChamberPhase * (1 - convergencePhase) +
      (isWide ? -1.05 : 0) * convergencePhase;

    const targetCoreY =
      -0.04 * (1 - originChamberPhase) -
      0.08 * originChamberPhase +
      0.06 * convergencePhase;

    const targetCoreZ =
      (1 - introProgress) * -2.2 -
      0.35 * originChamberPhase -
      2.4 * midDimPhase * (1 - convergencePhase) +
      0.75 * convergencePhase;

    const targetCamX = pointerX * 0.3;
    const targetCamY = 0.08 + pointerY * 0.2 + (1 - introProgress) * 0.55;
    const targetCamZ =
      7.45 +
      (1 - introProgress) * 1.4 -
      0.45 * originChamberPhase +
      1.75 * midDimPhase * (1 - convergencePhase) -
      1.35 * convergencePhase;

    const targetScale = isWide ? 0.98 : 0.82;
    const targetOpacity = 1.0 - 0.66 * midDimPhase * (1 - convergencePhase);

    this.corePos.x += (targetCoreX - this.corePos.x) * damp;
    this.corePos.y += (targetCoreY - this.corePos.y) * damp;
    this.corePos.z += (targetCoreZ - this.corePos.z) * damp;

    this.camPos.x += (targetCamX - this.camPos.x) * damp;
    this.camPos.y += (targetCamY - this.camPos.y) * damp;
    this.camPos.z += (targetCamZ - this.camPos.z) * damp;

    this.lookAt.set(
      this.corePos.x * 0.42,
      this.corePos.y * 0.5,
      this.corePos.z
    );

    this.coreScale += (targetScale - this.coreScale) * damp;
    this.canvasOpacity += (targetOpacity - this.canvasOpacity) * damp;

    return {
      camPos: this.camPos,
      lookAt: this.lookAt,
      corePos: this.corePos,
      coreScale: this.coreScale,
      canvasOpacity: this.canvasOpacity,
    };
  }
}
