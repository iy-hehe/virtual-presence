import { Container } from "@/components/layout/container";

const faqs = [
  {
    question: "Apakah foto wajah disimpan di browser?",
    answer:
      "Menurut rancangan, tidak. Foto wajah tidak disimpan di browser. Anda mengirim foto ke sistem hanya setelah menyetujuinya.",
  },
  {
    question: "Kapan kehadiran saya tercatat?",
    answer:
      "Menurut rancangan, setelah sistem selesai memeriksa foto dan mengirim keputusan kehadiran. Foto yang baru diambil atau pratinjau di layar belum berarti Anda sudah tercatat hadir.",
  },
  {
    question: "Apakah kamera langsung menyala saat halaman presensi dibuka?",
    answer:
      "Tidak. Kamera baru menyala setelah Anda menekan tombol kamera dan memberi izin. Tanpa izin, kamera tetap mati.",
  },
  {
    question: "Bagaimana jika izin kamera ditolak?",
    answer:
      "Halaman presensi akan menjelaskan apa yang terjadi. Anda dapat mengizinkan kamera lewat pengaturan browser, lalu mencoba lagi, atau memakai perangkat lain.",
  },
  {
    question: "Apakah skor kecocokan wajah ditampilkan?",
    answer:
      "Hanya jika sistem menyediakan angka itu beserta artinya. Halaman ini tidak menampilkan skor, batas cocok, atau klaim lain di luar jawaban sistem.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      id="faq"
      tabIndex={-1}
      aria-labelledby="faq-title"
      className="on-dark section-space bg-ink text-white"
    >
      <Container className="grid gap-9 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="section-title text-white">
            Kamera dan data wajah.
          </h2>
          <p className="body-copy mt-5 max-w-[22rem] text-white/75">
            Jawaban singkat menurut rancangan modul presensi, sebelum kamera
            dipakai nanti.
          </p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              name="faq"
              className="group border-t border-white/15 last:border-b"
            >
              <summary className="flex min-h-[64px] list-none items-start justify-between gap-6 py-5 text-[18px] leading-[1.35] font-semibold text-white transition-colors duration-200 hover:text-white/80 sm:text-[20px]">
                <span className="max-w-[36rem]">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="relative mt-1 inline-flex size-5 shrink-0 items-center justify-center transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  <span className="absolute h-px w-4 bg-white" />
                  <span className="absolute h-4 w-px bg-white" />
                </span>
              </summary>
              <p className="body-copy max-w-[44rem] pr-10 pb-6 text-white/75">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
