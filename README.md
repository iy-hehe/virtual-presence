# Monitoring SPPG

Platform monitoring operasional SPPG (Satuan Pelayanan Pemenuhan Gizi) berbasis
web. Modul pertama adalah presensi staf dengan pencocokan foto wajah. Keputusan
kehadiran mengikuti sistem, bukan asumsi perangkat.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- TypeScript, React 19
- Tailwind CSS v4 + shadcn/ui
- Motion (Framer Motion) untuk transisi panel langkah
- TanStack Query, Zod, React Hook Form, TanStack Table, date-fns
- Axios (instance bersama belum dibuat)
- Plus Jakarta Sans melalui `next/font/google` sebagai pengganti font
  proprietary di DESIGN.md

Aturan engineering: [AGENTS.md](./AGENTS.md). Design system:
[DESIGN.md](./DESIGN.md).

## Menjalankan

```bash
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Struktur

```
src/
├── app/
│   ├── globals.css   # token DESIGN.md, tipografi, pil CTA, dialog seluler
│   ├── layout.tsx    # font, metadata, skip link, atribut bahasa
│   └── page.tsx      # komposisi landing page
├── components/
│   └── layout/       # container, header, menu seluler, footer, item navigasi
├── features/
│   └── landing/
│       └── components/ # hero, prinsip, penjelajah alur, status, data wajah,
│                       # peran, tahap pengembangan, FAQ, penutup
└── lib/
    └── utils.ts      # cn()
```

## Status

Landing page memakai sistem visual putih, near-black, dan biru fungsional dari
DESIGN.md dengan motif Garis Keputusan untuk memisahkan perangkat dan sistem.
Sembilan bagian tersedia: hero, prinsip, penjelajah lima langkah presensi (tab
yang dapat dioperasikan dengan keyboard), perbandingan status pemeriksaan wajah
dan kehadiran, aturan data wajah, peran SPPG, status modul, FAQ, dan penutup.
Seluruh teks antarmuka memakai Bahasa Indonesia sehari-hari.

Masuk ke akun, pendaftaran wajah, dan presensi belum diimplementasikan, sehingga
halaman ini tidak menampilkan tombol masuk atau tautan ke aplikasi.
