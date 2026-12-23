function StatusSection() {
  return (
    <section
      id="status"
      aria-labelledby="status-heading"
      className="scroll-mt-16 border-b border-border bg-soft-gray"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-secondary">
              Dua status
            </p>
            <h2
              id="status-heading"
              className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-forest sm:text-4xl"
            >
              Wajah cocok bukan berarti hadir.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-text lg:col-span-4">
            Satu kesalahan umum adalah menyamakan verifikasi wajah dengan
            kehadiran. Modul ini memisahkan keduanya.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="rounded-lg border border-forest/15 border-t-2 border-t-forest bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-text">
              Status kehadiran
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-forest">
              Apakah kehadiran tercatat?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-text">
              Ditetapkan oleh alur presensi. Menjawab apakah orang ini tercatat
              hadir pada waktu yang seharusnya, sesuai aturan sistem.
            </p>
            <p className="mt-5 border-t border-border pt-3 text-xs text-muted-text">
              Sumber: catatan presensi resmi.
            </p>
          </article>

          <article className="rounded-lg border border-forest/15 border-t-2 border-t-leaf bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-text">
              Status verifikasi wajah
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-forest">
              Apakah identitas cocok?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-text">
              Ditetapkan oleh pemeriksaan identitas. Menjawab apakah wajah yang
              ditangkap cocok dengan data yang terdaftar.
            </p>
            <p className="mt-5 border-t border-border pt-3 text-xs text-muted-text">
              Sumber: hasil pemeriksaan sistem.
            </p>
          </article>
        </div>

        <p className="mt-6 max-w-3xl border-l-2 border-warning pl-4 text-xs leading-relaxed text-muted-text">
          Keduanya bisa berbeda. Antarmuka tidak menyamakan “wajah cocok” dengan
          “hadir”, dan tidak menampilkan kehadiran sebelum sistem mengonfirmasi.
        </p>
      </div>
    </section>
  );
}

export { StatusSection };
