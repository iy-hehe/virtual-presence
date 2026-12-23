import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CapabilitySection } from "@/features/landing/components/capability-section";
import { ClosingSection } from "@/features/landing/components/closing-section";
import { HeroSection } from "@/features/landing/components/hero-section";
import { SecuritySection } from "@/features/landing/components/security-section";
import { StatusSection } from "@/features/landing/components/status-section";
import { WorkflowSection } from "@/features/landing/components/workflow-section";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        Lewati ke konten utama
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <HeroSection />
        <CapabilitySection />
        <WorkflowSection />
        <SecuritySection />
        <StatusSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
