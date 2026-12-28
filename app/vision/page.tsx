import type { Metadata } from "next";
import { VisionPageClient } from "../components/VisionPageClient";

export const metadata: Metadata = {
  title: "Vision — FICTION STUDIO | Anil Bukharia",
  description:
    "Discover the mission, values, journey, and creative vision behind Fiction Studio by Anil Bukharia from Odisha, India.",
};

export default function VisionPage() {
  return <VisionPageClient />;
}
