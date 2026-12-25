export type ArchiveCategory =
  | "AI Advertising"
  | "3D CGI"
  | "Product Commercials"
  | "Creative Direction"
  | "Visual Experiments"
  | "Motion Design"
  | "Brand Campaigns";

export type PortalForm =
  | "concentric"
  | "asymmetric"
  | "layered"
  | "elliptical"
  | "fractured"
  | "corridor";

export interface ArchiveStudy {
  readonly slug: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly classification: "CONCEPT EXPERIMENT" | "SPECULATIVE STUDY";
  readonly categories: ReadonlyArray<ArchiveCategory>;
  readonly primaryDiscipline: ArchiveCategory;
  readonly image: string;
  readonly imageAlt: string;
  readonly layout: "panorama" | "asymmetric-left" | "asymmetric-right" | "corridor-wide" | "specimen";
  readonly materialSpec: string;
  readonly opticalSpec: string;
  readonly introduction: string;
  readonly creativeChallenge: string;
  readonly visualConcept: string;
  readonly artDirection: string;
  readonly productionBreakdown: string;
  readonly finalOutput: string;
  readonly deliverables: ReadonlyArray<string>;
}

export interface GalleryTerritory {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly portalForm: PortalForm;
  readonly coordinate: string;
  readonly lightingProfile: string;
  readonly description: string;
  readonly visualCue: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly previewSlug: string;
  readonly targetCategory: ArchiveCategory;
}

export interface LabStage {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly architecturalForm: string;
  readonly detail: string;
  readonly artifact: string;
}

export interface StudioCapability {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly whatItIs: string;
  readonly clientReceives: string;
  readonly whereUseful: string;
  readonly distinctiveApproach: string;
  readonly materialTag: string;
}

export interface CreatorTransmission {
  readonly id: string;
  readonly index: string;
  readonly category: string;
  readonly title: string;
  readonly sampleLabel: "SAMPLE TRANSMISSION // DRAFT ARCHITECTURE";
  readonly readingTime: string;
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly excerpt: string;
  readonly body: ReadonlyArray<string>;
  readonly takeaway: string;
}

export const GENESIS_COPY = {
  eyebrow: "SECTION 01 // THE GENESIS CHAMBER",
  headlineTop: "THERE IS A UNIVERSE",
  headlineBottom: "BEHIND EVERY IDEA.",
  statement:
    "An independent creative vision exploring the intersection of imagination, artificial intelligence, and visual storytelling.",
  microcopy:
    "CREATIVE INDEPENDENCE / DIGITAL EXPERIMENTATION / COMMERCIAL IMAGINATION",
  exploreLabel: "EXPLORE THE UNIVERSE",
} as const;

export const ORIGIN_CHAMBER_COPY = {
  eyebrow: "SECTION 02 // THE ORIGIN CHAMBER",
  headlineTop: "EVERY UNIVERSE",
  headlineBottom: "BEGINS WITH A MIND.",
  intro:
    "Studiozoic was created to build worlds that refuse to look like templates. Every visual law, architectural opening, and experimental study inside this space traces back to direct creator authorship—unfiltered through layers of conventional agency consensus.",
  contentAreas: [
    {
      label: "01 // WHO IS BEHIND STUDIOZOIC",
      text: "An independent founder-led creative studio guided directly by Parveen (Founder) and Param (Co-Founder)—combining creative direction, spatial thinking, and modern visual technology.",
    },
    {
      label: "02 // WHAT DRIVES THE VISION",
      text: "A fascination with impossible architecture, tactile physical materials, and the exact moment an abstract notion acquires gravity and presence.",
    },
    {
      label: "03 // APPROACH TO EXPERIMENTATION",
      text: "Every commission begins in the darkroom: testing refraction, lighting grammar, and structural contrast before committing to final production.",
    },
    {
      label: "04 // STUDIO PHILOSOPHY & PROCESS",
      text: "Technology should expand imagination rather than flatten taste. We build distinctive visual territories that give brands unmistakable authority.",
    },
  ] as const,
  principles: [
    {
      index: "01",
      title: "Curiosity before convention.",
      note: "Questioning every safe visual default before a frame is ever designed.",
    },
    {
      index: "02",
      title: "Imagination before limitations.",
      note: "Authoring the impossible shot first, then engineering how to build it.",
    },
    {
      index: "03",
      title: "Experimentation before repetition.",
      note: "Treating every project as a fresh spatial problem rather than a recycled template.",
    },
    {
      index: "04",
      title: "Originality before imitation.",
      note: "Rejecting averaged aesthetics in favor of sharp, recognizable authorship.",
    },
    {
      index: "05",
      title: "Execution beyond aesthetics.",
      note: "Ensuring surreal visual beauty translates into genuine commercial clarity.",
    },
  ] as const,
} as const;

