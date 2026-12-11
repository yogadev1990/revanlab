export interface ProductColor {
  name: string;
  hex: string;
  border?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'dental' | 'merch' | 'engineering';
  categoryLabel: string;
  material: 'PETG' | 'PLA' | 'TPU';
  orderType: 'ready' | 'custom';
  orderTypeLabel: string;
  basePrice: number;
  rating: number;
  soldCount: number;
  image: string;
  shortDesc: string;
  fullDesc: string;
  specs: Record<string, string | string[]>;
  colors: ProductColor[];
  features: string[];
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: "bur-block-24",
    name: "Bur Block 24-Hole Dental Organizer",
    category: "dental",
    categoryLabel: "Dental Aids / Lab Essentials",
    material: "PETG",
    orderType: "custom",
    orderTypeLabel: "Custom Grafir Nama/NIM",
    basePrice: 45000,
    rating: 4.9,
    soldCount: 142,
    image: "/assets/images/bur-block.jpg",
    shortDesc: "Organizer bur praktikum skills lab 24 lubang berpenomoran dengan grafir nama dokter gigi / mahasiswa.",
    fullDesc: "Bur Block presisi tinggi yang didesain khusus untuk mahasiswa kedokteran gigi (pre-klinik/skills lab) dan praktisi dokter gigi. Memiliki 24 lubang berpenomoran jelas untuk menyimpan bur FG (High Speed) dan RA (Low Speed) secara rapi. Dibuat dengan material PETG berkualitas yang tahan benturan dan tahan dilap disinfektan ringan (bukan autoclave).",
    specs: {
      "Kapasitas": "24 Lubang Bur (FG & RA Standard)",
      "Material Default": "PETG Food & Lab Grade",
      "Kustomisasi": "Grafir Nama & NIM Permanen pada sisi samping",
      "Dimensi": "85 mm x 45 mm x 32 mm",
      "Ketahanan Suhu": "Hingga 75°C (Tahan larutan sabun & alkohol 70%)",
      "Pilihan Bahan": ["PETG (Rekomendasi)", "PLA+ Matte"]
    },
    colors: [
      { name: "Stealth Black", hex: "#1a1a1a", border: "#444" },
      { name: "Clinical White", hex: "#f8fafc", border: "#cbd5e1" },
      { name: "Teal Translucent", hex: "#0d9488", border: "#14b8a6" },
      { name: "Mint Green", hex: "#10b981", border: "#34d399" }
    ],
    features: [
      "Penomoran lubang 1-24 embos tajam dan mudah dibaca",
      "Free Custom Grafir Nama & NIM / Gelar",
      "Dinding kokoh dengan infill 35% Gyroid untuk ketahanan jatuh",
      "Presisi lubang pas: bur tidak goyang dan mudah dicabut-pasang"
    ]
  },
  {
    id: "molar-fidget-clicker",
    name: "Molar Tooth Tactile Fidget Clicker",
    category: "merch",
    categoryLabel: "Merchandise & Gifts",
    material: "PLA",
    orderType: "ready",
    orderTypeLabel: "Ready Stock",
    basePrice: 35000,
    rating: 5.0,
    soldCount: 230,
    image: "/assets/images/molar-fidget.jpg",
    shortDesc: "Fidget pereda stres bentuk gigi molar dengan switch mechanical keyboard asli (Clicky/Tactile).",
    fullDesc: "Alat pelepas penat dan teman belajar saat menghadapi ujian blok Kedokteran Gigi! Fidget toy berbentuk gigi geraham anatomis yang di bagian oklusalnya dipasang switch mechanical keyboard asli. Memberikan feedback suara 'click' yang sangat renyah dan satisfying. Ringan, awet, dan bisa dijadikan gantungan kunci.",
    specs: {
      "Tipe Switch": "Outemu Blue (Clicky Loud) / Brown (Tactile Smooth)",
      "Material": "PLA Premium High-Finish",
      "Dimensi": "38 mm x 38 mm x 48 mm",
      "Fitur": "Include Keychain Ring + Mini Lanyard",
      "Finishing": "Smooth Layer 0.16mm Bambu Lab Quality"
    },
    colors: [
      { name: "Marble Enamel", hex: "#e2e8f0", border: "#94a3b8" },
      { name: "Crisp Dental White", hex: "#ffffff", border: "#e2e8f0" },
      { name: "Pastel Lavender", hex: "#a78bfa", border: "#c4b5fd" },
      { name: "Baby Mint", hex: "#6ee7b7", border: "#a7f3d0" }
    ],
    features: [
      "Menggunakan switch keyboard mekanikal asli yang awet hingga 50 juta klik",
      "Bentuk anatomi cusp gigi geraham yang realistis",
      "Sangat cocok untuk kado teman koas, yudisium, atau mahasiswa Kedokteran Gigi",
      "Dilengkapi lubang gantungan kunci anti-lepas"
    ]
  },
  {
    id: "instrument-tray-petg",
    name: "Durable Dental Instrument Tray Organizer",
    category: "dental",
    categoryLabel: "Dental Aids / Lab Essentials",
    material: "PETG",
    orderType: "ready",
    orderTypeLabel: "Ready Stock / Pre-Order",
    basePrice: 65000,
    rating: 4.8,
    soldCount: 88,
    image: "/assets/images/dental-tray.jpg",
    shortDesc: "Tray pembagi instrumen (sonde, kaca mulut, pinset, spatel) dari bahan PETG tebal dan tahan disinfektan.",
    fullDesc: "Baki organizer instrumen praktikum meja skills lab dental. Didesain dengan kompartemen khusus instrumen dasar (Tweezers, Explorer, Mirror/Probe, Spatula) agar instrumen tidak berserakan dan ujung tajam sonde tetap terlindungi. Dicetak dengan PETG tahan banting yang aman dibersihkan dengan alkohol 70%.",
    specs: {
      "Kapasitas": "4-5 Kompartemen Utama + Slot Handle",
      "Material": "PETG Tough (Tahan benturan keras)",
      "Label": "Embossed Instrument Identification",
      "Dimensi": "190 mm x 130 mm x 28 mm",
      "Ketahanan Kimia": "Aman dari alkohol 70% & chlorhexidine wipe"
    },
    colors: [
      { name: "Translucent Teal", hex: "#0d9488", border: "#14b8a6" },
      { name: "Medical Frost White", hex: "#f1f5f9", border: "#cbd5e1" },
      { name: "Smoked Grey", hex: "#334155", border: "#64748b" }
    ],
    features: [
      "Label identifikasi instrumen timbul permanen",
      "Sudut melengkung ergonomis mempermudah pengambilan alat",
      "Dasar anti-slip dengan stabilitas tinggi di meja praktikum",
      "Bukan untuk autoklaf suhu tinggi; ideal untuk persiapan meja lab"
    ]
  },
  {
    id: "molar-keychain-custom",
    name: "Custom Name / NIM Molar Keychain",
    category: "merch",
    categoryLabel: "Merchandise & Gifts",
    material: "PLA",
    orderType: "custom",
    orderTypeLabel: "Custom Order",
    basePrice: 20000,
    rating: 4.9,
    soldCount: 310,
    image: "/assets/images/molar-fidget.jpg",
    shortDesc: "Gantungan kunci gigi molar imut dengan cetak timbul nama atau NIM, tahan air dan warna tajam.",
    fullDesc: "Gantungan kunci gigi molar ikonik dengan personalisasi nama dokter gigi atau mahasiswa. Menggunakan dual-color print presisi sehingga tulisan nama menyatu dengan badan gigi dan tidak akan luntur atau terkelupas. Pilihan souvenir favorit untuk angkatan Kedokteran Gigi!",
    specs: {
      "Personalisasi": "Teks Maksimal 12 Karakter (Nama / NIM)",
      "Material": "PLA+ High Density",
      "Ring": "Stainless Steel Keyring + Lobster Clasp",
      "Dimensi": "35 mm x 30 mm x 22 mm"
    },
    colors: [
      { name: "Pure White + Black Text", hex: "#ffffff", border: "#000000" },
      { name: "Teal + White Text", hex: "#0f766e", border: "#ffffff" },
      { name: "Baby Pink + White Text", hex: "#f472b6", border: "#ffffff" }
    ],
    features: [
      "Cetak timbul 2 warna tajam (bukan stiker atau sablon)",
      "Bahan ringan dan tidak merusak resleting tas atau kunci motor",
      "Bisa order custom massal untuk kepanitiaan / souvenir angkatan Kedokteran Gigi & klinik"
    ]
  },
  {
    id: "bambu-study-model",
    name: "Precision Study Model & Baseplate Mold",
    category: "dental",
    categoryLabel: "Dental Aids / Lab Essentials",
    material: "PLA",
    orderType: "ready",
    orderTypeLabel: "Ready Stock",
    basePrice: 40000,
    rating: 4.9,
    soldCount: 95,
    image: "/assets/images/bambu-lookbook.jpg",
    shortDesc: "Model rahang studi anatomis dan cetakan lempeng gigit (baseplate) untuk latihan praktikum pre-klinik.",
    fullDesc: "Model rahang studi gigi dengan oklusi anatomis kelas I ideal untuk pembelajaran mahasiswa preklinik, demonstrasi preparasi kavitas, atau basis pembuatan cetakan sendok cetak perorangan dan lempeng gigit prostodonsia. Dibuat dengan toleransi tinggi 0.12mm di Bambu Lab A1",
    specs: {
      "Resolusi Layer": "0.12 mm Extra Fine",
      "Model": "Rahang Atas (Maxilla) / Rahang Bawah (Mandibula)",
      "Material": "PLA Matte Gypsum Feel",
      "Toleransi Dimensi": "±0.08 mm"
    },
    colors: [
      { name: "Gypsum Bone White", hex: "#fdfbf7", border: "#e2e8f0" },
      { name: "Soft Grey Stone", hex: "#94a3b8", border: "#64748b" }
    ],
    features: [
      "Detail cusp, sulkus, dan lingir alveolar sangat tajam",
      "Tekstur permukaan matte mirip model dental plaster",
      "Bisa dicetak dari file scan intraoral 3D sendiri (.STL/OBJ)"
    ]
  },
  {
    id: "engineering-bracket-petg",
    name: "Custom Angle Bracket with Brass Inserts",
    category: "engineering",
    categoryLabel: "Engineering & Functional",
    material: "PETG",
    orderType: "custom",
    orderTypeLabel: "Custom Order",
    basePrice: 35000,
    rating: 4.9,
    soldCount: 67,
    image: "/assets/images/engineering-bracket.jpg",
    shortDesc: "Part mekanikal struktural dengan lubang baut presisi dan slot ulir kuningan (brass heat-set insert).",
    fullDesc: "Bracket fungsional untuk kebutuhan rancang bangun, mounting bracket alat praktikum elektromedis, 3D printer modding, atau bracket meja. Menggunakan material PETG tebal dengan orientasi layer yang diperhitungkan secara mekanikal untuk menahan torsi dan beban geser.",
    specs: {
      "Material": "PETG Heavy-Duty (Infill 45-70%)",
      "Tipe Ulir": "M3 / M4 Brass Heat-Set Threaded Inserts",
      "Toleransi Lubang Baut": "±0.1 mm clearance",
      "Tahan Panas": "Hingga 75°C kontinu"
    },
    colors: [
      { name: "Industrial Matte Black", hex: "#18181b", border: "#3f3f46" },
      { name: "Safety Neon Orange", hex: "#ea580c", border: "#f97316" }
    ],
    features: [
      "Dilengkapi insert kuningan berulir kuat yang tidak mudah dol",
      "Infill berpola Gyroid 3D untuk distribusi beban seragam",
      "Menerima custom file STEP/CAD sesuai spesifikasi kamu"
    ]
  },
  {
    id: "engineering-enclosure-case",
    name: "Electronic Sensor Enclosure & Mount",
    category: "engineering",
    categoryLabel: "Engineering & Functional",
    material: "PETG",
    orderType: "custom",
    orderTypeLabel: "Custom Order",
    basePrice: 50000,
    rating: 5.0,
    soldCount: 43,
    image: "/assets/images/engineering-bracket.jpg",
    shortDesc: "Casing pelindung sensor & mikrokontroler dengan lubang cable gland dan snap-fit lid presisi.",
    fullDesc: "Casing custom modular untuk melindungi rangkaian PCB, sensor suhu/tekanan, dan modul IoT praktikum. Dilengkapi lubang port rapi, seal lip anti debu, dan lubang baut countersunk.",
    specs: {
      "Material": "PETG / TPU Gasket Option",
      "Koneksi": "Baut M3 Hex Socket Head Cap",
      "Aksesori": "Support Cable Gland PG7 / PG9"
    },
    colors: [
      { name: "Industrial Matte Black", hex: "#18181b", border: "#3f3f46" },
      { name: "Machinery Grey", hex: "#475569", border: "#64748b" }
    ],
    features: [
      "Tahan percikan air dan oli ringan",
      "Desain kokoh tidak melengkung (anti-warp)",
      "Bisa request custom lubang konektor & display OLED"
    ]
  },
  {
    id: "tpu-shock-damper",
    name: "TPU Flexible Anti-Slip Foot & Bumper",
    category: "engineering",
    categoryLabel: "Engineering & Functional",
    material: "TPU",
    orderType: "ready",
    orderTypeLabel: "Ready Stock",
    basePrice: 28000,
    rating: 4.8,
    soldCount: 110,
    image: "/assets/images/engineering-bracket.jpg",
    shortDesc: "Peredam getaran fleksibel dari filamen TPU elastis, anti-slip dan tahan benturan untuk alat lab/meja.",
    fullDesc: "Kaki bantalan peredam getaran mikromotor, centrifuge lab kecil, atau kaki pelindung meja praktikum. Dibuat dari material TPU 95A berkualitas tinggi yang elastis seperti karet, tahan abrasi, dan tidak meninggalkan noda pada permukaan meja.",
    specs: {
      "Material": "TPU Shore 95A (Elastis Karet)",
      "Fitur": "Anti-Vibration & High-Traction Friction",
      "Ketahanan": "Tahan minyak, gesekan, dan solvent ringan"
    },
    colors: [
      { name: "Rubber Black", hex: "#111827", border: "#374151" },
      { name: "Semi-Clear TPU", hex: "#e2e8f0", border: "#cbd5e1" },
      { name: "Racing Red", hex: "#dc2626", border: "#ef4444" }
    ],
    features: [
      "Mengurangi getaran hingga 60% pada instrumen berputar",
      "Daya cengkeram anti-slip tinggi di permukaan stainless steel",
      "Elastisitas tahan lama tanpa getas"
    ]
  }
];
