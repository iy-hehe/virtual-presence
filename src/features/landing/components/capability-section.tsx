const capabilities = [
  {
    index: "01",
    title: "Pendaftaran wajah terpandu",
    description:
      "Panduan posisi wajah, pratinjau kamera, dan konfirmasi sebelum gambar dikirim untuk diperiksa.",
  },
  {
    index: "02",
    title: "Verifikasi oleh sistem",
    description:
      "Kecocokan wajah diperiksa oleh sistem, bukan disimpulkan sendiri oleh kamera atau perangkat yang dipakai.",
  },
  {
    index: "03",
    title: "Status yang tidak dicampur",
    description:
      "Status kehadiran dan status verifikasi wajah ditampilkan sebagai dua informasi yang berbeda.",
  },
  {
    index: "04",
    title: "Perlindungan biometrik",
    description:
      "Foto dan data wajah tidak disimpan di browser dan tidak dikirim ke pihak ketiga.",
  },
];

function CapabilitySection() {
  return (
    <section
      id="fitur"
      aria-labelledby="fitur-heading"
      className="scroll-mt-16 border-b border-border bg-soft-gray"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-secondary">
            Kapabilitas
          </p>
          <h2
            id="fitur-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
          >
            Fondasi modul presensi
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-text">
            Empat hal yang dijaga sejak versi pertama, bukan ditambahkan
            belakangan.
          </p>
        </div>

        <ul className="border-b border-forest/15 lg:col-span-8">
          {capabilities.map((capability) => (
            <li
              key={capability.index}
              className="border-t border-forest/15 py-6"
            >
              <div className="grid gap-2 sm:grid-cols-[2.5rem_1fr] sm:gap-5 lg:grid-cols-[3rem_13rem_1fr] lg:gap-8">
                <span className="font-mono text-xs tabular-nums text-forest-secondary/80">
                  {capability.index}
                </span>
                <h3 className="text-base font-semibold text-forest">
                  {capability.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-text sm:col-start-2 lg:col-start-3">
                  {capability.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export { CapabilitySection };
