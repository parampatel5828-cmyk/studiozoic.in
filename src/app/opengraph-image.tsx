import { ImageResponse } from "next/og";

export const alt = "STUDIOZOIC — Creator's Universe | Independent AI Creative Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0D",
          backgroundImage:
            "radial-gradient(circle at 78% 28%, rgba(43, 25, 40, 0.72), transparent 55%)",
          color: "#F3EFE6",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(210,190,158,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            letterSpacing: "0.26em",
            color: "#D2BE9E",
          }}
        >
          <span>CREATOR&apos;S UNIVERSE</span>
          <span style={{ color: "#9E9990" }}>THE INFINITE FOLD</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 500,
              lineHeight: 0.94,
              letterSpacing: "0.16em",
              color: "#F3EFE6",
            }}
          >
            STUDIOZOIC
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 400,
              letterSpacing: "0.02em",
              color: "#C1C6CE",
            }}
          >
            AN ENTIRE UNIVERSE. BUILT FROM IMAGINATION.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(210,190,158,0.22)",
            paddingTop: 24,
            fontSize: 15,
            letterSpacing: "0.2em",
            color: "#9E9990",
          }}
        >
          <span>THE CREATOR · THE UNIVERSE · THE STUDIO</span>
          <span style={{ color: "#D2BE9E" }}>STUDIOZOIC.IN</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
