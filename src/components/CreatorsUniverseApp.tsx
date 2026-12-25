"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { InfiniteFoldState } from "@/engine/world/InfiniteFold";
import {
  INQUIRY_SERVICE_OPTIONS,
  type ArchiveCategory,
  type ArchiveStudy,
} from "@/data/universe";
import { useCanRender3D } from "@/lib/webgl";
import { UniverseNavbar } from "./UniverseNavbar";
import { ReticleCursor } from "./ReticleCursor";
import { GenesisChamberSection } from "./sections/GenesisChamberSection";
import { OriginChamberSection } from "./sections/OriginChamberSection";
import { InfiniteGallerySection } from "./sections/InfiniteGallerySection";
import { ArchiveSection } from "./sections/ArchiveSection";
import { CreativeLaboratorySection } from "./sections/CreativeLaboratorySection";
import { StudioCapabilitiesSection } from "./sections/StudioCapabilitiesSection";
import { CreatorTransmissionsSection } from "./sections/CreatorTransmissionsSection";
import { ConvergenceSection } from "./sections/ConvergenceSection";
import { ArchiveStudyModal } from "./ArchiveStudyModal";

const WorldManager = dynamic(
  () =>
    import("@/engine/world/WorldManager").then((mod) => ({
      default: mod.WorldManager,
    })),
  { ssr: false }
);

export function CreatorsUniverseApp() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { checked, supported, reducedMotion, isMobile } = useCanRender3D();
  const [webglFailed, setWebglFailed] = useState(false);

  const [foldState, setFoldState] = useState<InfiniteFoldState>("monolith");
  const [skipIntro, setSkipIntro] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("origin");
  const [archiveCategory, setArchiveCategory] = useState<
    "ALL STUDIES" | ArchiveCategory
  >("ALL STUDIES");
  const [selectedStudy, setSelectedStudy] = useState<ArchiveStudy | null>(null);
  const [selectedService, setSelectedService] = useState<string>(
    INQUIRY_SERVICE_OPTIONS[0]
  );

  const canRunLiveWebGL =
    checked && supported && !reducedMotion && !isMobile && !webglFailed;
  const showMobileFallback = !canRunLiveWebGL;

  useEffect(() => {
    const ids = [
      "origin",
      "creator",
      "universe",
      "archive",
      "lab",
      "studio",
      "notes",
      "contact",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === "lab" ? "studio" : id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal='origin']", {
        y: 26,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const groups = [
        "creator",
        "universe-gallery",
        "archive",
        "lab",
        "studio",
        "notes",
        "contact",
      ];
      for (const group of groups) {
        const targets = gsap.utils.toArray<HTMLElement>(
          `[data-reveal='${group}']`
        );
        for (const target of targets) {
          gsap.from(target, {
            y: 34,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: target,
              start: "top 86%",
              once: true,
            },
          });
        }
      }

      const clipPlates = gsap.utils.toArray<HTMLElement>("[data-clip-reveal]");
      for (const plate of clipPlates) {
        gsap.from(plate, {
          clipPath: "inset(14% 0% 0% 0%)",
          opacity: 0.35,
          duration: 1.05,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
          scrollTrigger: {
            trigger: plate,
            start: "top 88%",
            once: true,
          },
        });
      }

      const parallaxNodes = gsap.utils.toArray<HTMLElement>("[data-parallax]");
      for (const node of parallaxNodes) {
        const speed = Number(node.getAttribute("data-parallax") ?? "36");
        gsap.to(node, {
          y: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleEnterTerritoryArchive = (category: ArchiveCategory) => {
    setArchiveCategory(category);
    const el = document.getElementById("archive");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const handleCommissionService = (serviceTitle: string) => {
    const matched = INQUIRY_SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === serviceTitle.toLowerCase()
    );
    if (matched) setSelectedService(matched);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <div
      ref={rootRef}
      className="universe-atmosphere relative min-h-screen bg-[#0A0A0D] text-[#F3EFE6]"
    >
      <div
        aria-hidden="true"
        className="universe-grain pointer-events-none fixed inset-0 z-[1] opacity-60"
      />

      {canRunLiveWebGL && (
        <WorldManager
          foldState={foldState}
          skipIntro={skipIntro || reducedMotion}
          onWebGLUnavailable={() => setWebglFailed(true)}
        />
      )}

      <ReticleCursor />

      <UniverseNavbar activeSection={activeSection} />

      <main>
        <GenesisChamberSection
          foldState={foldState}
          onFoldStateChange={setFoldState}
          skipIntro={skipIntro}
          onSkipIntro={() => setSkipIntro(true)}
          showMobileFallback={showMobileFallback}
        />

        <OriginChamberSection />

        <InfiniteGallerySection
          onEnterTerritoryArchive={handleEnterTerritoryArchive}
        />

        <ArchiveSection
          selectedCategory={archiveCategory}
          onSelectCategory={setArchiveCategory}
          onSelectStudy={setSelectedStudy}
        />

        <CreativeLaboratorySection />

        <StudioCapabilitiesSection
          onCommissionCapability={handleCommissionService}
        />

        <CreatorTransmissionsSection />

        <ConvergenceSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          showMobileFallback={showMobileFallback}
          foldState={foldState}
        />
      </main>

      <ArchiveStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onCommissionDiscipline={handleCommissionService}
      />
    </div>
  );
}
