import { Container } from "@/components/layout/container";

const roles = ["Kepala SPPG", "Ahli gizi", "Akuntan"] as const;

export function RolesSection() {
  return (
    <section
      id="peran"
      tabIndex={-1}
      aria-labelledby="peran-title"
      className="section-space bg-surface"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="peran-title"
            className="section-title text-ink lg:col-span-7"
          >
            Tiga peran, satu alur kehadiran.
          </h2>
          <p className="body-copy max-w-[28rem] text-muted lg:col-span-5 lg:justify-self-end lg:pb-1">
            Alur kehadiran ini melayani tiga peran di SPPG. Hak akses dan
            kewenangan tiap peran mengikuti aturan yang berlaku.
          </p>
        </div>

        <ul className="mt-10 border-t border-line lg:mt-14">
          {roles.map((role) => (
            <li key={role} className="border-b border-line py-6 sm:py-8">
              <span className="display-third block text-ink">{role}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
