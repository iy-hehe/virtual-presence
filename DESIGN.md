# DESIGN.md

# Monitoring SPPG Design System

## 1. Product Identity

Monitoring SPPG adalah platform pemantauan operasional SPPG (Satuan Pelayanan Pemenuhan Gizi). Modul pertamanya mencatat presensi staf dengan verifikasi wajah. Modul operasional lain akan ditambahkan secara bertahap.

Pengguna utama:

- Kepala SPPG.
- Ahli gizi.
- Akuntan.

Hak akses dan kewenangan tiap peran mengikuti model otorisasi backend. Jangan mengarang peran, izin, atau kemampuan baru.

Design Direction:

**Deep Blue Operations**

Design Read:

> Landing layanan operasional SPPG untuk staf dan kepala unit, dengan bahasa visual antarmuka produk gelap dari `MASTER.md`: deep blue `#001222`, teks putih, satu aksen teal `#00D16A`, panel overlay `#FFFFFF1B`, permukaan datar, radius 6px, dan tipografi sans besar. Dial ENERGY 2 / RHYTHM 2 / MOTION 1.

Dials:

- **ENERGY 2**: berani lewat skala judul 80px dan bidang gelap yang lapang, tetapi isi tetap tenang dan langsung.
- **RHYTHM 2**: sebagian besar bagian memakai ritme lapang yang sama, dengan variasi pada kartu alur, panel data, dua kartu status, dan lembar FAQ.
- **MOTION 1**: hanya transisi hover, focus, tekanan, dan buka-tutup. Tidak ada animasi masuk, loop dekoratif, atau parallax.

Alasan arah visual:

- **Palet dan bentuk mengikuti `MASTER.md`.** Deep blue menjadi latar seluruh halaman, putih menjadi teks utama, teal menjadi satu satunya aksen aksi, dan dark teal menjadi bidang penekanan sekunder.
- **Panel overlay `#FFFFFF1B` adalah bahasa utama permukaan.** Kartu dan kontrol dibedakan dari latar dengan isian putih transparan, bukan bayangan, gradien, atau garis dekoratif.
- **Tipografi sans besar meniru watak `MASTER.md`.** Judul display memakai 80px di desktop dan 36px sampai 48px di mobile. Tidak ada serif editorial.
- **Permukaan datar dan radius 6px** berlaku pada tombol, kartu, input, dialog, dan ringkasan FAQ.
- **Teks pendukung memakai putih transparan**, bukan `#636F7A`. `#636F7A` hanya mencapai 3.68:1 di atas `#001222`, jadi tidak dipakai untuk teks isi.
- **Teal tidak dipakai sebagai latar blok besar dan tidak dipakai untuk teks isi.** Teal dipakai untuk aksi utama, label bagian, penekanan kalimat, fokus, dan tanda plus FAQ.

## 2. Design Principles

1. **Mulai dari kerja nyata SPPG.** Desain untuk staf yang memakai kamera di dapur sibuk, kepala unit yang memeriksa kehadiran, dan akuntan yang membaca catatan.
2. **Tunjukkan bukti, bukan klaim.** Jelaskan cara verifikasi bekerja, apa yang diputuskan, dan apa yang dilihat pengguna. Jangan mengarang bukti kepercayaan.
3. **Status harus jujur.** Status verifikasi wajah dan status kehadiran adalah dua catatan berbeda. Jangan pernah menyatakan hadir sebelum backend mengonfirmasi.
4. **Kamera bukan penentu identitas.** Frontend tidak menilai wajah sendiri, tidak mengarang skor, dan tidak mengklaim liveness.
5. **Tenang itu fitur.** Ruang kosong, hierarki, dan bahasa polos mengurangi kekhawatiran soal data biometrik dan kesalahan operasional.
6. **Aksesibel secara bawaan.** Semua layar harus berfungsi dengan keyboard, pembaca layar, layar kecil, perangkat Android kelas bawah, dan pengaturan gerak berkurang.
7. **Konsisten, bukan seragam.** Token, ritme, dan aturan interaksi sama di semua modul, tetapi setiap alur menjaga fokusnya sendiri.

