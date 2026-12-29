import { Container } from "@/components/layout/container";
import { WorkflowExplorer } from "@/features/landing/components/workflow-explorer";

export function WorkflowSection() {
  return (
    <section
      id="alur-presensi"
      tabIndex={-1}
      aria-labelledby="alur-title"
      className="section-space bg-white"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="alur-title"
            className="section-title text-ink lg:col-span-7"
          >
            Lima langkah dari izin sampai keputusan.
          </h2>
          <p className="body-copy max-w-[28rem] text-muted lg:col-span-5 lg:justify-self-end lg:pb-1">
            Pilih langkah untuk melihat apa yang terjadi di perangkat dan di
            sistem.
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <WorkflowExplorer />
        </div>
      </Container>
    </section>
  );
}
