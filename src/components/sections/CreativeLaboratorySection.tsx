"use client";

import { useState } from "react";
import { LAB_STAGES } from "@/data/universe";
import {
  ArchitecturalBrackets,
  MeasurementScale,
  OrbitalDivider,
} from "@/components/OrbitalMotif";

/**
 * Architectural Fold Component Schematic:
 * Shows The Infinite Fold's interlocking planes separating & reconstructing
 * across the five laboratory stages (zero circular orbital rings).
 */
function StageFoldSchematic({ stageIndex }: { stageIndex: number }) {
  const spread = stageIndex === 2 ? 28 : stageIndex === 1 ? 18 : stageIndex === 3 ? 10 : 4;
  const tilt = (stageIndex - 2) * 8;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className="h-60 w-60 transition-transform duration-700 sm:h-72 sm:w-72"
    >
      {/* Outer Architectural Reference Frame */}
      <rect
        x="26"
        y="26"
        width="268"
        height="268"
        stroke="#D2BE9E"
        strokeOpacity="0.2"
        strokeDasharray="4 6"
      />

      {/* Separated Folded Planes */}
      <g
        transform={`translate(${-spread}, ${-spread * 0.6}) rotate(${tilt} 160 160)`}
        className="transition-transform duration-700 ease-out"
      >
        <polygon
          points="70,65 170,45 190,235 90,255"
          stroke="#C1C6CE"
          strokeOpacity="0.45"
          fill="#15151C"
          fillOpacity="0.55"
        />
      </g>

      <g
        transform={`translate(${spread}, ${spread * 0.6}) rotate(${-tilt} 160 160)`}
        className="transition-transform duration-700 ease-out"
      >
        <polygon
          points="130,55 245,75 225,265 110,245"
          stroke="#D2BE9E"
          strokeOpacity="0.65"
          fill="#1C1520"
          fillOpacity="0.45"
        />
      </g>

      {/* Central Dimensional Void Aperture */}
      <rect
        x={124 - stageIndex * 2}
        y={92 - stageIndex * 2}
        width={72 + stageIndex * 4}
        height={136 + stageIndex * 4}
        stroke="#D2BE9E"
        strokeWidth="1.2"
      />
      <line x1="26" y1="160" x2="294" y2="160" stroke="#D2BE9E" strokeOpacity="0.16" />
      <line x1="160" y1="26" x2="160" y2="294" stroke="#D2BE9E" strokeOpacity="0.16" />
    </svg>
  );
}

export function CreativeLaboratorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = LAB_STAGES[activeIndex] ?? LAB_STAGES[0];

  return (
    <section
      id="lab"
      aria-label="The Creative Laboratory"
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/20 bg-[#0A0A0D]/95 px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44"
    >
      <div className="mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-180°" label="THE CREATIVE LABORATORY" />

        <div className="mt-12 grid grid-cols-1 items-end gap-8 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#D2BE9E]">
              SECTION 05 {"//"} IMAGINATION HAS NO CEILING.
            </p>
            <h2
              data-reveal="lab"
              className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[1.03] text-[#F3EFE6]"
            >
              Folded structural{" "}
              <span className="italic text-[#D2BE9E]">process architecture</span>.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <MeasurementScale label="5-STAGE PRODUCTION SYSTEM" />
            <p className="text-base leading-relaxed text-[#8D8D96] lg:text-right">
              Inspect how The Infinite Fold separates into individual structural
              planes across each stage of production.
            </p>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-1/2 hidden h-[1px] -translate-y-1/2 bg-[#D2BE9E]/20 sm:block"
          />
          <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-5">
            {LAB_STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="OPEN"
                  aria-pressed={active}
                  className={`relative border p-4 text-left transition-all ${
                    active
                      ? "border-[#D2BE9E] bg-[#18151F]"
                      : "border-[#F3EFE6]/14 bg-[#0D0D12] hover:border-[#D2BE9E]/45"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] tracking-[0.22em] ${
                        active ? "text-[#D2BE9E]" : "text-[#6D6860]"
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={`h-2 w-2 rotate-45 ${
                        active ? "bg-[#D2BE9E]" : "bg-[#594058]/60"
                      }`}
                    />
                  </div>
                  <p className="mt-2 font-[family-name:var(--font-anton)] text-2xl tracking-wide text-[#F3EFE6]">
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="graphite-chamber relative mt-10 grid grid-cols-1 items-center gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <ArchitecturalBrackets />

          <div className="flex flex-col items-center justify-center border border-[#D2BE9E]/18 bg-[#0B0B0F] py-8 lg:col-span-5">
            <StageFoldSchematic stageIndex={activeIndex} />
            <p className="mt-4 font-mono text-[9.5px] tracking-[0.22em] text-[#D2BE9E]">
              {activeStage.architecturalForm}
            </p>
          </div>

          <div className="relative lg:col-span-7 lg:pl-8">
            <span
              aria-hidden="true"
              data-parallax="22"
              className="pointer-events-none absolute -top-6 right-0 select-none font-[family-name:var(--font-anton)] text-8xl leading-none text-[#D2BE9E]/14 sm:text-9xl"
            >
              {activeStage.index}
            </span>

            <span className="font-mono text-[10px] tracking-[0.22em] text-[#8D8D96]">
              LABORATORY STAGE {activeStage.index} / 05
            </span>
            <h3 className="mt-3 font-serif text-3xl text-[#F3EFE6] sm:text-4xl">
              {activeStage.title} — {activeStage.summary}
            </h3>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C1C6CE]">
              {activeStage.detail}
            </p>

            <div className="mt-8 border-t border-[#F3EFE6]/12 pt-5">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#8D8D96]">
                STAGE ARTIFACT
              </p>
              <p className="mt-1.5 font-mono text-xs tracking-[0.16em] text-[#D2BE9E]">
                {activeStage.artifact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
