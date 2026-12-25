"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  GALLERY_TERRITORIES,
  type ArchiveCategory,
  type PortalForm,
} from "@/data/universe";
import {
  ArchitecturalBrackets,
  MeasurementScale,
  OrbitalDivider,
} from "@/components/OrbitalMotif";

interface InfiniteGallerySectionProps {
  onEnterTerritoryArchive: (category: ArchiveCategory) => void;
}

function portalFrameClass(form: PortalForm): string {
  switch (form) {
    case "concentric":
      return "aspect-[4/3] border-2";
    case "elliptical":
      return "aspect-[4/3] skew-x-1";
    case "asymmetric":
      return "rounded-tl-[130px] rounded-br-[60px] aspect-[4/3]";
    case "corridor":
      return "rounded-t-[140px] aspect-[4/3]";
    case "fractured":
      return "rounded-tr-[110px] rounded-bl-[110px] aspect-[4/3]";
    default:
      return "aspect-[4/3]";
  }
}

function territoryGlow(id: string): string {
  switch (id) {
    case "ai-visions":
      return "radial-gradient(circle at 65% 40%, rgba(108, 59, 91, 0.28), transparent 65%)";
    case "motion-worlds":
      return "radial-gradient(circle at 65% 40%, rgba(78, 96, 80, 0.22), transparent 65%)";
    case "digital-experiments":
      return "radial-gradient(circle at 65% 40%, rgba(89, 64, 88, 0.30), transparent 65%)";
    default:
      return "radial-gradient(circle at 65% 40%, rgba(210, 190, 158, 0.16), transparent 65%)";
  }
}

export function InfiniteGallerySection({
  onEnterTerritoryArchive,
}: InfiniteGallerySectionProps) {
  const [activeId, setActiveId] = useState<string>(GALLERY_TERRITORIES[0].id);

  const activeTerritory =
    GALLERY_TERRITORIES.find((t) => t.id === activeId) ??
    GALLERY_TERRITORIES[0];

  const activeIdx = String(
    GALLERY_TERRITORIES.findIndex((t) => t.id === activeId) + 1
  ).padStart(2, "0");

  return (
    <section
      id="universe"
      aria-label="The Infinite Gallery"
      style={{ backgroundImage: territoryGlow(activeTerritory.id) }}
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/20 bg-[#0A0A0D]/95 px-5 py-24 transition-all duration-700 sm:px-8 sm:py-32 lg:px-12 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="vertical-label pointer-events-none absolute left-4 top-48 hidden font-mono text-[9.5px] tracking-[0.32em] text-[#D2BE9E]/45 xl:block"
      >
        MAKE THE IMPOSSIBLE LOOK REAL // 96°
      </div>

      <div className="mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-96°" label="THE INFINITE GALLERY" />

        <div className="mt-10 grid grid-cols-1 items-end gap-8 border-b border-[#F3EFE6]/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#D2BE9E]">
              03 {"//"} THE INFINITE GALLERY — MAKE THE IMPOSSIBLE LOOK REAL.
            </p>
            <h2
              data-reveal="universe-gallery"
              className="mt-4 font-[family-name:var(--font-anton)] text-[clamp(2.8rem,6.2vw,5.8rem)] uppercase leading-[0.9] text-[#F3EFE6]"
            >
              SIX PORTALS.{" "}
              <span className="font-serif font-normal italic lowercase text-[#D2BE9E]">
                one creative dimension.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end lg:pl-6">
            <MeasurementScale label="EXHIBITION SECTORS 01–06" />
            <p className="text-base leading-relaxed text-[#C1C6CE] lg:text-right">
              Each territory commands its own lighting profile, portal geometry,
              and exhibition study.
            </p>
          </div>
        </div>

        <div className="relative mt-14 grid grid-cols-1 items-center gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="divide-y divide-[#F3EFE6]/12 border-y border-[#F3EFE6]/12 lg:col-span-5">
            {GALLERY_TERRITORIES.map((territory) => {
              const active = territory.id === activeId;
              return (
                <button
                  key={territory.id}
                  type="button"
                  onClick={() => setActiveId(territory.id)}
                  onMouseEnter={() => setActiveId(territory.id)}
                  data-cursor="OPEN"
                  aria-pressed={active}
                  className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-all ${
                    active ? "pl-3 text-[#F3EFE6]" : "text-[#8D8D96] hover:pl-2"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em]">
                      <span className={active ? "text-[#D2BE9E]" : "text-[#6D6860]"}>
                        {territory.index}
                      </span>
                      <span className="text-[#594058]">{"//"}</span>
                      <span className="text-[#8D8D96]">{territory.coordinate}</span>
                    </div>
                    <h3
                      className={`mt-1.5 font-[family-name:var(--font-anton)] text-2xl tracking-wide transition-colors sm:text-3xl ${
                        active
                          ? "text-[#F3EFE6]"
                          : "text-[#C1C6CE] group-hover:text-[#F3EFE6]"
                      }`}
                    >
                      {territory.title}
                    </h3>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all ${
                      active
                        ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                        : "border-[#F3EFE6]/16 text-[#6D6860] group-hover:border-[#D2BE9E]"
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              data-parallax="28"
              className="pointer-events-none absolute -right-4 -top-12 z-20 select-none font-[family-name:var(--font-anton)] text-[7rem] leading-none text-[#D2BE9E]/18 sm:text-[9.5rem]"
            >
              {activeIdx}
            </div>

            <div className="graphite-chamber relative overflow-hidden p-6 sm:p-9">
              <ArchitecturalBrackets />

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em]">
                <span className="text-[#D2BE9E]">
                  PORTAL // {activeTerritory.portalForm.toUpperCase()}
                </span>
                <span className="text-[#8D8D96]">
                  {activeTerritory.lightingProfile.toUpperCase()}
                </span>
              </div>

              <div
                data-clip-reveal="gallery"
                className={`relative mx-auto w-full overflow-hidden border border-[#D2BE9E]/35 bg-[#0A0A0D] transition-all duration-700 ${portalFrameClass(
                  activeTerritory.portalForm
                )}`}
              >
                <Image
                  src={activeTerritory.image}
                  alt={activeTerritory.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/20 to-[#2B1928]/35" />

                <div className="absolute bottom-6 left-6 right-6 text-center sm:text-left">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
                    {activeTerritory.coordinate}
                  </p>
                  <h4 className="mt-1 font-serif text-3xl text-[#F3EFE6] sm:text-4xl">
                    {activeTerritory.title}
                  </h4>
                </div>
              </div>

              <div className="mt-7 flex flex-col justify-between gap-5 border-t border-[#F3EFE6]/12 pt-6 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <p className="text-sm leading-relaxed text-[#C1C6CE] sm:text-base">
                    {activeTerritory.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.16em]">
                    <span className="text-[#8D8D96]">
                      CUE: {activeTerritory.visualCue}
                    </span>
                    <Link
                      href={`/archive/${activeTerritory.previewSlug}`}
                      className="inline-flex items-center gap-1 text-[#D2BE9E] hover:underline"
                    >
                      <span>PREVIEW STUDY</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onEnterTerritoryArchive(activeTerritory.targetCategory)
                  }
                  data-cursor="VIEW PROJECT"
                  className="inline-flex shrink-0 items-center gap-2.5 border border-[#D2BE9E] bg-[#D2BE9E] px-5 py-2.5 font-mono text-[10.5px] font-medium tracking-[0.2em] text-[#0A0A0D] transition-colors hover:bg-[#F3EFE6]"
                >
                  <span>ENTER TERRITORY</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
