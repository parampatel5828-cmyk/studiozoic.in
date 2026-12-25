"use client";

import { ArrowDown } from "lucide-react";
import type { InfiniteFoldState } from "@/engine/world/InfiniteFold";
import { GENESIS_COPY } from "@/data/universe";
import { InfiniteFoldMobile } from "@/components/InfiniteFoldMobile";

interface GenesisChamberSectionProps {
  foldState: InfiniteFoldState;
  onFoldStateChange: (state: InfiniteFoldState) => void;
  skipIntro: boolean;
  onSkipIntro: () => void;
  showMobileFallback: boolean;
}

const FOLD_MODES: ReadonlyArray<{
  id: InfiniteFoldState;
  label: string;
}> = [
  { id: "monolith", label: "MONOLITH" },
  { id: "unfold", label: "UNFOLD" },
  { id: "shear", label: "SHEAR" },
  { id: "portal", label: "PORTAL" },
];

export function GenesisChamberSection({
  foldState,
  onFoldStateChange,
  skipIntro,
  onSkipIntro,
  showMobileFallback,
}: GenesisChamberSectionProps) {
  return (
    <section
      id="origin"
      aria-label="The Genesis Chamber"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-20 sm:px-8 sm:pb-12 sm:pt-28 lg:px-12 lg:pb-12 lg:pt-28"
    >
      <div
        aria-hidden="true"
        className="vertical-label pointer-events-none absolute right-4 top-32 hidden font-mono text-[9.5px] tracking-[0.34em] text-[#D2BE9E]/55 xl:block"
      >
        THE INFINITE FOLD // STUDIOZOIC 00°
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="relative z-10 lg:col-span-9">
            <div
              data-reveal="origin"
              className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-[#D2BE9E] sm:mb-6"
            >
              <span className="inline-block h-2 w-2 bg-[#D2BE9E]" />
              <span>{GENESIS_COPY.eyebrow}</span>
              {!skipIntro && (
                <button
                  type="button"
                  onClick={onSkipIntro}
                  className="ml-2 border border-[#F3EFE6]/20 bg-[#0A0A0D]/70 px-2.5 py-0.5 text-[9px] tracking-[0.22em] text-[#C1C6CE] transition-colors hover:border-[#D2BE9E] hover:text-[#D2BE9E]"
                >
                  SKIP INTRO
                </button>
              )}
            </div>

            <h1 data-reveal="origin" className="select-none">
              <span className="block font-[family-name:var(--font-anton)] text-[clamp(3.3rem,9.8vw,9.4rem)] uppercase leading-[0.94] tracking-[-0.01em] text-[#F3EFE6]">
                THERE IS A UNIVERSE
              </span>
              <span className="mt-1 block font-serif text-[clamp(2.5rem,7.2vw,6.8rem)] italic leading-[0.9] tracking-[-0.02em] text-[#D2BE9E]">
                behind every idea.
              </span>
            </h1>

            <div
              data-reveal="origin"
              className="mt-7 grid grid-cols-1 gap-6 sm:mt-9 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-7">
                <p className="max-w-xl text-base font-light leading-relaxed text-[#C1C6CE] sm:text-lg">
                  {GENESIS_COPY.statement}
                </p>
                <p className="mt-3 font-mono text-[9.5px] tracking-[0.24em] text-[#8D8D96]">
                  {GENESIS_COPY.microcopy}
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 lg:col-span-5 lg:justify-end"
                role="group"
                aria-label="The Infinite Fold mechanical state"
              >
                {FOLD_MODES.map((item) => {
                  const active = foldState === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onFoldStateChange(item.id)}
                      data-cursor="EXPLORE"
                      aria-pressed={active}
                      className={`border px-3 py-1.5 font-mono text-[9.5px] tracking-[0.18em] backdrop-blur-sm transition-all duration-300 ${
                        active
                          ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                          : "border-[#F3EFE6]/16 bg-[#0A0A0D]/70 text-[#C1C6CE] hover:border-[#D2BE9E]/60"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {showMobileFallback && (
              <div data-reveal="origin">
                <InfiniteFoldMobile foldState={foldState} variant="hero" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-[1440px] items-end justify-between border-t border-[#D2BE9E]/24 pt-5">
        <a
          href="#creator"
          data-cursor="EXPLORE"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#F3EFE6] transition-colors hover:text-[#D2BE9E]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center border border-[#D2BE9E]/45 bg-[#121217] transition-transform duration-300 group-hover:translate-y-0.5 group-hover:border-[#D2BE9E]">
            <ArrowDown className="h-3.5 w-3.5 text-[#D2BE9E]" />
          </span>
          <span>{GENESIS_COPY.exploreLabel}</span>
        </a>

        <div className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.22em] text-[#8D8D96] sm:flex">
          <span>WE DON&apos;T DO ORDINARY.</span>
          <span className="text-[#D2BE9E]">00° // THE INFINITE FOLD</span>
        </div>
      </div>
    </section>
  );
}
