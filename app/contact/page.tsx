import type { Metadata } from "next";
import { ContactPageClient } from "../components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact — FICTION STUDIO | Anil Bukharia",
  description:
    "Contact Fiction Studio in Bargarh, Odisha, India. WhatsApp/Call: 7008136191, Email: anilmeher8@gmail.com.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
