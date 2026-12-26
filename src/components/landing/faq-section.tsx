import { Container } from "@/components/layout/container";

const faqs = [
  {
    question: "Apakah foto wajah disimpan di browser?",
    answer:
      "Tidak. Rancangan sistem tidak menyimpan gambar wajah atau templat biometrik di localStorage maupun sessionStorage. Data dikirim hanya ke endpoint backend yang disetujui untuk presensi.",
  },
  {
    question: "Kapan status hadir muncul?",
    answer:
      "Setelah backend selesai memverifikasi dan mengirim keputusan kehadiran. Pengambilan foto atau pratinjau di layar belum mencatat kehadiran.",
  },
  {
    question: "Bagaimana jika izin kamera ditolak?",
    answer:
      "Halaman presensi akan menampilkan penyebabnya. Buka pengaturan izin kamera di browser, izinkan akses untuk situs ini, lalu coba lagi. Jika perangkat tidak memiliki kamera, gunakan perangkat lain yang didukung.",
  },
  {
    question: "Apakah skor kecocokan wajah atau liveness ditampilkan?",
    answer:
      "Hanya jika backend menyediakan nilai itu beserta interpretasinya. Halaman tidak mengarang skor, ambang batas, atau klaim liveness sendiri.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      className="section-space bg-night"
      aria-labelledby="faq-title"
    >
      <Container>
        <div className="max-w-[800px]">
          <p className="text-[16px] leading-[1.6] font-medium text-teal">FAQ</p>
          <h2
            id="faq-title"
            className="mt-4 text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-white text-balance md:text-[32px]"
          >
            Pertanyaan seputar kamera dan data wajah.
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.6] text-white/70">
            Jawaban singkat sebelum staf memakai kamera di halaman presensi.
          </p>

          <div className="mt-10 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-md bg-overlay">
                <summary className="flex list-none items-start justify-between gap-6 rounded-md px-6 py-5 text-[19px] leading-[1.3] font-medium text-white transition-colors duration-200 hover:text-teal active:text-teal sm:px-8 sm:py-6 sm:text-[20px]">
                  <span className="max-w-[38rem]">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center text-[24px] leading-none font-normal text-teal transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[46rem] px-6 pb-6 text-[16px] leading-[1.5] text-white/70 sm:px-8 sm:pb-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