export const GALLERY_TERRITORIES: ReadonlyArray<GalleryTerritory> = [
  {
    id: "cgi-worlds",
    index: "TERRITORY 01",
    title: "CGI WORLDS",
    portalForm: "concentric",
    coordinate: "ORB-18.4° // MONOLITH",
    lightingProfile: "Satin Silver & Obsidian Chiaroscuro",
    description:
      "Dimensional environments with sculptural product-inspired architecture, dramatic directional light, and monumental scale.",
    visualCue: "Precision horology bridges and brushed metal silhouettes",
    image: "/media/archive-calibre.jpg",
    imageAlt: "Macro mechanical bridges in brushed silver and champagne titanium",
    previewSlug: "calibre-zero",
    targetCategory: "3D CGI",
  },
  {
    id: "ai-visions",
    index: "TERRITORY 02",
    title: "AI VISIONS",
    portalForm: "asymmetric",
    coordinate: "ORB-52.0° // DARKROOM",
    lightingProfile: "Muted Plum & Smoked Obsidian Refraction",
    description:
      "Surreal yet disciplined visual worlds exploring generative optics locked to strict physical material laws.",
    visualCue: "Internal plum refraction inside obsidian glass monoliths",
    image: "/media/archive-vespers.jpg",
    imageAlt: "Obsidian smoked glass vessel with titanium cap in dark mineral oil",
    previewSlug: "vespers-in-titanium",
    targetCategory: "AI Advertising",
  },
  {
    id: "motion-worlds",
    index: "TERRITORY 03",
    title: "MOTION WORLDS",
    portalForm: "elliptical",
    coordinate: "ORB-94.2° // KINETICS",
    lightingProfile: "Champagne & Mineral Wet Slate",
    description:
      "Environments built around movement, viscosity, measured timing, and cinematic visual storytelling.",
    visualCue: "Suspended viscous serum ribbons over machined silver",
    image: "/media/archive-solitude.jpg",
    imageAlt: "Smoked crystal and serpentine stone beside machined silver serum trough",
    previewSlug: "mineral-solitude",
    targetCategory: "Motion Design",
  },
  {
    id: "campaign-universes",
    index: "TERRITORY 04",
    title: "CAMPAIGN UNIVERSES",
    portalForm: "corridor",
    coordinate: "ORB-136.8° // SANCTUARY",
    lightingProfile: "Hard Champagne Daylight Shaft",
    description:
      "Dedicated spatial worlds engineered for product launches and commercial campaigns that refuse to look ordinary.",
    visualCue: "Cantilevered acoustic monolith in a brutalist concrete hall",
    image: "/media/archive-nocturne.jpg",
    imageAlt: "Acoustic monolith in concrete corridor lit by diagonal champagne shaft",
    previewSlug: "nocturne-acoustic",
    targetCategory: "Brand Campaigns",
  },
  {
    id: "digital-experiments",
    index: "TERRITORY 05",
    title: "DIGITAL EXPERIMENTS",
    portalForm: "fractured",
    coordinate: "ORB-188.5° // REFRACTION",
    lightingProfile: "Dusty Violet & Warm Ivory Caustics",
    description:
      "Unusual optical, shader, and interactive spatial studies expanding what digital storytelling can feel like.",
    visualCue: "Caustic dispersion across porous stone and folded titanium",
    image: "/media/archive-refraction.jpg",
    imageAlt: "Smoked glass slabs intersecting folded champagne titanium ribbon",
    previewSlug: "form-and-refraction",
    targetCategory: "Visual Experiments",
  },
  {
    id: "brand-worlds",
    index: "TERRITORY 06",
    title: "BRAND WORLDS",
    portalForm: "layered",
    coordinate: "ORB-244.0° // ARCHITECTURE",
    lightingProfile: "Champagne Titanium & Deep Graphite",
    description:
      "Cohesive visual identity systems and dimensional product universes built to establish lasting cultural authority.",
    visualCue: "Suspended interlocking titanium blades in architectural space",
    image: "/media/origin-monument.jpg",
    imageAlt: "Suspended architectural sculpture of brushed champagne titanium blades",
    previewSlug: "vespers-in-titanium",
    targetCategory: "Creative Direction",
  },
];

