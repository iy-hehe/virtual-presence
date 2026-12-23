# Monitoring SPPG

Platform monitoring operasional SPPG (Satuan Pelayanan Pemenuhan Gizi) berbasis
web. Modul pertama adalah presensi staf dengan verifikasi identitas wajah.
Status kehadiran mengikuti hasil verifikasi dari backend, bukan asumsi dari
perangkat.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- TypeScript, React 19
- Tailwind CSS v4 + shadcn/ui
- Motion (Framer Motion) untuk animasi antarmuka
- TanStack Query, Zod, React Hook Form, TanStack Table, date-fns
- Axios (instance bersama belum dibuat)

Aturan engineering: [AGENTS.md](./AGENTS.md). Design system: [DESIGN.md](./DESIGN.md).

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
│   ├── globals.css   # token warna DESIGN.md → Tailwind + shadcn/ui
│   ├── layout.tsx
│   └── page.tsx      # landing page
├── components/
│   ├── layout/       # navbar, mobile nav, footer
│   ├── motion/       # provider, reveal, stagger (Motion)
│   ├── shared/       # brand mark
│   └── ui/           # primitif shadcn/ui
├── features/
│   └── landing/      # hero, kapabilitas, alur, keamanan, status
└── lib/
    └── utils.ts      # cn()
```

## Status

Landing page tersedia. Autentikasi, enrollment wajah, dan presensi belum
diimplementasikan.
