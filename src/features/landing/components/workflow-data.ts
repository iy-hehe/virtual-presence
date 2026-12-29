export type FrameState = "idle" | "live" | "review" | "sent" | "received";

export type SystemState = "empty" | "waiting" | "checking" | "decided";

export type WorkflowStep = {
  id: string;
  number: string;
  title: string;
  actor: "Di perangkat ini" | "Di sistem";
  side: "device" | "system";
  summary: string;
  device: {
    state: FrameState;
    frameLabel: string;
    frameHint: string;
  };
  system: {
    state: SystemState;
    status: string;
    faceCheck: string;
    attendance: string;
  };
};

export const workflowSteps: readonly WorkflowStep[] = [
  {
    id: "izin",
    number: "1",
    title: "Izin kamera",
    actor: "Di perangkat ini",
    side: "device",
    summary:
      "Kamera tetap mati saat halaman dimuat. Halaman meminta izin hanya setelah Anda menekan tombol kamera.",
    device: {
      state: "idle",
      frameLabel: "Kamera belum aktif",
      frameHint: "Izin belum diminta",
    },
    system: {
      state: "empty",
      status: "Belum ada permintaan",
      faceCheck: "Belum ada",
      attendance: "Belum tercatat",
    },
  },
  {
    id: "pratinjau",
    number: "2",
    title: "Pratinjau",
    actor: "Di perangkat ini",
    side: "device",
    summary:
      "Setelah Anda memberi izin, pratinjau langsung tampil dengan panduan posisi wajah.",
    device: {
      state: "live",
      frameLabel: "Pratinjau langsung",
      frameHint: "Posisikan wajah di bingkai",
    },
    system: {
      state: "empty",
      status: "Belum ada permintaan",
      faceCheck: "Belum ada",
      attendance: "Belum tercatat",
    },
  },
  {
    id: "konfirmasi",
    number: "3",
    title: "Periksa foto",
    actor: "Di perangkat ini",
    side: "device",
    summary:
      "Anda memeriksa foto yang diambil, lalu memilih mengirim atau mengulang.",
    device: {
      state: "review",
      frameLabel: "Foto siap diperiksa",
      frameHint: "Kirim atau ambil ulang",
    },
    system: {
      state: "waiting",
      status: "Menunggu Anda mengirim",
      faceCheck: "Belum ada",
      attendance: "Belum tercatat",
    },
  },
  {
    id: "pemeriksaan",
    number: "4",
    title: "Pemeriksaan sistem",
    actor: "Di sistem",
    side: "system",
    summary:
      "Anda mengirim foto ke sistem Monitoring SPPG. Perangkat menunggu jawaban sistem.",
    device: {
      state: "sent",
      frameLabel: "Foto terkirim",
      frameHint: "Menunggu jawaban sistem",
    },
    system: {
      state: "checking",
      status: "Memeriksa foto wajah",
      faceCheck: "Sedang diperiksa",
      attendance: "Belum tercatat",
    },
  },
  {
    id: "keputusan",
    number: "5",
    title: "Keputusan",
    actor: "Di sistem",
    side: "system",
    summary:
      "Sistem mengirim dua catatan terpisah. Kehadiran mengikuti keputusan sistem dan aturan jadwal yang berlaku.",
    device: {
      state: "received",
      frameLabel: "Jawaban diterima",
      frameHint: "Dua status ditampilkan terpisah",
    },
    system: {
      state: "decided",
      status: "Keputusan dikirim",
      faceCheck: "Cocok (contoh)",
      attendance: "Hadir (contoh)",
    },
  },
] as const;
