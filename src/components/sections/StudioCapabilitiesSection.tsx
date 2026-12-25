"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import {
  STUDIO_CAPABILITIES,
  STUDIO_CAPABILITIES_COPY,
} from "@/data/universe";
import {
  ArchitecturalBrackets,
  MeasurementScale,
  OrbitalDivider,
} from "@/components/OrbitalMotif";

interface StudioCapabilitiesSectionProps {
  onCommissionCapability: (title: string) => void;
}

const CAPABILITY_VISUALS: Record<string, string> = {
  "ai-powered-advertising": "/media/archive-vespers.jpg",
  "cgi-product-visualization": "/media/archive-calibre.jpg",
  "creative-direction": "/media/origin-monument.jpg",
  "ai-visual-production": "/media/archive-refraction.jpg",
  "commercial-product-films": "/media/archive-nocturne.jpg",
  "visual-storytelling": "/media/archive-solitude.jpg",
};

export function StudioCapabilitiesSection({
  onCommissionCapability,
}: StudioCapabilitiesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(
    STUDIO_CAPABILITIES[0].id
  );

  return (
    <section
      id="studio"
      aria-label="The Studio Capabilities"
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/20 bg-[#070709]/96 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-212°" label="THE STUDIO CAPABILITIES" />

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-b border-[#F3EFE6]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#D2BE9E]">
              {STUDIO_CAPABILITIES_COPY.eyebrow}
            </p>
            <h2
              data-reveal="studio"
              className="mt-4 font-[family-name:var(--font-anton)] text-[clamp(2.7rem,5.8vw,5.4rem)] uppercase leading-[0.92] text-[#F3EFE6]"
            >
              WE TURN UNUSUAL IDEAS INTO{" "}
              <span className="font-serif font-normal italic lowercase text-[#D2BE9E]">
                real visual experiences.
              </span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <MeasurementScale label="6 COMMERCIAL DISCIPLINES" />
            <p className="text-sm leading-relaxed text-[#8D8D96] lg:text-right">
              {STUDIO_CAPABILITIES_COPY.subhead}
            </p>
          </div>
        </div>

        {/* Art-Directed Exhibition Capability Bands */}
        <div className="mt-12 space-y-6">
          {STUDIO_CAPABILITIES.map((cap, idx) => {
            const isOpen = expandedId === cap.id;
            const bgImage =
              CAPABILITY_VISUALS[cap.id] ?? "/media/origin-monument.jpg";

            return (
              <article
                key={cap.id}
                className={`relative overflow-hidden border transition-colors ${
                  isOpen
                    ? "border-[#D2BE9E]/55 bg-[#111016]"
                    : "border-[#F3EFE6]/14 bg-[#0D0D11]"
                }`}
              >
                {/* Cinematic Background Plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <Image
                    src={bgImage}
                    alt=""
                    fill
                    sizes="100vw"
                    className={`object-cover transition-all duration-1000 ${
                      isOpen
                        ? "scale-105 opacity-22"
                        : "scale-100 opacity-10 group-hover:opacity-18"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/86 to-[#070709]/65" />
                </div>

                <div className="relative z-10 px-6 py-7 sm:px-9 sm:py-8">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === cap.id ? "" : cap.id))
                    }
                    aria-expanded={isOpen}
                    data-cursor="OPEN"
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div
                      className={`flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-10 ${
                        idx % 2 === 1 ? "lg:pl-10" : ""
                      }`}
                    >
                      <span
                        className={`font-[family-name:var(--font-anton)] text-3xl sm:text-5xl ${
                          isOpen ? "text-[#D2BE9E]" : "text-[#F3EFE6]/25"
                        }`}
                      >
                        {cap.index}
                      </span>
                      <div>
                        <h3
                          className={`font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide transition-colors sm:text-5xl ${
                            isOpen
                              ? "text-[#F3EFE6]"
                              : "text-[#C1C6CE] group-hover:text-[#F3EFE6]"
                          }`}
                        >
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]/80">
                          {cap.materialTag}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                          : "border-[#F3EFE6]/22 bg-[#0A0A0D]/70 text-[#C1C6CE] group-hover:border-[#D2BE9E]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="relative mt-7 border-t border-[#D2BE9E]/20 pt-7">
                      <ArchitecturalBrackets />
                      <div className="grid grid-cols-1 gap-6 p-2 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                            WHAT IT IS
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#C1C6CE]">
                            {cap.whatItIs}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                            WHAT YOU RECEIVE
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#C1C6CE]">
                            {cap.clientReceives}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                            WHERE IT CREATES LEVERAGE
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#C1C6CE]">
                            {cap.whereUseful}
                          </p>
                        </div>
                        <div className="flex flex-col justify-between gap-4 border-t border-[#F3EFE6]/12 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                          <div>
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                              STUDIOZOIC APPROACH
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#F3EFE6]/92">
                              {cap.distinctiveApproach}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onCommissionCapability(cap.title)}
                            data-cursor="OPEN"
                            className="inline-flex w-fit items-center gap-2 border border-[#D2BE9E] bg-[#D2BE9E] px-4 py-2 font-mono text-[10px] font-medium tracking-[0.2em] text-[#0A0A0D] transition-colors hover:bg-[#F3EFE6]"
                          >
                            <span>INITIATE BRIEF</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
