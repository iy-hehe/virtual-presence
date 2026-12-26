import { Container } from "@/components/layout/container";

const clauses = [
  {
    label: "Izin diminta lebih dulu",
    detail:
      "Kamera tidak diakses sebelum pengguna menekan tombol izin di halaman presensi.",
  },
  {
    label: "Untuk presensi staf",
    detail:
      "Gambar wajah dipakai untuk verifikasi kehadiran, bukan untuk analitik atau pelacakan.",
  },
  {
    label: "Tidak disimpan di browser",
    detail:
      "Aplikasi tidak menaruh gambar wajah atau templat biometrik di localStorage maupun sessionStorage.",
  },
  {
    label: "Dikirim ke backend",
    detail:
      "Data biometrik dikirim hanya ke endpoint backend yang disetujui untuk presensi, bukan ke layanan pihak ketiga.",
  },
  {
    label: "Keputusan ada di server",
    detail:
      "Frontend menampilkan hasil dari backend. Ia tidak menentukan identitas atau status hadir sendiri.",
    wide: true,
  },
] as const;

export function DataSection() {
  return (
    <section
      id="data-wajah"
      className="section-space bg-night"
      aria-labelledby="data-title"
    >
      <Container>
        <div className="rounded-md bg-overlay p-6 sm:p-10 xl:p-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.6] font-medium text-teal">
                Data biometrik
              </p>
              <h2
                id="data-title"
                className="mt-4 max-w-[14em] text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-white text-balance md:text-[32px]"
              >
                Data wajah adalah data biometrik.
              </h2>
              <p className="mt-5 max-w-[30rem] text-[16.5px] leading-[1.6] text-white/70">
                Karena itu pengumpulannya dibatasi untuk presensi, dengan izin
                pengguna dan keputusan di backend.
              </p>

              <div className="mt-10 rounded-md bg-dark-teal p-6 sm:p-8">
                <p className="text-[20px] leading-[1.3] font-medium text-white">
                  Hanya untuk presensi.
                </p>
                <p className="mt-3 text-[16px] leading-[1.5] text-white">
                  Bukan untuk analitik, pelacakan, atau layanan pihak ketiga.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {clauses.map((clause) => (
                  <div
                    key={clause.label}
                    className={`border-t border-white/15 pt-5 ${
                      "wide" in clause ? "sm:col-span-2" : ""
                    }`}
                  >
                    <dt className="text-[19px] leading-[1.3] font-medium text-white md:text-[20px]">
                      {clause.label}
                    </dt>
                    <dd className="mt-3 text-[16px] leading-[1.5] text-white/70">
                      {clause.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-10 text-[16px] leading-[1.5] text-white/60">
                Rancangan ini mengikuti kontrak backend. Ketentuan retensi dan
                hak akses mengikuti kebijakan instalasi SPPG.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
