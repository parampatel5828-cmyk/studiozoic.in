"use client";

import Image from "next/image";
import type { InfiniteFoldState } from "@/engine/world/InfiniteFold";
import { FoldFrameGraphic } from "./OrbitalMotif";

interface InfiniteFoldMobileProps {
  foldState: InfiniteFoldState;
  variant?: "hero" | "portal";
}

/**
 * Mobile & reduced-motion representation of THE INFINITE FOLD.
 * Pairs the cantilevered folded titanium & obsidian plate with
 * interlocking SVG folded architectural geometry and state shifts.
 */
export function InfiniteFoldMobile({
  foldState,
  variant = "hero",
}: InfiniteFoldMobileProps) {
  const foldTransform =
    foldState === "unfold"
      ? "scale-105 skew-x-2"
      : foldState === "shear"
      ? "-skew-y-3 scale-95"
      : foldState === "portal"
      ? "scale-100 rotate-45"
      : "scale-100";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border border-[#D2BE9E]/25 bg-[#111116] ${
        variant === "portal" ? "aspect-[16/10] max-h-[340px]" : "aspect-[16/10]"
      }`}
    >
      <Image
        src="/media/origin-monument.jpg"
        alt="The Infinite Fold — interlocking champagne titanium and obsidian architectural planes"
        fill
        priority={variant === "hero"}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center opacity-92"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/90 via-transparent to-[#2B1928]/35" />

      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out ${foldTransform}`}
      >
        <FoldFrameGraphic className="h-[88%] w-[88%]" />
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.2em] text-[#D2BE9E]/90 sm:text-[10px]">
        <span className="whitespace-nowrap">THE INFINITE FOLD</span>
        <span className="whitespace-nowrap uppercase">{foldState}</span>
      </div>
    </div>
  );
}
