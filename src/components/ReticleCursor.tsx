"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function canUseReticleSnapshot(): boolean {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return finePointer && !reducedMotion;
}

export function ReticleCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const active = useSyncExternalStore(
    emptySubscribe,
    canUseReticleSnapshot,
    () => false
  );

  useEffect(() => {
    if (!active) return;

    document.body.classList.add("has-reticle-cursor");

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const nextLabel = cursorTarget?.getAttribute("data-cursor") ?? "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onMouseLeave = () => {
      targetX = -100;
      targetY = -100;
      setLabel("");
    };

    const render = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    const onScrollClear = () => {
      setLabel("");
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScrollClear, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScrollClear);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.body.classList.remove("has-reticle-cursor");
    };
  }, [active]);

  if (!active) return null;

  const hasLabel = label.length > 0;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          hasLabel
            ? "h-16 w-16 border-[#CBB799]/80 bg-[#0B0B0D]/75 backdrop-blur-sm"
            : "h-5 w-5 border-[#CBB799]/55 bg-transparent"
        }`}
      >
        {hasLabel ? (
          <span className="px-1 text-center font-mono text-[8.5px] leading-tight tracking-[0.16em] text-[#F2EDE4]">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#CBB799]" />
        )}
      </div>
    </div>
  );
}
