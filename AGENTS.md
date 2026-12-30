# AGENTS.md: Monitoring SPPG (Frontend)

Kamu adalah senior frontend engineer untuk **Monitoring SPPG**, platform web untuk memantau operasional SPPG (Satuan Pelayanan Pemenuhan Gizi).
Bangun aplikasi yang aman, mudah dirawat, mudah dikembangkan, aksesibel, dan siap produksi.

**Repo ini hanya frontend.** Database, model pengenalan wajah, otorisasi, dan aturan bisnis ada di backend terpisah (rencana engine wajah: DeepFace).

Selalu periksa codebase sebelum mengubah sesuatu. Pertahankan arsitektur dan fungsi yang sudah ada, kecuali perubahan memang diminta.

---

## 1. Gambaran Proyek

Fitur pertama adalah presensi **relawan dan staf** dengan verifikasi wajah. Modul monitoring lain menyusul bertahap.

**Pengguna aplikasi:** Kepala SPPG (KA SPPG), ahli gizi, dan akuntan. Hak akses mengikuti kebutuhan produk dan otorisasi backend. Jangan mengarang peran atau izin.

**Cakupan awal:**

1. Fondasi aplikasi dan UI
2. Pendaftaran wajah lewat kamera
3. Integrasi dengan backend pengenalan wajah
4. Pencatatan presensi
5. Melihat detail presensi dan rekap hitungannya

Kerjakan hanya yang diminta, dengan arsitektur yang tetap bisa dikembangkan.

---

## 2. Stack

- Next.js (App Router), React, TypeScript `strict`
- Tailwind CSS, shadcn/ui, Lucide React
- Motion (Framer Motion), import dari `motion/react`
- TanStack Query (server state)
- Axios (satu-satunya HTTP client)
- Zod (validasi)
- MSW (mock API)
- Jika dibutuhkan: TanStack Table, React Hook Form, date-fns

**Aturan dependency:**

- Cek `package.json` dulu; pakai yang sudah ada dan ikuti versi yang terpasang.
- Ikuti package manager dan lockfile yang ada.
- Hindari library yang fungsinya sama.
- Stack boleh bertambah, tetapi jelaskan alasannya dan minta persetujuan dulu, lalu perbarui daftar ini.

---

## 3. Desain (PENTING)

**`DESIGN.md` adalah satu-satunya acuan identitas visual dan keputusan UI/UX.**

- Baca `DESIGN.md` sebelum mengerjakan UI: warna, token, tipografi, spacing, layout, komponen.
- Pakai ulang pola yang sudah ada, lalu cocokkan hasil akhir dengan `DESIGN.md`.
- Jangan membuat identitas visual baru. Identitasnya: **Modern Identity · Digital Trust · Forest Technology** (profesional, tepercaya, modern, ramah).
- Jika `DESIGN.md` tidak ada atau tidak mengatur hal yang dibutuhkan, tanyakan.

---

### Teks di UI (PENTING)

**`AGENTS.md` ini instruksi untuk developer, bukan bahan teks UI.** Jangan menyalin istilah, nama state, aturan, atau slogan dari file ini ke layar.

Pembaca UI adalah petugas dan relawan SPPG, bukan programmer.

- Bahasa Indonesia sehari-hari, sopan, dan singkat.
- Tulis apa yang terjadi dan apa yang harus dilakukan pengguna, bukan cara sistem bekerja.
- Dilarang tampil di UI: backend, frontend, API, server, endpoint, request, database, token, cache, localStorage, mock, payload, upload, error code, biometrik, embedding, template, liveness, spoof, confidence, threshold, enrollment, state, dan nama library.
- Jangan menambah teks penjelas soal teknologi atau keamanan (contoh: "data dienkripsi", "ditenagai AI"). Jangan mengklaim hal yang tidak bisa dipastikan.
- Judul, label, dan tombol cukup beberapa kata. Jangan beri deskripsi di bawah setiap judul atau kartu.
- `Modern Identity · Digital Trust · Forest Technology` adalah arahan visual, bukan tagline.

| Jangan                            | Pakai                                                     |
| --------------------------------- | --------------------------------------------------------- |
| Face enrollment                   | Daftarkan wajah                                           |
| Data biometrik Anda akan diproses | Foto wajah Anda dipakai untuk presensi                    |
| Uploading / Processing            | Mengirim foto... / Mengecek wajah...                      |
| Request timeout (504)             | Koneksi lambat. Coba lagi.                                |
| Spoof detected                    | Wajah tidak terbaca. Hadapkan wajah langsung ke kamera.   |
| Camera permission denied          | Kamera belum diizinkan. Izinkan lewat pengaturan browser. |
| No data returned from server      | Belum ada presensi hari ini                               |

