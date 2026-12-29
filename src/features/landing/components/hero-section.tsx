import { Container } from "@/components/layout/container";
import { HeroVisual } from "@/features/landing/components/hero-visual";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <h1 id="hero-title" className="display-hero text-ink">
            Kehadiran staf ditetapkan sistem.
          </h1>

          <p className="body-copy mt-6 max-w-[35rem] text-muted sm:mt-7">
            Monitoring SPPG menyiapkan modul kehadiran staf dengan pencocokan
            foto wajah. Kamera baru aktif setelah Anda memberi izin, lalu sistem
            menetapkan status kehadiran.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#alur-presensi" className="pill-primary">
              Lihat alur presensi
            </a>
            <a href="#data-wajah" className="pill-secondary">
              Aturan data wajah
            </a>
          </div>

          <p className="body-small mt-7 max-w-[34rem] text-muted">
            Modul presensi belum tersedia. Masuk ke akun, pendaftaran wajah, dan
            presensi masih dalam rancangan.
          </p>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
