# RevanLab — 3D Printing Studio Palembang

Aplikasi web portofolio, katalog interaktif, kalkulator estimasi biaya, dan 3D STL viewer untuk layanan 3D printing presisi (**Bambu Lab A1**). Berfokus pada kebutuhan **Dental Aids (Skills Lab Mahasiswa Kedokteran Gigi)**, **Merchandise**, dan **Functional Engineering Parts** di Kota Palembang.

**Lokasi Workshop:** Lr. Abadi, No. 45, Plaju Ulu, Kota Palembang, Sumatera Selatan.

---

## ✨ Fitur Utama

- **Katalog Produk & Modal Detail (`Catalog.astro`, `ProductModal.astro`)**
  Filter kategori (`dental`, `merch`, `engineering`), tampilan spesifikasi teknis, pilihan warna filamen, serta tombol order langsung ke WhatsApp.
- **3D STL Inspector (`StlViewer.astro`)**
  Pratinjau model 3D interaktif berbasis **Three.js** (WebGL) dengan dukungan drag-and-drop file `.STL` / `.OBJ` / `.3MF`, preset model bawaan (*Bur Block*, *Molar Fidget*, *Bracket*), pilihan warna preview, serta kontrol rotasi dan zoom.
- **Kalkulator Estimasi Biaya (`PriceCalculator.astro`)**
  Simulasi biaya cetak berdasarkan estimasi berat filamen (5–300 gram), jenis material (**PETG**, **PLA+**, **TPU**), resolusi layer (`0.08 mm` – `0.20 mm`), dan jumlah cetak (qty), lengkap dengan kirim ringkasan estimasi ke WhatsApp.
- **Panduan Material (`MaterialGuide.astro`)**
  Perbandingan karakteristik dan rekomendasi penggunaan material **PETG**, **PLA+**, dan **TPU**.
- **Lookbook, Peta Lokasi & FAQ (`Lookbook.astro`, `LocationMap.astro`, `FaqSection.astro`)**
  Galeri hasil cetakan, embed Google Maps titik workshop/pickup Palembang, dan daftar pertanyaan umum (FAQ).

---

## 🛠️ Tech Stack

