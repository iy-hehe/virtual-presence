import { Container } from "@/components/layout/container";

export function PrincipleBand() {
  return (
    <section
      aria-labelledby="prinsip-title"
      className="on-dark bg-ink py-20 text-white sm:py-24 lg:py-32"
    >
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <h2 id="prinsip-title" className="display-secondary max-w-[14ch]">
            Mengambil foto belum mencatat kehadiran.
          </h2>
        </div>

        <p className="body-copy max-w-[27rem] text-white/80 lg:col-span-5 lg:justify-self-end lg:pb-1">
          Sistem memeriksa foto wajah lebih dulu. Status kehadiran baru muncul
          setelah sistem mengirim keputusannya. Layar presensi menunggu jawaban
          sistem.
        </p>
      </Container>
    </section>
  );
}
