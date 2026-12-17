# PillMate - Pengingat & Pemantau Minum Obat

> Aplikasi PWA modern untuk mengelola jadwal minum obat dengan dukungan keluarga & AI asisten.

## 🎯 Fitur Utama

✅ **Autentikasi Gerbang** — Login sungguhan; data pribadi terlindungi
✅ **Jadwal & Kepatuhan** — Real-time tracking minum obat
✅ **Proof dengan Kamera** — Liveness check (mata berkedip) + MediaPipe
✅ **Scan Resep OCR** — Tesseract.js on-device; praproses otomatis
✅ **Metrik Kesehatan** — Tekanan darah & gula darah
✅ **Laporan & PDF** — Export kepatuhan + riwayat kesehatan
✅ **WhatsApp Reminder** — Pengingat otomatis via Fonnte API
✅ **Caregiver Plus** — Pantau keluarga & alert kritis >30 menit
✅ **AI Asisten Lokal** — 45 topik kesehatan; rule-based Q&A
✅ **PWA Offline** — Alarm & jadwal tetap berjalan offline
✅ **3 Paket** — Gratis / Hemat / Plus dengan gating fitur

## 📋 Requirements

- **Node.js** ≥ 16.x
- **npm** ≥ 8.x
- Browser modern dengan:
  - Service Worker support
  - IndexedDB
  - WebAudio API
  - Camera/Microphone (untuk scan)

## 🚀 Quick Start

### 1. Setup

```bash
git clone https://github.com/[user]/pillmate-app.git
cd pillmate-app
npm install
```

### 2. Development

```bash
# Start local server (HTTP)
npm run dev
# → http://localhost:5173

# Start dengan HTTPS (untuk camera access dari mobile)
npm run dev:https
# → https://<IP-komputer>:5173
```

### 3. Build Production

```bash
npm run build
npm run preview
```

### 4. Verify

```bash
npm run verify
# → 123 checks (91 render + 32 store)
```

## 🏗️ Architecture

### Frontend Stack
- **React 18** + TypeScript
- **Zustand** (state global)
- **Vite** (bundler)
- **CSS murni** (token warna + dark mode)

### Storage
- **IndexedDB** (13 tabel) — persistensi lokal
- **Service Worker** — offline fallback & caching

### Media
- **MediaPipe FaceLandmarker** — liveness detection (mata berkedip)
- **Tesseract.js** — OCR on-device (Indo + English)
- **WebAudio API** — alarm sound
- **Vibration API** — getar notifikasi
- **Camera API** — video stream

### APIs (Future)
- **OpenAI-compatible** — AI asisten cloud (optional)
- **Fonnte** — WhatsApp messaging
- **Payment Gateway** — QRIS / e-wallet

## 📁 Project Structure

```
src/
├── app/           # Router & tab bar
├── screens/       # 17 halaman
├── components/    # UI primitif
├── store/         # Zustand state global
├── lib/           # Utilitas & logika inti
│   ├── db.ts              # IndexedDB wrapper
│   ├── scheduler.ts       # Cron client-side
│   ├── notifications.ts   # Browser API
│   ├── pdf.ts             # Export PDF
│   ├── camera.ts          # Video stream
│   ├── faceCheck.ts       # MediaPipe
│   ├── ocr.ts             # Tesseract
│   ├── alarm.ts           # WebAudio
│   ├── assistant.ts       # AI rule-based
│   ├── wa-sender.ts       # Fonnte integration
│   └── ...
└── styles/        # CSS token + komponen

public/
├── icons/         # PWA icons
├── mediapipe/     # Model & WASM
├── tesseract/     # OCR worker
└── tessdata/      # Language packs (Indo, English)

docs/
├── SPEK.md        # Spesifikasi produk
├── TEKNIS.md      # Arsitektur sistem (← BACA INI!)
├── API.md         # Backend API (future)
└── DEPLOYMENT.md  # Deploy guide
```

## 🗂️ Database Schema (IndexedDB)

13 tabel untuk persistensi lokal:

| Tabel | Keypath | Deskripsi |
|-------|---------|-----------|
| `accounts` | `id` | Akun terdaftar |
| `medications` | `id` | Daftar obat pengguna |
| `stocks` | `medId` | Sisa stok per obat |
| `doses` | `id` | Riwayat minum (audit trail) |
| `evidence` | `id` | Bukti foto minum obat |
| `receipts` | `id` | Arsip resep + hasil OCR |
| `metrics` | `id` | Tekanan darah & gula darah |
| `conditions` | `id` | Kondisi kronis milik pengguna |
| `caregivers` | `id` | Keluarga (Plus) |
| `waLogs` | `id` | Log pesan WhatsApp terkirim |
| `settings` | `accountId` | Setelan pengguna |

**Lihat:** `src/lib/db.ts` untuk schema lengkap & helper functions

## ⚙️ Configuration

### Environment Variables

