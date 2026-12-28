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

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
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
    items: [
      "AI Story Video",
      "AI Music Video",
      "AI Reels",
      "AI Ads",
    ],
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
    items: [
      "Ad Making",
      "Motion Reels",
    ],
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
    items: [
      "Rotoscoping",
      "Green Screen Removing",
      "Effects Making",
    ],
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
    items: [
      "Assets Making",
      "Character Making",
    ],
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
    items: [
      "2D Animation",
      "3D Animation",
    ],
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
];

export const PRICING_PACKAGES: Record<string, PricingTier[]> = {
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
};
