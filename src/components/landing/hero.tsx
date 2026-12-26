import { Container } from "@/components/layout/container";

const flow = [
  {
    number: "01",
    title: "Izin kamera",
    detail: "Diminta hanya saat tombol kamera ditekan.",
  },
  {
    number: "02",
    title: "Pratinjau",
    detail: "Wajah diposisikan lalu gambar diperiksa sebelum dikirim.",
  },
  {
    number: "03",
    title: "Verifikasi",
    detail: "Gambar dikirim ke backend. Frontend tidak menilai identitas.",
  },
  {
    number: "04",
    title: "Keputusan",
    detail: "Status verifikasi dan status kehadiran tampil terpisah.",
  },
] as const;

export function Hero() {
  return (
    <section className="bg-night" aria-labelledby="hero-title">
      <Container className="grid gap-12 pt-14 pb-12 sm:pt-20 sm:pb-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-24 lg:pb-16 xl:gap-16 xl:pt-32 xl:pb-20">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-[16.5px] leading-[1.6] font-medium text-teal">
            Platform pemantauan operasional SPPG
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-[12em] text-[2.375rem] leading-[1.02] font-normal tracking-[-0.045em] break-words text-white text-balance min-[390px]:text-[3rem] sm:text-[4rem] xl:text-[5rem]"
          >
            Presensi staf SPPG, jelas sampai{" "}
            <span className="text-teal">keputusan backend.</span>
          </h1>

          <p className="mt-6 max-w-[36rem] text-[16.5px] leading-[1.6] text-white/75">
            Modul pertama Monitoring SPPG mencatat presensi staf dengan
            verifikasi wajah. Keputusan kehadiran datang dari backend, bukan
            asumsi perangkat.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#alur-presensi"
              className="inline-flex h-12 items-center justify-center rounded-md bg-teal px-4 text-[16.5px] leading-[1.6] text-night transition-colors duration-200 hover:bg-teal-hover active:bg-teal-press"
            >
              Baca alur presensi
            </a>
            <a
              href="#data-wajah"
              className="inline-flex min-h-12 items-center justify-center rounded-none px-6 py-3 text-[16.5px] leading-[1.6] text-white transition-colors duration-200 hover:text-teal active:text-teal"
            >
              Soal data wajah
            </a>
          </div>

          <p className="mt-8 max-w-[36rem] text-[16px] leading-[1.45] text-white/60">
            Kamera hanya aktif setelah izin pengguna. Gambar wajah dan templat
            biometrik tidak disimpan di penyimpanan browser.
          </p>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-md bg-overlay p-6 sm:p-8 xl:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[16px] leading-[1.34] text-white/65">
                Modul presensi staf
              </p>
              <p className="text-[16px] leading-[1.34] font-medium text-teal">
                Alur
              </p>
            </div>

            <h2 className="mt-4 text-[19px] leading-[1.3] font-medium text-white md:text-[20px]">
              Satu alur kerja, dua catatan.
            </h2>

            <ol className="mt-6 border-t border-white/10">
              {flow.map((item) => (
                <li
                  key={item.number}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 border-b border-white/10 py-4"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 items-center justify-center rounded-md bg-white/10 text-[14px] leading-none font-medium text-white tabular-nums"
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[16px] leading-[1.34] font-medium text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[16px] leading-[1.34] text-white/65">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-[16px] leading-[1.4] font-medium text-teal">
              Keputusan hadir hanya keluar dari backend.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
