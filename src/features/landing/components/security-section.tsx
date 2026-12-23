import { ArrowDown } from "lucide-react";

const principles = [
  {
    index: "01",
    title: "Izin eksplisit",
    description:
      "Kamera tidak pernah aktif tanpa persetujuan pengguna, dan setiap penolakan dijelaskan.",
  },
  {
    index: "02",
    title: "Tanpa penyimpanan browser",
    description:
      "Foto dan data wajah tidak disimpan di browser, termasuk setelah halaman ditutup.",
  },
  {
    index: "03",
    title: "Keputusan di sistem",
    description:
      "Pemeriksaan identitas dan kehadiran dilakukan oleh sistem. Aplikasi di perangkat tidak menentukan hasil.",
  },
  {
    index: "04",
    title: "Pengiriman terbatas",
    description:
      "Data wajah hanya dikirim ke sistem yang disetujui, bukan ke pihak ketiga atau layanan analitik.",
  },
];

function SecuritySection() {
  return (
    <section
      id="keamanan"
      aria-labelledby="keamanan-heading"
      className="scroll-mt-16 bg-forest"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
            Keamanan biometrik
          </p>
          <h2
            id="keamanan-heading"
            className="mt-4 max-w-md text-3xl font-semibold tracking-tight text-ivory sm:text-4xl"
          >
            Data wajah bukan data biasa.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-leaf-mist">
            Wajah mengidentifikasi orang. Karena itu modul ini membatasi kapan
            kamera aktif, apa yang dikirim, dan siapa yang memutuskan hasilnya.
          </p>
          <a
            href="#status"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-leaf underline-offset-4 transition-colors hover:text-ivory hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            Cara status dipisahkan
            <ArrowDown className="size-4" aria-hidden />
          </a>
        </div>

        <ul className="lg:col-span-7">
          {principles.map((principle) => (
            <li
              key={principle.index}
              className="grid gap-2 border-t border-white/15 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-5"
            >
              <span className="font-mono text-xs tabular-nums text-leaf/80">
                {principle.index}
              </span>
              <div>
                <h3 className="text-base font-semibold text-ivory">
                  {principle.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-leaf-mist">
                  {principle.description}
                </p>
              </div>
            </li>
          ))}
          <li className="border-t border-white/15 pt-5">
            <p className="text-xs leading-relaxed text-leaf-mist/80">
              Catatan sistem tidak memuat gambar wajah maupun data pribadi.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

export { SecuritySection };