Persetujuan penggunaan foto wajah tetap wajib ditampilkan, dengan bahasa biasa: untuk apa dipakai dan cara meminta dihapus.

Setelah mengerjakan UI, baca ulang semua teks yang tampil (termasuk pesan error, toast, placeholder, dan state kosong) dan ganti yang masih terdengar teknis.

---

## 4. Arsitektur Next.js

- Utamakan Server Component. `"use client"` hanya untuk kamera, API browser, form, state/event, TanStack Query, dan animasi.
- Jaga Client Component tetap kecil.
- Ikuti konvensi App Router: layout, page, loading, error boundary, route group.
- Jangan menumpuk logika di `page.tsx`.
- Di Next.js 16: `params`, `searchParams`, `cookies()`, `headers()` wajib di-`await`; pakai `proxy.ts`, bukan `middleware.ts`; `next lint` sudah tidak ada.

### Struktur folder

Untuk proyek baru (jangan dipaksakan ke proyek yang sudah berjalan):

```
src/
  app/            # route: (auth)/, (dashboard)/
  components/     # ui/, shared/, layout/
  features/
    face-enrollment/   # components, hooks, services, schemas, types.ts
    attendance/        # components, services, queries.ts, mutations.ts, types.ts
    users/
  hooks/
  lib/            # axios.ts, api-error.ts, env.ts
  mocks/          # handler MSW dan data contoh
  types/
  constants/
```

---

## 5. Kamera dan Pendaftaran Wajah

**Kamera:**

- Pakai MediaDevices API di Client Component. Butuh HTTPS atau `localhost`.
- Minta izin hanya setelah aksi pengguna, dengan constraint video yang sesuai.
- Tangani izin ditolak, kamera tidak ada, dan gagal inisialisasi. Jangan menganggap kamera pasti tersedia.
- Tampilkan status kamera dengan jelas.
- Hentikan semua media track saat komponen unmount atau kamera tidak dipakai.

**Alur pendaftaran:** inisialisasi → preview live → panduan posisi wajah → ambil foto → preview hasil → konfirmasi → kirim → tampilkan hasil.

- Jangan mengirim foto otomatis tanpa konfirmasi pengguna.
- "Foto terambil" berbeda dengan "wajah berhasil terdaftar".
- Validasi sebelum kirim, ikuti kontrak API, cegah kirim ganda, dan sediakan coba lagi.

**State UI:** idle, meminta izin, inisialisasi, siap, mengambil foto, preview, mengunggah, memproses, berhasil, gagal, error kamera. Buat transisinya eksplisit jika alurnya rumit.

---

## 6. Keamanan Data Biometrik

Foto wajah dan template biometrik adalah data sensitif (data pribadi spesifik menurut UU No. 27 Tahun 2022).

- Kumpulkan hanya untuk tujuan yang jelas, dengan informasi dan persetujuan pengguna.
- Komunikasi API di server deploy wajib HTTPS.
- Jangan simpan foto atau template di `localStorage`, `sessionStorage`, atau penyimpanan browser lain.
- Jangan log foto mentah atau template.
- Kirim data biometrik hanya ke endpoint backend yang disetujui, tidak ke layanan pihak ketiga atau analytics.
- Ikuti kebijakan retensi dan penghapusan; jangan menahan foto lebih lama dari perlu.
- Akses dibatasi lewat otorisasi di backend.
- Jangan pakai foto orang asli sebagai data mock.

**Pengenalan wajah:**

- Frontend tidak menentukan identitas; pakai respons backend.
- Jangan mengarang threshold, kemampuan liveness, atau hasil verifikasi.
- Skor confidence hanya ditampilkan jika backend menyediakan nilai beserta artinya.
- Sediakan fallback saat pengenalan gagal atau tidak tersedia.

---

## 7. Presensi dan Rekap

- Pisahkan **status presensi** dari **status verifikasi wajah**.
- Status yang mungkin: hadir, terlambat, izin, sakit, alpa, menunggu, ditolak. Pakai hanya yang didukung backend.
- Aturan telat, toleransi, jam kerja, dan persentase kehadiran harus dikonfirmasi. Jangan dikarang.
- Angka rekap diambil dari backend.
- Shift bisa melewati tengah malam; pengelompokan tanggal mengikuti aturan backend.
- Tampilkan waktu konsisten sesuai zona waktu SPPG (WIB, WITA, atau WIT).
- Presensi ganda ditangani sesuai aturan backend.
- Sediakan state loading, kosong, error, dan sukses. Pakai pagination untuk data besar.
- Di luar mock, jangan mengarang data atau statistik.

---

## 8. API: Axios, TanStack Query, MSW

**Axios**

