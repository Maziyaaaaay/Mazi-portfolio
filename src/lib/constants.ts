import type {
  Achievement,
  Concept,
  NavLink,
  Project,
  Service,
  StatItem,
  Testimonial,
} from "@/types";

/* ------------------------------------------------------------------ */
/*  Site                                                               */
/* ------------------------------------------------------------------ */

export const SITE = {
  name: "Muhammed Mazin KP",
  shortName: "Mazin KP",
  url: "https://www.mazinkp.in",
  title: "Muhammed Mazin KP — AI Brand Films, AI Ads & Consulting",
  description:
    "AI brand films and product ads for brands across the GCC, India, the UK and US. Plus AI consulting, marketing strategy and training by Mazin KP.",
  email: "mazinkp2005@gmail.com",
  phone: "+91 7306667874",
  phoneHref: "tel:+917306667874",
  linkedin: "https://www.linkedin.com/in/mzinkp2005",
  linkedinLabel: "linkedin.com/in/mzinkp2005",
  instagram: "https://www.instagram.com/maziyaaaaay/",
  instagramLabel: "@maziyaaaaay",
  location: "Kerala, India",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Training", href: "#teaching" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export const HERO = {
  /** Keyword line — rendered inside the <h1>, above the slogan. */
  eyebrow: "Mazin KP — AI Brand Films & AI Ads",
  headline: ["MAKING", "BRANDS", "MOVE"],
  roles: ["AI Brand Films", "AI Product Ads", "AI Consulting", "AI Training"],
  supporting:
    "Cinematic AI brand films and product ads for brands across the GCC, India and worldwide. AI consulting and training for teams that want to use AI properly.",
  reelVideo: "/uploads/films/nurena.mp4",
  reelTitle: "Showreel — Nurena Wellness",
  stats: [
    "70+ Client Projects",
    "3+ Years Building",
    "6+ Countries",
    "5+ Hackathon Wins",
  ],
} as const;

/* ------------------------------------------------------------------ */
/*  Manifesto                                                          */
/* ------------------------------------------------------------------ */

export const MANIFESTO = {
  eyebrow: "The Way I Work",
  /** Segments alternate plain / gold-bold via the `gold` flag. */
  paragraph: [
    { text: "I don't edit videos. I " },
    { text: "architect experiences", gold: true },
    {
      text: " that make people feel something before they even realize it happened. Every frame I generate, every voice I direct, every story I build starts with one question: ",
    },
    { text: "will this move someone?", gold: true },
    {
      text: " That's the standard. Global brands, local businesses, student creators — ",
    },
    { text: "same answer required.", gold: true },
  ],
  stats: [
    { value: 70, suffix: "+", label: "Client Projects" },
    { value: 3, suffix: "+", label: "Years Building" },
    { value: 6, suffix: "+", label: "Countries" },
    { value: 5, suffix: "", label: "Hackathon Wins" },
  ] as StatItem[],
} as const;

/* ------------------------------------------------------------------ */
/*  What I Do                                                          */
/* ------------------------------------------------------------------ */

export const SERVICES: Service[] = [
  {
    id: "ai-brand-films",
    icon: "clapperboard",
    title: "AI BRAND FILMS",
    description:
      "Cinematic brand and identity films built with generative AI — for brands that want to look like they belong in a commercial, without a physical shoot.",
    clients: "Bornora (UAE) · TopAd (Oman) · Nurena · ICT School",
  },
  {
    id: "ai-product-ads",
    icon: "megaphone",
    title: "AI PRODUCT ADS",
    description:
      "Short product commercials and social ads for Instagram, TikTok and Meta campaigns — built to launch a product or run as paid creative.",
    clients: "Dar Al Saif (Oman) · Nurena · TopAd (Oman)",
  },
  {
    id: "ai-consulting-marketing",
    icon: "brain-circuit",
    title: "AI CONSULTING & MARKETING",
    description:
      "AI strategy and system building: where and when to implement AI, and how it grows the business. Plus Instagram- and LinkedIn-led marketing strategy.",
    clients: "AI Strategy · System Building · Instagram & LinkedIn Marketing",
  },
  {
    id: "ai-training",
    icon: "graduation-cap",
    title: "AI TRAINING",
    description:
      "Teaching creators, students and teams to produce commercial-grade AI content, not just play with tools.",
    clients: "AI Contentology Course · Synaptics Workshop · 50+ Students Taught",
  },
];

/* ------------------------------------------------------------------ */
/*  Work                                                               */
/* ------------------------------------------------------------------ */

export const WORK_FILTERS = [
  { id: "all", label: "ALL" },
  { id: "ai-films", label: "AI FILMS" },
  { id: "web-app", label: "WEB & APP" },
] as const;

