import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ARCHIVE_STUDIES } from "@/data/universe";

export function generateStaticParams() {
  return ARCHIVE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const study = ARCHIVE_STUDIES.find((s) => s.slug === slug);
  if (!study) {
    return { title: "Study Not Found" };
  }
  return {
    title: `${study.title} — ${study.classification}`,
    description: study.subtitle,
  };
}

export default async function ArchiveStudyPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const studyIndex = ARCHIVE_STUDIES.findIndex((s) => s.slug === slug);
  if (studyIndex === -1) notFound();

  const study = ARCHIVE_STUDIES[studyIndex];
  const nextStudy =
    ARCHIVE_STUDIES[(studyIndex + 1) % ARCHIVE_STUDIES.length];
  const relatedStudies = ARCHIVE_STUDIES.filter(
    (s) => s.slug !== study.slug
  ).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#0A0A0D] text-[#F3EFE6]">
      <header className="border-b border-[#D2BE9E]/18 bg-[#0A0A0D]/90 px-5 py-5 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link
            href="/#archive"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#C1C6CE] transition-colors hover:text-[#D2BE9E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>RETURN TO ARCHIVE</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium tracking-[0.28em] text-[#F3EFE6] transition-colors hover:text-[#D2BE9E]"
          >
            {siteConfig.name}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em]">
          <span className="text-[#D2BE9E]">{study.code}</span>
          <span className="border border-[#594058] bg-[#1B1019] px-2.5 py-0.5 text-[#F3EFE6]">
            {study.classification}
          </span>
          <span className="text-[#8D8D96]">{study.categories.join(" · ")}</span>
        </div>

        <h1 className="mt-5 font-serif text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.98] text-[#F3EFE6]">
          {study.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#D2BE9E]">
          {study.subtitle}
        </p>

        {/* Hero Plate */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D2BE9E]/22 bg-[#141419]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="mt-6 border border-[#D2BE9E]/20 bg-[#141419] p-5 font-mono text-[10.5px] leading-relaxed tracking-[0.16em]">
              <p>
                <span className="text-[#8D8D96]">MATERIALS: </span>
                <span className="text-[#F3EFE6]">{study.materialSpec}</span>
              </p>
              <p className="mt-2">
                <span className="text-[#8D8D96]">OPTICS: </span>
                <span className="text-[#D2BE9E]">{study.opticalSpec}</span>
              </p>
            </div>
          </div>

          {/* Structured 6-Part Breakdown */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                01 / PROJECT INTRODUCTION
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.introduction}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                02 / CREATIVE CHALLENGE
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.creativeChallenge}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                03 / VISUAL CONCEPT
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.visualConcept}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                04 / ART DIRECTION
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.artDirection}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                05 / PRODUCTION BREAKDOWN
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.productionBreakdown}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                06 / FINAL OUTPUT
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#C1C6CE]">
                {study.finalOutput}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.deliverables.map((output) => (
                  <span
                    key={output}
                    className="border border-[#F3EFE6]/16 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#F3EFE6]"
                  >
                    {output}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#D2BE9E]/18 pt-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 border border-[#D2BE9E] bg-[#D2BE9E] px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#0A0A0D] transition-colors hover:bg-[#F3EFE6]"
              >
                <span>START A SIMILAR UNIVERSE</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 07 / Related Experiments */}
        <section className="mt-20 border-t border-[#F3EFE6]/12 pt-12">
          <p className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
            07 / RELATED EXPERIMENTS
          </p>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {relatedStudies.map((rel) => (
              <Link
                key={rel.slug}
                href={`/archive/${rel.slug}`}
                className="group border border-[#D2BE9E]/18 bg-[#141419] p-5 transition-colors hover:border-[#D2BE9E]/55"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]">
                  <span>{rel.code}</span>
                  <span>{rel.classification}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-[#F3EFE6] group-hover:text-[#D2BE9E]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm text-[#C1C6CE]">{rel.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 08 / Next Project Navigation */}
        <div className="mt-16 border-t border-[#F3EFE6]/12 pt-10">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#8D8D96]">
            08 / NEXT CONCEPT STUDY
          </p>
          <Link
            href={`/archive/${nextStudy.slug}`}
            className="mt-3 inline-flex items-baseline gap-4 font-serif text-3xl text-[#F3EFE6] transition-colors hover:text-[#D2BE9E] sm:text-5xl"
          >
            <span>{nextStudy.title}</span>
            <ArrowUpRight className="h-6 w-6 text-[#D2BE9E]" />
          </Link>
        </div>
      </main>
    </div>
  );
}
