import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FileCheck2,
  MessageSquareShare,
  AlertCircle,
} from 'lucide-react';
import {
  DEFAULT_STUDIO_SETTINGS,
  ORDER_ADDONS,
  PACKAGE_TIERS,
  PORTFOLIO_THEMES,
  formatRupiah,
} from '../data/catalog';
import type {
  PaymentMethod,
  StudioSettings,
  WeddingOrder,
} from '../types/invitation';

interface OrderSystemProps {
  selectedThemeId: string;
  selectedPackageId: string;
  studioSettings?: StudioSettings;
  onThemeChange: (id: string) => void;
  onPackageChange: (id: string) => void;
  onOrderCreated: (order: WeddingOrder) => void;
  onTrackOrder: (orderCode: string) => void;
}

const PAYMENT_METHODS: PaymentMethod[] = [
  'Transfer Bank BCA / Mandiri',
  'QRIS Instan',
  'DP 50% (Pelunasan Setelah Revisi)',
];

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function OrderSystem({
  selectedThemeId,
  selectedPackageId,
  studioSettings = DEFAULT_STUDIO_SETTINGS,
  onThemeChange,
  onPackageChange,
  onOrderCreated,
  onTrackOrder,
}: OrderSystemProps) {
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [groomName, setGroomName] = useState('');
  const [groomParents, setGroomParents] = useState('');
  const [brideName, setBrideName] = useState('');
  const [brideParents, setBrideParents] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [akadTime, setAkadTime] = useState('08:00');
  const [resepsiTime, setResepsiTime] = useState('11:00');
  const [venueName, setVenueName] = useState('');
  const [venueCity, setVenueCity] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    'Transfer Bank BCA / Mandiri',
  );
  const [designNotes, setDesignNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<WeddingOrder | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedWaText, setCopiedWaText] = useState(false);

  const selectedTheme = useMemo(
    () =>
      PORTFOLIO_THEMES.find((t) => t.id === selectedThemeId) ?? PORTFOLIO_THEMES[0],
    [selectedThemeId],
  );

  const selectedPackage = useMemo(
    () => PACKAGE_TIERS.find((p) => p.id === selectedPackageId) ?? PACKAGE_TIERS[1],
    [selectedPackageId],
  );

  const activeAddOns = useMemo(
    () => ORDER_ADDONS.filter((a) => selectedAddOnIds.includes(a.id)),
    [selectedAddOnIds],
  );

  const addOnTotal = activeAddOns.reduce((sum, item) => sum + item.price, 0);
  const totalAmount = selectedPackage.price + addOnTotal;
  const dueNow =
    paymentMethod === 'DP 50% (Pelunasan Setelah Revisi)'
      ? Math.round(totalAmount * 0.5)
      : totalAmount;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const suggestedSlug = useMemo(() => {
    if (customSlug.trim()) return sanitizeSlug(customSlug);
    const firstGroom = groomName.split(' ')[0] || 'mempelai-pria';
    const firstBride = brideName.split(' ')[0] || 'mempelai-wanita';
    return sanitizeSlug(`${firstGroom}-${firstBride}`);
  }, [customSlug, groomName, brideName]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setValidationError(null);

    if (
      !groomName.trim() ||
      !brideName.trim() ||
      !eventDate ||
      !venueName.trim() ||
      !venueCity.trim() ||
      !customerName.trim() ||
      !customerWhatsapp.trim()
    ) {
      setValidationError(
        'Mohon lengkapi nama mempelai, tanggal & lokasi acara, serta nama dan nomor WhatsApp pemesan.',
      );
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderCode = `KK-2612-${randomDigits}`;

    const newOrder: WeddingOrder = {
      orderCode,
      createdAt: new Date().toISOString(),
      status: 'Menunggu Pembayaran',
      paymentStatus: 'Belum Bayar',
      themeId: selectedTheme.id,
      themeTitle: selectedTheme.title,
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      addOnIds: activeAddOns.map((a) => a.id),
      addOnNames: activeAddOns.map((a) => a.name),
      groomName: groomName.trim(),
      groomParents: groomParents.trim() || '-',
      brideName: brideName.trim(),
      brideParents: brideParents.trim() || '-',
      customSlug: suggestedSlug || `undangan-${randomDigits}`,
      eventDate,
      akadTime,
      resepsiTime,
      venueName: venueName.trim(),
      venueCity: venueCity.trim(),
      mapsUrl: mapsUrl.trim() || '-',
      customerName: customerName.trim(),
      customerWhatsapp: customerWhatsapp.trim(),
      customerEmail: customerEmail.trim() || '-',
      paymentMethod,
      designNotes: designNotes.trim() || '-',
      internalNotes: 'Pesanan masuk via form online.',
      revisionCount: 0,
      totalAmount,
    };

    onOrderCreated(newOrder);
    setConfirmedOrder(newOrder);
  };

  const buildWhatsappSummary = (order: WeddingOrder) => {
    const addOnText =
      order.addOnNames.length > 0 ? order.addOnNames.join(', ') : 'Tidak ada';
    return [
      `Halo Studio KalaKasih, saya telah membuat pesanan undangan digital:`,
      `Kode Pesanan: ${order.orderCode}`,
      `Tema: ${order.themeTitle}`,
      `Paket: ${order.packageName}`,
      `Add-on: ${addOnText}`,
      `Mempelai: ${order.brideName} & ${order.groomName}`,
      `Link: kalakasih.id/${order.customSlug}`,
      `Tanggal Acara: ${order.eventDate} (${order.venueName}, ${order.venueCity})`,
      `Metode Bayar: ${order.paymentMethod}`,
      `Total Biaya: ${formatRupiah(order.totalAmount)}`,
    ].join('\n');
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyWhatsappSummary = (order: WeddingOrder) => {
    navigator.clipboard?.writeText(buildWhatsappSummary(order)).catch(() => {});
    setCopiedWaText(true);
    setTimeout(() => setCopiedWaText(false), 2000);
  };

  const resetForNewOrder = () => {
    setConfirmedOrder(null);
    setGroomName('');
    setGroomParents('');
    setBrideName('');
    setBrideParents('');
    setCustomSlug('');
    setVenueName('');
    setVenueCity('');
    setMapsUrl('');
    setDesignNotes('');
  };

  return (
    <section id="pemesanan" className="py-20 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            03. Sistem Pemesanan Online
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            Lengkapi Data Mempelai &amp; Terbitkan Pesanan Secara Instan.
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Pilih tema, paket layanan, dan fitur tambahan. Rincian biaya dihitung secara
            otomatis dan kode pelacakan pesanan langsung diterbitkan.
          </p>
        </div>

        {confirmedOrder ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-10 max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-lg bg-[#1B4332] text-white flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#1B4332]">
                    Pesanan Berhasil Dicatat · {confirmedOrder.status}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-zinc-900 mt-0.5">
                    Invoice #{confirmedOrder.orderCode}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopyCode(confirmedOrder.orderCode)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1B4332]" />
                    Kode Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Kode: {confirmedOrder.orderCode}
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-b border-zinc-200 text-sm">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-zinc-500">Detail Undangan</p>
                <div className="space-y-1.5 text-zinc-700">
                  <p>
                    <span className="text-zinc-500">Pasangan:</span>{' '}
                    <span className="font-semibold text-zinc-900">
                      {confirmedOrder.brideName} &amp; {confirmedOrder.groomName}
                    </span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Tema &amp; Paket:</span>{' '}
                    {confirmedOrder.themeTitle} · {confirmedOrder.packageName}
                  </p>
                  <p>
                    <span className="text-zinc-500">Tautan Undangan:</span>{' '}
                    <span className="font-mono text-zinc-900">
                      kalakasih.id/{confirmedOrder.customSlug}
                    </span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Acara:</span>{' '}
                    {confirmedOrder.eventDate} · {confirmedOrder.venueName},{' '}
                    {confirmedOrder.venueCity}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-zinc-500">
                  Instruksi Pembayaran ({confirmedOrder.paymentMethod})
                </p>
                <div className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 space-y-1.5">
                  <p className="text-xs text-zinc-500">
                    Rekening {studioSettings.studioName}
                  </p>
                  <p className="font-mono text-base font-semibold text-zinc-900">
                    {studioSettings.bankName} {studioSettings.accountNumber} ·{' '}
                    {studioSettings.accountHolder}
                  </p>
                  <p className="text-xs text-zinc-600 pt-1">
                    Total Tagihan:{' '}
                    <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {formatRupiah(confirmedOrder.totalAmount)}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopyWhatsappSummary(confirmedOrder)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer"
              >
                <MessageSquareShare className="w-4 h-4" />
                {copiedWaText
                  ? 'Ringkasan Pesanan Tersalin untuk WhatsApp'
                  : 'Salin Format Konfirmasi WhatsApp'}
              </button>

              <button
                type="button"
                onClick={() => onTrackOrder(confirmedOrder.orderCode)}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer"
              >
                Lihat di Pelacakan Pesanan
              </button>

              <button
                type="button"
                onClick={resetForNewOrder}
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
              >
                Buat Pesanan Lainnya
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Multi-section Form */}
            <div className="lg:col-span-8 space-y-8">
              {/* Step 1: Theme, Package, Add-ons */}
              <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                  1. Pilihan Tema, Paket &amp; Fitur Tambahan
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="order-theme"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Tema Undangan
                    </label>
                    <select
                      id="order-theme"
                      value={selectedThemeId}
                      onChange={(e) => onThemeChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    >
                      {PORTFOLIO_THEMES.map((theme) => (
                        <option key={theme.id} value={theme.id}>
                          {theme.title} ({theme.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="order-package"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Paket Layanan
                    </label>
                    <select
                      id="order-package"
                      value={selectedPackageId}
                      onChange={(e) => onPackageChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    >
                      {PACKAGE_TIERS.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {formatRupiah(pkg.price)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100">
                  <p className="text-xs font-semibold text-zinc-700 mb-3">
                    Tambahan Opsional (Add-On)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ORDER_ADDONS.map((addon) => {
                      const checked = selectedAddOnIds.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#1B4332] bg-emerald-50/40'
                              : 'border-zinc-200 hover:border-zinc-300 bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddOn(addon.id)}
                            className="mt-1 accent-[#1B4332] w-4 h-4 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-900 leading-snug">
                              {addon.name}
                            </p>
                            <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                              {addon.description}
                            </p>
                            <p className="font-mono text-xs font-medium text-[#1B4332] mt-1 tabular-nums">
                              +{formatRupiah(addon.price)}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Step 2: Couple Data & Custom Link */}
              <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                  2. Data Mempelai &amp; Tautan Undangan
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="bride-name"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Lengkap Mempelai Wanita *
                    </label>
                    <input
                      id="bride-name"
                      type="text"
                      required
                      value={brideName}
                      onChange={(e) => setBrideName(e.target.value)}
                      placeholder="cth. Nadia Larasati, S.Ars."
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="groom-name"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Lengkap Mempelai Pria *
                    </label>
                    <input
                      id="groom-name"
                      type="text"
                      required
                      value={groomName}
                      onChange={(e) => setGroomName(e.target.value)}
                      placeholder="cth. Raka Mahendra, S.T."
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bride-parents"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Orang Tua Mempelai Wanita
                    </label>
                    <input
                      id="bride-parents"
                      type="text"
                      value={brideParents}
                      onChange={(e) => setBrideParents(e.target.value)}
                      placeholder="cth. Putri dari Bpk. Surya & Ibu Indah"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="groom-parents"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Orang Tua Mempelai Pria
                    </label>
                    <input
                      id="groom-parents"
                      type="text"
                      value={groomParents}
                      onChange={(e) => setGroomParents(e.target.value)}
                      placeholder="cth. Putra dari Bpk. Adi & Ibu Dewi"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-slug"
                    className="block text-xs font-semibold text-zinc-700 mb-2"
                  >
                    Alamat Link Undangan Diinginkan
                  </label>
                  <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden focus-within:border-[#1B4332]">
                    <span className="px-3.5 py-2.5 text-sm font-mono bg-zinc-100 text-zinc-600 border-r border-zinc-300 shrink-0">
                      kalakasih.id/
                    </span>
                    <input
                      id="custom-slug"
                      type="text"
                      value={customSlug}
                      onChange={(e) => setCustomSlug(e.target.value)}
                      placeholder={suggestedSlug}
                      className="w-full px-3.5 py-2.5 text-sm font-mono focus:outline-none"
                    />
                  </div>
                  <p className="text-xs text-zinc-500 mt-1.5">
                    Pratinjau tautan aktif:{' '}
                    <span className="font-mono text-zinc-800">
                      https://kalakasih.id/{suggestedSlug}
                    </span>
                  </p>
                </div>
              </div>

              {/* Step 3: Event Schedule & Venue */}
              <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                  3. Jadwal Akad, Resepsi &amp; Lokasi
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="event-date"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Tanggal Acara Utama *
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="akad-time"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Jam Akad / Pemberkatan
                    </label>
                    <input
                      id="akad-time"
                      type="time"
                      value={akadTime}
                      onChange={(e) => setAkadTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="resepsi-time"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Jam Resepsi
                    </label>
                    <input
                      id="resepsi-time"
                      type="time"
                      value={resepsiTime}
                      onChange={(e) => setResepsiTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="venue-name"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Gedung / Venue *
                    </label>
                    <input
                      id="venue-name"
                      type="text"
                      required
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      placeholder="cth. Pendopo Agung Ambarrukmo"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="venue-city"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Kota / Kabupaten *
                    </label>
                    <input
                      id="venue-city"
                      type="text"
                      required
                      value={venueCity}
                      onChange={(e) => setVenueCity(e.target.value)}
                      placeholder="cth. Yogyakarta"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="maps-url"
                    className="block text-xs font-semibold text-zinc-700 mb-2"
                  >
                    Tautan Google Maps Lokasi (Opsional)
                  </label>
                  <input
                    id="maps-url"
                    type="url"
                    value={mapsUrl}
                    onChange={(e) => setMapsUrl(e.target.value)}
                    placeholder="https://maps.google.com/..."
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
              </div>

              {/* Step 4: Contact & Payment */}
              <div className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-6">
                <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                  4. Kontak Pemesan &amp; Pembayaran
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nama Pemesan *
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-wa"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Nomor WhatsApp Aktif *
                    </label>
                    <input
                      id="customer-wa"
                      type="tel"
                      required
                      value={customerWhatsapp}
                      onChange={(e) => setCustomerWhatsapp(e.target.value)}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-email"
                      className="block text-xs font-semibold text-zinc-700 mb-2"
                    >
                      Email (Untuk Invoice)
                    </label>
                    <input
                      id="customer-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-zinc-700 mb-2">
                    Skema Pembayaran
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PAYMENT_METHODS.map((method) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`p-3 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1B4332] bg-emerald-50/40 text-zinc-900'
                              : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="design-notes"
                    className="block text-xs font-semibold text-zinc-700 mb-2"
                  >
                    Catatan Khusus Desain / Request Lagu / Dress Code
                  </label>
                  <textarea
                    id="design-notes"
                    rows={3}
                    value={designNotes}
                    onChange={(e) => setDesignNotes(e.target.value)}
                    placeholder="Contoh: Mohon sesuaikan aksen warna dengan kebaya hijau sage, sertakan info protokol atau dress code tamu..."
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-xl border border-zinc-200 p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-medium text-zinc-500">Ringkasan Pesanan</p>
                <h3 className="font-serif text-2xl font-semibold text-zinc-900 mt-1">
                  {selectedTheme.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {selectedTheme.category} · {selectedTheme.styleTag}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-zinc-600">{selectedPackage.name}</span>
                  <span className="font-mono font-medium text-zinc-900 tabular-nums">
                    {formatRupiah(selectedPackage.price)}
                  </span>
                </div>

                {activeAddOns.map((addon) => (
                  <div
                    key={addon.id}
                    className="flex items-center justify-between gap-4 text-xs text-zinc-600"
                  >
                    <span className="truncate">{addon.name}</span>
                    <span className="font-mono text-zinc-900 tabular-nums shrink-0">
                      +{formatRupiah(addon.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-200 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-zinc-700">Total Investasi</span>
                  <span className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>Pembayaran Awal ({paymentMethod.split(' ')[0]})</span>
                  <span className="font-mono font-medium text-zinc-800 tabular-nums">
                    {formatRupiah(dueNow)}
                  </span>
                </div>

                <p className="text-xs text-zinc-500 pt-1">
                  Estimasi draf pertama:{' '}
                  <span className="font-medium text-zinc-800">
                    {selectedPackage.turnaround}
                  </span>
                </p>
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{validationError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Buat Pesanan &amp; Terbitkan Invoice
              </button>

              <p className="text-xs text-zinc-500 leading-relaxed">
                Foto pre-wedding &amp; daftar tamu dapat dikirim setelah kode pesanan
                terbit melalui tautan unggah yang dikirim ke WhatsApp Anda.
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
