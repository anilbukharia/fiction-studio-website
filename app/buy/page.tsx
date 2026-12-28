import type { Metadata } from "next";
import { BuyStorePageClient } from "../components/BuyStorePageClient";

export const metadata: Metadata = {
  title: "Buy — FICTION STUDIO | Websites, Apps, Project Files & Prompts",
  description:
    "Buy ready-to-host websites, applications, software-wise project files, and tested AI prompts from Fiction Studio. Instant delivery via Google Drive or GitHub after payment.",
};

export default function BuyPage() {
  return <BuyStorePageClient />;
}
