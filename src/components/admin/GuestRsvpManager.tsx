import { useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Download,
} from 'lucide-react';
import type { GuestRsvpItem, WeddingOrder } from '../../types/invitation';

interface GuestRsvpManagerProps {
  orders: WeddingOrder[];
  guests: GuestRsvpItem[];
  onToggleApproval: (guestId: string) => void;
  onToggleCheckIn: (guestId: string) => void;
  onOpenOrderDetail: (orderCode: string) => void;
}

export function GuestRsvpManager({
  orders,
  guests,
  onToggleApproval,
  onToggleCheckIn,
  onOpenOrderDetail,
}: GuestRsvpManagerProps) {
  const [selectedOrderCode, setSelectedOrderCode] = useState<string>('ALL');
  const [rsvpFilter, setRsvpFilter] = useState<'Semua' | GuestRsvpItem['rsvpStatus']>('Semua');
  const [searchText, setSearchText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const orderMap = useMemo(() => {
    const map = new Map<string, WeddingOrder>();
    orders.forEach((o) => map.set(o.orderCode, o));
    return map;
  }, [orders]);

  const filteredGuests = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return guests.filter((g) => {
      const matchOrder =
        selectedOrderCode === 'ALL' || g.orderCode === selectedOrderCode;
      const matchStatus =
        rsvpFilter === 'Semua' || g.rsvpStatus === rsvpFilter;
      const matchQuery =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.wishMessage.toLowerCase().includes(q) ||
        g.orderCode.toLowerCase().includes(q);
      return matchOrder && matchStatus && matchQuery;
    });
  }, [guests, selectedOrderCode, rsvpFilter, searchText]);

  const summary = useMemo(() => {
    const attending = filteredGuests.filter((g) => g.rsvpStatus === 'Hadir');
    const totalSeats = attending.reduce((sum, g) => sum + g.guestCount, 0);
    const checkedIn = filteredGuests.filter((g) => g.checkedIn).length;
    return {
      total: filteredGuests.length,
      attendingCount: attending.length,
      totalSeats,
      checkedIn,
    };
  }, [filteredGuests]);

  const handleCopyInviteLink = (guest: GuestRsvpItem) => {
    const order = orderMap.get(guest.orderCode);
    const slug = order?.customSlug ?? guest.orderCode.toLowerCase();
    const url = `https://kalakasih.id/${slug}?to=${encodeURIComponent(guest.name)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportGuestsCsv = () => {
    const header = ['Kode Pesanan', 'Nama Tamu', 'Kategori', 'RSVP', 'Jumlah Kursi', 'Check-in', 'Ucapan'];
    const rows = filteredGuests.map((g) => [
      g.orderCode,
      `"${g.name.replace(/"/g, '""')}"`,
      g.category,
      g.rsvpStatus,
      String(g.guestCount),
      g.checkedIn ? 'Sudah Hadir' : 'Belum',
      `"${g.wishMessage.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rekap-tamu-rsvp-kalakasih.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-zinc-900">
            Buku Tamu, Moderasi Ucapan &amp; Rekap RSVP
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Kelola konfirmasi kehadiran, moderasi doa tamu, dan pantau status check-in
            seluruh undangan aktif.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportGuestsCsv}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Ekspor Daftar Tamu CSV</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <p className="text-xs text-zinc-500">Total Tamu Terdata</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {summary.total}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <p className="text-xs text-zinc-500">Konfirmasi Hadir</p>
          <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums mt-1">
            {summary.attendingCount}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <p className="text-xs text-zinc-500">Estimasi Total Porsi</p>
          <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-1">
            {summary.totalSeats} Orang
          </p>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <p className="text-xs text-zinc-500">Sudah Check-in QR</p>
          <p className="font-mono text-2xl font-semibold text-[#1B4332] tabular-nums mt-1">
            {summary.checkedIn}
          </p>
        </div>
      </div>

      {/* Filter & Table */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="p-5 border-b border-zinc-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedOrderCode}
              onChange={(e) => setSelectedOrderCode(e.target.value)}
              aria-label="Filter berdasarkan undangan pasangan"
              className="px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-[#1B4332]"
            >
              <option value="ALL">Semua Undangan ({orders.length})</option>
              {orders.map((order) => (
                <option key={order.orderCode} value={order.orderCode}>
                  {order.orderCode} — {order.brideName} &amp; {order.groomName}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
              {(['Semua', 'Hadir', 'Berhalangan', 'Menunggu'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setRsvpFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    rsvpFilter === status
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Cari nama tamu atau ucapan..."
              className="w-full lg:w-64 pl-9 pr-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>
        </div>

        {filteredGuests.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-zinc-900">
              Belum Ada Tamu yang Cocok
            </p>
            <p className="text-sm text-zinc-600 mt-1">
              Tambahkan tamu melalui halaman Detail Pesanan atau ubah filter di atas.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-100">
            {filteredGuests.map((guest) => {
              const order = orderMap.get(guest.orderCode);
              return (
                <div
                  key={guest.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-zinc-50 transition-colors"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-sm text-zinc-900">
                        {guest.name}
                      </span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-zinc-600">{guest.category}</span>
                      <span className="text-zinc-400">·</span>
                      <span
                        className={`font-medium ${
                          guest.rsvpStatus === 'Hadir'
                            ? 'text-emerald-700'
                            : guest.rsvpStatus === 'Berhalangan'
                            ? 'text-zinc-500'
                            : 'text-amber-700'
                        }`}
                      >
                        {guest.rsvpStatus} ({guest.guestCount} orang)
                      </span>
                      {order && (
                        <>
                          <span className="text-zinc-400">·</span>
                          <button
                            type="button"
                            onClick={() => onOpenOrderDetail(order.orderCode)}
                            className="font-mono text-[#1B4332] hover:underline cursor-pointer"
                          >
                            {order.brideName} &amp; {order.groomName}
                          </button>
                        </>
                      )}
                    </div>

                    {guest.wishMessage ? (
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        &ldquo;{guest.wishMessage}&rdquo;
                      </p>
                    ) : (
                      <p className="text-xs text-zinc-400 italic">
                        Belum mengisi ucapan doa.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyInviteLink(guest)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg cursor-pointer"
                    >
                      {copiedId === guest.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" />
                          <span>Link Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Link Tamu</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleApproval(guest.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                        guest.isApproved
                          ? 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100'
                          : 'border-amber-300 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {guest.isApproved ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Tampil di Undangan</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Disembunyikan</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleCheckIn(guest.id)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                        guest.checkedIn
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{guest.checkedIn ? 'Sudah Check-in' : 'Tandai Hadir'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
