import type { Metadata } from "next";
import { WebAppPageClient } from "../components/WebAppPageClient";

export const metadata: Metadata = {
  title: "Web & App — FICTION STUDIO | Anil Bukharia",
  description:
    "Explore live websites and applications created by Fiction Studio including Fiction Stock AI, Fiction Travel, Anil 3D Portfolio and Child Dose Calculator.",
};

export default function WebAppPage() {
  return <WebAppPageClient />;
}
