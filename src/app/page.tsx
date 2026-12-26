import { DataSection } from "@/components/landing/data-section";
import { FaqSection } from "@/components/landing/faq-section";
import { Hero } from "@/components/landing/hero";
import { RolesSection } from "@/components/landing/roles-section";
import { StatusSection } from "@/components/landing/status-section";
import { SystemStatement } from "@/components/landing/system-statement";
import { WorkflowSection } from "@/components/landing/workflow-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <SystemStatement />
        <WorkflowSection />
        <DataSection />
        <StatusSection />
        <RolesSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
