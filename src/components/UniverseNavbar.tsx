"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

interface UniverseNavbarProps {
  activeSection?: string;
}

export function UniverseNavbar({
  activeSection = "origin",
}: UniverseNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const activeNav =
    siteConfig.nav.find((n) => n.id === activeSection) ?? siteConfig.nav[0];

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#D2BE9E]/16 bg-[#0A0A0D]/86 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          {/* Pure text-only wordmark */}
          <Link
            href="/#origin"
            data-cursor="ORIGIN"
            className="text-sm font-medium tracking-[0.28em] text-[#F3EFE6] transition-colors hover:text-[#D2BE9E] sm:text-base"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop 7-Item Orbital Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            <span className="mr-1 hidden items-center gap-2 border border-[#D2BE9E]/25 bg-[#141419]/80 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.2em] text-[#D2BE9E] xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D2BE9E]" />
              <span>{activeNav.coordinate}</span>
            </span>

            {siteConfig.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  data-cursor="NAVIGATE"
                  className={`group inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#D2BE9E]"
                      : "text-[#8D8D96] hover:text-[#F3EFE6]"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full transition-colors ${
                      isActive
                        ? "bg-[#D2BE9E]"
                        : "bg-[#594058]/70 group-hover:bg-[#D2BE9E]/70"
                    }`}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-universe-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D2BE9E]/25 bg-[#141419]/85 text-[#F3EFE6] transition-colors hover:border-[#D2BE9E] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-universe-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0A0A0D]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#D2BE9E]/15 pb-5">
            <span className="text-sm font-medium tracking-[0.28em] text-[#F3EFE6]">
              {siteConfig.name}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#D2BE9E]/30 text-[#F3EFE6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 py-6">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline justify-between border-b border-[#F3EFE6]/8 pb-3.5"
              >
                <span className="font-serif text-2xl text-[#F3EFE6] transition-colors group-hover:text-[#D2BE9E] sm:text-3xl">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]/80">
                  {item.index} {"//"} {item.coordinate}
                </span>
              </Link>
            ))}
          </nav>

          <div className="space-y-2 border-t border-[#D2BE9E]/15 pt-5 font-mono text-[11px] tracking-[0.16em] text-[#8D8D96]">
            <p className="text-[#D2BE9E]">{siteConfig.concept}</p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="block text-[#F3EFE6]"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
