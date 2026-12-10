export type ThemeCategory =
  | 'Semua'
  | 'Adat & Tradisional'
  | 'Botanical'
  | 'Editorial'
  | 'Minimalis';

export interface PortfolioTheme {
  id: string;
  title: string;
  category: Exclude<ThemeCategory, 'Semua'>;
  styleTag: string;
  imageUrl?: string;
  accentHex: string;
  surfaceHex: string;
  textHex: string;
  basePrice: number;
  turnaroundDays: string;
  description: string;
  sampleCouple: {
    bride: string;
    groom: string;
    dateLabel: string;
    venue: string;
    city: string;
    quote: string;
    akadTime: string;
    resepsiTime: string;
  };
  includedHighlights: string[];
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  price: number;
  turnaround: string;
  revisionLimit: string;
  recommended?: boolean;
  features: string[];
}

export interface AddOnItem {
  id: string;
  name: string;
  description: string;
  price: number;
}

export type OrderStatus =
  | 'Menunggu Pembayaran'
  | 'Verifikasi Data'
  | 'Proses Desain'
  | 'Revisi Klien'
  | 'Aktif & Terbit';

export type PaymentMethod = 'Transfer Bank BCA / Mandiri' | 'QRIS Instan' | 'DP 50% (Pelunasan Setelah Revisi)';

export interface WeddingOrder {
  orderCode: string;
  createdAt: string;
  status: OrderStatus;
  themeId: string;
  themeTitle: string;
  packageId: string;
  packageName: string;
  addOnIds: string[];
  addOnNames: string[];
  groomName: string;
  groomParents: string;
  brideName: string;
  brideParents: string;
  customSlug: string;
  eventDate: string;
  akadTime: string;
  resepsiTime: string;
  venueName: string;
  venueCity: string;
  mapsUrl: string;
  customerName: string;
  customerWhatsapp: string;
  customerEmail: string;
  paymentMethod: PaymentMethod;
  designNotes: string;
  totalAmount: number;
}

export type RecommendationScope = 'Semua' | 'Pengalaman Tamu' | 'Operasional Studio';

export interface RecommendedFeature {
  id: string;
  index: string;
  title: string;
  scope: Exclude<RecommendationScope, 'Semua'>;
  priority: 'Wajib Ada' | 'Nilai Tambah Tinggi' | 'Skalabilitas Bisnis';
  summary: string;
  businessImpact: string;
  technicalChecklist: string[];
}
