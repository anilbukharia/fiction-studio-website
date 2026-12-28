export type ProjectCategory = "All" | "VFX" | "Editing" | "AI Video" | "Home Design";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  scrimClass: string;
  iconName:
    | "clapperboard"
    | "film"
    | "sparkles"
    | "home"
    | "code"
    | "monitor";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  duration: string;
  image: string;
  description: string;
  tools: string[];
  year: string;
}

export interface WebsiteItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  description: string;
  tag: string;
  accentGradient: string;
  badgeColor: string;
  iconName: "boxes" | "plane" | "cube" | "calculator";
}

export interface AppProductItem {
  id: string;
  name: string;
  description: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
  iconName: "box" | "plane" | "heart" | "grid";
  iconGradient: string;
  mutedButton?: boolean;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  iconName: "message" | "layers" | "play" | "refresh" | "check";
}

export const STATS = [
  { value: "200+", label: "Projects Completed", mobileLabel: "Projects", iconName: "clapperboard" as const },
  { value: "50+", label: "Happy Clients", mobileLabel: "Clients", iconName: "users" as const },
  { value: "5M+", label: "Total Video Views", mobileLabel: "Views", iconName: "play" as const },
  { value: "10+", label: "Digital Products", mobileLabel: "Products", iconName: "layers" as const },
  { value: "5+", label: "Years Experience", mobileLabel: "Years", iconName: "calendar" as const },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "vfx",
    title: "VFX",
    shortTitle: "VFX",
    description: "Cinematic VFX, CGI, Compositing & VFX Ads",
    image: "/images/vfx-warrior.jpg",
    scrimClass: "service-scrim",
    iconName: "clapperboard",
  },
  {
    id: "editing",
    title: "Video Editing",
    shortTitle: "Video Editing",
    description: "Wedding, Reels, YouTube & Promotional",
    image: "/images/video-wedding.jpg",
    scrimClass: "service-scrim-edit",
    iconName: "film",
  },
  {
    id: "ai-video",
    title: "AI Videography",
    shortTitle: "AI Videography",
    description: "AI Films, Music Videos, Reels & Motion Graphics",
    image: "/images/ai-astronaut.jpg",
    scrimClass: "service-scrim-ai",
    iconName: "sparkles",
  },
  {
    id: "home-design",
    title: "Home Design",
    shortTitle: "Home Design",
    description: "Floor Plan, 3D Design, Interior & Exterior",
    image: "/images/home-design.jpg",
    scrimClass: "service-scrim-home",
    iconName: "home",
  },
  {
    id: "app-dev",
    title: "App Development",
    shortTitle: "App Development",
    description: "Android Apps, Web Apps & Custom Software",
    image: "/images/service-app.jpg",
    scrimClass: "service-scrim-ai",
    iconName: "code",
  },
  {
    id: "web-dev",
    title: "Web Development",
    shortTitle: "Web Development",
    description: "Portfolio, Business Sites & Web Applications",
    image: "/images/service-web.jpg",
    scrimClass: "service-scrim",
    iconName: "monitor",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "VFX",
  "Editing",
  "AI Video",
  "Home Design",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "last-warrior",
    title: "The Last Warrior",
    subtitle: "Cinematic VFX Film",
    category: "VFX",
    duration: "4:32",
    image: "/images/vfx-warrior.jpg",
    description:
      "A high-impact visual effects short featuring atmospheric particle simulations, dramatic sky replacements, composited embers, and theatrical color grading crafted at Fiction Studio.",
    tools: ["After Effects", "Blender", "DaVinci Resolve"],
    year: "2026",
  },
  {
    id: "tu-mori-duniya",
    title: "Tu Mori Duniya",
    subtitle: "Wedding Music Video",
    category: "Editing",
    duration: "3:18",
    image: "/images/video-wedding.jpg",
    description:
      "An emotional cinematic wedding film edit crafted with rhythmic storytelling, warm golden color tones, seamless speed-ramps, and custom audio mastering.",
    tools: ["Premiere Pro", "After Effects", "Color Grading"],
    year: "2026",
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
    tools: ["3D Modeling", "Architectural Render", "Walkthrough"],
    year: "2026",
  },
  {
    id: "beyond-earth",
    title: "Beyond Earth",
    subtitle: "AI Cinematic Short",
    category: "AI Video",
    duration: "2:45",
    image: "/images/ai-astronaut.jpg",
    description:
      "An imaginative sci-fi visual poem blending generative AI cinematography with traditional compositing, spatial sound design, and moody film scoring.",
    tools: ["AI Video Tools", "Compositing", "Sound Design"],
    year: "2026",
  },
];