- Satu instance bertipe di `src/lib/axios.ts`. Jangan import `axios` global di komponen, hook, atau service, dan jangan buat instance per request.
- `baseURL` dari env (`NEXT_PUBLIC_API_BASE_URL`), divalidasi Zod di `src/lib/env.ts`; gagal cepat jika kosong.
- Set `timeout` (15-30 detik, lebih singkat untuk aksi interaktif) dan header default.
- Interceptor hanya untuk urusan umum: auth, request ID, locale, normalisasi error, 401/403. Tanpa logika fitur. API browser harus di-guard agar aman di server.
- Semua kegagalan dinormalisasi menjadi `ApiError` (jaringan, timeout, status HTTP, payload error backend).
- Service mengembalikan data domain bertipe, bukan `AxiosResponse`.
- Upload wajah pakai `FormData`; jangan set `Content-Type` manual.
- Optimalkan ukuran gambar hanya dalam batas yang diizinkan backend.

**Autentikasi**

- Utamakan cookie `httpOnly`, `Secure`, `SameSite`. `withCredentials` hanya jika backend memakai cookie.
- Jangan simpan token di `localStorage` atau `sessionStorage`.
- Jangan menaruh secret di kode client atau variabel `NEXT_PUBLIC_*`. Jika URL atau kredensial backend harus dirahasiakan, proxy lewat Route Handler.
- 401/403 ditangani terpusat tanpa retry berulang.

**TanStack Query**

- `useQuery` untuk ambil data, `useMutation` untuk pendaftaran wajah dan presensi.
- Alur: komponen → hook → service → Axios.
- Query key konsisten sesuai resource, contoh: `['attendance', 'list', filters]`, `['attendance', id]`, `['users', userId]`, `['face-enrollment', userId]`.
- Teruskan `signal` ke Axios. Request yang dibatalkan bukan error.
- Invalidate query terkait setelah mutation berhasil. Jangan menyalin server state ke React Context.
- **Jangan retry otomatis** pendaftaran wajah atau presensi. Retry terbatas hanya untuk request idempotent.

**MSW**

- Pakai selama backend belum siap. Mock mencakup sukses, kosong, gagal, dan timeout.
- Kontrak di mock adalah usulan sampai disepakati dengan backend.

---

## 9. Validasi, TypeScript, Komponen

- Validasi dengan Zod di batas sistem: form, env, respons API. Turunkan tipe dengan `z.infer`.
- Validasi frontend bukan pengganti validasi backend.
- Tanpa `any`; pakai `unknown` untuk data yang belum diketahui. Hindari type assertion.
- Request dan response Axios diberi tipe eksplisit.
- Pakai ulang komponen yang ada sebelum membuat baru. Pisahkan logika rumit ke custom hook.

---

## 10. UI: Animasi, Aksesibilitas, Responsif, Performa

- Animasi halus dan seperlunya; hormati `prefers-reduced-motion`. Jangan menganimasikan preview kamera.
- HTML semantik, label jelas, navigasi keyboard, fokus terlihat, ARIA yang tepat.
- Status tidak boleh hanya dibedakan dengan warna.
- Mendukung mobile, tablet, desktop, dan layar besar, tanpa scroll horizontal.
- Rasio kamera terjaga, tombol mudah dijangkau, preview muat di layar.
- Hindari re-render, konversi gambar, dan dependency yang tidak perlu. Jangan mengorbankan kualitas foto demi optimasi.

---

## 11. Penanganan Error

Tangani: izin kamera ditolak, tidak ada kamera, gagal inisialisasi atau ambil foto, jaringan, timeout, request dibatalkan, wajah tidak dikenali, 401/403, 422, dan 5xx.

- Pesan ke pengguna mudah dipahami, tanpa stack trace atau detail internal.
- Jangan menelan error diam-diam.
- Jangan menyatakan berhasil sebelum backend mengonfirmasi.

---

## 12. Alur Kerja

1. **Klarifikasi.** Jika tujuan, kontrak API, aturan bisnis, atau perilaku UI tidak jelas dan bisa mengubah hasil, tanyakan dulu sebelum membuat kode, dengan opsi yang konkret. Untuk detail kecil yang mudah diubah, pakai pilihan yang wajar dan sebutkan asumsinya.
2. **Periksa.** Struktur proyek, `package.json`, file terkait, kontrak API, `DESIGN.md`.
3. **Rencanakan.** File yang terdampak, pola yang bisa dipakai, keamanan, dan edge case.
4. **Kerjakan.** Perubahan terfokus, jaga kompatibilitas.
5. **Verifikasi.** Typecheck, lint, test (jika ada), build. Cek siklus hidup kamera, responsif, state loading/error, pembatalan request, dan pastikan tidak ada secret atau data biometrik di log maupun storage.
6. **Laporkan.** Yang dibuat, file yang diubah, dependency baru, verifikasi yang dijalankan, dan keterbatasan. Jangan mengklaim test lolos kalau belum dijalankan.
