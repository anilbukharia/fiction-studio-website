export type SoftwareIconKey =
  | "blender"
  | "iclone"
  | "cc"
  | "marvelous"
  | "ae"
  | "pr"
  | "lumion"
  | "unreal"
  | "ps"
  | "ai"
  | "davinci"
  | "aitools";

export interface SoftwareToolItem {
  id: string;
  name: string;
  shortCode: string;
  iconKey: SoftwareIconKey;
  bgClass: string;
  textClass: string;
}

export interface StatItem {
  value: string;
  label: string;
  mobileLabel: string;
  iconName: "clapperboard" | "users" | "play" | "layers" | "calendar";
}

export interface ServiceCatalogItem {
  id: string;
  title: string;
  tabLabel: string;
  startingPrice: string;
  image: string;
  badgeText?: string;
  badgeColor?: string;
  iconName:
    | "image"
    | "play"
    | "sparkles"
    | "layers"
    | "wand"
    | "box"
    | "film"
    | "home"
    | "smartphone"
    | "monitor";
  items: string[];
  quoteOption: string;
}

export interface PricingTier {
  name: "Starter" | "Standard" | "Pro";
  price: string;
  subtitle: string;
  popular?: boolean;
  features: string[];
}

export const PORTFOLIO_CATEGORIES = [
  "Photo Editing",
  "Video Editing",
  "AI Videography",
  "Motion Graphics",
  "VFX",
  "3D",
  "Animation",
  "Home Design",
  "App Development",
  "Website Development",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

/**
 * Normalizes legacy portfolio category names so existing Supabase records
 * seamlessly map into the 10 standard studio categories without losing data.
 */
export function normalizePortfolioCategory(raw?: string | null): PortfolioCategory {
  const lower = String(raw || "").trim().toLowerCase();
  if (lower === "photo editing" || lower === "design") return "Photo Editing";
  if (lower === "video editing" || lower === "editing") return "Video Editing";
  if (lower === "ai videography" || lower === "ai video") return "AI Videography";
  if (lower === "motion graphics") return "Motion Graphics";
  if (lower === "vfx") return "VFX";
  if (lower === "3d") return "3D";
  if (lower === "animation") return "Animation";
  if (lower === "home design") return "Home Design";
  if (lower === "app development" || lower === "app dev") return "App Development";
  if (
    lower === "website development" ||
    lower === "web development" ||
    lower === "web dev"
  ) {
    return "Website Development";
  }
  return "VFX";
}

export interface PortfolioWorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  duration: string;
  image: string;
  youtubeUrl?: string;
  description: string;
  tools: string[];
  year: string;
  quoteOption: string;
  objectPosition?: string;
}

export type StoreGroup =
  | "Websites"
  | "Applications"
  | "Project Files"
  | "Prompts";

export interface SourceCodeItem {
  id: string;
  title: string;
  category: StoreGroup;
  software?: string;
  price: string;
  originalPrice?: string;
  image: string;
  description: string;
  techStack: string[];
  deliveryType: "Google Drive" | "GitHub" | "Drive & GitHub";
  demoUrl?: string;
  downloadUrl?: string;
  accessMode: "after-payment" | "direct";
}

export interface DigitalSolutionItem {
  id: string;
  name: string;
  kind: "Websites" | "Applications";
  description: string;
  status: "Live" | "Coming Soon" | "Custom";
  url?: string;
  ctaLabel: string;
  gradient: string;
  iconName: "boxes" | "plane" | "monitor" | "calculator" | "heart" | "smartphone";
  quoteOption?: string;
}

export interface VisionPillarItem {
  title: string;
  description: string;
  iconName: "target" | "lightbulb" | "chart";
}

export interface JourneyStepItem {
  step: string;
  title: string;
  desc: string;
  iconName: "film" | "sparkles" | "home" | "code";
}

export interface InquiryItem {
  id: string;
  name: string;
  contact: string;
  subject: string;
  message: string;
  source: "Quote Modal" | "Contact Page";
  createdAt: string;
  read: boolean;
}

