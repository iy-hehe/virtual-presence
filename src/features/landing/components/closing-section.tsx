import { Container } from "@/components/layout/container";

export function ClosingSection() {
  return (
    <section
      aria-labelledby="penutup-title"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-16">
          <div className="lg:col-span-8">
            <h2 id="penutup-title" className="display-secondary text-ink">
              Anda mengirim foto, lalu sistem menetapkan kehadiran.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end">
            <p className="body-small max-w-[24rem] text-muted">
              Baca urutan lengkapnya dan aturan data wajah sebelum Anda memakai
              kamera.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#alur-presensi" className="pill-primary">
                Lihat alur presensi
              </a>
              <a href="#data-wajah" className="pill-secondary">
                Aturan data wajah
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