export const ARCHIVE_CATEGORIES: ReadonlyArray<"ALL STUDIES" | ArchiveCategory> = [
  "ALL STUDIES",
  "AI Advertising",
  "3D CGI",
  "Product Commercials",
  "Creative Direction",
  "Visual Experiments",
  "Motion Design",
  "Brand Campaigns",
];

export const ARCHIVE_STUDIES: ReadonlyArray<ArchiveStudy> = [
  {
    slug: "vespers-in-titanium",
    index: "01",
    code: "CONCEPT // ARC-01",
    title: "VESPERS IN TITANIUM",
    subtitle: "Speculative scent monolith framed in dark mineral stillness.",
    classification: "CONCEPT EXPERIMENT",
    categories: ["AI Advertising", "3D CGI", "Product Commercials", "Brand Campaigns", "Creative Direction"],
    primaryDiscipline: "AI Advertising",
    image: "/media/archive-vespers.jpg",
    imageAlt: "Smoked obsidian glass fragrance monolith with brushed champagne titanium cap",
    layout: "panorama",
    materialSpec: "Obsidian Glass · Champagne Titanium · Mineral Oil · Basalt",
    opticalSpec: "65mm Anamorphic · Chiaroscuro Key · Deep Plum Refraction",
    introduction:
      "Luxury fragrance advertising routinely defaults to sunlit botanical clichés. This speculative commercial study reframes scent as heavy, silent architecture emerging from dark mineral tension.",
    creativeChallenge:
      "Communicate warmth, depth, and luxury desirability using near-monochrome dark stone and glass without relying on bright lifestyle backdrops.",
    visualConcept:
      "Submerge a sharp-edged obsidian monolith partially in calm dark mineral oil so concentric surface tension and a single muted plum internal refraction carry the entire frame.",
    artDirection:
      "Restricted the palette strictly to Obsidian, Graphite, Champagne Titanium, and subtle Muted Plum glow—holding razor-sharp silhouette contrast.",
    productionBreakdown:
      "Directed through AI-assisted surface-tension synthesis locked to 3D sculptural proportions, paired with custom chiaroscuro LUT calibration.",
    finalOutput:
      "Speculative hero campaign stills, macro refraction frames, and outdoor monolith key visuals.",
    deliverables: ["Hero Campaign Stills", "Macro Surface Studies", "Chiaroscuro Lighting Bible", "Key Visual System"],
  },
  {
    slug: "calibre-zero",
    index: "02",
    code: "CONCEPT // ARC-02",
    title: "CALIBRE ZERO",
    subtitle: "Suspended mechanical bridges stripped of dial insignia.",
    classification: "SPECULATIVE STUDY",
    categories: ["3D CGI", "Product Commercials", "Creative Direction"],
    primaryDiscipline: "3D CGI",
    image: "/media/archive-calibre.jpg",
    imageAlt: "Extreme macro view of unbranded brushed silver and champagne titanium mechanical bridges",
    layout: "asymmetric-left",
    materialSpec: "Satin Silver · Champagne Titanium · Smoked Sapphire · Slate",
    opticalSpec: "100mm Macro · Grazing Rim Light · Shallow Depth",
    introduction:
      "An unbranded mechanical study treating precision horology engineering as monumental brutalist architecture hovering above raw fractured stone.",
    creativeChallenge:
      "Create immediate industrial prestige and optical realism around micro-mechanical tolerances without any brand logo or numerals.",
    visualConcept:
      "Expose stepped metallic bridges and translucent smoked sapphire plates suspended just millimeters above dark slate.",
    artDirection:
      "Grazing champagne and satin-silver rim illumination sculpting every chamfered bevel while keeping deep graphite shadows intact.",
    productionBreakdown:
      "Speculative 3D CGI and AI material-pass exploration demonstrating cinema-grade product visualization before physical macro shoots.",
    finalOutput:
      "Macro architectural plates, metallic grain studies, and vertical product commercial storyboards.",
    deliverables: ["Macro CGI Plates", "Bevel & Grain Studies", "Product Commercial Frames", "Lighting Grammar"],
  },
  {
    slug: "mineral-solitude",
    index: "03",
    code: "CONCEPT // ARC-03",
    title: "MINERAL SOLITUDE",
    subtitle: "Serpentine geology, smoked crystal, and viscous geometry.",
    classification: "CONCEPT EXPERIMENT",
    categories: ["Visual Experiments", "Motion Design", "AI Advertising"],
    primaryDiscipline: "Visual Experiments",
    image: "/media/archive-solitude.jpg",
    imageAlt: "Faceted smoked crystal and raw serpentine stone beside a brushed silver serum channel",
    layout: "asymmetric-right",
    materialSpec: "Smoked Crystal · Raw Serpentine Stone · Satin Silver · Slate",
    opticalSpec: "Medium Format Flash · Wet Slate Speculars · Tactile Macro",
    introduction:
      "Skincare campaigns almost always live inside sterile white minimalism. Mineral Solitude relocates formulation science into wet geological weight and architectural stillness.",
    creativeChallenge:
      "Make texture and formulation potency visceral in a still frame while preserving luxury editorial restraint.",
    visualConcept:
      "Juxtapose raw mineral-veined serpentine stone with a precision-milled silver channel holding a luminous champagne serum ribbon.",
    artDirection:
      "Tactile flash clarity highlighting condensation droplets, wet slate pores, and metallic grain.",
    productionBreakdown:
      "Experimental visual storytelling and motion-pacing study built for digital flagship launches.",
    finalOutput:
      "Editorial texture plates, hero still-life direction, and 9:16 / 4:5 campaign motion frames.",
    deliverables: ["Editorial Texture Study", "Hero Still-Life Direction", "Motion Pacing Frames", "Campaign Stills"],
  },
  {
    slug: "nocturne-acoustic",
    index: "04",
    code: "CONCEPT // ARC-04",
    title: "NOCTURNE ACOUSTIC",
    subtitle: "Cantilevered sound monolith inside a silent concrete sanctuary.",
    classification: "SPECULATIVE STUDY",
    categories: ["Brand Campaigns", "3D CGI", "Product Commercials"],
    primaryDiscipline: "Brand Campaigns",
    image: "/media/archive-nocturne.jpg",
    imageAlt: "Brutalist concrete gallery corridor with a cantilevered brushed silver acoustic monolith",
    layout: "corridor-wide",
    materialSpec: "Graphite Concrete · Ribbed Satin Silver · Obsidian · Titanium",
    opticalSpec: "28mm Architectural Wide · Hard Diagonal Daylight Shaft",
    introduction:
      "Audio hardware is routinely staged in predictable living rooms. Nocturne Acoustic treats listening hardware as a solemn architectural instrument inside concrete silence.",
    creativeChallenge:
      "Convey acoustic resonance and monumental scale in a completely silent, unpopulated architectural frame.",
    visualConcept:
      "Cantilever a ribbed satin-silver and obsidian acoustic tower inside a brutalist concrete corridor pierced by one diagonal champagne light beam.",
    artDirection:
      "Strict geometric shadow projection across honed stone flooring with zero decorative props.",
    productionBreakdown:
      "Conceptual brand-world spatial study combining architectural staging with calibrated daylight simulation.",
    finalOutput:
      "Spatial brand-world plates, flagship launch keyframes, and environmental scale references.",
    deliverables: ["Spatial Brand World", "Architectural Lighting Study", "Flagship Keyframe", "Scale Reference"],
  },
  {
    slug: "form-and-refraction",
    index: "05",
    code: "CONCEPT // ARC-05",
    title: "FORM & REFRACTION",
    subtitle: "Optical interference across smoked glass and folded titanium.",
    classification: "CONCEPT EXPERIMENT",
    categories: ["Visual Experiments", "Motion Design", "Creative Direction"],
    primaryDiscipline: "Visual Experiments",
    image: "/media/archive-refraction.jpg",
    imageAlt: "Angled smoked glass slabs intersecting folded champagne titanium ribbon on stone",
    layout: "specimen",
    materialSpec: "Smoked Glass · Folded Champagne Titanium · Warm Graphite Stone",
    opticalSpec: "Darkroom Optical Table · Caustic Prism Study · Film Grain",
    introduction:
      "Pure visual R&D investigating how folded metal, porous stone, and translucent dark glass fracture light inside a controlled void.",
    creativeChallenge:
      "Produce rich caustic colour dispersion without falling back on artificial neon glows.",
    visualConcept:
      "Intersect raw-edged smoked glass slabs with a curved brushed titanium ribbon resting on porous dark travertine.",
    artDirection:
      "Subtle muted plum and warm ivory caustic refractions dancing organically across raw stone pores.",
    productionBreakdown:
      "In-house Studiozoic R&D specimen informing shader calibration and physical lighting across commercial engagements.",
    finalOutput:
      "Optical darkroom specimen, caustic lighting grammar, and shader calibration reference.",
    deliverables: ["Studio R&D Specimen", "Caustic Lighting Grammar", "Material Reference", "Motion Study"],
  },
];

