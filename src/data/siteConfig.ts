export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  phoneNumber: string; // WhatsApp in international format without + (e.g. 6281234567890)
  displayPhone: string;
  address: string;
  location: string;
  mapsEmbedUrl: string;
  mapsDirectUrl: string;
  printer: string;
  socials: {
    instagram: string;
    tiktok: string;
    github?: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  name: "RevanLab",
  tagline: "3D Printing Studio — Presisi Cetak untuk Dental, Mahasiswa & Custom Order Palembang",
  description: "Studio jasa 3D printing presisi spesialis Dental Aids (Bur Block, Tray Instrumen, Model Studi Kedokteran Gigi), Merchandise, dan Functional Engineering Parts di Palembang. Dicetak dengan Bambu Lab A1.",
  phoneNumber: "6281234567890", // Ganti dengan nomor WhatsApp kamu
  displayPhone: "0812-3456-7890",
  address: "Lr. Abadi, No. 45, Plaju Ulu, Kota Palembang, Sumatera Selatan",
  location: "Plaju Ulu, Kota Palembang, Sumatera Selatan",
  mapsEmbedUrl: "https://maps.google.com/maps?q=Lr.+Abadi+No.+45,+Plaju+Ulu,+Kota+Palembang,+Sumatera+Selatan&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapsDirectUrl: "https://maps.google.com/?q=Lr.+Abadi+No.+45,+Plaju+Ulu,+Kota+Palembang,+Sumatera+Selatan",
  printer: "Bambu Lab A1 (Toleransi 0.08 - 0.20 mm)",
  socials: {
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com"
  }
};
