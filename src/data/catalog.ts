import type {
  AddOnItem,
  PackageTier,
  PortfolioTheme,
  RecommendedFeature,
  WeddingOrder,
} from '../types/invitation';
import heroSuiteImg from '../assets/images/hero_wedding_suite_1796884684064.jpg';
import javaneseRoyalImg from '../assets/images/theme_javanese_royal_1796884685267.jpg';
import botanicalGardenImg from '../assets/images/theme_botanical_garden_1796884685559.jpg';
import monochromeEditorialImg from '../assets/images/theme_monochrome_editorial_1796884686064.jpg';
import coastalSunsetImg from '../assets/images/theme_coastal_sunset_1796884685029.jpg';
import minimalArchImg from '../assets/images/theme_minimal_arch_1796884686580.jpg';

export const HERO_SUITE_IMAGE = heroSuiteImg;

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: 'kraton-emerald',
    title: 'Kraton Emerald',
    category: 'Adat & Tradisional',
    styleTag: 'Jawa Klasik · Beludru & Emas',
    imageUrl: javaneseRoyalImg,
    accentHex: '#1B4332',
    surfaceHex: '#0F241B',
    textHex: '#F4EFE6',
    basePrice: 349000,
    turnaroundDays: '2 Hari Kerja',
    description:
      'Perpaduan motif kawung halus, tipografi serif berwibawa, dan alur prosesi adat Jawa yang sakral untuk resepsi penuh kehormatan.',
    sampleCouple: {
      bride: 'Sekar Ayu',
      groom: 'Bagas Prakoso',
      dateLabel: 'Sabtu, 14 November 2026',
      venue: 'Pendopo Agung Royal Ambarrukmo',
      city: 'Yogyakarta',
      quote:
        'Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.',
      akadTime: '08.00 — 10.00 WIB',
      resepsiTime: '11.00 — 14.00 WIB',
    },
    includedHighlights: [
      'Ornamen Kawung Vektor Tajam',
      'Musik Gending Instrumen',
      'Buku Tamu & RSVP Real-time',
    ],
  },
  {
    id: 'glasshouse-peony',
    title: 'Glasshouse Peony',
    category: 'Botanical',
    styleTag: 'Garden Conservatory · Alabaster',
    imageUrl: botanicalGardenImg,
    accentHex: '#2D4F3E',
    surfaceHex: '#F5F6F3',
    textHex: '#1C2621',
    basePrice: 299000,
    turnaroundDays: '1–2 Hari Kerja',
    description:
      'Nuansa rumah kaca terang dengan ilustrasi botani zaitun, galeri foto rasio editorial, dan palet hijau sage yang menenangkan.',
    sampleCouple: {
      bride: 'Nadia Larasati',
      groom: 'Raka Mahendra',
      dateLabel: 'Minggu, 22 November 2026',
      venue: 'Taman Konservatori Plataran',
      city: 'Jakarta Selatan',
      quote:
        'Dua langkah yang dipertemukan pada waktu terbaik, kini bersiap memulai bab baru di bawah langit yang sama.',
      akadTime: '09.00 — 10.30 WIB',
      resepsiTime: '12.00 — 15.00 WIB',
    },
    includedHighlights: [
      'Galeri Masonry 12 Foto',
      'Integrasi Google Calendar',
      'Countdown & Dress Code Guide',
    ],
  },
  {
    id: 'atelier-noir',
    title: 'Atelier Noir',
    category: 'Editorial',
    styleTag: 'Monokrom Paris · High Contrast',
    imageUrl: monochromeEditorialImg,
    accentHex: '#18181B',
    surfaceHex: '#111113',
    textHex: '#FAFAFA',
    basePrice: 379000,
    turnaroundDays: '2 Hari Kerja',
    description:
      'Tata letak majalah mode hitam-putih dengan kontras tipografi tajam, animasi gulir halus, dan galeri potret berbingkai arsitektural.',
    sampleCouple: {
      bride: 'Clarissa Wijaya',
      groom: 'Daniel Hartono',
      dateLabel: 'Sabtu, 5 Desember 2026',
      venue: 'The Hermitage Menteng Ballroom',
      city: 'Jakarta Pusat',
      quote:
        'Together with our families, we joyfully invite you to share in the celebration of our marriage.',
      akadTime: '15.30 — 17.00 WIB',
      resepsiTime: '18.30 — 21.30 WIB',
    },
    includedHighlights: [
      'Tipografi Majalah Dual-Bahasa',
      'Love Story Timeline Interaktif',
      'Amplop Digital & Rekening Salin',
    ],
  },
  {
    id: 'uluwatu-horizon',
    title: 'Uluwatu Horizon',
    category: 'Editorial',
    styleTag: 'Coastal Destination · Linen & Sea',
    imageUrl: coastalSunsetImg,
    accentHex: '#1E3A5F',
    surfaceHex: '#F4F6F8',
    textHex: '#152232',
    basePrice: 349000,
    turnaroundDays: '2 Hari Kerja',
    description:
      'Dirancang untuk pernikahan destinasi dan tepi pantai dengan jadwal multi-sesi, rekomendasi akomodasi tamu, dan peta lokasi terpadu.',
    sampleCouple: {
      bride: 'Kezia Pramesti',
      groom: 'Dimas Adiputra',
      dateLabel: 'Sabtu, 19 Desember 2026',
      venue: 'Cliffside Lawn Alila Uluwatu',
      city: 'Bali',
      quote:
        'Di tepi samudra dan senja Bali, kami mengikat janji untuk saling menjaga sepanjang usia.',
      akadTime: '16.30 — 17.30 WITA',
      resepsiTime: '18.30 — 22.00 WITA',
    },
    includedHighlights: [
      'Panduan Akomodasi & Peta',
      'Jadwal Rundown Multi-Hari',
      'Konfirmasi Menu & Kehadiran',
    ],
  },
  {
    id: 'travertine-arch',
    title: 'Travertine Arch',
    category: 'Minimalis',
    styleTag: 'Architectural Stone · Bersih',
    imageUrl: minimalArchImg,
    accentHex: '#27272A',
    surfaceHex: '#F7F7F5',
    textHex: '#18181B',
    basePrice: 279000,
    turnaroundDays: '24 Jam',
    description:
      'Komposisi lengkung minimalis di atas palet batu travertine yang bersih, mengutamakan kejelasan informasi dan kecepatan muat di semua gawai.',
    sampleCouple: {
      bride: 'Hana Kusuma',
      groom: 'Farhan Nugroho',
      dateLabel: 'Minggu, 27 Desember 2026',
      venue: 'Plataran Kinandari Hall',
      city: 'Bandung',
      quote:
        'Kesederhanaan yang tulus adalah ruang terbaik bagi doa dan kebahagiaan keluarga.',
      akadTime: '08.30 — 10.00 WIB',
      resepsiTime: '11.00 — 14.00 WIB',
    },
    includedHighlights: [
      'Waktu Muat Super Ringan',
      'Nama Tamu Personal Tanpa Batas',
      'QR Code Check-in Siap Pakai',
    ],
  },
  {
    id: 'parahyangan-ivory',
    title: 'Parahyangan Ivory',
    category: 'Adat & Tradisional',
    styleTag: 'Sunda Kontemporer · Crest Monogram',
    accentHex: '#3F4E3C',
    surfaceHex: '#F3F2EE',
    textHex: '#1F241E',
    basePrice: 329000,
    turnaroundDays: '2 Hari Kerja',
    description:
      'Koleksi monogram tipografis berpadu ukiran sulur Sunda modern—ideal bagi pasangan yang menginginkan kesan anggun tanpa terlalu banyak foto.',
    sampleCouple: {
      bride: 'Putri Salsabila',
      groom: 'Fajar Ramadhan',
      dateLabel: 'Sabtu, 9 Januari 2027',
      venue: 'Gedong Putih Cihideung',
      city: 'Bandung Barat',
      quote:
        'Mugi janten kulawarga anu sakinah, mawaddah, warahmah sarta pinuh ku kabagjaan.',
      akadTime: '08.00 — 09.30 WIB',
      resepsiTime: '11.00 — 14.00 WIB',
    },
    includedHighlights: [
      'Monogram Inisial Pasangan Kustom',
      'Mode Tanpa Foto (Ilustrasi)',
      'Ucapan & Doa Tamu Termoderasi',
    ],
  },
];

