import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Eye,
  ExternalLink,
  MapPin,
  Calendar,
  UserPlus,
  Trash2,
  CheckCircle2,
  MessageSquareShare,
} from 'lucide-react';
import {
  ORDER_ADDONS,
  PACKAGE_TIERS,
  PORTFOLIO_THEMES,
  formatRupiah,
} from '../../data/catalog';
import type {
  GuestRsvpItem,
  OrderStatus,
  PaymentStatus,
  PortfolioTheme,
  StudioSettings,
  WeddingOrder,
} from '../../types/invitation';

interface OrderDetailPageProps {
  order: WeddingOrder;
  guests: GuestRsvpItem[];
  studioSettings: StudioSettings;
  onBack: () => void;
  onUpdateOrder: (orderCode: string, patch: Partial<WeddingOrder>) => void;
  onDeleteOrder: (orderCode: string) => void;
  onAddGuest: (guest: Omit<GuestRsvpItem, 'id'>) => void;
  onToggleGuestCheckIn: (guestId: string) => void;
  onPreviewTheme: (theme: PortfolioTheme) => void;
}

const ORDER_STAGES: OrderStatus[] = [
  'Menunggu Pembayaran',
  'Verifikasi Data',
  'Proses Desain',
  'Revisi Klien',
  'Aktif & Terbit',
];

const PAYMENT_STATUSES: PaymentStatus[] = [
  'Belum Bayar',
  'DP 50% Diterima',
  'Lunas',
];

