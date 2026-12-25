import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CREATOR_TRANSMISSIONS } from "@/data/universe";

export function generateStaticParams() {
  return CREATOR_TRANSMISSIONS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const item = CREATOR_TRANSMISSIONS.find((t) => t.id === slug);
  if (!item) return { title: "Transmission Not Found" };
  return {
    title: `${item.title} — Creator's Transmissions`,
    description: item.excerpt,
  };
}

export default async function TransmissionDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const idx = CREATOR_TRANSMISSIONS.findIndex((t) => t.id === slug);
  if (idx === -1) notFound();

  const item = CREATOR_TRANSMISSIONS[idx];
  const nextItem =
    CREATOR_TRANSMISSIONS[(idx + 1) % CREATOR_TRANSMISSIONS.length];

  return (
    <div className="min-h-screen bg-[#0A0A0D] text-[#F3EFE6]">
      <header className="border-b border-[#D2BE9E]/18 bg-[#0A0A0D]/90 px-5 py-5 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link
            href="/#notes"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#C1C6CE] transition-colors hover:text-[#D2BE9E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>RETURN TO TRANSMISSIONS</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium tracking-[0.28em] text-[#F3EFE6] hover:text-[#D2BE9E]"
          >
            {siteConfig.name}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em]">
          <span className="text-[#D2BE9E]">{item.index}</span>
          <span className="border border-[#594058] bg-[#1B1019] px-2.5 py-0.5 text-[#F3EFE6]">
            {item.sampleLabel}
          </span>
          <span className="text-[#8D8D96]">
            {item.category.toUpperCase()} · {item.readingTime}
          </span>
        </div>

        <h1 className="mt-6 font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.04] text-[#F3EFE6]">
          {item.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#D2BE9E]">
          {item.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden border border-[#D2BE9E]/24 bg-[#141419]">
          <Image
            src={item.coverImage}
            alt={item.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-lg leading-relaxed text-[#C1C6CE]">
          {item.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 border-l-2 border-[#D2BE9E] bg-[#141419] p-6">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]">
            CREATOR THESIS
          </p>
          <p className="mt-2 font-serif text-2xl italic text-[#F3EFE6]">
            “{item.takeaway}”
          </p>
        </div>

        <div className="mt-16 border-t border-[#F3EFE6]/12 pt-10">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#8D8D96]">
            NEXT TRANSMISSION
          </p>
          <Link
            href={`/transmissions/${nextItem.id}`}
            className="mt-3 inline-flex items-baseline gap-3 font-serif text-2xl text-[#F3EFE6] hover:text-[#D2BE9E] sm:text-4xl"
          >
            <span>{nextItem.title}</span>
            <ArrowUpRight className="h-5 w-5 text-[#D2BE9E]" />
          </Link>
        </div>
      </main>
    </div>
  );
}
