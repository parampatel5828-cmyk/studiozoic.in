"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  CONVERGENCE_COPY,
  INQUIRY_SERVICE_OPTIONS,
  INQUIRY_TIMELINE_OPTIONS,
} from "@/data/universe";
import type { InfiniteFoldState } from "@/engine/world/InfiniteFold";
import {
  validateContactPayload,
  type ContactValidationErrors,
} from "@/lib/validation";
import { InfiniteFoldMobile } from "@/components/InfiniteFoldMobile";
import {
  ArchitecturalBrackets,
  MeasurementScale,
  OrbitalDivider,
} from "@/components/OrbitalMotif";

interface ConvergenceSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
  showMobileFallback: boolean;
  foldState: InfiniteFoldState;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; mailtoHref: string }
  | { status: "error"; message: string };

export function ConvergenceSection({
  selectedService,
  onSelectService,
  showMobileFallback,
  foldState,
}: ConvergenceSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState<string>(INQUIRY_TIMELINE_OPTIONS[1]);
  const [requirements, setRequirements] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  function buildMailtoFallback(): string {
    const subject = encodeURIComponent(
      `[STUDIOZOIC CONVERGENCE] ${company || "Project Inquiry"} — ${selectedService}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Brand / Studio: ${company}`,
        `Capability: ${selectedService}`,
        `Timeline: ${budget}`,
        "",
        "Project Idea:",
        requirements,
      ].join("\n")
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState({ status: "idle" });

    const payload = {
      name,
      email,
      company,
      service: selectedService,
      budget,
      requirements,
      website,
    };

    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }
    setFieldErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: ContactValidationErrors;
      };

      if (response.ok && json.ok) {
        setSubmitState({
          status: "success",
          message:
            json.message ||
            "Your brief has been transmitted to Studiozoic. We will reply directly.",
        });
        setName("");
        setEmail("");
        setCompany("");
        setRequirements("");
        return;
      }

      if (response.status === 422 && json.errors) {
        setFieldErrors(json.errors);
        setSubmitState({
          status: "error",
          message:
            json.message || "Please review the highlighted fields below.",
        });
        return;
      }

      if (
        response.status === 503 ||
        json.code === "TRANSPORT_UNCONFIGURED"
      ) {
        setSubmitState({
          status: "unconfigured",
          message:
            json.message ||
            "Server email transport is not configured in this environment yet. Dispatch directly via your mail client below.",
          mailtoHref: buildMailtoFallback(),
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          json.message ||
          "Unable to send your brief right now. Please email us directly below.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error encountered while sending. Please email us directly below.",
      });
    }
  }

  return (
    <section
      id="contact"
      aria-label="The Convergence"
      className="relative z-10 overflow-hidden border-t border-[#D2BE9E]/24 bg-gradient-to-b from-[#0A0A0D]/32 via-[#121017]/72 to-[#070709] px-5 pb-12 pt-24 sm:px-8 sm:pt-32 lg:px-12 lg:pt-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <OrbitalDivider coordinate="ORB-330°" label="THE CONVERGENCE" />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.24em] text-[#D2BE9E]">
                {CONVERGENCE_COPY.eyebrow} — BREAK THE EXPECTED.
              </p>
              <h2
                data-reveal="contact"
                className="mt-5 font-[family-name:var(--font-anton)] text-[clamp(2.8rem,5.5vw,5.2rem)] uppercase leading-[0.9] text-[#F3EFE6]"
              >
                {CONVERGENCE_COPY.headlineTop}{" "}
                <span className="font-serif font-normal italic lowercase text-[#D2BE9E]">
                  {CONVERGENCE_COPY.headlineBottom}
                </span>
              </h2>
              <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-[#C1C6CE]">
                {CONVERGENCE_COPY.statement}
              </p>
            </div>

            {showMobileFallback && (
              <div className="mt-10">
                <InfiniteFoldMobile foldState={foldState} variant="portal" />
              </div>
            )}

            <div className="mt-10 space-y-4 border-t border-[#D2BE9E]/20 pt-8">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#8D8D96]">
                CREATE SOMETHING UNFORGETTABLE.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  data-cursor="EMAIL"
                  className="inline-flex w-fit items-center gap-2.5 text-base text-[#F3EFE6] transition-colors hover:text-[#D2BE9E]"
                >
                  <Mail className="h-4 w-4 text-[#D2BE9E]" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="INSTAGRAM"
                  className="inline-flex w-fit items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#C1C6CE] transition-colors hover:text-[#D2BE9E]"
                >
                  <span>
                    INSTAGRAM {siteConfig.contact.instagramHandle.toUpperCase()}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="obsidian-glass relative p-6 sm:p-10 lg:p-12">
              <ArchitecturalBrackets />
              <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#D2BE9E]/18 pb-4">
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-[#D2BE9E]">
                  CONVERGENCE // START A PROJECT
                </span>
                <MeasurementScale label="ENQUIRY PORTAL" />
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website-field">Website</label>
                  <input
                    id="website-field"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full border border-[#F3EFE6]/16 bg-[#0A0A0D]/85 px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-[#5F5B54] focus:border-[#D2BE9E] focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#E59AA6]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      className="mt-2 w-full border border-[#F3EFE6]/16 bg-[#0A0A0D]/85 px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-[#5F5B54] focus:border-[#D2BE9E] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#E59AA6]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]"
                    >
                      BRAND OR STUDIO *
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand / Company"
                      className="mt-2 w-full border border-[#F3EFE6]/16 bg-[#0A0A0D]/85 px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-[#5F5B54] focus:border-[#D2BE9E] focus:outline-none"
                    />
                    {fieldErrors.company && (
                      <p className="mt-1.5 font-mono text-[10px] text-[#E59AA6]">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]"
                    >
                      TIMELINE HORIZON
                    </label>
                    <select
                      id="contact-timeline"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-2 w-full border border-[#F3EFE6]/16 bg-[#0A0A0D] px-4 py-3 text-sm text-[#F3EFE6] focus:border-[#D2BE9E] focus:outline-none"
                    >
                      {INQUIRY_TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]">
                    CAPABILITY FOCUS *
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {INQUIRY_SERVICE_OPTIONS.map((option) => {
                      const active = selectedService === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => onSelectService(option)}
                          className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                            active
                              ? "border-[#D2BE9E] bg-[#D2BE9E] text-[#0A0A0D]"
                              : "border-[#F3EFE6]/16 bg-[#0A0A0D]/70 text-[#C1C6CE] hover:border-[#D2BE9E]/55"
                          }`}
                        >
                          {option.toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.service && (
                    <p className="mt-1.5 font-mono text-[10px] text-[#E59AA6]">
                      {fieldErrors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-requirements"
                    className="block font-mono text-[10px] tracking-[0.2em] text-[#8D8D96]"
                  >
                    TELL US ABOUT YOUR IDEA *
                  </label>
                  <textarea
                    id="contact-requirements"
                    name="requirements"
                    required
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Share your product, campaign vision, or what you want to bring into another dimension..."
                    className="mt-2 w-full resize-y border border-[#F3EFE6]/16 bg-[#0A0A0D]/85 px-4 py-3 text-sm text-[#F3EFE6] placeholder:text-[#5F5B54] focus:border-[#D2BE9E] focus:outline-none"
                  />
                  {fieldErrors.requirements && (
                    <p className="mt-1.5 font-mono text-[10px] text-[#E59AA6]">
                      {fieldErrors.requirements}
                    </p>
                  )}
                </div>

                {submitState.status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-[#4E6050] bg-[#131914] p-4 text-sm text-[#D6E5D7]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9EB5A0]" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                {submitState.status === "unconfigured" && (
                  <div
                    role="status"
                    className="space-y-3 border border-[#D2BE9E]/40 bg-[#181613] p-4 text-sm text-[#F3EFE6]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D2BE9E]" />
                      <span>{submitState.message}</span>
                    </div>
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-2 border border-[#D2BE9E] bg-[#D2BE9E] px-4 py-2 font-mono text-[10px] font-medium tracking-[0.2em] text-[#0A0A0D]"
                    >
                      <span>OPEN PRE-FILLED EMAIL TO STUDIOZOIC</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                {submitState.status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-[#594058] bg-[#1C1219] p-4 text-sm text-[#F0D5E4]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E59AA6]" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#8D8D96]">
                    DIRECT FOUNDER RESPONSE
                  </p>

                  <button
                    type="submit"
                    disabled={submitState.status === "submitting"}
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-3 border border-[#D2BE9E] bg-[#D2BE9E] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#0A0A0D] transition-all hover:bg-[#F3EFE6] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {submitState.status === "submitting"
                        ? "TRANSMITTING..."
                        : "TRANSMIT ENQUIRY"}
                    </span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <footer className="mt-24 border-t border-[#D2BE9E]/20 pt-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-4">
              <Link
                href="/#origin"
                className="text-lg font-medium tracking-[0.28em] text-[#F3EFE6] transition-colors hover:text-[#D2BE9E]"
              >
                {siteConfig.name}
              </Link>
              <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-[#D2BE9E]/80">
                {siteConfig.concept}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-5"
            >
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="font-mono text-[10px] tracking-[0.2em] text-[#8D8D96] transition-colors hover:text-[#F3EFE6]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8D8D96] md:col-span-3 md:items-end">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#F3EFE6] transition-colors hover:text-[#D2BE9E]"
              >
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#D2BE9E]"
              >
                INSTAGRAM {siteConfig.contact.instagramHandle.toUpperCase()}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F3EFE6]/8 pt-6 font-mono text-[10px] tracking-[0.2em] text-[#6D6860] sm:flex-row sm:items-center">
            <span>{siteConfig.copyright}</span>
            <span>{siteConfig.signature3D}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