Buat file `.env.local`:

```env
# Backend (future)
VITE_API_URL=http://localhost:3000

# OpenAI (optional, untuk AI cloud mode)
VITE_OPENAI_KEY=sk-...

# Fonnte (WhatsApp integration)
VITE_FONNTE_KEY=...

# Payment Gateway
VITE_PAYMENT_KEY=...
```

### Theme Customization

Edit `src/styles/theme.css`:

```css
:root {
  --color-primary: #0066cc;    /* Biru PillMate */
  --color-success: #28a745;    /* Hijau */
  --color-warning: #ffc107;    /* Kuning */
  --color-danger: #dc3545;     /* Merah */
  --color-bg: #ffffff;
  --color-border: #e0e0e0;
  /* ... dst */
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #1a1a1a;
    /* ... */
  }
}
```

## 🔄 Scheduler & Automation

### Client-side Scheduler

Berjalan setiap **1 menit** untuk:

1. **Check reminder**: jadwal - X menit → kirim WhatsApp + notifikasi browser
2. **Check critical alert**: >30 menit lewat → alert ke caregiver (Plus)
3. **Reset daily**: setiap tengah malam

**File:** `src/lib/scheduler.ts`

### Trigger Manual

```typescript
import { startScheduler, stopScheduler } from './lib/scheduler'

// Di App.tsx
useEffect(() => {
  startScheduler(state, onSendWa, onNotify)
  return () => stopScheduler()
}, [state])
```

## 🛡️ Security & Privacy

- **IndexedDB encryption** — data terenkripsi di browser (future)
- **Consent flow** — privacy & medical consent diwajibkan
- **No cloud upload** — foto & resep simpan lokal saja
- **Liveness check** — foto minum obat harus dari manusia hidup
- **Service Worker** — offline mode tanpa sync cloud

## 📊 Paket & Gating

### Gratis
- 3 obat max
- Kuota scan 5×/bulan
- Lokal, tanpa WA/PDF/caregiver

### Hemat (Rp 50k/bulan)
- Unlimited obat & scan
- WhatsApp reminder
- Export PDF + grafik
- Asisten AI

### Plus (Rp 100k/bulan)
- Semua fitur Hemat +
- 3 caregiver
- Alert kritis >30 menit

**Pembayaran:** QRIS / e-wallet / VA bank (simulasi lokal untuk sekarang)

## 🧪 Testing

### Unit Tests

```bash
npm run test:unit
```

Cakupan:
- Store actions (Zustand)
- Scheduler logic
- Form validation
- OCR preprocessing

### Integration Tests

```bash
npm run test:integration
```

Scenario:
- Daftar → jadwal → tandai minum → laporan
- Scan resep → tebus → stok update
- Upgrade paket & gating

### E2E Tests (Playwright)

```bash
npm run test:e2e
```

### Verify Render

```bash
npm run verify
# 91 render checks + 32 store checks
```

## 🌐 Browser Support

| Browser | Min Version | Status |
|---------|-------------|--------|
| Chrome | 90+ | ✅ Full support |
| Firefox | 88+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| Edge | 90+ | ✅ Full support |
| iOS Safari | 14+ | ✅ Full support (PWA) |
| Android Chrome | 90+ | ✅ Full support (PWA) |

## 📱 PWA Installation

### Desktop
1. Buka https://pillmate.app
2. Click "Install" (address bar)
3. Aplikasi tersedia di menu Start / Applications

### Mobile
1. Buka di browser mobile
2. Click "Add to Home Screen"
3. Aplikasi siap offline

**Service Worker:** Offline cache semua aset; alarm & jadwal tetap berjalan

## 📈 Performance

Target Lighthouse score: **> 90**

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **Bundle size**: < 500KB (gzip)

```bash
npm run build
npm run preview
# Lighthouse scan: https://pagespeed.web.dev/
```

## 🚀 Deployment

### Frontend (Vercel / Netlify)

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod
```

### Backend (Node.js Express) — TODO

```bash
cd backend
npm install
npm run build
npm run start
```

Lihat: `docs/DEPLOYMENT.md` untuk setup lengkap

## 🤝 Kontribusi

1. Fork repository
2. Buat branch fitur: `git checkout -b feature/nama-fitur`
3. Commit: `git commit -m "Add feature X"`
4. Push: `git push origin feature/nama-fitur`
5. Pull Request ke `main`

**Panduan kerja:** Baca `CLAUDE.md` sebelum kode

## 📝 Lisensi

MIT License — Gunakan bebas untuk komersial & personal

## 📞 Support

- **Issues & Bugs:** GitHub Issues
- **Questions:** GitHub Discussions
- **Email:** support@pillmate.app

---

**Made with ❤️ untuk kesehatan Indonesia** 🇮🇩

Versi: **0.1.0** (MVP)  
Last Updated: **Desember 2026**  
Status: **In Development** ✨
