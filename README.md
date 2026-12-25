# STUDIOZOIC — The Cosmic Atelier

An independent AI-powered creative studio website built with Next.js, React, Three.js, GSAP, and Tailwind CSS.

## Creative Architecture

- **Concept**: *The Cosmic Atelier* — Void Graphite (`#0B0B0D`), Warm Ash (`#19181D`), Champagne Titanium (`#CBB799`), Brushed Silver (`#B8BCC2`), Soft Ivory (`#F2EDE4`), Muted Wine (`#7C3443`), and Mineral Moss (`#4E6050`).
- **Signature 3D Experience**: *The Origin Engine* — procedural Three.js architectural sculpture with dynamic studio PMREM reflections, interactive mechanical modes (`EQUILIBRIUM` / `APERTURE` / `AXIS`), and scroll-driven spatial choreography (`src/engine/`).
- **Mobile & Reduced-Motion Adaptation**: Dedicated architectural depth composition (`OriginArchitecturalPlate`) ensuring clean visual authority without heavy GPU strain on mobile viewports.

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure email transport credentials for `/api/contact`.

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```
