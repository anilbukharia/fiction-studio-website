import type { Metadata } from "next";
import { PortfolioPageClient } from "../components/PortfolioPageClient";

export const metadata: Metadata = {
  title: "Portfolio — FICTION STUDIO | Anil Bukharia",
  description:
    "Explore selected creative and digital works by Fiction Studio across Photo Editing, Video Editing, AI Videography, Motion Graphics, VFX, 3D, Animation, Home Design, App Development and Website Development.",
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
