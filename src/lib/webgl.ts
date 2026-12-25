"use client";

import { useSyncExternalStore } from "react";

let cachedWebGL2Support: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGL2Support !== null) return cachedWebGL2Support;
  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2", {
      failIfMajorPerformanceCaveat: false,
    });
    cachedWebGL2Support = Boolean(gl2);
    return cachedWebGL2Support;
  } catch {
    cachedWebGL2Support = false;
    return false;
  }
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

function subscribeMobileQuery(callback: () => void) {
  const mediaQuery = window.matchMedia("(max-width: 767px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getIsMobileSnapshot(): boolean {
  return window.matchMedia("(max-width: 767px)").matches;
}

export function useIsMobileViewport(): boolean {
  return useSyncExternalStore(
    subscribeMobileQuery,
    getIsMobileSnapshot,
    () => false
  );
}

export function useCanRender3D(): {
  checked: boolean;
  supported: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
} {
  const checked = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const supported = useSyncExternalStore(
    emptySubscribe,
    () => detectWebGLSupport(),
    () => false
  );
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();

  return { checked, supported, reducedMotion, isMobile };
}