| Teknologi | Versi / Keterangan |
| --- | --- |
| **Framework** | [Astro](https://astro.build/) `^5.3.0` (Static Site Generation) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) `^4.0.0` via `@tailwindcss/vite` |
| **3D Rendering** | [Three.js](https://threejs.org/) `^0.170.0` |
| **Bahasa** | TypeScript & Astro Components |

---

## 🚀 Instalasi & Menjalankan Lokal

### Prasyarat
- **Node.js** (disarankan v18 LTS atau lebih baru)
- **npm**

### Perintah

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server development (http://localhost:4321)
npm run dev

# 3. Build produksi (output static di folder dist/)
npm run build

# 4. Preview hasil build produksi secara lokal
npm run preview
```

---

## 📁 Struktur Proyek

```text
├── public/
│   └── assets/images/           # Aset gambar statis produk & lookbook
├── src/
│   ├── components/
│   │   ├── Navbar.astro         # Navigasi utama & branding studio
│   │   ├── Hero.astro           # Banner utama & ringkasan layanan
│   │   ├── Catalog.astro        # Grid katalog & filter kategori produk
│   │   ├── ProductModal.astro   # Modal detail spesifikasi, warna & order WA
│   │   ├── MaterialGuide.astro  # Panduan perbandingan PETG, PLA+, TPU
│   │   ├── StlViewer.astro      # 3D STL Inspector (Three.js WebGL)
│   │   ├── PriceCalculator.astro# Kalkulator estimasi biaya cetak
│   │   ├── Lookbook.astro       # Galeri hasil cetakan
│   │   ├── LocationMap.astro    # Peta Google Maps & info workshop Plaju Ulu
│   │   ├── FaqSection.astro     # Accordion tanya-jawab (FAQ)
│   │   ├── QuickOrder.astro     # Komponen form quick order
│   │   └── Footer.astro         # Footer & tombol WhatsApp mengambang
│   ├── data/
│   │   ├── siteConfig.ts        # Konfigurasi identitas studio, WA, alamat & sosmed
│   │   └── products.ts          # Data katalog produk, harga, spesifikasi & warna
│   ├── layouts/
│   │   └── Layout.astro         # Shell HTML utama, font & meta SEO
│   ├── pages/
│   │   └── index.astro          # Halaman utama yang menyusun seluruh section
│   └── styles/
│       └── global.css           # Entrypoint Tailwind CSS v4
├── astro.config.mjs             # Konfigurasi Astro & plugin Vite Tailwind v4
├── package.json                 # Nama paket (dent3d-studio), script & dependensi
└── tsconfig.json                # Konfigurasi TypeScript
```

> **Catatan:** Di root repository masih terdapat file versi statis lama (`index.html`, `css/style.css`, `js/*`, `assets/images/*`, `serve.js`). Aplikasi aktif yang di-build oleh Astro berada di dalam folder `src/` dan `public/`.

---

## ⚙️ Panduan Kustomisasi & Manajemen Data

### 1. Mengubah Profil Studio, Alamat & Nomor WhatsApp
Edit file `src/data/siteConfig.ts` pada objek `SITE_CONFIG`:

```ts
export const SITE_CONFIG: SiteConfig = {
  name: "RevanLab",
  tagline: "...",
  description: "...",
  phoneNumber: "6281234567890", // Format internasional tanpa '+'
  displayPhone: "0812-3456-7890",
  address: "Lr. Abadi, No. 45, Plaju Ulu, Kota Palembang, Sumatera Selatan",
  location: "Plaju Ulu, Kota Palembang, Sumatera Selatan",
  mapsEmbedUrl: "...",
  mapsDirectUrl: "...",
  printer: "Bambu Lab A1 (Toleransi 0.08 - 0.20 mm)",
  socials: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com"
  }
};
```

Perubahan pada `phoneNumber` otomatis berlaku di seluruh tombol pemesanan WhatsApp (katalog, modal produk, kalkulator, dan footer).

### 2. Menambah atau Mengubah Produk Katalog
Edit array `PRODUCTS_DATA` di `src/data/products.ts`. Setiap item mengikuti interface `Product`:

```ts
{
  id: "produk-baru",
  name: "Nama Produk",
  category: "dental", // 'dental' | 'merch' | 'engineering'
  categoryLabel: "Dental Aids / Lab Essentials",
  material: "PETG", // 'PETG' | 'PLA' | 'TPU'
  orderType: "custom", // 'ready' | 'custom'
  orderTypeLabel: "Custom Grafir Nama/NIM",
  basePrice: 45000,
  rating: 4.9,
  soldCount: 10,
  image: "/assets/images/nama-foto.jpg", // Simpan gambar di public/assets/images/
  shortDesc: "Deskripsi singkat kartu katalog.",
  fullDesc: "Deskripsi lengkap pada modal detail.",
  specs: {
    "Dimensi": "85 mm x 45 mm x 32 mm"
  },
  colors: [
    { name: "Stealth Black", hex: "#1a1a1a", border: "#444" }
  ],
  features: [
    "Poin keunggulan produk"
  ]
}
```

### 3. Menyesuaikan Tarif Kalkulator
Tarif per gram dan modifier resolusi layer diatur langsung di `src/components/PriceCalculator.astro`:
- **PETG:** `Rp 750 / gram` (`data-rate="750"`)
- **PLA+:** `Rp 600 / gram` (`data-rate="600"`)
- **TPU:** `Rp 1.000 / gram` (`data-rate="1000"`)
- **Resolusi Layer:** `0.16 mm` (standar), `0.12 mm` (+Rp 5.000), `0.08 mm` (+Rp 10.000), `0.20 mm` (-Rp 2.000)

---

## 🌐 Deployment

Karena proyek ini menghasilkan output 100% statis di folder `dist/`, aplikasi dapat di-deploy ke layanan hosting statis mana saja:

- **Vercel:** Hubungkan repository GitHub, pilih framework preset **Astro**, build command `npm run build`, output directory `dist`.
- **Cloudflare Pages:** Hubungkan repository, atur build command `npm run build` dan build output directory `dist`.
- **GitHub Pages / Hosting Statis Lain:** Jalankan `npm run build` lalu publikasikan isi folder `dist/`.
