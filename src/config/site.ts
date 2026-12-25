export interface StudioFounder {
  readonly name: string;
  readonly role: string;
  readonly focus: string;
  readonly phone: string;
  readonly phoneHref: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly concept: string;
  readonly signature3D: string;
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly contact: {
    readonly email: string;
    readonly instagramUrl: string;
    readonly instagramHandle: string;
  };
  readonly founders: ReadonlyArray<StudioFounder>;
  readonly nav: ReadonlyArray<{
    readonly index: string;
    readonly id: string;
    readonly label: string;
    readonly coordinate: string;
    readonly href: string;
  }>;
  readonly copyright: string;
}

function cleanEnvValue(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

function resolveSiteUrl(): string {
  const explicit = cleanEnvValue(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProd = cleanEnvValue(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercelProd) return `https://${vercelProd}`;

  const vercelUrl = cleanEnvValue(process.env.VERCEL_URL);
  if (vercelUrl) return `https://${vercelUrl}`;

  return "https://studiozoic.in";
}

export const siteConfig: SiteConfig = {
  name: "STUDIOZOIC",
  concept: "CREATOR'S UNIVERSE // V2.0",
  signature3D: "THE INFINITE FOLD",
  title: "STUDIOZOIC — Creator's Universe | An Interactive Digital Universe",
  description:
    "An independent creative vision exploring the intersection of imagination, artificial intelligence, and visual storytelling.",
  url: resolveSiteUrl(),
  contact: {
    email:
      cleanEnvValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ??
      "studiozoic.in@gmail.com",
    instagramUrl:
      cleanEnvValue(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ??
      "https://www.instagram.com/studiozoic.in?knvt=MTlxdnA1Z2I0Yngxcw==",
    instagramHandle:
      cleanEnvValue(process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE) ??
      "@studiozoic.in",
  },
  founders: [
    {
      name: "Parveen",
      role: "Founder",
      focus: "Creative Vision & Conceptual Direction",
      phone: "+91 93262 54235",
      phoneHref: "tel:+919326254235",
    },
    {
      name: "Param",
      role: "Co-Founder",
      focus: "Spatial Architecture & Interactive Systems",
      phone: "+91 8849072388",
      phoneHref: "tel:+918849072388",
    },
  ],
  nav: [
    { index: "01", id: "origin", label: "ORIGIN", coordinate: "00°", href: "/#origin" },
    { index: "02", id: "creator", label: "CREATOR", coordinate: "42°", href: "/#creator" },
    { index: "03", id: "universe", label: "UNIVERSE", coordinate: "96°", href: "/#universe" },
    { index: "04", id: "archive", label: "ARCHIVE", coordinate: "148°", href: "/#archive" },
    { index: "05", id: "studio", label: "STUDIO", coordinate: "212°", href: "/#studio" },
    { index: "06", id: "notes", label: "NOTES", coordinate: "276°", href: "/#notes" },
    { index: "07", id: "contact", label: "CONTACT", coordinate: "330°", href: "/#contact" },
  ],
  copyright: "© 2026 STUDIOZOIC. ALL RIGHTS RESERVED.",
};
