"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ArchiveStudy } from "@/data/universe";

interface ArchiveStudyModalProps {
  study: ArchiveStudy | null;
  onClose: () => void;
  onCommissionDiscipline: (discipline: string) => void;
}

export function ArchiveStudyModal({
  study,
  onClose,
  onCommissionDiscipline,
}: ArchiveStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070A]/88 p-3 backdrop-blur-lg sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#D2BE9E]/25 bg-[#111116] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#D2BE9E]/18 bg-[#111116]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em]">
            <span className="text-[#D2BE9E]">{study.code}</span>
            <span className="border border-[#594058] bg-[#1B1019] px-2.5 py-0.5 text-[#F3EFE6]">
              {study.classification}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F3EFE6]/20 text-[#F3EFE6] transition-colors hover:border-[#D2BE9E] hover:text-[#D2BE9E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[280px] bg-[#0A0A0D] sm:min-h-[380px] lg:col-span-6 lg:min-h-[540px]">
            <Image
              src={study.image}
              alt={study.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]">
                {study.categories.join(" · ")}
              </p>
              <h2
                id="archive-modal-title"
                className="mt-3 font-serif text-3xl text-[#F3EFE6] sm:text-4xl"
              >
                {study.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D2BE9E]">
                {study.subtitle}
              </p>

              <div className="mt-7 space-y-4 border-t border-[#F3EFE6]/10 pt-6 text-sm leading-relaxed text-[#C1C6CE]">
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                    01 / INTRODUCTION &amp; CHALLENGE
                  </h3>
                  <p className="mt-1.5">{study.introduction}</p>
                  <p className="mt-1.5 text-[#8D8D96]">{study.creativeChallenge}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                    02 / VISUAL CONCEPT &amp; ART DIRECTION
                  </h3>
                  <p className="mt-1.5">{study.visualConcept}</p>
                  <p className="mt-1.5 text-[#8D8D96]">{study.artDirection}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D2BE9E]">
                    03 / PRODUCTION &amp; OUTPUT
                  </h3>
                  <p className="mt-1.5">{study.productionBreakdown}</p>
                  <p className="mt-1.5 text-[#8D8D96]">{study.finalOutput}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2 border border-[#D2BE9E]/18 bg-[#16161C] p-4 font-mono text-[10px] tracking-[0.16em]">
                <div>
                  <span className="text-[#8D8D96]">MATERIALS: </span>
                  <span className="text-[#F3EFE6]">{study.materialSpec}</span>
                </div>
                <div>
                  <span className="text-[#8D8D96]">OPTICS: </span>
                  <span className="text-[#D2BE9E]">{study.opticalSpec}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D2BE9E]/16 pt-6">
              <Link
                href={`/archive/${study.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#C1C6CE] transition-colors hover:text-[#D2BE9E]"
              >
                <span>FULL CASE STUDY PAGE</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCommissionDiscipline(study.primaryDiscipline);
                }}
                className="border border-[#D2BE9E] bg-[#D2BE9E] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#0A0A0D] transition-colors hover:bg-[#F3EFE6]"
              >
                DISCUSS SIMILAR DIRECTION
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