export const LAB_STAGES: ReadonlyArray<LabStage> = [
  {
    id: "discover",
    index: "01",
    title: "DISCOVER",
    summary: "Understand the product, brand, audience, and objective.",
    architecturalForm: "CONCENTRIC DATUM // ALIGNMENT",
    detail:
      "Before generating a single visual frame, we dissect the physical product, commercial ambition, and cultural tension—isolating what makes the idea impossible to ignore.",
    artifact: "Strategic Territory Brief & Visual Audit",
  },
  {
    id: "imagine",
    index: "02",
    title: "IMAGINE",
    summary: "Develop concepts, visual directions, narratives, and creative possibilities.",
    architecturalForm: "ELLIPTICAL ORBIT // DIVERGENCE",
    detail:
      "We sketch original conceptual territories—pairing unexpected architectural references, material metaphors, and narrative hooks that break away from category clichés.",
    artifact: "Concept Treatments & Storyboard Frames",
  },
  {
    id: "construct",
    index: "03",
    title: "CONSTRUCT",
    summary: "Develop the visual world using AI, CGI, design, and production techniques.",
    architecturalForm: "LAYERED PORTAL // SYNTHESIS",
    detail:
      "Generative darkroom workflows, procedural 3D geometry, and custom material shaders converge to build the visual world with consistent lighting and spatial physics.",
    artifact: "3D Environments, AI Keyframes & Material Passes",
  },
  {
    id: "refine",
    index: "04",
    title: "REFINE",
    summary: "Evaluate composition, lighting, storytelling, detail, and commercial suitability.",
    architecturalForm: "FOCAL APERTURE // CALIBRATION",
    detail:
      "Every reflection, typographic break, grain pass, and pacing beat is scrutinized and tightened until the work holds both artistic weight and commercial clarity.",
    artifact: "Color-Graded Masters & Pacing Polish",
  },
  {
    id: "deliver",
    index: "05",
    title: "DELIVER",
    summary: "Prepare the final creative output for the intended platforms and campaign.",
    architecturalForm: "CONVERGENCE // DEPLOYMENT",
    detail:
      "Finished visual assets are engineered cleanly across cinema widescreen, editorial 4:5, vertical 9:16, or interactive WebGL experiences ready for launch.",
    artifact: "Multi-Format Campaign & Web Masters",
  },
];