export const CREATED_WEBSITES: WebsiteItem[] = [
  {
    id: "web-fiction-stock",
    name: "Fiction Stock AI",
    domain: "fictionstock.ai.studio",
    url: "https://fictionstock.ai.studio/",
    description: "Pharmacy Stock Management",
    tag: "AI Web App",
    accentGradient: "from-[#9B3BFF] via-[#7016D4] to-[#460892]",
    badgeColor: "text-[#6A14CC] bg-[#F3EAFF]",
    iconName: "boxes",
  },
  {
    id: "web-fiction-travel",
    name: "Fiction Travel",
    domain: "fictiontravel.ai.studio",
    url: "https://fictiontravel.ai.studio/",
    description: "Travel Planner & Trip Manager",
    tag: "Travel Platform",
    accentGradient: "from-[#49A3FF] via-[#2574F5] to-[#1748B8]",
    badgeColor: "text-[#1E5ED1] bg-[#EAF2FF]",
    iconName: "plane",
  },
  {
    id: "web-3d-portfolio",
    name: "Anil 3D Portfolio",
    domain: "anil-fiction-portfolio.netlify.app",
    url: "https://anil-fiction-portfolio.netlify.app",
    description: "Interactive 3D Creative Showcase",
    tag: "3D Portfolio",
    accentGradient: "from-[#3B1E6E] via-[#241347] to-[#120A24]",
    badgeColor: "text-[#4D238E] bg-[#F0E8FC]",
    iconName: "cube",
  },
  {
    id: "web-child-dose",
    name: "Child Dose Calculator",
    domain: "child-dose-calculator-by-anil.netlify.app",
    url: "https://child-dose-calculator-by-anil.netlify.app",
    description: "Pediatric Dosage Utility Tool",
    tag: "Health Utility",
    accentGradient: "from-[#28C7A5] via-[#0F9D85] to-[#0B6F60]",
    badgeColor: "text-[#0D7D6A] bg-[#E6FAF5]",
    iconName: "calculator",
  },
];

export const APP_PRODUCTS: AppProductItem[] = [
  {
    id: "fiction-stock-ai",
    name: "Fiction Stock AI",
    description: "Pharmacy Stock Management",
    ctaLabel: "Open App",
    href: "https://fictionstock.ai.studio/",
    external: true,
    iconName: "box",
    iconGradient: "from-[#A145FF] via-[#7A20DC] to-[#5610AD]",
  },
  {
    id: "fiction-travel",
    name: "Fiction Travel",
    description: "Travel Planner & Trip Manager",
    ctaLabel: "Open App",
    href: "https://fictiontravel.ai.studio/",
    external: true,
    iconName: "plane",
    iconGradient: "from-[#4FA3FF] via-[#2776F5] to-[#1D54C8]",
  },
  {
    id: "fiction-health",
    name: "Fiction Health",
    description: "Health Tools & Resources",
    ctaLabel: "Coming Soon",
    href: "#contact",
    iconName: "heart",
    iconGradient: "from-[#FFBE55] via-[#FF8F2D] to-[#E66312]",
    mutedButton: true,
  },
  {
    id: "more-apps",
    name: "More Apps",
    description: "Upcoming Creative Applications",
    ctaLabel: "View Roadmap",
    href: "#contact",
    iconName: "grid",
    iconGradient: "from-[#A7A1B3] via-[#7F788C] to-[#5A5466]",
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: "01",
    title: "Discuss",
    description: "Understand your idea and needs.",
    iconName: "message",
  },
  {
    number: "02",
    title: "Plan",
    description: "Create a clear creative approach.",
    iconName: "layers",
  },
  {
    number: "03",
    title: "Create",
    description: "Design, edit and bring it to life.",
    iconName: "play",
  },
  {
    number: "04",
    title: "Review",
    description: "Share, get feedback and refine.",
    iconName: "refresh",
  },
  {
    number: "05",
    title: "Deliver",
    description: "Final output in the best quality.",
    iconName: "check",
  },
];