export const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'essence',
    name: 'Paket Essence',
    tagline: 'Untuk acara intim dengan informasi inti yang rapi dan cepat terbit.',
    price: 249000,
    turnaround: '24 Jam Selesai',
    revisionLimit: '2x Revisi Teks & Foto',
    features: [
      'Pilihan seluruh tema koleksi siap pakai',
      'Link nama tamu personal tanpa batas (?to=Nama)',
      'Hitung mundur acara & integrasi Google Maps',
      'Formulir RSVP & ucapan doa tamu',
      'Amplop digital (salin nomor rekening & e-wallet)',
      'Masa aktif link undangan 6 bulan',
    ],
  },
  {
    id: 'signature',
    name: 'Paket Signature',
    tagline: 'Pilihan terfavorit dengan galeri lengkap, audio latar, dan QR check-in.',
    price: 399000,
    turnaround: '1–2 Hari Kerja',
    revisionLimit: 'Revisi Fleksibel hingga Hari-H',
    recommended: true,
    features: [
      'Semua fitur Paket Essence',
      'Galeri hingga 15 foto & timeline Love Story',
      'Musik latar pilihan atau unggah instrumen sendiri',
      'QR Code Check-in tamu & ekspor daftar hadir CSV',
      'Simpan pengingat ke Google & Apple Calendar',
      'Masa aktif link undangan 1 tahun penuh',
    ],
  },
  {
    id: 'atelier',
    name: 'Atelier Bespoke',
    tagline: 'Desain kustom satu-satunya dengan domain pribadi dan pendampingan penuh.',
    price: 749000,
    turnaround: '3–4 Hari Kerja',
    revisionLimit: 'Revisi Tanpa Batas + Konsultasi Desainer',
    features: [
      'Semua fitur Paket Signature',
      'Custom palet warna, tipografi & monogram inisial',
      'Gratis domain pribadi (.com / .id) selama 1 tahun',
      'Video latar / embed Live Streaming YouTube & Zoom',
      'Tampilan dwi-bahasa (Indonesia & Inggris)',
      'Prioritas dukungan admin hingga hari resepsi',
    ],
  },
];