## 3. Color Palette

Palet inti mengikuti `MASTER.md`:

| Name       | Hex       | Purpose                                             |
| ---------- | --------- | --------------------------------------------------- |
| Deep Blue  | `#001222` | Latar halaman, kartu, dialog, dan footer            |
| White      | `#FFFFFF` | Teks utama, judul, dan ikon garis                   |
| Overlay    | `#FFFFFF1B` | Isian kartu, kontrol, dan lembar FAQ              |
| Teal       | `#00D16A` | Aksi utama, label bagian, penekanan, dan fokus     |
| Dark Teal  | `#007F41` | Bidang penekanan sekunder seperti pita prinsip      |

Variasi interaksi dan teks pendukung:

| Name         | Value                  | Purpose                                  |
| ------------ | ---------------------- | ---------------------------------------- |
| Teal Hover   | `#00B85C`              | Hover tombol utama                       |
| Teal Press   | `#00A553`              | Tekanan tombol utama                     |
| Text Muted   | `rgba(255,255,255,.7)` | Paragraf pendukung di atas overlay       |
| Text Soft    | `rgba(255,255,255,.6)` | Metadata dan catatan di atas overlay     |
| Line         | `rgba(255,255,255,.12)` | Garis pemisah tipis                     |
| Line Strong  | `rgba(255,255,255,.2)` | Batas kontrol dan pemisah daftar         |

Aturan kontras:

- Teks normal minimal 4.5:1, teks besar minimal 3:1, batas kontrol minimal 3:1.
- `#636F7A` dari `MASTER.md` tidak dipakai untuk teks isi karena hanya 3.68:1 di atas `#001222`.
- Teal `#00D16A` di atas Deep Blue mencapai 9.31:1.
- Putih di atas Deep Blue mencapai 18.93:1.
- Putih di atas Dark Teal mencapai 5.11:1.
- Putih 70% di atas Overlay setara `#1B2B39` mencapai 7.83:1.
- Putih 60% di atas Overlay mencapai 6.17:1.
- Teal di atas Overlay mencapai 7.12:1.
- Jangan menyampaikan status hanya lewat warna. Selalu sertakan label tertulis.

## 4. Typography

`MASTER.md` memakai keluarga Adyen dengan fallback `Helvetica, Arial, sans-serif`. Font Adyen tidak dibundel di proyek ini, jadi stack implementasi adalah:

```css
font-family: "Adyen", Helvetica, Arial, sans-serif;
```

Aturan:

- Hanya satu keluarga sans untuk seluruh antarmuka. Jangan menambah serif atau font dekoratif.
- Judul memakai sentence case.
- H1 display 80px di desktop lebar, 64px di desktop, 48px di tablet, dan 36px sampai 38px di mobile.
- H2 memakai 30px di mobile dan 32px di desktop.
- H3 memakai 19px di mobile dan 20px di desktop.
- Body utama 16px. Paragraf pembuka dan label tombol memakai 16.5px dengan line height 1.6.
- Label kecil memakai 16px dengan weight 500.
- Line height judul display 1.02, judul bagian 1.18, subjudul 1.3, body 1.34 sampai 1.5, dan tombol 1.6.
- Angka langkah memakai `tabular-nums`.
- Paragraf isi dibatasi sekitar 36rem sampai 46rem agar tetap nyaman dibaca.

Skala:

| Token          | Size / Line Height       | Weight | Use                          |
| -------------- | ------------------------ | ------ | ---------------------------- |
| Display        | 36px sampai 80px / 1.02  | 400    | Judul hero                   |
| Section        | 30px sampai 32px / 1.18  | 500    | Judul bagian                |
| Subsection     | 19px sampai 20px / 1.3   | 500    | Judul kartu dan daftar       |
| Body           | 16px / 1.34 sampai 1.5   | 400    | Teks isi                     |
| Label          | 16.5px / 1.6             | 400    | Tombol, navigasi, paragraf   |
| Label Small    | 16px / 1.34              | 500    | Metadata dan label bagian    |

