import type { Metadata } from "next";
import { ServicesPageClient } from "../components/ServicesPageClient";

export const metadata: Metadata = {
  title: "Services & Pricing — FICTION STUDIO | Anil Bukharia",
  description:
    "Explore all 10 creative and digital services with transparent INR pricing: Photo Editing, Video Editing, AI Videography, Motion Graphics, VFX, 3D, Animation, Home Design, App & Website Development.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
