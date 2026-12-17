# CLAUDE.md — PillMate App

Panduan kerja untuk Claude Code di repositori ini. Baca ini dulu sebelum menyentuh kode.

## Apa proyek ini

PillMate: aplikasi pengingat & pemantau minum obat (Bahasa Indonesia, mobile-first) dengan
fitur pendamping keluarga. Repositori ini **dimulai dari dua prototipe HTML** di `prototype/`:

- `prototype/PillMate_Hemat.html`
- `prototype/PillMate_Caregiver_Plus.html`

Keduanya adalah **satu prototipe yang sama**; bedanya hanya konstanta paket (`CUR = 0` vs `1`).
Tugas build: mewujudkannya menjadi **satu aplikasi web/PWA modern** yang mendukung
ketiga paket (Gratis / Hemat / Caregiver Plus) sekaligus.

Spesifikasi lengkap: **`docs/SPEK.md`** — baca seluruhnya sebelum mulai.

## Status saat ini

**15 layar lengkap & teruji** (Vite + React 18 + TypeScript + zustand, CSS murni).
`npm run verify` = **84 cek render + 32 cek store**, semua lulus; build produksi bersih.

Pengalaman **pengguna baru**: kepatuhan mulai 0% (dihitung dari dosis hari ini ÷ terjadwal),
tanpa data metrik/bukti/resep/kondisi awal — semua tumbuh dari pemakaian. Data demo yang
tersisa: 5 obat contoh + stok (Amlodipin sengaja menipis → alert & demo tebus), dan saran cepat
3 kondisi umum di form Lacak.

Fitur utama:

- **Navigasi**: tab bawah (Beranda, Lacak, Scan-FAB, Laporan, Profil); semua layar nyata.
- **Auth** — **gerbang sungguhan**: masuk ditolak sampai ada akun terdaftar di perangkat
  (state `account`; simulas auth, belum ada backend). Mendaftar memvalidasi nama/kontak/
  sandi + konfirmasi, mengisi **Nama Lengkap** yang jadi nama pengguna di seluruh aplikasi
  (Profil, sapaan AI, pesan WA, PDF dokter). Keluar akun kembali ke layar masuk.
- **Beranda** (jadwal, tandai minum → stok berkurang, kepatuhan 0→100%, alert stok dinamis,
  ikon bukti foto).
- **Langganan** — **alur pembayaran 3 langkah**: pilih paket → metode bayar (QRIS, GoPay/OVO/
  DANA, VA bank) → konfirmasi (ringkasan tagihan + instruksi per metode) → paket aktif.
  Tetap simulasi aman (belum ada payment gateway).
- **Scan Minum Obat** — bukti live kamera + **liveness kedipan mata** (MediaPipe FaceLandmarker,
  blendshapes eyeBlink; foto diam/cetak/screenshot ditolak) + stempel waktu; tanpa unggah galeri.
- **Alarm & Pengingat** (layar `alarm`) — pengaturan bunyi & getar + **tes alarm sungguhan**:
  layar penuh seperti alarm asli + WebAudio beep + Vibration API; berhenti via "Sudah Diminum"/
  "Tunda" atau otomatis 12 detik.
- **Scan Resep** — OCR on-device dengan **praproses gambar** (grayscale, peregangan kontras,
  upscale ke ±2000px, `preprocessForOcr` di `src/lib/ocr.ts`) → draf + koreksi manual; kartu tips
  foto; kuota Gratis 5×/bulan; foto diarsipkan.
- **Manajemen Resep & Detail Obat** — stok + **alur tebus resep 3 langkah** (pilih apotek →
  kirim permintaan → konfirmasi diterima → stok +30; state `tebus` di store).
- **Lacak Kesehatan** — metrik (tambah + riwayat + empty state) + **kondisi kronis MILIK
  PENGGUNA**: mulai kosong, form tambah (nama/tahun/pengobatan/catatan dokter, saran cepat 3
  kondisi umum, ikon otomatis), hapus per kondisi.
- **Laporan** — grafik 7 hari (hari awal "belum ada data") + **Riwayat Kesehatan** (metrik +
  kondisi milik pengguna, ikut PDF) + ekspor PDF (gating Hemat).
- **Profil** — asisten **AI** (layar `ai`): **mode Lokal** (rule-based dari data perangkat via
  `src/lib/assistant.ts` + **basis pengetahuan kesehatan** `src/lib/health-knowledge.ts` — ±45
  topik: obat umum (paracetamol, antibiotik, tekanan darah, diabetes, kolesterol, maag, alergi…),
  penyakit & keluhan (demam, flu, batuk, diare, hipertensi, asam urat, DBD, anemia…), aturan
  minum obat (kedaluwarsa, alkohol, kopi, susu, hamil, anak, menyimpan, membelah tablet), dan
  tanda bahaya (stroke FAST, serangan jantung) — dicari dengan skor kata kunci terbaik; bahasa
  hangat, sapaan sesuai jam, topik obat telat/dosis ganda/motivasi/panduan) dan **mode Cloud
  opsional** (endpoint kompatibel OpenAI, kerangka siap — backend nyata = Prompt 9); caregiver
  gating Plus, hapus data.
- **WA** (setelan + pratinjau **dua jenis pesan**: pengingat jadwal & peringatan kritis
  keluarga >30 menit — template di `src/lib/wa.ts`), **Privasi & Consent**, **Langganan**,
  **Alarm**.

Belum ada: persistensi (IndexedDB — WAJIB berikutnya), service worker/offline PWA,
WhatsApp nyata, backend, AI cloud nyata (kerangka UI-nya sudah ada).