export const ORDER_ADDONS: AddOnItem[] = [
  {
    id: 'custom-domain',
    name: 'Domain Pribadi (.com / .id)',
    description: 'Link eksklusif seperti rakanadia.com aktif selama 1 tahun.',
    price: 185000,
  },
  {
    id: 'qr-checkin',
    name: 'Sistem QR Check-in Meja Penerima Tamu',
    description: 'Tiket QR unik per tamu beserta dashboard scan kehadiran.',
    price: 95000,
  },
  {
    id: 'ig-story-filter',
    name: 'Template Kartu Share & Filter IG Story',
    description: 'Aset visual 9:16 siap unggah untuk pengumuman di Instagram.',
    price: 75000,
  },
  {
    id: 'live-stream',
    name: 'Seksi Embed Live Streaming',
    description: 'Tautan & pemutar langsung YouTube/Zoom bagi tamu jarak jauh.',
    price: 50000,
  },
  {
    id: 'express-12h',
    name: 'Layanan Kilat 12 Jam',
    description: 'Prioritas antrean studio agar undangan terbit pada hari yang sama.',
    price: 100000,
  },
];

export const INITIAL_SAMPLE_ORDERS: WeddingOrder[] = [
  {
    orderCode: 'KK-2612-4081',
    createdAt: '2026-12-08T10:15:00.000Z',
    status: 'Proses Desain',
    themeId: 'kraton-emerald',
    themeTitle: 'Kraton Emerald',
    packageId: 'signature',
    packageName: 'Paket Signature',
    addOnIds: ['qr-checkin'],
    addOnNames: ['Sistem QR Check-in Meja Penerima Tamu'],
    groomName: 'Bagas Prakoso, S.T.',
    groomParents: 'Bpk. Hendro Prakoso & Ibu Ratna Dewi',
    brideName: 'Sekar Ayu Kinanti, S.E.',
    brideParents: 'Bpk. Bambang Wijaya & Ibu Sri Wahyuni',
    customSlug: 'bagas-sekar',
    eventDate: '2026-12-26',
    akadTime: '08:00',
    resepsiTime: '11:00',
    venueName: 'Pendopo Agung Ambarrukmo',
    venueCity: 'Yogyakarta',
    mapsUrl: 'https://maps.google.com/?q=Pendopo+Agung+Ambarrukmo',
    customerName: 'Sekar Ayu Kinanti',
    customerWhatsapp: '0812-3456-7890',
    customerEmail: 'sekar.kinanti@example.com',
    paymentMethod: 'Transfer Bank BCA / Mandiri',
    designNotes: 'Mohon nuansa hijau zamrud lebih gelap dan musik gending lembut.',
    totalAmount: 494000,
  },
  {
    orderCode: 'KK-2612-3912',
    createdAt: '2026-12-06T14:30:00.000Z',
    status: 'Aktif & Terbit',
    themeId: 'glasshouse-peony',
    themeTitle: 'Glasshouse Peony',
    packageId: 'atelier',
    packageName: 'Atelier Bespoke',
    addOnIds: ['ig-story-filter'],
    addOnNames: ['Template Kartu Share & Filter IG Story'],
    groomName: 'Raka Mahendra',
    groomParents: 'Bpk. Adi Mahendra & Ibu Dewi Lestari',
    brideName: 'Nadia Larasati',
    brideParents: 'Bpk. Surya Kusuma & Ibu Indah Permata',
    customSlug: 'raka-nadia',
    eventDate: '2026-12-20',
    akadTime: '09:00',
    resepsiTime: '12:00',
    venueName: 'Taman Konservatori Plataran',
    venueCity: 'Jakarta Selatan',
    mapsUrl: 'https://maps.google.com/?q=Plataran+Dharmawangsa',
    customerName: 'Raka Mahendra',
    customerWhatsapp: '0811-9988-7766',
    customerEmail: 'raka.mahendra@example.com',
    paymentMethod: 'QRIS Instan',
    designNotes: 'Gunakan font serif elegan dan tambahkan informasi dress code sage green.',
    totalAmount: 824000,
  },
];

