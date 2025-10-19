"use client";

import { useState } from "react";
import { Navbar } from "./components/navbar";
import { HeroNew } from "./components/hero-new";
import { PlatformShowcase } from "./components/platform-showcase";
import { ValueProposition } from "./components/value-proposition";
import { TechStack } from "./components/tech-stack";
import { ScrollDrivenSteps } from "./components/scroll-driven-steps";
import { Features } from "./components/features";
import { FinalCTA } from "./components/final-cta";
import { ReportRequestModal } from "./components/report-request-modal";
import { Footer } from "./components/footer";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--md-sys-color-background)' }}>
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <HeroNew onOpenModal={() => setIsModalOpen(true)} />
      <PlatformShowcase />
      <ValueProposition />
      <TechStack />
      <ScrollDrivenSteps />
      <Features />
      <FinalCTA onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <ReportRequestModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