export const STUDIO_CAPABILITIES_COPY = {
  eyebrow: "SECTION 06 // THE STUDIO CAPABILITIES",
  headline: "WE TURN UNUSUAL IDEAS INTO REAL VISUAL EXPERIENCES.",
  subhead:
    "Expand each discipline below to inspect what it is, what you receive, where it creates leverage, and how Studiozoic approaches it.",
} as const;

export const STUDIO_CAPABILITIES: ReadonlyArray<StudioCapability> = [
  {
    id: "ai-powered-advertising",
    index: "01",
    title: "AI-Powered Advertising",
    whatItIs:
      "Original commercial advertising concepts and campaign visuals authored through AI-assisted darkroom workflows under strict art direction.",
    clientReceives:
      "Hero launch films, high-impact campaign key visuals, and multi-ratio digital ad assets built around a cohesive concept.",
    whereUseful:
      "Product launches, high-concept brand campaigns, and fast-moving creative testing before expensive physical soundstage commitments.",
    distinctiveApproach:
      "We never ship raw generic AI outputs—every frame is governed by architectural composition, tactile material rules, and intentional shadow.",
    materialTag: "CHAMPAGNE TITANIUM // COMMERCIAL OPTICS",
  },
  {
    id: "cgi-product-visualization",
    index: "02",
    title: "3D CGI & Product Visualization",
    whatItIs:
      "Precision 3D product staging, physically based material craft, and dimensional environments built around your physical object.",
    clientReceives:
      "Photoreal and surreal hero product renders, macro detail sequences, and interactive 3D web installations.",
    whereUseful:
      "Hardware, fragrance, skincare, horology, and luxury consumer goods where glass, metal, and texture sell desire.",
    distinctiveApproach:
      "Instead of sterile white-box renders, we stage products inside bespoke architectural chambers with calibrated chiaroscuro light.",
    materialTag: "DARK CHROME // MACRO ARCHITECTURE",
  },
  {
    id: "creative-direction",
    index: "03",
    title: "Creative Direction",
    whatItIs:
      "End-to-end visual leadership defining how a brand, campaign, or launch universe looks, moves, and feels.",
    clientReceives:
      "A clear visual territory bible, campaign narrative architecture, typographic posture, and ongoing artistic oversight.",
    whereUseful:
      "Founders and ambitious brands seeking an unmistakable visual identity rather than blending into category norms.",
    distinctiveApproach:
      "Direct collaboration with Studiozoic's founders—bringing sharp editorial taste and unified spatial thinking to every decision.",
    materialTag: "OBSIDIAN // AUTHORIAL STRATEGY",
  },
  {
    id: "ai-visual-production",
    index: "04",
    title: "AI Visual Production",
    whatItIs:
      "Scalable experimental visual content and modular campaign production powered by hybrid generative and compositing pipelines.",
    clientReceives:
      "Cohesive short-form ad suites, lookbook plates, and iterative visual variations maintaining consistent brand taste.",
    whereUseful:
      "Direct-to-consumer campaigns requiring multiple visual angles and rapid cultural responsiveness without losing polish.",
    distinctiveApproach:
      "We pair speed with strict visual curation—ensuring every variation feels like it belongs to the same authored universe.",
    materialTag: "MUTED PLUM // GENERATIVE DARKROOM",
  },
  {
    id: "commercial-product-films",
    index: "05",
    title: "Commercial Product Films",
    whatItIs:
      "Short-form cinematic product films uniting AI visual synthesis, 3D camera grammar, and atmospheric pacing.",
    clientReceives:
      "Launch film treatments, motion sequences, macro cutdowns, and sonic/pacing direction ready for digital flagship release.",
    whereUseful:
      "Hero website reveals, launch announcements, and flagship social placements where 15 seconds must command full attention.",
    distinctiveApproach:
      "Unhurried camera confidence and sculptural lighting contrast rather than frantic, forgettable montage.",
    materialTag: "SATIN SILVER // CINEMA PACING",
  },
  {
    id: "visual-storytelling",
    index: "06",
    title: "Visual Storytelling",
    whatItIs:
      "Distinctive narrative worlds and interactive digital experiences transforming brand ideas into memorable spatial journeys.",
    clientReceives:
      "Interactive web experiences, narrative campaign micro-sites, and cohesive multi-medium visual storytelling.",
    whereUseful:
      "Flagship brand reveals, experimental launches, and digital experiences meant to be explored rather than skimmed.",
    distinctiveApproach:
      "Uniting 3D architecture, editorial typography, and intentional motion into one continuous digital universe.",
    materialTag: "WARM IVORY // SPATIAL NARRATIVE",
  },
];

