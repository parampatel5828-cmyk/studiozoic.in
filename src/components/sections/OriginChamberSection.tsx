"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ORIGIN_CHAMBER_COPY } from "@/data/universe";
import { OrbitalDivider, FoldFrameGraphic } from "@/components/OrbitalMotif";

export function OriginChamberSection() {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const currentPrinciple =
    ORIGIN_CHAMBER_COPY.principles[activePrinciple] ??
    ORIGIN_CHAMBER_COPY.principles[0];

  return (
    <section
      id="creator"
      aria-label="The Origin Chamber"
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/20 bg-[#0A0A0D]/86 px-5 py-24 backdrop-blur-[2px] sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      {/* Massive Cropped Background Typography Wall */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-16 select-none font-[family-name:var(--font-anton)] text-[clamp(5.5rem,17vw,16rem)] uppercase leading-[0.82] tracking-tight text-[#F3EFE6]/[0.03]"
      >
        NOT BUILT TO BLEND IN
      </div>

      <div className="relative mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-42°" label="THE ORIGIN CHAMBER" />

        {/* Brutalist Numeral + Editorial Statement Collision */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-b border-[#F3EFE6]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="block font-[family-name:var(--font-anton)] text-[5.5rem] leading-[0.8] text-[#D2BE9E]/20 sm:text-[7rem]">
              02
            </span>
            <p className="mt-4 font-mono text-[10.5px] tracking-[0.24em] text-[#D2BE9E]">
              NOT BUILT TO BLEND IN.
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2
              data-reveal="creator"
              className="font-[family-name:var(--font-anton)] text-[clamp(2.8rem,6.5vw,6rem)] uppercase leading-[0.9] text-[#F3EFE6]"
            >
              EVERY UNIVERSE{" "}
              <span className="font-serif font-normal italic lowercase text-[#D2BE9E]">
                begins with a mind.
              </span>
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#C1C6CE] sm:text-lg">
              {ORIGIN_CHAMBER_COPY.intro}
            </p>
          </div>
        </div>

        {/* Broken-Grid Asymmetric Profile */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              data-reveal="creator"
              className="graphite-chamber relative p-7 sm:p-9 lg:-mt-4"
            >
              <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden border border-[#D2BE9E]/24 bg-[#0B0B0F]">
                <FoldFrameGraphic className="h-56 w-56 opacity-90 sm:h-64 sm:w-64" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="font-mono text-[9.5px] tracking-[0.24em] text-[#D2BE9E]">
                    FOUNDER PORTRAIT SPACE
                  </span>
                  <p className="mt-2 font-serif text-2xl italic text-[#F3EFE6]">
                    Studiozoic Direction
                  </p>
                  <span className="mt-2 font-mono text-[9px] tracking-[0.2em] text-[#8D8D96]">
                    RESERVED FOR AUTHENTIC PORTRAIT ASSET
                  </span>
                </div>
              </div>

              <div className="mt-7 divide-y divide-[#F3EFE6]/12 border-t border-[#F3EFE6]/12">
                {siteConfig.founders.map((founder) => (
                  <div
                    key={founder.name}
                    className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-end"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
                        {founder.role.toUpperCase()}
                      </p>
                      <h3 className="mt-1 font-serif text-3xl text-[#F3EFE6]">
                        {founder.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#8D8D96]">
                        {founder.focus}
                      </p>
                    </div>
                    <a
                      href={founder.phoneHref}
                      data-cursor="CALL"
                      className="inline-flex w-fit items-center gap-2 border border-[#F3EFE6]/18 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#C1C6CE] transition-colors hover:border-[#D2BE9E] hover:text-[#D2BE9E]"
                    >
                      <Phone className="h-3 w-3 text-[#D2BE9E]" />
                      <span>{founder.phone}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D2BE9E]/18 pt-5">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-xs text-[#F3EFE6] hover:text-[#D2BE9E]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D2BE9E]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] tracking-[0.18em] text-[#D2BE9E] hover:underline"
                >
                  {siteConfig.contact.instagramHandle.toUpperCase()}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ORIGIN_CHAMBER_COPY.contentAreas.map((area, idx) => (
                <div
                  key={area.label}
                  data-reveal="creator"
                  className={`border p-6 ${
                    idx === 1 || idx === 2
                      ? "border-[#594058]/50 bg-[#17111A]/90 sm:translate-y-4"
                      : "border-[#F3EFE6]/12 bg-[#141419]/90"
                  }`}
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                    {area.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#C1C6CE]">
                    {area.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-2 border-[#D2BE9E]/35 bg-[#100F14]/95 p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3EFE6]/12 pb-4">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
                  CREATIVE PRINCIPLES // MANIFESTO SEQUENCE
                </span>
                <div className="flex gap-1.5" role="tablist" aria-label="Creator principles">
                  {ORIGIN_CHAMBER_COPY.principles.map((p, idx) => (
                    <button
                      key={p.index}
                      type="button"
                      role="tab"
                      aria-selected={idx === activePrinciple}
                      onClick={() => setActivePrinciple(idx)}
                      data-cursor="OPEN"
                      className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] transition-colors ${
                        idx === activePrinciple
                          ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                          : "border-[#F3EFE6]/18 text-[#8D8D96] hover:border-[#D2BE9E] hover:text-[#F3EFE6]"
                      }`}
                    >
                      {p.index}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-start gap-6">
                <span className="hidden font-[family-name:var(--font-anton)] text-6xl leading-none text-[#D2BE9E]/25 sm:block">
                  {currentPrinciple.index}
                </span>
                <div>
                  <h3 className="font-serif text-3xl text-[#F3EFE6] sm:text-4xl">
                    {currentPrinciple.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#C1C6CE]">
                    {currentPrinciple.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
