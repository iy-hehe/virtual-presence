import { Container } from "@/components/layout/container";

type StatusExample = {
  label: string;
  meaning: string;
};

type StatusCardProps = {
  kicker: string;
  title: string;
  description: string;
  states: StatusExample[];
  pullquote: string;
};

const verificationStates: StatusExample[] = [
  {
    label: "Terverifikasi",
    meaning: "Backend menyatakan identitas wajah cocok untuk presensi.",
  },
  {
    label: "Gagal diverifikasi",
    meaning:
      "Pemeriksaan wajah tidak lolos. Pengguna dapat mengulang sesuai aturan backend.",
  },
  {
    label: "Menunggu proses",
    meaning: "Permintaan sudah dikirim dan keputusan belum diterima.",
  },
];

const attendanceStates: StatusExample[] = [
  {
    label: "Hadir",
    meaning: "Backend mencatat kehadiran untuk sesi presensi ini.",
  },
  {
    label: "Terlambat",
    meaning: "Kehadiran tercatat di luar waktu masuk yang berlaku.",
  },
  {
    label: "Tidak hadir",
    meaning: "Backend tidak mencatat kehadiran untuk sesi ini.",
  },
  {
    label: "Menunggu keputusan",
    meaning:
      "Verifikasi selesai atau berjalan, keputusan hadir belum keluar.",
  },
];

function StatusCard({
  kicker,
  title,
  description,
  states,
  pullquote,
}: StatusCardProps) {
  return (
    <div className="flex h-full flex-col rounded-md bg-overlay p-6 sm:p-8 xl:p-10">
      <p className="text-[16px] leading-[1.34] text-white/60">{kicker}</p>
      <h3 className="mt-2 text-[19px] leading-[1.3] font-medium text-white md:text-[20px]">
        {title}
      </h3>
      <p className="mt-3 max-w-[30rem] text-[16px] leading-[1.5] text-white/70">
        {description}
      </p>

      <p className="mt-8 text-[16px] leading-[1.34] font-medium text-white">
        Contoh label
      </p>
      <ul className="mt-2 border-t border-white/15">
        {states.map((state) => (
          <li key={state.label} className="border-b border-white/10 py-4">
            <p className="text-[16px] leading-[1.34] font-medium text-white">
              {state.label}
            </p>
            <p className="mt-1 text-[16px] leading-[1.45] text-white/65">
              {state.meaning}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-auto border-t border-white/15 pt-5 text-[20px] leading-[1.3] font-medium text-teal">
        {pullquote}
      </p>
    </div>
  );
}

export function StatusSection() {
  return (
    <section
      id="status-kehadiran"
      className="section-space bg-night"
      aria-labelledby="status-title"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="text-[16px] leading-[1.6] font-medium text-teal">
            Status
          </p>
          <h2
            id="status-title"
            className="mt-4 max-w-[22em] text-[30px] leading-[1.18] font-medium tracking-[-0.03em] text-white text-balance md:text-[32px]"
          >
            Status verifikasi dan status kehadiran adalah dua catatan terpisah.
          </h2>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-[1.6] text-white/70">
            Keduanya tampil berdampingan di layar presensi. Satu menjelaskan
            hasil pemeriksaan wajah, satu lagi keputusan kehadiran dari
            backend.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2">
          <StatusCard
            kicker="Catatan pertama"
            title="Status verifikasi wajah"
            description="Menjelaskan hasil pemeriksaan identitas yang dikembalikan backend."
            states={verificationStates}
            pullquote="Wajah cocok belum tentu berarti hadir."
          />
          <StatusCard
            kicker="Catatan kedua"
            title="Status kehadiran"
            description="Menjelaskan keputusan presensi yang ditetapkan backend."
            states={attendanceStates}
            pullquote="Kehadiran ditetapkan backend, bukan perangkat."
          />
        </div>

        <p className="mt-6 max-w-3xl text-[16px] leading-[1.5] text-white/60">
          Label dan arti status mengikuti kontrak backend yang berlaku. Daftar
          di atas adalah contoh tampilan, bukan daftar final.
        </p>
      </Container>
    </section>
  );
}