## 5. Layout & Spacing

- Lebar maksimum konten: 1224px.
- Gutter samping: 24px.
- Header sticky setinggi 80px dengan latar Deep Blue solid dan garis bawah tipis.
- Skala spacing mengikuti `MASTER.md`: 2.5px, 6px, 16px, 24px, dan 48px.
- Ritme antarbagian total 240px di desktop lebar: 120px atas dan 120px bawah pada tiap bagian.
- Ritme antarbagian 224px total di tablet dan 160px total di mobile.
- Grid 12 kolom untuk komposisi lebar.
- Target sentuh minimal 44px, tombol utama 48px.
- Breakpoint utama mengikuti rentang `MASTER.md`: 768px dan 1224px.

Urutan komposisi landing:

1. Header sticky: wordmark, empat tautan nyata, CTA teal di desktop, tombol Menu di mobile.
2. Hero dua kolom: judul 80px dan CTA di kiri, kartu overlay alur empat langkah di kanan.
3. Pita prinsip Dark Teal: pernyataan bahwa backend yang memutuskan kehadiran.
4. Bagian alur presensi: lima kartu overlay dengan lebar bervariasi dalam grid 12 kolom.
5. Bagian data biometrik: satu panel overlay besar, blok penekanan Dark Teal, dan lima klausul data.
6. Bagian status: dua kartu overlay berdampingan untuk verifikasi wajah dan kehadiran.
7. Bagian pengguna: satu panel overlay dengan tiga peran.
8. Bagian FAQ: empat kartu overlay yang bisa dibuka dan ditutup.
9. Footer: wordmark, deskripsi singkat, empat tautan, hak cipta, dan tautan kembali ke atas.

Aturan bentuk:

- Radius 6px untuk tombol, kartu, dialog, ringkasan FAQ, dan tautan yang dibingkai.
- Aksi ghost di hero memakai radius 0 dan tanpa isian, mengikuti komponen ghost di `MASTER.md`.
- Tidak ada bayangan, gradien, glow, noise, blur, atau glassmorphism.
- Tidak ada pil untuk tombol, badge, atau kartu.
- Tidak ada garis aksen kiri dekoratif, panah dekoratif, atau ikon Lucide di landing.
- Teal tidak dipakai sebagai latar blok besar. Bidang penekanan memakai Dark Teal.
- Kartu overlay memakai `#FFFFFF1B` tanpa garis tepi tebal.

## 6. Landing Page Rules

- Setiap tautan navigasi menuju bagian yang ada: `#alur-presensi`, `#data-wajah`, `#status-kehadiran`, `#faq`.
- Tidak ada tautan ke halaman yang belum ada. Tidak ada tombol masuk palsu.
- Mobile memakai dialog `Menu` berlabel teks, bukan ikon hamburger tanpa nama.
- Dialog menutup lewat tautan, tombol Tutup, backdrop, dan Escape; fokus kembali ke pemicu saat ditutup tanpa navigasi.
- FAQ memakai `<details>` sehingga bisa dibuka dengan keyboard dan tanpa JavaScript.
- Semua tautan dalam halaman memakai anchor nyata dengan offset gulir agar tidak tertutup header.
- Halaman statis tidak memuat data backend. Jangan menampilkan angka, testimoni, logo pelanggan, sertifikasi, atau metrik karangan.
- Contoh label status harus diberi keterangan bahwa label final mengikuti kontrak backend.

Copy rules:

- Bahasa Indonesia, kalimat pendek, kata kerja konkret.
- Jangan memakai em dash atau en dash.
- Jangan memakai jargon marketing seperti solusi, seamless, revolusioner, atau tercanggih.
- Jangan memakai "100% akurat", "instan", "aman sepenuhnya", atau klaim kepatuhan tanpa bukti.
- Jangan gunakan struktur tiga seragam, negasi paralel, atau penutup manis yang tidak menambah fakta.

## 7. Application Surfaces

