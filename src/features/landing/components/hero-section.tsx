import { ArrowDown, ArrowRight, Camera, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

const assurances = [
  "Kamera aktif hanya dengan izin",
  "Biometrik tidak disimpan di browser",
  "Kamera tidak memutuskan hasil verifikasi",
];

function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 border-b border-border bg-ivory"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 pb-20 pt-14 sm:pt-18 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7 lg:pr-4">
          <Reveal trigger="mount">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-secondary">
              <span aria-hidden className="h-px w-8 bg-forest-secondary/40" />
              Monitoring SP · Modul presensi
            </p>
          </Reveal>

          <Reveal trigger="mount" delay={0.05}>
            <h1
              id="hero-heading"
              className="mt-6 max-w-2xl text-[2.25rem] font-bold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.25rem]"
            >
              Kehadiran tercatat.
              <br />
              <span className="underline decoration-leaf decoration-[3px] underline-offset-[10px]">
                Identitas terverifikasi.
              </span>
            </h1>
          </Reveal>

          <Reveal trigger="mount" delay={0.1}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-text sm:text-lg">
              Monitoring SP memantau kehadiran staf SP melalui verifikasi wajah.
              Hasil verifikasi baru ditampilkan setelah sistem Monitoring SP
              selesai memeriksa, sehingga catatan kehadiran tidak bergantung
              pada tebakan kamera.
            </p>
          </Reveal>

          <Reveal trigger="mount" delay={0.15}>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <a
                href="#alur"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-forest px-5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                Ikuti alur presensi
                <ArrowDown className="size-4" aria-hidden />
              </a>
              <a
                href="#keamanan"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                Prinsip keamanan
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </div>
          </Reveal>

          <Reveal trigger="mount" delay={0.2}>
            <ul className="mt-12 grid gap-3 border-t border-border pt-5 sm:grid-cols-3 sm:gap-5">
              {assurances.map((assurance) => (
                <li
                  key={assurance}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-text"
                >
                  <span
                    aria-hidden
                    className="mt-[6px] size-1.5 shrink-0 rounded-full bg-leaf"
                  />
                  {assurance}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal
          trigger="mount"
          delay={0.12}
          distance={24}
          className="lg:col-span-5"
        >
          <figure className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="overflow-hidden rounded-lg border border-forest/15 bg-forest"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-leaf-mist">
                  Pratinjau kamera
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-leaf">
                  <span className="size-1.5 rounded-full bg-leaf" />
                  Kamera siap
                </span>
              </div>

              <div className="relative m-4 aspect-[4/5] overflow-hidden rounded-md border border-white/10 bg-forest-secondary/50">
                <span className="absolute left-3 top-3 size-6 border-l border-t border-leaf/50" />
                <span className="absolute right-3 top-3 size-6 border-r border-t border-leaf/50" />
                <span className="absolute bottom-3 left-3 size-6 border-b border-l border-leaf/50" />
                <span className="absolute bottom-3 right-3 size-6 border-b border-r border-leaf/50" />
                <span className="absolute left-1/2 top-1/2 h-[62%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-leaf-mist/35" />

                <div className="absolute inset-x-4 bottom-5 text-center">
                  <p className="text-xs font-medium text-ivory">
                    Posisikan wajah di dalam bingkai
                  </p>
                  <p className="mt-1 text-[11px] text-leaf-mist">
                    Pastikan pencahayaan cukup
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 px-4 py-3">
                <span className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-md bg-leaf text-xs font-semibold text-forest">
                  <Camera className="size-3.5" />
                  Ambil gambar
                </span>
                <span className="inline-flex h-9 items-center justify-center rounded-md border border-white/15 px-3 text-xs font-medium text-leaf-mist">
                  Batal
                </span>
              </div>
            </div>

            <div className="relative -mt-5 ml-4 mr-6 rounded-md border border-border bg-white p-4 shadow-sm sm:ml-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-text">
                  Status verifikasi
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-semibold text-charcoal">
                  <span className="size-1.5 rounded-full bg-warning" />
                  Menunggu
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-text">
                Hasil kecocokan muncul setelah sistem selesai memeriksa gambar.
              </p>
            </div>

            <figcaption className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-muted-text">
              <ShieldCheck
                className="mt-px size-3.5 shrink-0 text-forest-secondary"
                aria-hidden
              />
              Ilustrasi antarmuka kamera. Tidak ada gambar wajah sebenarnya yang
              dimuat.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

export { HeroSection };
