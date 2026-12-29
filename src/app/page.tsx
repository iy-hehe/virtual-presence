import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ClosingSection } from "@/features/landing/components/closing-section";
import { DataSection } from "@/features/landing/components/data-section";
import { FaqSection } from "@/features/landing/components/faq-section";
import { HeroSection } from "@/features/landing/components/hero-section";
import { PrincipleBand } from "@/features/landing/components/principle-band";
import { RolesSection } from "@/features/landing/components/roles-section";
import { StageSection } from "@/features/landing/components/stage-section";
import { StatusSection } from "@/features/landing/components/status-section";
import { WorkflowSection } from "@/features/landing/components/workflow-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1">
        <HeroSection />
        <PrincipleBand />
        <WorkflowSection />
        <StatusSection />
        <DataSection />
        <RolesSection />
        <StageSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