export const RECOMMENDED_FEATURES: RecommendedFeature[] = [
  {
    id: 'guest-personalization',
    index: '01',
    title: 'Personalisasi Nama Tamu Otomatis (?to=Nama) & Generator Link Massal',
    scope: 'Pengalaman Tamu',
    priority: 'Wajib Ada',
    summary:
      'Setiap tamu menerima tautan unik yang menampilkan namanya secara personal di sampul undangan. Sediakan alat pembangkit link otomatis dari daftar kontak atau CSV untuk memudahkan pengantin menyebar undangan via WhatsApp.',
    businessImpact:
      'Meningkatkan kesan eksklusif dan rasio buka undangan hingga 2x lipat dibanding link umum tanpa sapaan nama.',
    technicalChecklist: [
      'Pembacaan parameter URL ?to= dengan sanitasi teks aman',
      'Tombol salin pesan pengantar WhatsApp yang rapi otomatis',
      'Impor daftar tamu massal dari Excel/CSV',
    ],
  },
  {
    id: 'rsvp-guestbook',
    index: '02',
    title: 'Konfirmasi Kehadiran (RSVP), Jumlah Tamu & Buku Ucapan Termoderasi',
    scope: 'Pengalaman Tamu',
    priority: 'Wajib Ada',
    summary:
      'Pengantin membutuhkan kepastian jumlah porsi katering dan susunan kursi. Lengkapi RSVP dengan pilihan status (Hadir / Tidak Hadir / Ragu), jumlah pendamping, dan kolom doa yang bisa dimoderasi.',
    businessImpact:
      'Membantu pengantin menghemat anggaran katering secara nyata dan menjadi alasan utama klien memilih paket berbayar.',
    technicalChecklist: [
      'Rekap otomatis total tamu hadir vs berhalangan',
      'Ekspor laporan RSVP ke format CSV / Excel',
      'Filter kata & tombol sembunyikan ucapan spam',
    ],
  },
  {
    id: 'digital-envelope',
    index: '03',
    title: 'Amplop Digital (Salin Rekening, E-Wallet & QRIS)',
    scope: 'Pengalaman Tamu',
    priority: 'Wajib Ada',
    summary:
      'Memfasilitasi tamu yang berhalangan hadir agar tetap dapat mengirimkan tanda kasih dengan aman lewat tombol salin nomor rekening sekali klik dan gambar QRIS terverifikasi.',
    businessImpact:
      'Salah satu fitur yang paling sering ditanyakan calon pengantin Indonesia sebelum memutuskan membeli.',
    technicalChecklist: [
      'Dukungan multi-rekening (mempelai pria & wanita)',
      'Tombol salin instan dengan notifikasi visual jelas',
      'Opsi tampilkan/sembunyikan sesuai preferensi adat keluarga',
    ],
  },
  {
    id: 'live-order-tracker',
    index: '04',
    title: 'Kalkulator Harga Transparan, Kode Pesanan & Pelacakan Progres Desain',
    scope: 'Operasional Studio',
    priority: 'Skalabilitas Bisnis',
    summary:
      'Sistem pemesanan online harus menghitung total biaya paket beserta add-on secara langsung, menerbitkan kode invoice unik, dan menampilkan tahapan pengerjaan (Data Masuk → Desain → Revisi → Terbit).',
    businessImpact:
      'Mengurangi pertanyaan berulang di WhatsApp admin hingga 60% dan membangun kepercayaan pelanggan sejak klik pertama.',
    technicalChecklist: [
      'Ringkasan harga real-time (paket + add-on + estimasi selesai)',
      'Validasi format URL/slug unik sebelum pesanan masuk',
      'Format ringkasan WhatsApp otomatis untuk serah terima ke tim desain',
    ],
  },
  {
    id: 'qr-checkin-system',
    index: '05',
    title: 'Tiket QR Code & Check-in Penerima Tamu di Hari Resepsi',
    scope: 'Pengalaman Tamu',
    priority: 'Nilai Tambah Tinggi',
    summary:
      'Setiap tamu yang mengonfirmasi hadir memperoleh kartu QR Code digital yang dapat dipindai oleh penerima tamu (usher) di pintu masuk gedung sebagai pengganti buku tamu kertas.',
    businessImpact:
      'Menaikkan nilai jual rata-rata per pesanan (upsell add-on) dan membedakan studio Anda dari penjual template biasa.',
    technicalChecklist: [
      'Pemindai kamera berbasis browser tanpa perlu instal aplikasi',
      'Penandaan tamu VIP / Keluarga secara otomatis saat scan',
      'Log waktu kedatangan tamu secara real-time',
    ],
  },
  {
    id: 'media-optimization',
    index: '06',
    title: 'Kompresi Media Otomatis, Musik Latar Kontrol Penuh & Tambah ke Kalender',
    scope: 'Operasional Studio',
    priority: 'Nilai Tambah Tinggi',
    summary:
      'Undangan sering dibuka lewat jaringan seluler di perjalanan. Pastikan foto terkompresi WebP ringan, tombol musik tidak memaksa saat halaman belum diklik, serta tombol simpan jadwal ke Google/Apple Calendar.',
    businessImpact:
      'Menjamin undangan terbuka di bawah 2 detik di semua ponsel sehingga tamu tidak menutup halaman sebelum membaca detail lokasi.',
    technicalChecklist: [
      'Lazy-loading galeri foto & kompresi gambar klien otomatis',
      'Tombol Putar/Jeda musik yang mudah dijangkau ibu jari',
      'Integrasi tautan .ics & Google Calendar + Google Maps langsung',
    ],
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
