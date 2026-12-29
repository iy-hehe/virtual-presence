import { Container } from "@/components/layout/container";

const faceCheckStates = [
  {
    label: "Cocok",
    meaning: "Sistem menyatakan foto wajah cocok dengan data staf.",
  },
  {
    label: "Perlu diulang",
    meaning:
      "Foto belum cocok. Anda dapat mengambil foto lagi sesuai aturan sistem.",
  },
  {
    label: "Sedang diperiksa",
    meaning: "Anda sudah mengirim foto dan sistem belum mengirim jawaban.",
  },
] as const;

const attendanceStates = [
  {
    label: "Hadir",
    meaning: "Sistem mencatat kehadiran untuk sesi ini.",
  },
  {
    label: "Terlambat",
    meaning: "Sistem mencatat kehadiran di luar jam masuk yang berlaku.",
  },
  {
    label: "Belum tercatat",
    meaning: "Sistem belum mencatat kehadiran untuk sesi ini.",
  },
] as const;

type StatusColumnProps = {
  title: string;
  question: string;
  states: readonly { label: string; meaning: string }[];
};

function StatusColumn({ title, question, states }: StatusColumnProps) {
  return (
    <div>
      <h3 className="card-title text-ink">{title}</h3>
      <p className="body-small mt-2 text-muted">{question}</p>

      <dl className="mt-7 divide-y divide-line border-t border-line">
        {states.map((state) => (
          <div key={state.label} className="py-5">
            <dt className="feature-title text-ink">{state.label}</dt>
            <dd className="body-small mt-1.5 max-w-[29rem] text-muted">
              {state.meaning}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function StatusSection() {
  return (
    <section
      id="status-kehadiran"
      tabIndex={-1}
      aria-labelledby="status-title"
      className="section-space bg-surface"
    >
      <Container>
        <div className="max-w-[48rem]">
          <h2 id="status-title" className="section-title text-ink">
            Wajah cocok belum tentu berarti hadir.
          </h2>
          <p className="body-copy mt-5 max-w-[42rem] text-muted">
            Pemeriksaan wajah menjelaskan apakah foto cocok dengan data staf.
            Kehadiran menjelaskan status staf untuk sesi ini. Sistem mengirim
            keduanya sebagai catatan terpisah.
          </p>
          <p className="body-small mt-3 max-w-[42rem] text-muted">
            Label berikut adalah rancangan awal. Aturan sistem yang berlaku
            menentukan label yang dipakai nanti.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[24px] border border-line bg-white lg:mt-14">
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-8 lg:p-10">
              <StatusColumn
                title="Status pemeriksaan wajah"
                question="Apakah foto cocok dengan data staf?"
                states={faceCheckStates}
              />
            </div>

            <div className="border-t border-line p-6 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
              <StatusColumn
                title="Status kehadiran"
                question="Apakah staf tercatat hadir untuk sesi ini?"
                states={attendanceStates}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
