"use client";

import Image from "next/image";
import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_STUDIES,
  type ArchiveCategory,
  type ArchiveStudy,
} from "@/data/universe";
import {
  ArchitecturalBrackets,
  MeasurementScale,
  OrbitalDivider,
} from "@/components/OrbitalMotif";

interface ArchiveSectionProps {
  selectedCategory: "ALL STUDIES" | ArchiveCategory;
  onSelectCategory: (cat: "ALL STUDIES" | ArchiveCategory) => void;
  onSelectStudy: (study: ArchiveStudy) => void;
}

export function ArchiveSection({
  selectedCategory,
  onSelectCategory,
  onSelectStudy,
}: ArchiveSectionProps) {
  const filteredStudies = useMemo(() => {
    if (selectedCategory === "ALL STUDIES") return ARCHIVE_STUDIES;
    return ARCHIVE_STUDIES.filter((study) =>
      study.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section
      id="archive"
      aria-label="The Archive of Creation"
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/20 bg-[#08080B]/95 px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-148°" label="THE ARCHIVE OF CREATION" />

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-b border-[#F3EFE6]/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#D2BE9E]">
              SECTION 04 {"//"} THINK BEYOND THE FRAME.
            </p>
            <h2
              data-reveal="archive"
              className="mt-4 font-[family-name:var(--font-anton)] text-[clamp(2.8rem,6.2vw,5.8rem)] uppercase leading-[0.9] text-[#F3EFE6]"
            >
              THE ARCHIVE{" "}
              <span className="font-serif font-normal italic lowercase text-[#D2BE9E]">
                of creation.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MeasurementScale label="EXHIBITION // 05 SPECIMENS" />
              <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#8D8D96]">
                TRANSPARENT CONCEPT ARCHIVE
              </span>
            </div>
            <p className="text-base leading-relaxed text-[#C1C6CE]">
              Monumental concept exhibitions and speculative product studies—explicitly
              labeled without fabricated clients or borrowed metrics.
            </p>

            <div
              role="tablist"
              aria-label="Filter archive by category"
              className="flex flex-wrap gap-2"
            >
              {ARCHIVE_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectCategory(category)}
                    data-cursor="OPEN"
                    className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.15em] transition-all duration-300 ${
                      isSelected
                        ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                        : "border-[#F3EFE6]/14 bg-[#141419] text-[#8D8D96] hover:border-[#D2BE9E]/45 hover:text-[#F3EFE6]"
                    }`}
                  >
                    {category.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
          {filteredStudies.map((study, idx) => {
            const isWide =
              (study.layout === "panorama" || study.layout === "corridor-wide") &&
              selectedCategory === "ALL STUDIES";
            const isReversed =
              study.layout === "asymmetric-right" ||
              (selectedCategory !== "ALL STUDIES" && idx % 2 === 1);

            if (isWide) {
              return (
                <article
                  key={study.slug}
                  data-reveal="archive"
                  className="group relative"
                >
                  <div
                    aria-hidden="true"
                    data-parallax="32"
                    className="pointer-events-none absolute -top-12 right-4 z-10 select-none font-[family-name:var(--font-anton)] text-[7rem] leading-none text-[#D2BE9E]/16 sm:-top-16 sm:text-[11rem]"
                  >
                    {study.index}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    data-cursor="VIEW PROJECT"
                    className="block w-full text-left focus-visible:outline-none"
                  >
                    <div
                      data-clip-reveal="archive"
                      className="relative aspect-[16/10] w-full overflow-hidden border border-[#D2BE9E]/25 bg-[#141419] sm:aspect-[16/9] lg:aspect-[21/10]"
                    >
                      <ArchitecturalBrackets />
                      <Image
                        src={study.image}
                        alt={study.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 92vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/25 to-[#2B1928]/25" />

                      <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2.5 sm:left-8 sm:top-8">
                        <span className="obsidian-glass px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
                          {study.code}
                        </span>
                        <span className="border border-[#594058] bg-[#1B1019]/90 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.18em] text-[#F3EFE6]">
                          {study.classification}
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 flex flex-col justify-between gap-4 p-5 sm:p-8 lg:flex-row lg:items-end lg:p-12">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
                            {study.categories.join(" · ")}
                          </p>
                          <h3 className="mt-2 font-[family-name:var(--font-anton)] text-4xl uppercase tracking-wide text-[#F3EFE6] transition-colors group-hover:text-[#D2BE9E] sm:text-6xl lg:text-7xl">
                            {study.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm text-[#C1C6CE] sm:text-base">
                            {study.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex w-fit items-center gap-2 border border-[#D2BE9E]/50 bg-[#0A0A0D]/85 px-5 py-2.5 font-mono text-[10px] tracking-[0.22em] text-[#F3EFE6] transition-colors group-hover:border-[#D2BE9E] group-hover:bg-[#D2BE9E] group-hover:text-[#0A0A0D]">
                          <span>OPEN PROJECT</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            }

            return (
              <article
                key={study.slug}
                data-reveal="archive"
                className="group relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={
                    isReversed ? "lg:order-2 lg:col-span-7" : "lg:order-1 lg:col-span-7"
                  }
                >
                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    data-cursor="VIEW PROJECT"
                    data-clip-reveal="archive"
                    className="relative block aspect-[4/5] w-full overflow-hidden border border-[#D2BE9E]/25 bg-[#141419] text-left sm:aspect-[3/4]"
                  >
                    <ArchitecturalBrackets />
                    <Image
                      src={study.image}
                      alt={study.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#2B1928]/25" />

                    <span className="vertical-label absolute right-4 top-6 font-mono text-[9px] tracking-[0.26em] text-[#D2BE9E]/80">
                      {study.classification}
                    </span>

                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                      <span>{study.code}</span>
                      <span>SPECIMEN {study.index}</span>
                    </div>
                  </button>
                </div>

                <div
                  className={`flex flex-col justify-between ${
                    isReversed
                      ? "lg:order-1 lg:col-span-5 lg:pr-6"
                      : "lg:order-2 lg:col-span-5 lg:pl-6"
                  }`}
                >
                  <div>
                    <span
                      data-parallax="20"
                      className="block font-[family-name:var(--font-anton)] text-7xl leading-none text-[#D2BE9E]/22 sm:text-8xl"
                    >
                      {study.index}
                    </span>

                    <h3 className="mt-3 font-[family-name:var(--font-anton)] text-4xl uppercase leading-[0.95] tracking-wide text-[#F3EFE6] sm:text-5xl lg:text-6xl">
                      {study.title}
                    </h3>
                    <p className="mt-4 font-serif text-xl italic text-[#D2BE9E]">
                      {study.subtitle}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-[#C1C6CE] sm:text-base">
                      {study.introduction}
                    </p>

                    <div className="mt-7 border-t border-[#F3EFE6]/12 pt-5 font-mono text-[10px] leading-relaxed tracking-[0.15em] text-[#8D8D96]">
                      <p>
                        <span className="text-[#D2BE9E]">MATERIALS: </span>
                        {study.materialSpec}
                      </p>
                      <p className="mt-1.5">
                        <span className="text-[#D2BE9E]">OPTICS: </span>
                        {study.opticalSpec}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onSelectStudy(study)}
                      data-cursor="VIEW PROJECT"
                      className="inline-flex items-center gap-2.5 border border-[#D2BE9E] bg-[#141419] px-5 py-3 font-mono text-[10.5px] tracking-[0.2em] text-[#F3EFE6] transition-all hover:bg-[#D2BE9E] hover:text-[#0A0A0D]"
                    >
                      <span>OPEN PROJECT DETAIL</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
