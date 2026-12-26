import { Container } from "@/components/layout/container";

export function SystemStatement() {
  return (
    <section className="bg-night" aria-labelledby="prinsip-title">
      <Container>
        <div className="grid gap-6 rounded-md bg-dark-teal p-6 sm:p-8 xl:grid-cols-12 xl:items-start xl:gap-10 xl:p-12">
          <h2
            id="prinsip-title"
            className="max-w-[22em] text-[24px] leading-[1.18] font-medium tracking-[-0.02em] text-white text-balance sm:text-[30px] xl:col-span-7 xl:text-[32px]"
          >
            Kamera tidak memutuskan kehadiran. Backend yang memutuskan, setelah
            verifikasi selesai.
          </h2>
          <p className="max-w-[28rem] text-[16.5px] leading-[1.6] text-white xl:col-span-5">
            Karena itu layar presensi menampilkan status verifikasi dan status
            kehadiran sebagai dua catatan terpisah.
          </p>
        </div>
      </Container>
    </section>
  );
}