export function OrderDetailPage({
  order,
  guests,
  studioSettings,
  onBack,
  onUpdateOrder,
  onDeleteOrder,
  onAddGuest,
  onToggleGuestCheckIn,
  onPreviewTheme,
}: OrderDetailPageProps) {
  const [internalNotes, setInternalNotes] = useState(order.internalNotes ?? '');
  const [slugInput, setSlugInput] = useState(order.customSlug);
  const [notesSaved, setNotesSaved] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Add Guest form state
  const [guestName, setGuestName] = useState('');
  const [guestCategory, setGuestCategory] = useState<GuestRsvpItem['category']>('Reguler');
  const [guestRsvp, setGuestRsvp] = useState<GuestRsvpItem['rsvpStatus']>('Menunggu');

  const pkg = PACKAGE_TIERS.find((p) => p.id === order.packageId);
  const addOns = ORDER_ADDONS.filter((a) => order.addOnIds.includes(a.id));
  const theme = PORTFOLIO_THEMES.find((t) => t.id === order.themeId);

  const orderGuests = guests.filter((g) => g.orderCode === order.orderCode);
  const attendingGuests = orderGuests.filter((g) => g.rsvpStatus === 'Hadir');
  const totalSeats = attendingGuests.reduce((sum, g) => sum + g.guestCount, 0);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveNotesAndSlug = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedSlug =
      slugInput
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || order.customSlug;

    setSlugInput(cleanedSlug);
    onUpdateOrder(order.orderCode, {
      internalNotes: internalNotes.trim(),
      customSlug: cleanedSlug,
    });
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  const handleCreateGuest = (event: React.FormEvent) => {
    event.preventDefault();
    if (!guestName.trim()) return;
    onAddGuest({
      orderCode: order.orderCode,
      name: guestName.trim(),
      category: guestCategory,
      rsvpStatus: guestRsvp,
      guestCount: guestRsvp === 'Hadir' ? 2 : 1,
      wishMessage: '',
      isApproved: true,
      checkedIn: false,
    });
    setGuestName('');
  };

  const whatsappUpdateText = [
    `Halo ${order.customerName}, berikut pembaruan pesanan undangan Anda dari ${studioSettings.studioName}:`,
    `Kode Pesanan: ${order.orderCode}`,
    `Pasangan: ${order.brideName} & ${order.groomName}`,
    `Status Pengerjaan: ${order.status}`,
    `Status Pembayaran: ${order.paymentStatus ?? 'Belum Bayar'}`,
    `Link Undangan: https://kalakasih.id/${order.customSlug}`,
  ].join('\n');

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke daftar pesanan"
            className="mt-1 w-9 h-9 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 flex items-center justify-center text-zinc-700 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <p className="font-mono text-xs text-zinc-500">
              Pesanan #{order.orderCode} · Dibuat{' '}
              {new Date(order.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
            <h1 className="font-serif text-3xl font-semibold text-zinc-900 mt-0.5">
              {order.brideName} &amp; {order.groomName}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {theme && (
            <button
              type="button"
              onClick={() => onPreviewTheme(theme)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Pratinjau Tema</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleCopy('wa-update', whatsappUpdateText)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg cursor-pointer"
          >
            {copiedId === 'wa-update' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Update Tersalin untuk WA</span>
              </>
            ) : (
              <>
                <MessageSquareShare className="w-3.5 h-3.5" />
                <span>Salin Update ke Klien</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Status Workflow & Internal Notes */}
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-sm font-semibold text-zinc-900">
                Tahap Pengerjaan Desain
              </h2>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>Revisi terpakai:</span>
                <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                  {order.revisionCount ?? 0}x
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateOrder(order.orderCode, {
                      revisionCount: (order.revisionCount ?? 0) + 1,
                    })
                  }
                  className="px-2 py-1 rounded border border-zinc-200 hover:bg-zinc-100 text-zinc-700 font-medium cursor-pointer"
                >
                  +1 Revisi
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {ORDER_STAGES.map((stage, idx) => {
                const isActive = order.status === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => onUpdateOrder(order.orderCode, { status: stage })}
                    className={`p-3 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#1B4332] bg-[#1B4332] text-white font-semibold'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <p className={`font-mono text-[11px] ${isActive ? 'text-emerald-200' : 'text-zinc-400'}`}>
                      0{idx + 1}
                    </p>
                    <p className="mt-1 leading-snug">{stage}</p>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleSaveNotesAndSlug}
              className="pt-4 border-t border-zinc-100 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="detail-slug"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Slug Tautan Undangan
                  </label>
                  <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden">
                    <span className="px-2.5 py-2 text-xs font-mono bg-zinc-100 text-zinc-500 border-r border-zinc-300">
                      kalakasih.id/
                    </span>
                    <input
                      id="detail-slug"
                      type="text"
                      value={slugInput}
                      onChange={(e) => setSlugInput(e.target.value)}
                      className="w-full px-2.5 py-2 text-xs font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="detail-notes"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
                  >
                    Catatan Internal Tim Desainer
                  </label>
                  <input
                    id="detail-notes"
                    type="text"
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    placeholder="Progres aset foto, revisi font, dll..."
                    className="w-full px-3 py-2 text-xs border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-zinc-500">
                  {notesSaved ? 'Perubahan tersimpan ke data pesanan.' : ''}
                </span>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-zinc-900 hover:bg-[#1B4332] rounded-lg transition-colors cursor-pointer"
                >
                  Simpan Perubahan Desainer
                </button>
              </div>
            </form>
          </div>

          {/* Bride, Groom, Event Details */}
          <div className="bg-white rounded-xl border border-zinc-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-zinc-900">
                Data Mempelai &amp; Pemesan
              </h2>
              <div className="space-y-2 text-xs text-zinc-700">
                <div>
                  <p className="text-zinc-500">Mempelai Wanita</p>
                  <p className="font-semibold text-zinc-900 text-sm">{order.brideName}</p>
                  <p>{order.brideParents}</p>
                </div>
                <div className="pt-2">
                  <p className="text-zinc-500">Mempelai Pria</p>
                  <p className="font-semibold text-zinc-900 text-sm">{order.groomName}</p>
                  <p>{order.groomParents}</p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <p className="text-zinc-500">Kontak Pemesan</p>
                  <p className="font-medium text-zinc-900">
                    {order.customerName} · {order.customerWhatsapp}
                  </p>
                  <p className="text-zinc-600">{order.customerEmail}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-zinc-900">
                Jadwal Acara &amp; Permintaan Khusus
              </h2>
              <div className="space-y-3 text-xs text-zinc-700">
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono font-semibold text-zinc-900 tabular-nums">
                      {order.eventDate}
                    </p>
                    <p>
                      Akad {order.akadTime} WIB · Resepsi {order.resepsiTime} WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-zinc-900">{order.venueName}</p>
                    <p>{order.venueCity}</p>
                    {order.mapsUrl && order.mapsUrl !== '-' && (
                      <a
                        href={order.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1B4332] hover:underline mt-1"
                      >
                        <span>Buka Titik Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-100">
                  <p className="text-zinc-500 mb-1">Catatan Permintaan Klien</p>
                  <p className="text-zinc-800 leading-relaxed bg-zinc-50 p-3 rounded-lg border border-zinc-200">
                    {order.designNotes || '-'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guest List & Personal Link Generator for This Order */}
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-zinc-900">
                  Daftar Tamu, Generator Link (?to=) &amp; Check-in
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {orderGuests.length} tamu terdaftar · {attendingGuests.length} konfirmasi
                  hadir ({totalSeats} perkiraan kursi)
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCreateGuest}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2.5"
            >
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Tambah nama tamu, cth. Bpk. Suryo & Ibu"
                className="sm:col-span-5 px-3 py-2 text-xs border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
              />
              <select
                value={guestCategory}
                onChange={(e) =>
                  setGuestCategory(e.target.value as GuestRsvpItem['category'])
                }
                aria-label="Kategori tamu"
                className="sm:col-span-3 px-2.5 py-2 text-xs border border-zinc-300 rounded-lg focus:outline-none"
              >
                <option value="Reguler">Kategori: Reguler</option>
                <option value="VIP">Kategori: VIP</option>
                <option value="Keluarga">Kategori: Keluarga</option>
              </select>
              <select
                value={guestRsvp}
                onChange={(e) =>
                  setGuestRsvp(e.target.value as GuestRsvpItem['rsvpStatus'])
                }
                aria-label="Status RSVP"
                className="sm:col-span-2 px-2.5 py-2 text-xs border border-zinc-300 rounded-lg focus:outline-none"
              >
                <option value="Menunggu">Menunggu</option>
                <option value="Hadir">Hadir</option>
                <option value="Berhalangan">Berhalangan</option>
              </select>
              <button
                type="submit"
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Tambah</span>
              </button>
            </form>

            {orderGuests.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4 text-center border border-dashed border-zinc-200 rounded-lg">
                Belum ada tamu terdaftar untuk pesanan ini. Tambahkan nama tamu di atas
                untuk membuat link personal otomatis.
              </p>
            ) : (
              <div className="divide-y divide-zinc-100 border border-zinc-200 rounded-lg overflow-hidden">
                {orderGuests.map((guest) => {
                  const personalUrl = `https://kalakasih.id/${order.customSlug}?to=${encodeURIComponent(guest.name)}`;
                  return (
                    <div
                      key={guest.id}
                      className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-zinc-50 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-zinc-900">
                          {guest.name}{' '}
                          <span className="font-normal text-zinc-500">
                            · {guest.category} · {guest.rsvpStatus}
                          </span>
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 truncate mt-0.5">
                          {personalUrl}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(guest.id, personalUrl)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 cursor-pointer"
                        >
                          {copiedId === guest.id ? (
                            <>
                              <Check className="w-3 h-3 text-[#1B4332]" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Salin Link</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleGuestCheckIn(guest.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border cursor-pointer ${
                            guest.checkedIn
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-medium'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{guest.checkedIn ? 'Sudah Hadir' : 'Check-in'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Invoice & Payment Verification Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-zinc-500">Rincian Invoice</p>
              <h2 className="font-serif text-2xl font-semibold text-zinc-900 mt-0.5">
                {order.themeTitle}
              </h2>
              <p className="text-xs text-zinc-500">{order.packageName}</p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-zinc-200 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-600">{order.packageName}</span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">
                  {formatRupiah(pkg?.price ?? order.totalAmount)}
                </span>
              </div>

              {addOns.map((addon) => (
                <div key={addon.id} className="flex items-center justify-between gap-2">
                  <span className="text-zinc-600 truncate">{addon.name}</span>
                  <span className="font-mono text-zinc-900 tabular-nums shrink-0">
                    +{formatRupiah(addon.price)}
                  </span>
                </div>
              ))}

              <div className="pt-3 border-t border-zinc-200 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-zinc-900">Total Tagihan</span>
                <span className="font-mono text-xl font-semibold text-zinc-900 tabular-nums">
                  {formatRupiah(order.totalAmount)}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-2.5">
              <p className="text-xs font-semibold text-zinc-700">
                Verifikasi Pembayaran ({order.paymentMethod})
              </p>
              <div className="grid grid-cols-1 gap-2">
                {PAYMENT_STATUSES.map((pStatus) => {
                  const active = (order.paymentStatus ?? 'Belum Bayar') === pStatus;
                  return (
                    <button
                      key={pStatus}
                      type="button"
                      onClick={() =>
                        onUpdateOrder(order.orderCode, { paymentStatus: pStatus })
                      }
                      className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-left flex items-center justify-between cursor-pointer ${
                        active
                          ? 'border-[#1B4332] bg-emerald-50/40 text-zinc-900'
                          : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      <span>{pStatus}</span>
                      {active && <Check className="w-3.5 h-3.5 text-[#1B4332]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="w-full py-2.5 px-4 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Batalkan &amp; Hapus Pesanan</span>
                </button>
              ) : (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 space-y-2.5">
                  <p className="text-xs text-red-800 font-medium">
                    Yakin hapus pesanan #{order.orderCode} dari daftar?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDeleteOrder(order.orderCode)}
                      className="flex-1 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
                    >
                      Ya, Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="flex-1 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-md cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