Petunjuk aplikasi mengikuti fondasi yang sama: Deep Blue sebagai latar, Overlay untuk panel dan isian, teal untuk aksi utama, garis tipis, radius 6px, dan status fungsional yang selalu berlabel.

- Tombol utama: teal dengan teks Deep Blue, radius 6px, tinggi 48px, padding horizontal 16px.
- Tombol kedua: latar transparan, teks putih, radius 0, padding horizontal 24px.
- Input: permukaan Overlay, garis putih 20%, radius 6px, tinggi 44px.
- Fokus: outline 2px teal dengan offset 3px di semua permukaan gelap.
- Tabel: header berdesain tenang, garis baris tipis, angka tabular, status dengan label.
- Kamera: pratinjau datar, rasio tetap, tanpa bayangan, tanpa animasi, tanpa garis pindai.
- Status: verifikasi wajah dan keputusan kehadiran selalu tampil sebagai dua catatan terpisah.

## 8. Motion

- Dial MOTION 1.
- Hanya transisi warna 150ms sampai 200ms untuk hover, focus, tekanan, dan tanda buka FAQ.
- Tidak ada animasi masuk hero.
- Tidak ada loop, pulse, bounce, parallax, atau count-up.
- `prefers-reduced-motion: reduce` mematikan transisi dan smooth scroll.
- Kamera dan pratinjau wajah tidak pernah dianimasikan.

## 9. Accessibility

Target WCAG 2.2 AA.

- Bahasa dokumen `id`.
- Landmark: header, nav, main, section berlabel, footer.
- Skip link ke `#main`.
- Satu H1, urutan heading rapi.
- Fokus terlihat di semua elemen interaktif dengan outline teal yang kontras di semua permukaan.
- Status tidak hanya bergantung pada warna.
- Dialog memakai `<dialog>` native dengan nama aksesibel.
- FAQ memakai `<details>` dan `<summary>`.
- Kontrol minimal 44px pada layar sentuh.
- Tidak ada overflow horizontal dari 320px sampai 1920px.

## 10. CSS Tokens

```css
:root {
  --night: #001222;
  --white: #ffffff;
  --overlay: #ffffff1b;
  --teal: #00d16a;
  --teal-hover: #00b85c;
  --teal-press: #00a553;
  --dark-teal: #007f41;
  --muted: #636f7a;

  --background: var(--night);
  --foreground: var(--white);
  --primary: var(--teal);
  --primary-foreground: var(--night);
  --secondary: var(--dark-teal);
  --secondary-foreground: var(--white);
  --border: rgb(255 255 255 / 0.12);
  --input: rgb(255 255 255 / 0.2);
  --ring: var(--teal);
  --radius: 6px;
}
```

Gunakan token di komponen. Jangan menebar nilai hex mentah di JSX selain variasi transparansi putih dan warna interaksi teal yang terdokumentasi.

## 11. Anti-Patterns

Hindari:

- Tampilan editorial serif, huruf Fraunces, atau nuansa kertas dan tinta.
- Kartu di dalam kartu, kartu bayangan, atau kartu untuk teks naratif.
- Bayangan, gradien, glow, noise, blur, dan glassmorphism.
- Teal sebagai latar blok besar, warna teks isi, atau tersebar di semua elemen.
- `#636F7A` untuk teks isi di atas Deep Blue.
- Ikon Lucide di landing atau ikon dekoratif tanpa fungsi.
- Badge kapsul, pil di atas H1, dan garis aksen kiri dekoratif.
- Panah di setiap tombol.
- Footer empat kolom template.
- Testimoni, logo pelanggan, metrik, dan sertifikasi karangan.
- Tautan mati atau tombol yang tidak melakukan apa pun.
- Animasi masuk seragam dan loop tanpa akhir.
- Klaim berhasil sebelum backend mengonfirmasi.
- Em dash dan en dash di teks apa pun.

**Final Design Principle:**

Monitoring SPPG harus terasa seperti produk operasional modern yang tenang dan dapat dipertanggungjawabkan. Setiap permukaan punya alasan, setiap status harus jujur, dan setiap interaksi harus berfungsi.
