import { Info } from "lucide-react";

const steps = [
  {
    index: "01",
    title: "Izin kamera",
    description:
      "Kamera hanya diminta melalui tindakan pengguna. Penolakan izin ditangani dengan penjelasan, bukan diabaikan.",
  },
  {
    index: "02",
    title: "Posisi wajah",
    description:
      "Bingkai membantu menempatkan wajah pada jarak dan pencahayaan yang memadai sebelum gambar diambil.",
  },
  {
    index: "03",
    title: "Konfirmasi gambar",
    description:
      "Pratinjau hasil tangkapan ditampilkan lebih dulu. Pengiriman tidak pernah terjadi otomatis.",
  },
  {
    index: "04",
    title: "Pemeriksaan sistem",
    description:
      "Gambar dikirim untuk diperiksa. Hasil akhir mengikuti jawaban sistem, bukan tebakan aplikasi.",
  },
];

function WorkflowSection() {
  return (
    <section
      id="alur"
      aria-labelledby="alur-heading"
      className="scroll-mt-16 border-b border-border bg-ivory"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-secondary">
              Alur presensi
            </p>
            <h2
              id="alur-heading"
              className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              Empat langkah, tanpa jalan pintas
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-text">
              Urutan ini memastikan gambar yang dikirim benar-benar disetujui
              pengguna, dan hasilnya menunggu pemeriksaan sistem.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-muted-text lg:col-span-5 lg:justify-self-end">
            Tidak ada hasil verifikasi yang ditampilkan sebelum sistem memberi
            jawaban.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-10 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step.index} className="border-t border-forest/15 py-7">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs tabular-nums text-forest-secondary/80">
                  {step.index}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-forest">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-text sm:pl-9">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex items-start gap-3 border-l-2 border-info py-1 pl-4">
          <Info
            className="mt-0.5 size-4 shrink-0 text-info"
            strokeWidth={1.75}
            aria-hidden
          />
          <p className="max-w-3xl text-xs leading-relaxed text-muted-text">
            Izin kamera dapat ditolak atau perangkat tidak memiliki kamera.
            Antarmuka menjelaskan penyebabnya dan menyediakan percobaan ulang —
            kamera tidak pernah diaktifkan diam-diam.
          </p>
        </div>
      </div>
    </section>
  );
}

export { WorkflowSection };
