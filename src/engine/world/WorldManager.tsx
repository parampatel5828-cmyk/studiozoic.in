"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { createArchitecturalEnvironment } from "./ArchitecturalEnvironment";
import { CameraController } from "./CameraController";
import { createEnvironmentManager } from "./EnvironmentManager";
import {
  createInfiniteFold,
  type InfiniteFoldState,
} from "./InfiniteFold";
import { createMaterialLibrary } from "./MaterialLibrary";

interface WorldManagerProps {
  foldState: InfiniteFoldState;
  skipIntro: boolean;
  onWebGLUnavailable?: () => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function WorldManager({
  foldState,
  skipIntro,
  onWebGLUnavailable,
}: WorldManagerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<InfiniteFoldState>(foldState);
  const skipIntroRef = useRef<boolean>(skipIntro);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    stateRef.current = foldState;
  }, [foldState]);

  useEffect(() => {
    skipIntroRef.current = skipIntro;
  }, [skipIntro]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#0A0A0D", 0.048);

    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );

    const materials = createMaterialLibrary();
    const envManager = createEnvironmentManager(renderer, scene);
    const infiniteFold = createInfiniteFold(materials);
    const archEnv = createArchitecturalEnvironment(materials);
    const camController = new CameraController();

    scene.add(infiniteFold.root);
    scene.add(archEnv.group);

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      pointer.targetY = clamp(-(e.clientY / window.innerHeight) * 2 + 1, -1, 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let scrollTarget = 0;
    let scrollCurrent = 0;
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollTarget = clamp(window.scrollY / max, 0, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const startTime = performance.now();
    let lastTime = startTime;
    let frameId = 0;
    let disposed = false;

    const tick = (now: number) => {
      if (disposed) return;
      frameId = requestAnimationFrame(tick);

      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const introProgress = skipIntroRef.current
        ? 1
        : 1 - Math.pow(1 - clamp(elapsed / 2.2, 0, 1), 3);

      const damp = 1 - Math.exp(-4.6 * dt);
      pointer.x += (pointer.targetX - pointer.x) * damp;
      pointer.y += (pointer.targetY - pointer.y) * damp;
      scrollCurrent += (scrollTarget - scrollCurrent) * damp;

      const isWide = window.innerWidth >= 1024;
      const camState = camController.update({
        dt,
        scroll: scrollCurrent,
        pointerX: pointer.x,
        pointerY: pointer.y,
        isWide,
        introProgress,
      });

      container.style.opacity = camState.canvasOpacity.toFixed(3);
      camera.position.copy(camState.camPos);
      camera.lookAt(camState.lookAt);

      infiniteFold.root.position.copy(camState.corePos);
      infiniteFold.root.scale.setScalar(camState.coreScale);

      envManager.updateLightingForPhase(
        scrollCurrent,
        pointer.x,
        pointer.y,
        introProgress
      );
      archEnv.update(scrollCurrent);

      infiniteFold.update({
        elapsed,
        dt,
        scroll: scrollCurrent,
        pointerX: pointer.x,
        pointerY: pointer.y,
        state: stateRef.current,
        introProgress,
        cameraPos: camera.position,
      });

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(tick);
    const revealTimer = window.setTimeout(() => setVisible(true), 50);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      onWebGLUnavailable?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      window.clearTimeout(revealTimer);
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      infiniteFold.dispose();
      archEnv.dispose();
      envManager.dispose();
      materials.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnavailable]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
