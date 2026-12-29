import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const modules = [
  {
    name: "Halaman informasi",
    detail: "Penjelasan alur dan status modul.",
    available: true,
  },
  {
    name: "Masuk ke akun",
    detail: "Belum ada alur masuk atau sesi staf.",
    available: false,
  },
  {
    name: "Pendaftaran wajah",
    detail: "Belum ada alur untuk mendaftarkan wajah staf.",
    available: false,
  },
  {
    name: "Presensi staf",
    detail: "Pengambilan foto dan pencatatan kehadiran belum aktif.",
    available: false,
  },
] as const;

export function StageSection() {
  return (
    <section
      id="tahap"
      tabIndex={-1}
      aria-labelledby="tahap-title"
      className="section-space bg-white"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <h2 id="tahap-title" className="section-title text-ink">
              Halaman informasi, belum aplikasi presensi.
            </h2>
            <p className="body-copy mt-5 max-w-[28rem] text-muted">
              Halaman ini menjelaskan rancangan modul pertama. Masuk ke akun,
              pendaftaran wajah, dan presensi belum tersedia.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="feature-title text-ink">Status modul</h3>
            <ul className="mt-4" aria-label="Status modul aplikasi">
              {modules.map((module) => (
                <li
                  key={module.name}
                  className="flex flex-col gap-3 border-t border-line py-5 last:border-b sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="feature-title text-ink">{module.name}</p>
                    <p className="body-small mt-1 text-muted">
                      {module.detail}
                    </p>
                  </div>
                  <p
                    className={cn(
                      "shrink-0 text-[14px] leading-[1.5] font-semibold",
                      module.available ? "text-ink" : "text-muted",
                    )}
                  >
                    {module.available ? "Tersedia" : "Belum tersedia"}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
