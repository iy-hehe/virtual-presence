import { Container } from "@/components/layout/container";

const deviceClauses = [
  {
    title: "Kamera menunggu izin Anda",
    detail:
      "Kamera tidak dibuka sebelum Anda menekan tombol kamera dan memberi izin lewat browser.",
  },
  {
    title: "Pratinjau sebelum kirim",
    detail:
      "Anda melihat foto di layar, lalu memilih mengirim atau mengambil ulang.",
  },
  {
    title: "Tidak disimpan di browser",
    detail:
      "Foto wajah dan data wajah tidak ditulis ke penyimpanan browser.",
  },
] as const;

const systemClauses = [
  {
    title: "Foto masuk ke sistem Monitoring SPPG",
    detail: "Sistem memakai foto itu hanya untuk kehadiran.",
  },
  {
    title: "Hanya untuk kehadiran",
    detail: "Sistem mencocokkan foto dengan data staf saat presensi.",
  },
  {
    title: "Keputusan ada di sistem",
    detail:
      "Layar menampilkan hasil dari sistem dan tidak menentukan identitas atau status hadir sendiri.",
  },
] as const;

export function DataSection() {
  return (
    <section
      id="data-wajah"
      tabIndex={-1}
      aria-labelledby="data-title"
      className="section-space bg-white"
    >
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2
            id="data-title"
            className="display-third max-w-[18ch] text-ink lg:col-span-7"
          >
            Rancangan: foto wajah tidak disimpan di browser.
          </h2>
          <p className="body-copy max-w-[30rem] text-muted lg:col-span-5 lg:justify-self-end lg:pb-1">
            Foto wajah hanya dipakai untuk mencatat kehadiran. Kamera baru aktif
            setelah Anda memberi izin, dan foto dikirim ke sistem setelah Anda
            memeriksanya.
          </p>
        </div>

        <div className="on-dark mt-10 overflow-hidden rounded-[32px] bg-ink text-white lg:mt-14">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                Di perangkat ini
              </p>
              <h3 className="card-title mt-2 text-white">
                Sebelum foto dikirim
              </h3>
              <p className="body-small mt-2 max-w-[26rem] text-white/75">
                Semua ini terjadi sebelum foto meninggalkan perangkat.
              </p>

              <dl className="mt-8 space-y-7">
                {deviceClauses.map((clause) => (
                  <div key={clause.title}>
                    <dt className="feature-title text-white">
                      {clause.title}
                    </dt>
                    <dd className="body-small mt-2 max-w-[27rem] text-white/75">
                      {clause.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center gap-3 px-6 py-1 text-[13px] leading-none font-semibold text-white/60 lg:flex-col lg:px-0 lg:py-10"
            >
              <span className="h-px flex-1 bg-white/20 lg:h-auto lg:w-px lg:flex-1" />
              <span className="whitespace-nowrap lg:[writing-mode:vertical-rl]">
                Garis keputusan
              </span>
              <span className="h-px flex-1 bg-white/20 lg:h-auto lg:w-px lg:flex-1" />
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[14px] leading-[1.5] font-semibold text-white/70">
                Di sistem
              </p>
              <h3 className="card-title mt-2 text-white">
                Setelah Anda mengirim foto
              </h3>
              <p className="body-small mt-2 max-w-[26rem] text-white/75">
                Hanya foto yang Anda setujui yang diproses sistem untuk
                kehadiran.
              </p>

              <dl className="mt-8 space-y-7">
                {systemClauses.map((clause) => (
                  <div key={clause.title}>
                    <dt className="feature-title text-white">
                      {clause.title}
                    </dt>
                    <dd className="body-small mt-2 max-w-[27rem] text-white/75">
                      {clause.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="border-t border-white/15 px-6 py-5 sm:px-8 lg:px-10">
            <p className="body-small text-white/75">
              Lama penyimpanan dan akses data akan mengikuti kebijakan SPPG.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
