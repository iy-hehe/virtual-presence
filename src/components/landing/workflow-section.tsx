import { Container } from "@/components/layout/container";

const steps = [
  {
    number: "01",
    title: "Izin kamera",
    description:
      "Halaman presensi meminta izin saat tombol kamera ditekan. Tidak ada permintaan izin otomatis ketika halaman dibuka.",
    screen: "Permintaan izin browser",
    span: "lg:col-span-6",
  },
  {
    number: "02",
    title: "Posisi wajah",
    description:
      "Panduan di layar menunjukkan posisi wajah. Kamera menampilkan pratinjau langsung tanpa animasi pemindaian.",
    screen: "Pratinjau kamera dan bingkai",
    span: "lg:col-span-6",
  },
  {
    number: "03",
    title: "Pratinjau dan konfirmasi",
    description:
      "Gambar yang diambil ditampilkan lebih dulu. Staf memeriksa hasilnya lalu mengonfirmasi, atau mengulang pengambilan.",
    screen: "Gambar hasil ambil",
    span: "lg:col-span-5",
  },
  {
    number: "04",
    title: "Verifikasi backend",
    description:
      "Gambar dikirim ke endpoint backend yang disetujui. Frontend menunggu hasil dan tidak menilai identitas sendiri.",
    screen: "Status proses",
    span: "lg:col-span-7",
  },
  {
    number: "05",
    title: "Status kehadiran",
    description:
      "Status verifikasi dan status kehadiran ditampilkan terpisah. Kehadiran baru tercatat setelah backend memberi keputusan.",
    screen: "Dua status terpisah",
    span: "md:col-span-2 lg:col-span-12",
  },
] as const;

export function WorkflowSection() {
  return (
    <section
      id="alur-presensi"
      className="section-space bg-night"
      aria-labelledby="alur-title"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <p className="text-[16px] leading-[1.6] font-medium text-teal">
              Alur presensi
            </p>
            <h2
              id="alur-title"
              className="mt-4 max-w-[18em] text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-white text-balance md:text-[32px]"
            >
              Lima langkah dari izin kamera sampai keputusan backend.
            </h2>
          </div>
          <p className="max-w-md text-[16.5px] leading-[1.6] text-white/70 lg:col-span-4 lg:pb-1">
            Setiap langkah punya keadaan sendiri yang ditampilkan di layar.
            Detail tombol dan label mengikuti implementasi halaman presensi.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12">
          {steps.map((step) => (
            <li
              key={step.number}
              className={`flex h-full flex-col rounded-md bg-overlay p-6 sm:p-8 ${step.span}`}
            >
              <p
                aria-hidden="true"
                className="text-[16px] leading-[1.34] font-medium text-teal tabular-nums"
              >
                {step.number}
              </p>
              <h3 className="mt-5 text-[19px] leading-[1.3] font-medium text-white md:text-[20px]">
                {step.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.5] text-white/70">
                {step.description}
              </p>
              <div className="mt-auto border-t border-white/10 pt-4">
                <p className="text-[16px] leading-[1.34] text-white/60">
                  Yang tampil
                </p>
                <p className="mt-1 text-[16px] leading-[1.34] font-medium text-white">
                  {step.screen}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