**Batasan jujur yang harus dipertahankan:** aplikasi TIDAK memverifikasi obat tertelan
(liveness hanya memastikan manusia hidup yang berkedip di depan kamera); OCR tulisan tangan
dokter sering salah — itulah kenapa hasilnya selalu draf + koreksi. Asisten AI lokal bukan
diagnosis medis; mode cloud hanya berfungsi setelah pengguna mengisi endpoint sendiri.

Perintah: `npm run dev`, `npm run build`, `npm run verify` (91+32), `npm run preview:build`
(membuat `preview/pillmate-preview.html` satu-file secara otomatis). **Server lokal sekali-klik:**
klik dua kali `Buka PillMate.bat` (TANPA instalasi Node.js) → server PowerShell menyajikan aplikasi
di http://localhost:5173 beserta semua aset (MediaPipe, Tesseract) → kamera langsung berfungsi. Atau
pakai npm: `npm run dev` → http://localhost:5173 (komputer), `npm run dev:https` → 
https://<IP-komputer>:5173 (dari HP, klik "Lanjutkan" sekali untuk sertifikat self-signed). 
File `preview/pillmate-preview.html` bisa dibuka langsung di browser untuk lihat tampilan & navigasi,
tapi kamera TIDAK akan jalan karena browser memblokir akses kamera di halaman `file://`.

## Keputusan produk (sudah dikunci)

- **Satu aplikasi** dengan tiga paket, gating fitur berdasarkan paket pengguna — BUKAN
  tiga build terpisah.
- Bentuk: **Web App / PWA modern** (installable, offline-first untuk alarm).
- Bahasa UI: **Indonesia**. Mobile-first, lebar konten maks 430px, dark mode otomatis.
- Prototipe = acuan visual utama. Pertahankan palet, tipografi, dan rasa animasinya
  (lihat `docs/SPEK.md` §7).

## Stack (sudah terpasang)

- **Vite + React 18 + TypeScript** — UI komponen.
- **Zustand** — state global (pengganti objek `S` prototipe).
- **CSS murni** dengan token warna di `src/styles/theme.css` (port langsung dari prototipe)
  dan komponen visual di `src/styles/ui.css`. Tidak memakai Tailwind — pertahankan
  kesetiaan visual dengan prototipe; tambahkan library UI hanya jika benar-benar perlu.

Untuk langkah berikutnya: persistensi **IndexedDB** (mis. `idb`), **vite-plugin-pwa**
(manifest sudah ada di `public/manifest.webmanifest`), Notification API untuk alarm,
`jspdf` untuk ekspor PDF, `recharts` untuk grafik laporan.

Bila ada alasan kuat mengubah stack, tulis alasannya di `docs/KEPUTUSAN.md`.

## Struktur yang diusulkan

```
src/
  app/               # shell, router, tab bar bawah
  screens/           # home, track, hub, scan, scanobat, report, profile,
                     # rx, detail, wa, priv, sub, auth
  features/          # meds, schedule, adherence, metrics, scan, caregiver, billing, consent
  components/        # kartu, tombol, sheet, dsb.
  store/             # state global (paket, pengguna, data)
  lib/               # utilitas, persistensi, notifikasi
  styles/            # token warna, tema
public/
  icons/             # ikon PWA
prototype/           # JANGAN diubah — acuan visual
docs/
```

## Aturan penting

1. **Jangan mengubah file di `prototype/`.** Itu acuan asli.
2. **Paket harus data, bukan konstanta.** Di prototipe paket dikunci `CUR`. Di aplikasi
   final, paket = properti pengguna yang bisa berubah lewat upgrade/pembayaran.
   Terapkan gating: Gratis (maks 3 obat, kuota scan 5/bulan, tanpa WA/PDF/caregiver),
   Hemat (semua tanpa batas + WA + PDF), Plus (+3 caregiver + peringatan kritis >30 menit).
3. **Angka & data contoh boleh dipakai untuk demo**, tapi jangan menyamar sebagai data medis
   nyata. Beri label jelas bila masih mock/simulasi.
4. **Simulasi ≠ integrasi.** Di prototipe, AI scan dan WhatsApp hanya simulasi. Jika belum
   ada API nyata, buat antarmuka/service yang bisa di-stub dan tandai jelas TODO-nya.
5. **Privasi medis serius.** Layar consent & enkripsi adalah fitur produk (lihat §3.6).
   Jangan menyimpan data medis ke tempat yang tidak semestinya; ikuti layar privasi.
6. **Mobile-first.** Uji di lebar 360–430px dulu. Dark mode wajib jalan.
7. Bahasa komentar & UI: Indonesia untuk teks yang dilihat pengguna; komentar kode bebas.

## Perintah (setelah scaffold)

```
npm install
npm run dev        # jalankan lokal
npm run build      # build produksi
npm run preview    # cek hasil build
```

## Cara memverifikasi pekerjaan

- Setiap layar di §3 `docs/SPEK.md` harus ada & bisa dinavigasi dari tab bar.
- Cek gating paket: dengan paket Gratis, tambah obat ke-4 harus diblokir + ajakan upgrade.
- Alarm lokal & notifikasi berfungsi (Notification API) minimal di build PWA.
- Ekspor PDF menghasilkan file yang bisa dibuka.
- Bandingkan tampilan dengan `prototype/*.html` (buka di browser) untuk konsistensi visual.

## Prioritas bila waktu terbatas

Auth → Home → Manajemen obat/jadwal → Tandai minum & kepatuhan → Profil & detail obat →
Langganan/gating paket → Laporan + ekspor PDF → Scan (simulasi) → WhatsApp (simulasi) →
Caregiver → Privasi/consent → PWA offline.
