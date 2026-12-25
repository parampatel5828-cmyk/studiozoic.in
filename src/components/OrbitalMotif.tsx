"use client";

interface OrbitalDividerProps {
  coordinate: string;
  label?: string;
}

/**
 * Architectural spatial datum divider uniting sections with
 * precision coordinate markings and hairline trajectories.
 */
export function OrbitalDivider({ coordinate, label }: OrbitalDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative flex w-full items-center justify-between py-4"
    >
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D2BE9E]/35 to-[#D2BE9E]/15" />

      <div className="mx-4 flex items-center gap-3">
        <span className="h-2 w-2 rotate-45 border border-[#D2BE9E]/80 bg-[#2B1928]" />
        <span className="font-mono text-[9.5px] tracking-[0.26em] text-[#D2BE9E]/85">
          {coordinate}
        </span>
        {label && (
          <span className="hidden font-mono text-[9.5px] tracking-[0.22em] text-[#8D8D96] sm:inline">
            {"//"} {label}
          </span>
        )}
        <span className="h-2 w-2 rotate-45 border border-[#C1C6CE]/50" />
      </div>

      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D2BE9E]/35 to-[#D2BE9E]/15" />
    </div>
  );
}

/**
 * Interlocking folded architectural planes & portal aperture graphic
 * (strictly angular folded geometry, zero circular rings).
 */
export function FoldFrameGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect
        x="34"
        y="34"
        width="252"
        height="252"
        stroke="#D2BE9E"
        strokeOpacity="0.22"
        strokeWidth="0.75"
      />
      <polygon
        points="68,34 286,96 252,286 34,224"
        stroke="#C1C6CE"
        strokeOpacity="0.26"
        strokeWidth="0.85"
      />
      <polygon
        points="102,52 268,144 218,268 52,176"
        stroke="#D2BE9E"
        strokeOpacity="0.35"
        strokeWidth="0.85"
      />
      <rect
        x="114"
        y="86"
        width="92"
        height="148"
        stroke="#594058"
        strokeOpacity="0.75"
        strokeWidth="1"
      />
      <line x1="34" y1="34" x2="286" y2="286" stroke="#D2BE9E" strokeOpacity="0.16" strokeWidth="0.6" />
      <line x1="286" y1="34" x2="34" y2="286" stroke="#D2BE9E" strokeOpacity="0.16" strokeWidth="0.6" />
    </svg>
  );
}

/**
 * Precision measurement scale markings for architectural framing.
 */
export function MeasurementScale({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  const stroke = dark ? "bg-[#0A0A0D]/30" : "bg-[#D2BE9E]/35";
  const text = dark ? "text-[#0A0A0D]/60" : "text-[#D2BE9E]/65";
  return (
    <div aria-hidden="true" className="flex items-center gap-2">
      <div className="flex items-end gap-1.5">
        <span className={`h-3 w-[1px] ${stroke}`} />
        <span className={`h-1.5 w-[1px] ${stroke}`} />
        <span className={`h-2 w-[1px] ${stroke}`} />
        <span className={`h-1.5 w-[1px] ${stroke}`} />
        <span className={`h-3 w-[1px] ${stroke}`} />
      </div>
      <span className={`font-mono text-[8.5px] tracking-[0.26em] ${text}`}>
        {label}
      </span>
    </div>
  );
}

/**
 * Architectural corner reticle brackets around exhibition frames.
 */
export function ArchitecturalBrackets({
  tone = "champagne",
}: {
  tone?: "champagne" | "obsidian";
}) {
  const borderCol =
    tone === "obsidian" ? "border-[#0A0A0D]/45" : "border-[#D2BE9E]/45";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={`absolute left-0 top-0 h-4 w-4 border-l border-t ${borderCol}`} />
      <span className={`absolute right-0 top-0 h-4 w-4 border-r border-t ${borderCol}`} />
      <span className={`absolute bottom-0 left-0 h-4 w-4 border-b border-l ${borderCol}`} />
      <span className={`absolute bottom-0 right-0 h-4 w-4 border-b border-r ${borderCol}`} />
    </div>
  );
}