export interface SiteContentState {
  brand: {
    name: string;
    subName: string;
    tagline: string;
    founderName: string;
    founderRole: string;
    founderSubRole: string;
    location: string;
    whatsapp: string;
    email: string;
    copyrightText: string;
  };
  socials: {
    youtubeLabel: string;
    youtubeUrl: string;
    igEditingLabel: string;
    igEditingUrl: string;
    igVfxLabel: string;
    igVfxUrl: string;
    igHomeLabel: string;
    igHomeUrl: string;
    facebookLabel: string;
    facebookUrl: string;
  };
  homeHero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    line1: string;
    line2: string;
    line3Prefix: string;
    line3Highlight: string;
    line4: string;
    servicesLine1: string;
    servicesLine2: string;
    primaryCta: string;
    secondaryCta: string;
    portraitImage?: string;
  };
  stats: StatItem[];
  ctaBanner: {
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subtitle: string;
    mobileHeadline: string;
    mobileSubtitle: string;
    backgroundImage?: string;
  };
  servicesCatalog: ServiceCatalogItem[];
  pricingPackages: Record<string, PricingTier[]>;
  softwareTools: SoftwareToolItem[];
  portfolioWorks: PortfolioWorkItem[];
  digitalSolutions: DigitalSolutionItem[];
  sourceCodes: SourceCodeItem[];
  vision: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    description: string;
    pillars: VisionPillarItem[];
    journeyHeading: string;
    journey: JourneyStepItem[];
    approachTitle: string;
    approachBody: string;
  };
  inquiries: InquiryItem[];
  adminSettings: {
    totalViewsLabel: string;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContentState = {
  brand: {
    name: "FICTION",
    subName: "STUDIO",
    tagline: "Creative Ideas. Digital Experiences.",
    founderName: "Anil Bukharia",
    founderRole: "Creative Artist & Digital Creator",
    founderSubRole: "Founder, Fiction Studio",
    location: "Bargarh, Odisha, India",
    whatsapp: "7008136191",
    email: "anilmeher8@gmail.com",
    copyrightText:
      "© 2026 Fiction Studio. All Rights Reserved. | Created by Anil Bukharia | Odisha, India",
  },
  socials: {
    youtubeLabel: "Fiction VFX Studio",
    youtubeUrl: "https://youtube.com/@fictionvfxstudio?si=bzZ8aBTaj6ERXCsN",
    igEditingLabel: "Editing",
    igEditingUrl: "https://www.instagram.com/anil_bukharia_edits?jplx=aXdpeHB5b2lycHdz",
    igVfxLabel: "VFX",
    igVfxUrl: "https://www.instagram.com/fiction_vfx_studio?cnvx=MTVyNHVybXZwcmE0YQ==",
    igHomeLabel: "Home Design",
    igHomeUrl: "https://www.instagram.com/fictionhomedesigns?cnvx=MWV0dnR5eWo2dXlxNg==",
    facebookLabel: "Facebook",
    facebookUrl: "https://www.facebook.com/share/1ASNgxWtZ6/",
  },
  homeHero: {
    eyebrowLeft: "Creative Studio",
    eyebrowRight: "Odisha, India",
    line1: "Turning",
    line2: "Imagination",
    line3Prefix: "Into",
    line3Highlight: "Visual",
    line4: "Reality.",
    servicesLine1: "VFX  |  Video Editing  |  AI Videography",
    servicesLine2: "Home Design  |  App Development  |  Web Development",
    primaryCta: "Explore My Work",
    secondaryCta: "Our Services",
    portraitImage: "/images/hero-portrait.png?v=2",
  },
  stats: [
    { value: "200+", label: "Projects Completed", mobileLabel: "Projects", iconName: "clapperboard" },
    { value: "50+", label: "Happy Clients", mobileLabel: "Clients", iconName: "users" },
    { value: "5M+", label: "Total Video Views", mobileLabel: "Views", iconName: "play" },
    { value: "10+", label: "Digital Products", mobileLabel: "Products", iconName: "layers" },
    { value: "5+", label: "Years Experience", mobileLabel: "Years", iconName: "calendar" },
  ],
  ctaBanner: {
    headlinePrefix: "Let's Create Something",
    headlineHighlight: "Amazing",
    headlineSuffix: "Together.",
    subtitle:
      "Have a project, idea or collaboration in mind? I'd love to hear from you.",
    mobileHeadline: "Have a project in mind?",
    mobileSubtitle: "Let's create something extraordinary.",
    backgroundImage: "/images/cta-mountains.jpg",
  },
  servicesCatalog: [
    {
      id: "photo-editing",
      title: "Photo Editing",
      tabLabel: "Photo Editing",
      startingPrice: "₹199",
      image: "/images/service-photo.jpg",
      badgeText: "Ps",
      badgeColor: "bg-[#0B2240] text-[#31A8FF] border-[#31A8FF]/40",
      iconName: "image",
      items: [
        "Normal Editing",
        "Photo Manipulation",
        "Poster Making",
        "Logo Making",
        "Banner Making",
        "Album Designing",
      ],
      quoteOption: "Photo Editing",
    },
    {
      id: "video-editing",
      title: "Video Editing",
      tabLabel: "Video Editing",
      startingPrice: "₹499",
      image: "/images/service-video-edit.jpg",
      badgeText: "Pr",
      badgeColor: "bg-[#1A0D33] text-[#C4A1FF] border-[#9999FF]/40",
      iconName: "play",
      items: [
        "Normal Editing",
        "Wedding Editing",
        "Reels Editing",
        "Car Delivery Editing",
        "Birthday Editing",
      ],
      quoteOption: "Video Editing",
    },
    {
      id: "ai-videography",
      title: "AI Videography",
      tabLabel: "AI Videography",
      startingPrice: "₹999",
      image: "/images/ai-astronaut.jpg",
      badgeText: "AI",
      badgeColor: "bg-[#1E1438] text-[#D8B4FF] border-[#A855F7]/50",
      iconName: "sparkles",
      items: ["AI Story Video", "AI Music Video", "AI Reels", "AI Ads"],
      quoteOption: "Ai video Editing",
    },
    {
      id: "motion-graphics",
      title: "Motion Graphics",
      tabLabel: "Motion Graphics",
      startingPrice: "₹999",
      image: "/images/service-motion.jpg",
      badgeText: "Ae",
      badgeColor: "bg-[#170C36] text-[#B794FF] border-[#8B5CF6]/50",
      iconName: "layers",
      items: ["Ad Making", "Motion Reels"],
      quoteOption: "Video Editing",
    },
    {
      id: "vfx",
      title: "VFX",
      tabLabel: "VFX",
      startingPrice: "₹1,499",
      image: "/images/service-vfx-split.jpg",
      badgeText: "VFX",
      badgeColor: "bg-[#1C1233] text-white border-white/30",
      iconName: "wand",
      items: ["Rotoscoping", "Green Screen Removing", "Effects Making"],
      quoteOption: "VFX video",
    },
    {
      id: "3d",
      title: "3D",
      tabLabel: "3D",
      startingPrice: "₹2,999",
      image: "/images/service-3d.jpg",
      badgeText: "3D",
      badgeColor: "bg-[#2C1B10] text-[#FF9B42] border-[#FF9B42]/45",
      iconName: "box",
      items: ["Assets Making", "Character Making"],
      quoteOption: "VFX video",
    },
    {
      id: "animation",
      title: "Animation",
      tabLabel: "Animation",
      startingPrice: "₹2,999",
      image: "/images/service-animation.jpg",
      badgeText: "2D/3D",
      badgeColor: "bg-[#1C1430] text-white border-white/30",
      iconName: "film",
      items: ["2D Animation", "3D Animation"],
      quoteOption: "VFX video",
    },
    {
      id: "home-design",
      title: "Home Design",
      tabLabel: "Home Design",
      startingPrice: "₹2,999",
      image: "/images/home-design.jpg",
      badgeText: "CAD",
      badgeColor: "bg-[#1F1A2C] text-[#FDE68A] border-[#FDE68A]/40",
      iconName: "home",
      items: [
        "Floor Plan",
        "Structural Plan",
        "Front Elevation",
        "Interior Design",
        "Exterior Design",
      ],
      quoteOption: "Home design",
    },
    {
      id: "app-development",
      title: "App Development",
      tabLabel: "App Dev",
      startingPrice: "₹9,999",
      image: "/images/service-app.jpg",
      iconName: "smartphone",
      items: [
        "Custom Mobile Apps (Android / iOS)",
        "Utility Apps",
        "Business & Workflow Apps",
      ],
      quoteOption: "App development",
    },
    {
      id: "website-development",
      title: "Website Development",
      tabLabel: "Web Dev",
      startingPrice: "₹7,999",
      image: "/images/service-web.jpg",
      iconName: "monitor",
      items: [
        "Portfolio / Personal Website",
        "Business Website",
        "Web Application / Custom Web App",
        "Maintenance & Support",
      ],
      quoteOption: "Website Development",
    },
  ],
  pricingPackages: {
    "photo-editing": [
      {
        name: "Starter",
        price: "₹199",
        subtitle: "Single Edit / Retouch",
        features: [
          "Color correction & lighting",
          "Background cleanup or blur",
          "High-resolution JPEG / PNG",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹699",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Photo manipulation or poster design",
          "Logo / social media banner design",
          "Print & social ready formats",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹2,499+",
        subtitle: "Album / Brand Pack",
        features: [
          "Complete wedding or event album",
          "Custom branding & poster set",
          "Source files included on request",
          "Priority turnaround",
        ],
      },
    ],
    "video-editing": [
      {
        name: "Starter",
        price: "₹499",
        subtitle: "Reel / Birthday Short",
        features: [
          "Clean cuts & beat-synced music",
          "Smooth transitions & captions",
          "1080p Full HD vertical export",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹1,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Car delivery or event highlight",
          "Cinematic color grading & SFX",
          "Speed-ramps & stylized titles",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹5,999+",
        subtitle: "Wedding Film / YouTube",
        features: [
          "Full wedding film or long-form edit",
          "Story-driven pacing & audio mix",
          "4K UHD master delivery",
          "Dedicated consultation",
        ],
      },
    ],
    "ai-videography": [
      {
        name: "Starter",
        price: "₹999",
        subtitle: "AI Reel / Short Clip",
        features: [
          "Up to 30 sec AI visual sequence",
          "Consistent character / mood prompts",
          "Music sync & basic grading",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹3,499",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "AI ad or music video concept",
          "Multi-scene storytelling & pacing",
          "Sound design & cinematic grade",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹9,999+",
        subtitle: "Full AI Story / Film",
        features: [
          "Full-length AI story or brand film",
          "Custom voiceover & VFX polish",
          "4K upscaled theatrical delivery",
          "Priority turnaround",
        ],
      },
    ],
    "motion-graphics": [
      {
        name: "Starter",
        price: "₹999",
        subtitle: "Animated Title / Reel",
        features: [
          "Clean kinetic typography & icons",
          "Smooth brand logo reveal",
          "1080p Full HD delivery",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹2,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "High-converting motion reel or ad",
          "Custom transitions & callouts",
          "Matched SFX & background music",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹7,999+",
        subtitle: "Commercial Ad Campaign",
        features: [
          "Full product promo / launch ad",
          "Custom illustrations & 2.5D depth",
          "Multi-aspect exports (9:16 & 16:9)",
          "Dedicated consultation",
        ],
      },
    ],
    vfx: [
      {
        name: "Starter",
        price: "₹1,499",
        subtitle: "Per Shot / Cleanup",
        features: [
          "Clean green screen removing",
          "Basic rotoscoping & cleanup",
          "1080p Full HD delivery",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹4,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Detailed rotoscoping & tracking",
          "Custom effects & compositing",
          "Cinematic color matching",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹12,999+",
        subtitle: "Film / Commercial",
        features: [
          "Full VFX ad or film sequence",
          "Custom fire, smoke & particle FX",
          "4K UHD delivery",
          "Dedicated consultation",
        ],
      },
    ],
    "3d": [
      {
        name: "Starter",
        price: "₹2,999",
        subtitle: "Single 3D Asset",
        features: [
          "Clean low/mid-poly 3D model",
          "Basic PBR materials & textures",
          "Turntable render previews",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹6,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Detailed prop or stylized character",
          "High-res textures & studio lighting",
          "OBJ / FBX / Blend export ready",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹14,999+",
        subtitle: "Production Character Pack",
        features: [
          "Hero character sculpt & topology",
          "Rig-ready mesh & custom shaders",
          "Cinematic still renders included",
          "Priority turnaround",
        ],
      },
    ],
    animation: [
      {
        name: "Starter",
        price: "₹2,999",
        subtitle: "Short 2D Loop / Intro",
        features: [
          "Simple 2D animated scene",
          "Smooth character or object motion",
          "1080p Full HD export",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹7,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Custom 2D explainer or 3D clip",
          "Dynamic camera & lighting setup",
          "Background music & SFX sync",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹19,999+",
        subtitle: "Full 3D Animated Video",
        features: [
          "Story-based 3D animated sequence",
          "Custom environments & characters",
          "4K UHD final master",
          "Dedicated consultation",
        ],
      },
    ],
    "home-design": [
      {
        name: "Starter",
        price: "₹2,999",
        subtitle: "2D Floor Plan",
        features: [
          "Detailed room layout & dimensions",
          "Vastu-friendly space planning",
          "PDF & high-res image delivery",
          "1 revision included",
        ],
      },
      {
        name: "Standard",
        price: "₹7,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Floor plan + 3D front elevation",
          "Day & twilight exterior renders",
          "Material & color palette suggestions",
          "3 revisions included",
        ],
      },
      {
        name: "Pro",
        price: "₹18,999+",
        subtitle: "Complete Home Package",
        features: [
          "Floor + structural plan drawings",
          "Interior & exterior 3D design",
          "Photorealistic 3D walkthrough",
          "Dedicated consultation",
        ],
      },
    ],
    "app-development": [
      {
        name: "Starter",
        price: "₹9,999",
        subtitle: "Utility / MVP App",
        features: [
          "Clean mobile UI (Android / Web)",
          "Core utility screens & logic",
          "Responsive modern layout",
          "Basic deployment support",
        ],
      },
      {
        name: "Standard",
        price: "₹24,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Custom business / workflow app",
          "Auth, database & cloud sync",
          "Admin panel & analytics view",
          "Testing & launch support",
        ],
      },
      {
        name: "Pro",
        price: "₹49,999+",
        subtitle: "Full-Scale Product",
        features: [
          "End-to-end Android / iOS / Web app",
          "AI / API integrations & automation",
          "Custom design system & scaling",
          "Dedicated maintenance options",
        ],
      },
    ],
    "website-development": [
      {
        name: "Starter",
        price: "₹7,999",
        subtitle: "Portfolio / Landing Site",
        features: [
          "Single-page modern responsive UI",
          "WhatsApp & contact integration",
          "Fast SEO-ready deployment",
          "1 round of content updates",
        ],
      },
      {
        name: "Standard",
        price: "₹16,999",
        subtitle: "Most Popular",
        popular: true,
        features: [
          "Multi-page business website",
          "Custom animations & dark/light UI",
          "Domain hosting setup assistance",
          "3 revision rounds included",
        ],
      },
      {
        name: "Pro",
        price: "₹34,999+",
        subtitle: "Custom Web Application",
        features: [
          "Dynamic web app & dashboard",
          "Database, auth & custom workflows",
          "Performance & security tuning",
          "Maintenance & support plans",
        ],
      },
    ],
  },
  softwareTools: [
    {
      id: "blender",
      name: "Blender",
      shortCode: "Bl",
      iconKey: "blender",
      bgClass: "from-[#1A202C] to-[#0D1117]",
      textClass: "text-[#F5792A]",
    },
    {
      id: "iclone",
      name: "iClone",
      shortCode: "iC",
      iconKey: "iclone",
      bgClass: "from-[#142016] to-[#0A0F0B]",
      textClass: "text-[#84CC16]",
    },
    {
      id: "character-creator",
      name: "Character Creator",
      shortCode: "CC",
      iconKey: "cc",
      bgClass: "from-[#142016] to-[#0A0F0B]",
      textClass: "text-[#A3E635]",
    },
    {
      id: "marvelous-designer",
      name: "Marvelous Designer",
      shortCode: "M",
      iconKey: "marvelous",
      bgClass: "from-[#1C1917] to-[#0C0A09]",
      textClass: "text-[#FACC15]",
    },
    {
      id: "after-effects",
      name: "After Effects",
      shortCode: "Ae",
      iconKey: "ae",
      bgClass: "from-[#0F0B36] to-[#07051F]",
      textClass: "text-[#9999FF]",
    },
    {
      id: "premiere-pro",
      name: "Premiere Pro",
      shortCode: "Pr",
      iconKey: "pr",
      bgClass: "from-[#1D0C38] to-[#0D051F]",
      textClass: "text-[#D4A5FF]",
    },
    {
      id: "lumion",
      name: "Lumion",
      shortCode: "Lu",
      iconKey: "lumion",
      bgClass: "from-[#154055] to-[#0B2330]",
      textClass: "text-[#E0F2FE]",
    },
    {
      id: "unreal-engine",
      name: "Unreal Engine",
      shortCode: "U",
      iconKey: "unreal",
      bgClass: "from-[#18181B] to-[#09090B]",
      textClass: "text-white",
    },
    {
      id: "photoshop",
      name: "Photoshop",
      shortCode: "Ps",
      iconKey: "ps",
      bgClass: "from-[#001E36] to-[#001221]",
      textClass: "text-[#31A8FF]",
    },
    {
      id: "illustrator",
      name: "Illustrator",
      shortCode: "Ai",
      iconKey: "ai",
      bgClass: "from-[#330F00] to-[#1C0700]",
      textClass: "text-[#FF9A00]",
    },
    {
      id: "davinci-resolve",
      name: "DaVinci Resolve",
      shortCode: "DR",
      iconKey: "davinci",
      bgClass: "from-[#1A1C26] to-[#0D0E14]",
      textClass: "text-white",
    },
    {
      id: "ai-tools",
      name: "AI Tools (Generative)",
      shortCode: "AI",
      iconKey: "aitools",
      bgClass: "from-[#9333EA] to-[#4C1D95]",
      textClass: "text-white",
    },
  ],
  portfolioWorks: [
    {
      id: "last-warrior",
      title: "The Last Warrior",
      subtitle: "Cinematic VFX Film",
      category: "VFX",
      duration: "4:32",
      image: "/images/vfx-warrior.jpg",
      description:
        "A high-impact visual effects film featuring atmospheric particle simulations, dramatic sky replacements, composited embers, and theatrical color grading crafted at Fiction Studio.",
      tools: ["After Effects", "Blender", "DaVinci Resolve"],
      year: "2026",
      quoteOption: "VFX video",
      objectPosition: "object-top",
    },
    {
      id: "tu-mori-duniya",
      title: "Tu Mori Duniya",
      subtitle: "Wedding Music Video",
      category: "Video Editing",
      duration: "3:18",
      image: "/images/video-wedding.jpg",
      description:
        "An emotional cinematic wedding film edit crafted with rhythmic storytelling, warm golden color tones, seamless speed-ramps, and custom audio mastering.",
      tools: ["Premiere Pro", "After Effects", "Color Grading"],
      year: "2026",
      quoteOption: "Video Editing",
    },
    {
      id: "modern-home",
      title: "Modern Home – 1800 sq.ft.",
      subtitle: "3D Design & Walkthrough",
      category: "Home Design",
      duration: "3:07",
      image: "/images/home-design.jpg",
      description:
        "Complete architectural visualization for a contemporary 1800 sq.ft. two-story villa — including floor plans, dusk exterior rendering, interior lighting studies, and a smooth walkthrough.",
      tools: ["Floor Plan", "3D Modeling", "Walkthrough"],
      year: "2026",
      quoteOption: "Home design",
    },
    {
      id: "beyond-earth",
      title: "Beyond Earth",
      subtitle: "AI Cinematic Short",
      category: "AI Videography",
      duration: "2:45",
      image: "/images/ai-astronaut.jpg",
      description:
        "An imaginative sci-fi visual poem blending generative AI cinematography with traditional compositing, spatial sound design, and moody film scoring.",
      tools: ["AI Video Tools", "Compositing", "Sound Design"],
      year: "2026",
      quoteOption: "Ai video Editing",
    },
    {
      id: "studio-reel-edit",
      title: "Creator Timeline Reel",
      subtitle: "Promo & Commercial Edit",
      category: "Video Editing",
      duration: "1:15",
      image: "/images/service-video-edit.jpg",
      description:
        "Fast-paced commercial video edit engineered for high retention, featuring crisp beat cuts, multi-layer color grading, and polished sound design.",
      tools: ["Premiere Pro", "Sound Design", "Grading"],
      year: "2026",
      quoteOption: "Video Editing",
    },
    {
      id: "neon-motion-ad",
      title: "Kinetic Wave Promo",
      subtitle: "Motion Graphics & Animation",
      category: "Animation",
      duration: "0:58",
      image: "/images/service-motion.jpg",
      description:
        "Dynamic 2D/3D motion graphics reel combining luminous light trails, fluid typography transitions, and crisp glassmorphic geometric elements.",
      tools: ["After Effects", "Motion Design", "Cinema FX"],
      year: "2026",
      quoteOption: "Video Editing",
    },
    {
      id: "hero-character-3d",
      title: "Heroic Character Bust",
      subtitle: "Sculpt, Retopo & 3D Render",
      category: "3D",
      duration: "2:12",
      image: "/images/service-3d.jpg",
      description:
        "Full 3D character production breakdown moving from matte clay sculpting to clean wireframe topology and photorealistic rim-lit final render.",
      tools: ["Blender", "Sculpting", "PBR Shading"],
      year: "2026",
      quoteOption: "VFX video",
    },
    {
      id: "portrait-retouch-design",
      title: "Editorial Portrait Grade",
      subtitle: "Photo Manipulation & Retouch",
      category: "Photo Editing",
      duration: "Still",
      image: "/images/service-photo.jpg",
      description:
        "Dramatic before-and-after portrait transformation demonstrating skin retouching, moody split lighting, and cinematic color balancing.",
      tools: ["Photoshop", "Color Grading", "Retouching"],
      year: "2026",
      quoteOption: "Photo Editing",
      objectPosition: "object-top",
    },
  ],
  digitalSolutions: [
    {
      id: "fiction-stock-ai",
      name: "Fiction Stock AI",
      kind: "Websites",
      description:
        "AI-powered pharmacy stock management & smart inventory tracking web app.",
      status: "Live",
      url: "https://fictionstock.ai.studio/",
      ctaLabel: "Visit Website",
      gradient: "from-[#9B3BFF] via-[#7016D4] to-[#4A0896]",
      iconName: "boxes",
    },
    {
      id: "fiction-travel",
      name: "Fiction Travel",
      kind: "Websites",
      description:
        "Smart travel planner and itinerary manager for memorable journeys.",
      status: "Live",
      url: "https://fictiontravel.ai.studio/",
      ctaLabel: "Visit Website",
      gradient: "from-[#49A3FF] via-[#2574F5] to-[#1748B8]",
      iconName: "plane",
    },
    {
      id: "anil-3d-portfolio",
      name: "Anil 3D Portfolio",
      kind: "Websites",
      description:
        "Interactive 3D creative showcase and personal portfolio website.",
      status: "Live",
      url: "https://anil-fiction-portfolio.netlify.app",
      ctaLabel: "Visit Website",
      gradient: "from-[#391B6B] via-[#211042] to-[#110824]",
      iconName: "monitor",
    },
    {
      id: "child-dose-calculator",
      name: "Child Dose Calculator",
      kind: "Websites",
      description:
        "Clean, practical pediatric dosage calculator built for quick daily use.",
      status: "Live",
      url: "https://child-dose-calculator-by-anil.netlify.app",
      ctaLabel: "Visit Website",
      gradient: "from-[#28C7A5] via-[#0F9D85] to-[#0B6F60]",
      iconName: "calculator",
    },
    {
      id: "fiction-health-app",
      name: "Fiction Health",
      kind: "Applications",
      description:
        "Upcoming health utility tools and smart everyday wellness resources.",
      status: "Coming Soon",
      ctaLabel: "Notify on WhatsApp",
      gradient: "from-[#FFBE55] via-[#FF8F2D] to-[#E66312]",
      iconName: "heart",
      quoteOption: "App development",
    },
    {
      id: "custom-client-builds",
      name: "Custom Client Web & App",
      kind: "Applications",
      description:
        "Tailored business websites, Android apps, dashboards & workflow tools built for clients.",
      status: "Custom",
      ctaLabel: "Start Your Build",
      gradient: "from-[#7C3AED] via-[#5B21B6] to-[#3B0764]",
      iconName: "smartphone",
      quoteOption: "Website Development",
    },
  ],
  sourceCodes: [
    {
      id: "buy-fiction-stock",
      title: "Fiction Stock AI — Pharmacy Web App",
      category: "Websites",
      price: "₹1,499",
      originalPrice: "₹2,999",
      image: "/images/service-app.jpg",
      description:
        "Complete AI-powered pharmacy stock management & inventory tracker source code with clean responsive UI.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      deliveryType: "Drive & GitHub",
      demoUrl: "https://fictionstock.ai.studio/",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-fiction-travel",
      title: "Fiction Travel — Trip Planner Website",
      category: "Websites",
      price: "₹999",
      originalPrice: "₹1,999",
      image: "/images/service-web.jpg",
      description:
        "Modern travel planner & itinerary manager website source code ready for instant hosting.",
      techStack: ["React", "Tailwind CSS", "Vite"],
      deliveryType: "Google Drive",
      demoUrl: "https://fictiontravel.ai.studio/",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-3d-portfolio",
      title: "Anil 3D Portfolio Website Code",
      category: "Websites",
      price: "₹799",
      originalPrice: "₹1,499",
      image: "/images/service-motion.jpg",
      description:
        "Interactive 3D creative portfolio template for editors, VFX artists, and developers.",
      techStack: ["Next.js", "3D UI", "Tailwind CSS"],
      deliveryType: "GitHub",
      demoUrl: "https://anil-fiction-portfolio.netlify.app",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-child-dose",
      title: "Child Dose Calculator App Code",
      category: "Applications",
      price: "₹499",
      originalPrice: "₹999",
      image: "/images/service-app.jpg",
      description:
        "Lightweight pediatric dosage calculator utility app source code with mobile-first UI.",
      techStack: ["HTML/CSS/JS", "Utility App"],
      deliveryType: "Google Drive",
      demoUrl: "https://child-dose-calculator-by-anil.netlify.app",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-ae-motion-pack",
      title: "Kinetic Reels Motion Pack (.AEP)",
      category: "Project Files",
      software: "After Effects",
      price: "₹399",
      originalPrice: "₹799",
      image: "/images/service-motion.jpg",
      description:
        "Editable After Effects project files for viral reels, glowing transitions & kinetic titles.",
      techStack: [".AEP", "No Plugins", "4K Ready"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-pr-wedding-lut",
      title: "Cinematic Wedding Edit Pack (.PRPROJ)",
      category: "Project Files",
      software: "Premiere Pro",
      price: "₹499",
      originalPrice: "₹999",
      image: "/images/service-video-edit.jpg",
      description:
        "Premiere Pro timeline templates, golden wedding LUTs & smooth speed-ramp presets.",
      techStack: [".PRPROJ", "LUTs", "SFX"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-blender-character",
      title: "Heroic Warrior Bust (.BLEND)",
      category: "Project Files",
      software: "Blender",
      price: "₹599",
      originalPrice: "₹1,199",
      image: "/images/service-3d.jpg",
      description:
        "Clean sculpted Blender character bust with topology, shaders & studio lighting setup.",
      techStack: [".BLEND", "FBX", "PBR Textures"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-ps-poster-psd",
      title: "Cinematic Portrait Grade (.PSD)",
      category: "Project Files",
      software: "Photoshop",
      price: "₹199",
      originalPrice: "₹399",
      image: "/images/service-photo.jpg",
      description:
        "Layered Photoshop retouching & split-light poster manipulation template ready to swap photos.",
      techStack: [".PSD", "Smart Objects"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-photo-prompts",
      title: "50+ Cinematic Photo Prompts Pack",
      category: "Prompts",
      price: "₹149",
      originalPrice: "₹299",
      image: "/images/vfx-warrior.jpg",
      description:
        "Tested hyper-realistic studio portrait, fantasy warrior & wedding photography AI prompt PDF.",
      techStack: ["Midjourney", "Nano Banana", "PDF"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
    {
      id: "buy-ai-video-prompts",
      title: "AI Sci-Fi & Reel Video Prompts",
      category: "Prompts",
      price: "₹199",
      originalPrice: "₹499",
      image: "/images/ai-astronaut.jpg",
      description:
        "Camera-movement, lighting & storytelling prompt blueprints for cinematic AI short films.",
      techStack: ["AI Video", "Storyboarding", "PDF"],
      deliveryType: "Google Drive",
      downloadUrl: "",
      accessMode: "after-payment",
    },
  ],
  vision: {
    eyebrow: "Our Vision",
    headlinePrefix: "The Vision Behind Fiction",
    headlineHighlight: "Studio",
    description:
      "To build a creative ecosystem where imagination, technology and storytelling come together to create meaningful visual experiences, practical digital products and real-world solutions for creators, families and businesses.",
    pillars: [
      {
        title: "Our Mission",
        description:
          "Deliver high-quality creative and digital solutions that inspire, inform and add real value.",
        iconName: "target",
      },
      {
        title: "Our Values",
        description:
          "Creativity, Quality, Innovation, Reliability and Simplicity in every single project.",
        iconName: "lightbulb",
      },
      {
        title: "Our Goal",
        description:
          "To grow Fiction Studio as a trusted creative and digital brand from Odisha to a global audience.",
        iconName: "chart",
      },
    ],
    journeyHeading: "From Passion to Multi-Disciplinary Studio",
    journey: [
      {
        step: "01",
        title: "Visual Storytelling Roots",
        desc: "Started with a deep passion for editing, photo manipulation, and turning everyday moments into cinematic visuals.",
        iconName: "film",
      },
      {
        step: "02",
        title: "VFX, 3D & AI Cinematography",
        desc: "Expanded into rotoscoping, compositing, green screen magic, 3D characters, and next-gen AI story & music videos.",
        iconName: "sparkles",
      },
      {
        step: "03",
        title: "Architectural Home Design",
        desc: "Brought spatial imagination to real life with functional floor plans, structural layouts, front elevations, and 3D renders.",
        iconName: "home",
      },
      {
        step: "04",
        title: "Websites & Digital Products",
        desc: "Built and hosted real-world tools like Fiction Stock AI, Fiction Travel, Child Dose Calculator, and custom client sites.",
        iconName: "code",
      },
    ],
    approachTitle: "One Creative Mind. Endless Possibilities.",
    approachBody:
      "I'm Anil Bukharia from Bargarh, Odisha. What makes Fiction Studio unique is that visual art and practical technology live under one roof — whether you need a cinematic wedding edit, a viral AI reel, a clean VFX composite, a modern 3D home plan, or a live website and app built from scratch, every detail receives personal founder-led attention.",
  },
  inquiries: [
    {
      id: "inq-1",
      name: "Rakesh Sahu",
      contact: "9861001122",
      subject: "VFX video",
      message: "Need a 45 sec cinematic VFX promo video with green screen cleanup.",
      source: "Quote Modal",
      createdAt: "2 hours ago",
      read: false,
    },
    {
      id: "inq-2",
      name: "Priya Meher",
      contact: "priya.meher@example.com",
      subject: "Home design",
      message: "Looking for 1600 sq.ft. 2D floor plan and 3D front elevation.",
      source: "Contact Page",
      createdAt: "5 hours ago",
      read: false,
    },
    {
      id: "inq-3",
      name: "Sambit Nayak",
      contact: "9437003344",
      subject: "Website Development",
      message: "Want a modern business portfolio website with WhatsApp integration.",
      source: "Quote Modal",
      createdAt: "1 day ago",
      read: true,
    },
  ],
  adminSettings: {
    totalViewsLabel: "5M+",
  },
};