export const PROJECTS: Project[] = [
  {
    id: "dar-al-saif",
    slug: "dar-al-saif-perfume-ad",
    title: "Dar Al Saif — Perfume Ad",
    category: "ai-films",
    categoryLabel: "AI PRODUCT AD · OMAN",
    description:
      "AI perfume commercial for Dar Al Saif, produced for an Oman-based team and made to be shown on screen at a major event.",
    status: "DELIVERED",
    featured: true,
    image: "/uploads/films/dar-al-saif.jpg",
    imageAlt:
      "Frame from the Dar Al Saif perfume ad: a woman in a red headscarf with a young boy in a white cap, in warm sunlight",
    video: { kind: "youtube", id: "gPsk6m66CaM", uploaded: "2026-12-05" },
    caseStudy: {
      brief:
        "A perfume ad for an Oman-based team, built to be screened at a large live event — so it had to hold up on a big screen in front of a crowd.",
      // TODO(Mazin): approach / outcome / credits
    },
  },
  {
    id: "bornora",
    slug: "bornora-product-film",
    title: "Bornora — Product Film",
    category: "ai-films",
    categoryLabel: "AI BRAND FILM · UAE",
    description:
      "Product film for Bornora, a new UAE startup — made to show the product to potential investors and first clients.",
    status: "DELIVERED",
    image: "/uploads/films/bornora.jpg",
    imageAlt:
      "Frame from the Bornora product film: a man smiling as he is handed a framed print in a warmly lit room",
    video: { kind: "youtube", id: "ypeNYVu0n3k", uploaded: "2026-12-05" },
    caseStudy: {
      brief:
        "A UAE-based founder needed a film to convince investors and showcase his new product to potential clients before launch.",
      // TODO(Mazin): approach / outcome / credits
    },
  },
  {
    id: "topad",
    slug: "topad-exhibition-commercial",
    title: "TopAd — Exhibition Commercial",
    category: "ai-films",
    categoryLabel: "AI BRAND FILM · OMAN",
    description:
      "AI-generated brand film for Oman's leading exhibition company. Showcasing scale, prestige, and event excellence.",
    status: "DELIVERED",
    image: "/uploads/films/topad.jpg",
    imageAlt: "Frame from the TopAd exhibition commercial, Oman",
    video: { kind: "file", src: "/uploads/films/topad.mp4" },
    caseStudy: {
      brief:
        "A brand film for Oman's leading exhibition company — scale, prestige, and event excellence, produced entirely with generative AI.",
      // TODO(Mazin): approach / outcome / credits
    },
  },
  {
    id: "nurena",
    slug: "nurena-wellness-film",
    title: "Nurena — Wellness Film",
    category: "ai-films",
    categoryLabel: "AI BRAND FILM · WELLNESS",
    description:
      "Brand film for Nurena Mobile Wellness. Calm, clinical confidence rendered with generative AI.",
    status: "DELIVERED",
    image: "/uploads/films/nurena.jpg",
    imageAlt: "Frame from the Nurena Mobile Wellness brand film",
    video: { kind: "youtube", id: "6JcakZTzbbo", uploaded: "2026-12-05" },
    // self-hosted cut still drives the hover preview and the hero reel
    previewSrc: "/uploads/films/nurena.mp4",
    caseStudy: {
      brief:
        "Brand film for Nurena Mobile Wellness — calm, clinical confidence rendered with generative AI.",
      // TODO(Mazin): approach / outcome / credits
    },
  },
  {
    id: "ict",
    slug: "ict-school-campaign-film",
    title: "ICT School — Campaign Film",
    category: "ai-films",
    categoryLabel: "AI BRAND FILM · EDUCATION",
    description:
      "Campaign film for ICT Senior Secondary School. Institutional storytelling with cinematic AI production.",
    status: "DELIVERED",
    image: "/uploads/films/ict.jpg",
    imageAlt: "Frame from the ICT Senior Secondary School campaign film",
    video: { kind: "file", src: "/uploads/films/ict.mp4" },
    caseStudy: {
      brief:
        "Campaign film for ICT Senior Secondary School — institutional storytelling with cinematic AI production.",
      // TODO(Mazin): approach / outcome / credits
    },
  },
  {
    id: "calivista",
    slug: "calivista-city-guide",
    title: "Calivista",
    category: "web-app",
    categoryLabel: "WEB APP · CITY GUIDE",
    description:
      "All-in-one Kozhikode city guide. National hackathon winner.",
    status: "LIVE",
    award: "2nd Prize — Build for Kozhikode",
    caseStudy: {
      brief:
        "All-in-one city guide for Kozhikode, built for the Build for Kozhikode national hackathon — took 2nd prize and shipped live.",
      // TODO(Mazin): approach / outcome (usage numbers if any)
    },
    link: "https://cali-vista.vercel.app/",
    image: "/uploads/calivista-screenshot.jpg",
    imageAlt:
      "Calivista city guide homepage over an aerial view of Kozhikode beach",
  },
  {
    id: "art-of-teaching",
    slug: "art-of-teaching",
    title: "Art of Teaching",
    category: "ai-films",
    categoryLabel: "VIDEO PRODUCTION · MULEARN",
    description: "Early video production work — MuLearn Foundation.",
    status: "ARCHIVE",
    image: "/uploads/aot.jpg",
    imageAlt: "Speaker on stage mid-gesture at a MuLearn Foundation event",
    video: { kind: "file", src: "/uploads/aot.mp4" },
    caseStudy: {
      brief:
        "Early video production work with the MuLearn Foundation — where the editing instincts behind the AI films were built.",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Concept Lab                                                        */
/* ------------------------------------------------------------------ */

export const CONCEPT_LAB = {
  eyebrow: "The Lab",
  heading: "CONCEPT LAB",
  sub: "Spec ads and pipeline experiments. No brief, no client — just seeing how far generative AI can be pushed.",
} as const;

export const CONCEPTS: Concept[] = [
  {
    id: "porsche",
    title: "Porsche — Spoof Ad",
    tag: "SPEC AD",
    youtube: "wlJ611cUBD0",
    image: "/uploads/films/porsche.jpg",
    alt: "Frame from a spec spoof ad for Porsche: a man adjusting his collar beside a sports car above the sea",
  },
  {
    id: "lenskart",
    title: "Lenskart — Spoof Ad",
    tag: "SPEC AD",
    video: "/uploads/films/lenskart.mp4",
    image: "/uploads/films/lenskart.jpg",
    alt: "Frame from a spec spoof ad for Lenskart",
  },
  {
    id: "rayban",
    title: "Meta Ray-Ban — Concept",
    tag: "CONCEPT",
    video: "/uploads/films/rayban.mp4",
    image: "/uploads/films/rayban.jpg",
    alt: "Frame from a concept film for Meta Ray-Ban smart glasses",
  },
  {
    id: "bluestone",
    title: "Bluestone — Jewelry Spot",
    tag: "SPEC AD",
    video: "/uploads/films/bluestone.mp4",
    youtube: "YW0qFRAdKjg",
    image: "/uploads/films/bluestone.jpg",
    alt: "Frame from a spec jewelry spot for Bluestone",
  },
  {
    id: "seen",
    title: "Seen Eyewear — Product Film",
    tag: "SPEC AD",
    video: "/uploads/films/seen.mp4",
    image: "/uploads/films/seen.jpg",
    alt: "Frame from a product film for Seen Eyewear",
  },
];

/* ------------------------------------------------------------------ */
/*  Achievements                                                       */
/* ------------------------------------------------------------------ */

export const ACHIEVEMENTS: Achievement[] = [
  {
    year: "2026",
    title: "Google for AI Startups",
    context: "Invite-only program, Kerala Startup Mission, Kochi",
  },
  {
    year: "2026",
    title: "Google Gemini Student Ambassador",
    context: "Shortlisted out of national applicants",
  },
  {
    year: "2026",
    title: "Google Certified AI Educator",
    context: "Certified by Google",
  },
  {
    year: "2025",
    title: "Synaptics Expert Session",
    context:
      "Prompt engineering workshop, 50+ students, IEEE SB COET. Team went on to win the next hackathon.",
  },
  {
    year: "2023–26",
    title: "5x Hackathon Winner",
    context:
      "Including NASA Space Apps recognition, Build for Kozhikode, and Sahakiran Energy Ideathon",
  },
  {
    year: "2023",
    title: "MuLearn Foundation Intern",
    context: "Video editing intern, collaborative production team",
  },
];

/* ------------------------------------------------------------------ */
/*  Teaching                                                           */
/* ------------------------------------------------------------------ */

export const TEACHING = {
  eyebrow: "Education",
  heading: "AI TRAINING & WORKSHOPS",
  paragraph:
    "At Demand School, I run AI Contentology — the only course where students graduate having produced real, commercialized AI ads. Not simulated projects. Actual client-grade brand films.",
  highlights: [
    "Real client briefs, not classroom exercises",
    "Output: commercially-viable AI ad films",
    "Platform: Demand School",
    "Also: expert session at Synaptics, IEEE SB COET",
  ],
  courseTitle: "AI CONTENTOLOGY",
  courseBy: "By Mazin KP",
  coursePlatform: "Demand School",
} as const;

/* ------------------------------------------------------------------ */
/*  Travel                                                             */
/* ------------------------------------------------------------------ */

export const TRAVEL = {
  heading: "6+ COUNTRIES EXPLORED",
  sub: "Thailand · Malaysia · and counting...",
  line: "Working toward documenting the world, one city at a time.",
  note: "Long-term: travel content creator",
  photos: [
    {
      src: "/uploads/travel/travel-phiphi.jpg",
      alt: "Mazin sitting on a speedboat bow at Phi Phi, Thailand, limestone cliffs and emerald water behind him",
      caption: "PHI PHI · THAILAND",
    },
    {
      src: "/uploads/travel/travel-phuket.jpg",
      alt: "Mazin leaning on a pole in front of a yellow Sino-Portuguese building in Phuket Old Town",
      caption: "PHUKET OLD TOWN · THAILAND",
    },
    {
      src: "/uploads/travel/travel-kl.jpg",
      alt: "Mazin standing in front of the colorful Sungei Wang mural in Kuala Lumpur",
      caption: "KUALA LUMPUR · MALAYSIA",
    },
    {
      src: "/uploads/travel/travel-genting.jpg",
      alt: "Mazin leaning on a glass balcony rail with the misty Genting hills behind him",
      caption: "GENTING · MALAYSIA",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  eyebrow: "Let's Talk",
  heading: "WORK WITH MAZIN KP.",
  statement:
    "Whether you need an AI brand film, a product ad, or a clear plan for where AI fits in your business — let's make it happen. Working remotely with brands in the GCC, India, the UK and US.",
  availableFor:
    "AI Brand Films · AI Product Ads · AI Consulting · AI Training",
} as const;

/* ------------------------------------------------------------------ */
/*  Work with me                                                       */
/* ------------------------------------------------------------------ */

export const WORK_WITH_ME = {
  offers: [
    "AI Brand Films",
    "AI Product Ads",
    "AI Consulting",
    "AI Training",
  ],
  // TODO(Mazin): review these steps — generic engagement flow, tune
  // the wording to how you actually start projects
  steps: [
    {
      n: "01",
      title: "Brief me",
      desc: "Email, call, or the form — tell me the brand, the product, and what it needs to feel like.",
    },
    {
      n: "02",
      title: "Scope together",
      desc: "We shape the concept, timeline, and budget before anything renders.",
    },
    {
      n: "03",
      title: "Production",
      desc: "I build the film and keep you in the loop from first frame to final cut.",
    },
  ],
  /** One-pager PDF — flip `available` when the file lands in
   *  public/downloads/. TODO(Mazin): supply the PDF. */
  onePager: {
    href: "/downloads/mazin-kp-onepager.pdf",
    available: false,
  },
  /** Contact-form endpoint — when set, the form POSTs JSON here;
   *  until then it falls back to a prefilled email compose.
   *  TODO(Mazin): supply a Formspree/API endpoint if wanted. */
  formEndpoint: "",
} as const;

/** Real client and collaboration names only. */
export const CLIENTS = [
  "Dar Al Saif · Oman",
  "Bornora · UAE",
  "TopAd · Oman",
  "Nurena",
  "ICT School",
  "MuLearn Foundation",
  "Demand School",
] as const;

/** TODO(Mazin): real quotes only — component stays hidden until
 *  this array has entries. */
export const TESTIMONIALS: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

/** TODO(Mazin): review every answer — add turnaround times and any
 *  specifics you are happy to publish. */
export const FAQ = [
  {
    q: "What is an AI brand film?",
    a: "A brand film or commercial produced with generative AI instead of a physical shoot. The concept, visuals, voice and edit are all directed by me, so the result looks like a traditional commercial without the crew, location and equipment a shoot needs.",
  },
  {
    q: "Do you work with brands outside India?",
    a: "Yes. Past clients include Bornora in the UAE, and Dar Al Saif and TopAd in Oman, and every project runs remotely over calls, WhatsApp and email. I take on brands across the GCC, the UK, Europe and the US.",
  },
  {
    q: "How much does an AI brand film or product ad cost?",
    a: "It depends on the length, the number of deliverables and how complex the concept is. Send a short brief and I will reply with a quote.",
  },
  {
    q: "What do you need from me to start?",
    a: "The brand, the product (photos or existing assets help) and what the film needs to feel like. We then agree the concept, timeline and budget before anything is produced.",
  },
  {
    q: "What does AI consulting cover?",
    a: "Where and when to implement AI in your business, building the systems to do it, and an AI strategy tied to growth. On the marketing side, I help with Instagram-led and LinkedIn-led strategy.",
  },
  {
    q: "Do you run AI training?",
    a: "Yes. I teach AI Contentology at Demand School, where students produce commercial-grade AI ads, and I run workshops for student and professional groups.",
  },
] as const;