export const CREATOR_TRANSMISSIONS: ReadonlyArray<CreatorTransmission> = [
  {
    id: "future-of-advertising",
    index: "TRANSMISSION // 01",
    category: "The Future of Advertising",
    title: "Why safe commercial work vanishes—and why authored worlds win",
    sampleLabel: "SAMPLE TRANSMISSION // DRAFT ARCHITECTURE",
    readingTime: "3 MIN READ",
    coverImage: "/media/archive-nocturne.jpg",
    coverAlt: "Brutalist concrete corridor lit by sharp diagonal champagne light",
    excerpt:
      "When every brand has access to fast production tools, restraint and recognizable authorship become the only real moat.",
    body: [
      "Open any digital feed and nearly every advertisement shares the exact same lighting, pacing, and structural rhythm. Safe work passes internal approvals effortlessly—and disappears from audience memory in half a second.",
      "The future of commercial creativity belongs to small, fiercely opinionated studios capable of building an entire visual world around a product rather than borrowing last season's template.",
    ],
    takeaway: "Familiarity is invisible. Authored worlds command memory.",
  },
  {
    id: "ai-and-human-creativity",
    index: "TRANSMISSION // 02",
    category: "AI & Human Creativity",
    title: "Treating artificial intelligence as an unpredictable optical darkroom",
    sampleLabel: "SAMPLE TRANSMISSION // DRAFT ARCHITECTURE",
    readingTime: "4 MIN READ",
    coverImage: "/media/archive-refraction.jpg",
    coverAlt: "Smoked glass slabs refracting light across folded titanium",
    excerpt:
      "Generative systems lowered the cost of spectacle to zero—which raised the value of taste, curation, and restraint.",
    body: [
      "Default AI aesthetics chase maximal noise: glowing gradients, weightless symmetry, and synthetic over-detail. Spectacle without taste reads immediately as hollow.",
      "Inside Studiozoic, AI is treated like volatile film stock inside a disciplined darkroom. Composition, shadow weight, and material laws are set by human judgment before a single variation is explored.",
    ],
    takeaway: "Technology multiplies reach; human taste sets the coordinate.",
  },
  {
    id: "cgi-and-storytelling",
    index: "TRANSMISSION // 03",
    category: "CGI & Commercial Storytelling",
    title: "Why physical material truth makes surreal worlds believable",
    sampleLabel: "SAMPLE TRANSMISSION // DRAFT ARCHITECTURE",
    readingTime: "3 MIN READ",
    coverImage: "/media/archive-calibre.jpg",
    coverAlt: "Macro brushed silver and champagne titanium mechanical bridges",
    excerpt:
      "Impossible architecture only feels expensive when glass, metal, and stone obey real optical physics.",
    body: [
      "Viewers intuitively sense when light behaves dishonestly. Even in the most surreal CGI or generative environment, glass thickness, metallic micro-brush grain, and cast shadow must feel grounded.",
      "When material physics are respected first, impossible spaces stop looking like digital tricks and start feeling like real places.",
    ],
    takeaway: "Establish material truth before bending reality.",
  },
];

export const CONVERGENCE_COPY = {
  eyebrow: "SECTION 08 // THE CONVERGENCE",
  headlineTop: "EVERYTHING STARTS",
  headlineBottom: "WITH AN IDEA.",
  statement: "Let’s give yours a universe of its own.",
} as const;

export const INQUIRY_SERVICE_OPTIONS = STUDIO_CAPABILITIES.map((c) => c.title);

export const INQUIRY_TIMELINE_OPTIONS = [
  "Immediate (Within 2 weeks)",
  "Upcoming Launch (1–2 months)",
  "Exploratory / Strategic Discussion",
] as const;
