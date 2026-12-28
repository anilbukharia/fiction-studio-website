import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Allura } from "next/font/google";
import { SiteContentProvider } from "./context/SiteContentContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FICTION STUDIO — Anil Bukharia | Creative Studio & Digital Experiences",
  description:
    "Turning imagination into visual reality. VFX, Video Editing, AI Videography, Home Design, App & Web Development by Anil Bukharia, Odisha, India.",
  verification: {
    google: "f67HHidR72CC3BjfmCtdjJhuZazljmETUQ6inncytxg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${allura.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-[#15111E] overflow-x-clip">
        <SiteContentProvider>{children}</SiteContentProvider>
      </body>
    </html>
  );
}
