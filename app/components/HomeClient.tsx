"use client";

import React, { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { HeroSection } from "./HeroSection";
import { StatsBar } from "./StatsBar";
import { ServicesSection } from "./ServicesSection";
import { ProjectsSection } from "./ProjectsSection";
import { WebsitesSection } from "./WebsitesSection";
import { AppStoreSection } from "./AppStoreSection";
import { ProcessSection } from "./ProcessSection";
import { CtaBanner } from "./CtaBanner";
import { SiteFooter } from "./SiteFooter";
import { QuoteModal } from "./QuoteModal";

export function HomeClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (defaultService?: string) => {
    setQuoteService(defaultService);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader onOpenQuote={handleOpenQuote} />
      <main className="flex-1">
        <HeroSection onOpenQuote={() => handleOpenQuote()} />
        <StatsBar />
        <ServicesSection onSelectService={handleOpenQuote} />
        <ProjectsSection onOpenQuote={handleOpenQuote} />
        <WebsitesSection />
        <AppStoreSection onOpenQuote={handleOpenQuote} />
        <ProcessSection />
        <CtaBanner onOpenQuote={() => handleOpenQuote()} />
      </main>
      <SiteFooter />
      <QuoteModal
        open={quoteOpen}
        defaultService={quoteService}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}
