import { ArrowRight } from "lucide-react";

const summary = [
  { label: "Pengguna", value: "KA SP · Ahli gizi · Akuntan" },
  { label: "Modul pertama", value: "Presensi dengan verifikasi wajah" },
  { label: "Penentu status", value: "Sistem, bukan kamera" },
];

function ClosingSection() {
  return (
    <section aria-labelledby="penutup-heading" className="bg-ivory">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-start lg:gap-16 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-secondary">
            Ringkasan
          </p>
          <h2
            id="penutup-heading"
            className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
          >
            Mulai dari alur yang dapat diperiksa.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-text">
            Telusuri kembali langkah pendaftaran wajah dan batas data yang
            dijaga, lalu sesuaikan penerapannya dengan aturan operasional SP.
          </p>

          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#alur"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-forest px-5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              Baca alur presensi
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#keamanan"
              className="text-sm font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              Periksa prinsip keamanan
            </a>
          </div>
        </div>

        <dl className="border-b border-forest/15 lg:col-span-5">
          {summary.map((item) => (
            <div
              key={item.label}
              className="grid gap-1 border-t border-forest/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-4"
            >
              <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-text">
                {item.label}
              </dt>
              <dd className="text-sm font-medium text-forest">{item.value}</dd>
            </div>
          ))}
          <div className="border-t border-forest/15 py-5">
            <p className="text-xs leading-relaxed text-muted-text">
              Hak akses mengikuti peran yang ditetapkan di sistem.
            </p>
          </div>
        </dl>
      </div>
    </section>
  );
}

export { ClosingSection };
