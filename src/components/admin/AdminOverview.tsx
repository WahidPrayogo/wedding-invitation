import { useMemo, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { formatRupiah } from '../../data/catalog';
import type {
  GuestRsvpItem,
  OrderStatus,
  WeddingOrder,
} from '../../types/invitation';

interface AdminOverviewProps {
  mode: 'overview' | 'orders';
  orders: WeddingOrder[];
  guests: GuestRsvpItem[];
  onOpenOrderDetail: (orderCode: string) => void;
  onNavigateToAllOrders: () => void;
  onCreateNewOrder: () => void;
}

const ALL_STATUSES: ('Semua' | OrderStatus)[] = [
  'Semua',
  'Menunggu Pembayaran',
  'Verifikasi Data',
  'Proses Desain',
  'Revisi Klien',
  'Aktif & Terbit',
];

function StatusLabel({ status }: { status: OrderStatus }) {
  if (status === 'Aktif & Terbit') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Menunggu Pembayaran') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
      <Clock className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}

export function AdminOverview({
  mode,
  orders,
  guests,
  onOpenOrderDetail,
  onNavigateToAllOrders,
  onCreateNewOrder,
}: AdminOverviewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | OrderStatus>('Semua');
  const [sortBy, setSortBy] = useState<'newest' | 'eventDate' | 'amount'>('newest');

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const activeWork = orders.filter((o) => o.status !== 'Aktif & Terbit').length;
    const awaitingPayment = orders.filter(
      (o) => (o.paymentStatus ?? 'Belum Bayar') !== 'Lunas',
    ).length;
    const publishedCount = orders.filter((o) => o.status === 'Aktif & Terbit').length;
    const confirmedGuests = guests.filter((g) => g.rsvpStatus === 'Hadir').length;

    return {
      totalRevenue,
      activeWork,
      awaitingPayment,
      publishedCount,
      confirmedGuests,
    };
  }, [orders, guests]);

  const upcomingEvents = useMemo(() => {
    return [...orders]
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      .slice(0, 4);
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = orders.filter((order) => {
      const matchesStatus =
        statusFilter === 'Semua' || order.status === statusFilter;
      const matchesQuery =
        !q ||
        order.orderCode.toLowerCase().includes(q) ||
        order.brideName.toLowerCase().includes(q) ||
        order.groomName.toLowerCase().includes(q) ||
        order.venueCity.toLowerCase().includes(q) ||
        order.themeTitle.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    return list.sort((a, b) => {
      if (sortBy === 'eventDate') return a.eventDate.localeCompare(b.eventDate);
      if (sortBy === 'amount') return b.totalAmount - a.totalAmount;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [orders, searchQuery, statusFilter, sortBy]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-zinc-900">
          {mode === 'overview'
            ? 'Ringkasan Operasional Studio'
            : 'Daftar & Manajemen Pesanan'}
        </h1>
        <p className="text-sm text-zinc-600 mt-1">
          {mode === 'overview'
            ? 'Pantau omzet masuk, antrean pengerjaan desain, dan jadwal resepsi klien terdekat.'
            : 'Cari, saring status, dan klik baris pesanan untuk membuka halaman detail serta manajemen tamu.'}
        </p>
      </div>

      {/* KPI Row (shown in overview) */}
      {mode === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-zinc-200 p-5">
            <p className="text-xs font-medium text-zinc-500">Total Nilai Pesanan</p>
            <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-2">
              {formatRupiah(stats.totalRevenue)}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Dari {orders.length} transaksi tercatat
            </p>
          </div>

          <div className="bg-white rounded-xl border border-zinc-200 p-5">
            <p className="text-xs font-medium text-zinc-500">Antrean Pengerjaan</p>
            <p className="font-mono text-2xl font-semibold text-zinc-900 tabular-nums mt-2">
              {stats.activeWork} Pesanan
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Sedang diproses tim desain studio
            </p>
          </div>

          <div className="bg-white rounded-xl border border-zinc-200 p-5">
            <p className="text-xs font-medium text-zinc-500">Perlu Pelunasan / Bayar</p>
            <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums mt-2">
              {stats.awaitingPayment} Invoice
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Menunggu konfirmasi atau pelunasan DP
            </p>
          </div>

          <div className="bg-white rounded-xl border border-zinc-200 p-5">
            <p className="text-xs font-medium text-zinc-500">Undangan Aktif &amp; RSVP</p>
            <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums mt-2">
              {stats.publishedCount} Terbit
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {stats.confirmedGuests} tamu tercatat hadir
            </p>
          </div>
        </div>
      )}

      {/* Upcoming Events Strip (overview only) */}
      {mode === 'overview' && (
        <div className="bg-white rounded-xl border border-zinc-200 p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#1B4332]" />
              <h2 className="text-sm font-semibold text-zinc-900">
                Jadwal Hari-H Terdekat
              </h2>
            </div>
            <button
              type="button"
              onClick={onNavigateToAllOrders}
              className="text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
            >
              Kelola Semua Pesanan
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingEvents.map((order) => (
              <button
                key={order.orderCode}
                type="button"
                onClick={() => onOpenOrderDetail(order.orderCode)}
                className="text-left p-4 rounded-lg border border-zinc-200 hover:border-[#1B4332] transition-colors cursor-pointer"
              >
                <p className="font-mono text-xs text-zinc-500 tabular-nums">
                  {order.eventDate} · {order.venueCity}
                </p>
                <p className="font-medium text-sm text-zinc-900 mt-1 truncate">
                  {order.brideName} &amp; {order.groomName}
                </p>
                <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-600">
                  <span>{order.themeTitle}</span>
                  <span className="font-mono text-[#1B4332]">{order.orderCode}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Orders Table Section */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="p-5 border-b border-zinc-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg">
            {ALL_STATUSES.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode, nama, kota..."
                aria-label="Cari pesanan"
                className="w-full sm:w-60 pl-9 pr-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'eventDate' | 'amount')
              }
              aria-label="Urutkan pesanan"
              className="px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:border-[#1B4332]"
            >
              <option value="newest">Urutkan: Terbaru Masuk</option>
              <option value="eventDate">Urutkan: Tanggal Acara</option>
              <option value="amount">Urutkan: Nilai Tertinggi</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="font-serif text-2xl font-semibold text-zinc-900">
              Tidak Ada Pesanan yang Cocok
            </p>
            <p className="text-sm text-zinc-600 max-w-md mx-auto">
              Ubah kata kunci pencarian atau filter status untuk melihat pesanan lain, atau
              tambahkan pesanan baru.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('Semua');
                }}
                className="px-4 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg cursor-pointer"
              >
                Reset Filter
              </button>
              <button
                type="button"
                onClick={onCreateNewOrder}
                className="px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg cursor-pointer"
              >
                Buat Pesanan Baru
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/70 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Kode</th>
                  <th className="py-3 px-5">Mempelai</th>
                  <th className="py-3 px-5">Tema &amp; Paket</th>
                  <th className="py-3 px-5">Tanggal Acara</th>
                  <th className="py-3 px-5">Status Pengerjaan</th>
                  <th className="py-3 px-5">Pembayaran</th>
                  <th className="py-3 px-5 text-right">Total</th>
                  <th className="py-3 px-5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.orderCode}
                    onClick={() => onOpenOrderDetail(order.orderCode)}
                    className="hover:bg-zinc-50 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-5 font-mono text-xs font-medium text-zinc-900 whitespace-nowrap">
                      {order.orderCode}
                    </td>
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-zinc-900">
                        {order.brideName} &amp; {order.groomName}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {order.customerName} · {order.venueCity}
                      </p>
                    </td>
                    <td className="py-3.5 px-5">
                      <p className="text-zinc-900">{order.themeTitle}</p>
                      <p className="text-xs text-zinc-500">{order.packageName}</p>
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-zinc-700 tabular-nums whitespace-nowrap">
                      {order.eventDate}
                    </td>
                    <td className="py-3.5 px-5 whitespace-nowrap">
                      <StatusLabel status={order.status} />
                    </td>
                    <td className="py-3.5 px-5 text-xs text-zinc-700 whitespace-nowrap">
                      {order.paymentStatus ?? 'Belum Bayar'}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-xs font-semibold text-zinc-900 tabular-nums whitespace-nowrap">
                      {formatRupiah(order.totalAmount)}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenOrderDetail(order.orderCode);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
