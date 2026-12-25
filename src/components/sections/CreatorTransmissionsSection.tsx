"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CREATOR_TRANSMISSIONS } from "@/data/universe";
import {
  ArchitecturalBrackets,
  MeasurementScale,
} from "@/components/OrbitalMotif";

export function CreatorTransmissionsSection() {
  const [selectedId, setSelectedId] = useState<string>(
    CREATOR_TRANSMISSIONS[0].id
  );

  const active =
    CREATOR_TRANSMISSIONS.find((t) => t.id === selectedId) ??
    CREATOR_TRANSMISSIONS[0];

  return (
    <section
      id="notes"
      aria-label="The Creator's Transmissions"
      className="relative z-10 overflow-hidden border-t border-[#0A0A0D]/15 bg-[#F3EFE6] px-5 py-24 text-[#0A0A0D] sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A0A0D]/18 pb-5 font-mono text-[10px] tracking-[0.24em] text-[#2B1928]">
          <span>ORB-276° // THE CREATOR&apos;S TRANSMISSIONS</span>
          <MeasurementScale label="INDEPENDENT PUBLICATION" dark />
        </div>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-b border-[#0A0A0D]/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              data-reveal="notes"
              className="font-[family-name:var(--font-anton)] text-[clamp(2.8rem,6.2vw,5.8rem)] uppercase leading-[0.9] text-[#0A0A0D]"
            >
              CREATOR&apos;S{" "}
              <span className="font-serif font-normal italic lowercase text-[#594058]">
                transmissions.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#3A3735]">
              An evolving editorial journal on advertising, AI darkroom craft,
              and visual culture—transparently marked as draft sample architecture
              until full articles are published.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            {CREATOR_TRANSMISSIONS.map((item, idx) => {
              const isSelected = item.id === selectedId;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  data-cursor="OPEN"
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start gap-4 border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#0A0A0D] bg-[#0A0A0D] text-[#F3EFE6]"
                      : "border-[#0A0A0D]/20 bg-[#EAE4D8] text-[#0A0A0D] hover:border-[#0A0A0D]"
                  }`}
                >
                  <span
                    className={`font-[family-name:var(--font-anton)] text-4xl leading-none ${
                      isSelected ? "text-[#D2BE9E]" : "text-[#0A0A0D]/22"
                    }`}
                  >
                    {num}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.18em]">
                      <span className={isSelected ? "text-[#D2BE9E]" : "text-[#594058]"}>
                        {item.category.toUpperCase()}
                      </span>
                      <span className={isSelected ? "text-[#8D8D96]" : "text-[#5A564F]"}>
                        {item.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? "text-[#C1C6CE]" : "text-[#4A4640]"
                      }`}
                    >
                      {item.excerpt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <article
            data-reveal="notes"
            className="relative flex flex-col justify-between border border-[#0A0A0D] bg-[#FFFFFF]/70 p-6 sm:p-10 lg:col-span-7 lg:p-12"
          >
            <ArchitecturalBrackets tone="obsidian" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0D]/15 pb-4 font-mono text-[10px] tracking-[0.2em]">
                <span className="text-[#594058]">
                  {active.category.toUpperCase()} · {active.readingTime}
                </span>
                <span className="border border-[#0A0A0D] px-2.5 py-0.5 text-[#0A0A0D]">
                  {active.sampleLabel}
                </span>
              </div>

              {/* Cover Composition */}
              <div className="relative mt-6 aspect-[21/9] w-full overflow-hidden border border-[#0A0A0D]/20 bg-[#0A0A0D]">
                <Image
                  src={active.coverImage}
                  alt={active.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-mono text-[9.5px] tracking-[0.22em] text-[#D2BE9E]">
                  {active.index}
                </span>
              </div>

              <h3 className="mt-7 font-serif text-3xl leading-tight text-[#0A0A0D] sm:text-4xl">
                {active.title}
              </h3>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#252321] sm:text-lg">
                {active.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#0A0A0D]/15 pt-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#594058]">
                  KEY THESIS
                </p>
                <p className="mt-1.5 font-serif text-2xl italic text-[#0A0A0D]">
                  “{active.takeaway}”
                </p>
              </div>

              <Link
                href={`/transmissions/${active.id}`}
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 border border-[#0A0A0D] bg-[#0A0A0D] px-5 py-2.5 font-mono text-[10px] tracking-[0.2em] text-[#F3EFE6] transition-colors hover:bg-[#594058] hover:border-[#594058]"
              >
                <span>READ FULL TRANSMISSION</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
