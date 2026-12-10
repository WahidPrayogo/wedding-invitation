import { useEffect, useState } from 'react';
import { Search, CheckCircle2, Circle, ArrowRight, Copy, Check } from 'lucide-react';
import { formatRupiah } from '../data/catalog';
import type { OrderStatus, WeddingOrder } from '../types/invitation';

interface OrderTrackerProps {
  orders: WeddingOrder[];
  activeOrderCode: string | null;
  onAdvanceOrderStatus: (orderCode: string) => void;
  onOpenOrderDetail: (orderCode: string) => void;
}

const ORDER_STAGES: OrderStatus[] = [
  'Menunggu Pembayaran',
  'Verifikasi Data',
  'Proses Desain',
  'Revisi Klien',
  'Aktif & Terbit',
];

export function OrderTracker({
  orders,
  activeOrderCode,
  onAdvanceOrderStatus,
  onOpenOrderDetail,
}: OrderTrackerProps) {
  const [searchCode, setSearchCode] = useState(
    activeOrderCode || orders[0]?.orderCode || 'KK-2612-4081',
  );
  const [matchedOrder, setMatchedOrder] = useState<WeddingOrder | null>(
    orders.find((o) => o.orderCode === (activeOrderCode || orders[0]?.orderCode)) ??
      orders[0] ??
      null,
  );
  const [notFound, setNotFound] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState(false);

  useEffect(() => {
    if (activeOrderCode) {
      setSearchCode(activeOrderCode);
      const found = orders.find(
        (o) => o.orderCode.toUpperCase() === activeOrderCode.toUpperCase(),
      );
      setMatchedOrder(found ?? null);
      setNotFound(!found);
    } else if (matchedOrder) {
      const updated = orders.find((o) => o.orderCode === matchedOrder.orderCode);
      if (updated) setMatchedOrder(updated);
    }
  }, [activeOrderCode, orders, matchedOrder]);

  const handleLookup = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = searchCode.trim().toUpperCase();
    const found = orders.find((o) => o.orderCode.toUpperCase() === trimmed);
    if (found) {
      setMatchedOrder(found);
      setNotFound(false);
    } else {
      setMatchedOrder(null);
      setNotFound(true);
    }
  };

  const handleSelectQuickOrder = (order: WeddingOrder) => {
    setSearchCode(order.orderCode);
    setMatchedOrder(order);
    setNotFound(false);
  };

  const handleCopySlug = (slug: string) => {
    navigator.clipboard?.writeText(`https://kalakasih.id/${slug}`).catch(() => {});
    setCopiedSlug(true);
    setTimeout(() => setCopiedSlug(false), 2000);
  };

  const currentStageIndex = matchedOrder
    ? ORDER_STAGES.indexOf(matchedOrder.status)
    : -1;

  return (
    <section id="lacak" className="py-20 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-2">
                04. Pelacakan Progres Pesanan
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900"
                style={{ textWrap: 'balance' }}
              >
                Pantau Tahapan Desain Secara Transparan.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                Masukkan kode pesanan yang Anda terima setelah checkout untuk memantau
                status pembayaran, pengerjaan draf, hingga tautan undangan aktif.
              </p>
            </div>

            <form onSubmit={handleLookup} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchCode}
                  onChange={(e) => setSearchCode(e.target.value)}
                  aria-label="Masukkan kode pesanan"
                  placeholder="cth. KK-2612-4081"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm font-mono bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 hover:bg-[#1B4332] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Lacak
              </button>
            </form>

            <div>
              <p className="text-xs font-semibold text-zinc-500 mb-2.5">
                Pesanan Terbaru di Perangkat Ini ({orders.length})
              </p>
              <div className="space-y-2">
                {orders.slice(0, 4).map((order) => {
                  const isActive = matchedOrder?.orderCode === order.orderCode;
                  return (
                    <button
                      key={order.orderCode}
                      type="button"
                      onClick={() => handleSelectQuickOrder(order)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                        isActive
                          ? 'border-[#1B4332] bg-emerald-50/30'
                          : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-zinc-900">
                          {order.orderCode}
                        </p>
                        <p className="text-sm font-medium text-zinc-800 truncate mt-0.5">
                          {order.brideName} &amp; {order.groomName}
                        </p>
                      </div>
                      <span className="text-xs text-zinc-600 whitespace-nowrap shrink-0">
                        {order.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {notFound || !matchedOrder ? (
              <div className="p-8 rounded-xl border border-zinc-200 bg-zinc-50 text-center">
                <p className="font-serif text-2xl font-semibold text-zinc-900">
                  Kode Pesanan Tidak Ditemukan
                </p>
                <p className="text-sm text-zinc-600 mt-2">
                  Periksa kembali penulisan kode seperti{' '}
                  <span className="font-mono text-zinc-900">KK-2612-4081</span> atau pilih
                  dari daftar pesanan di samping.
                </p>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-xl border border-zinc-200 bg-zinc-50 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
                  <div>
                    <p className="font-mono text-xs text-zinc-500">
                      {matchedOrder.orderCode} · {matchedOrder.themeTitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-zinc-900 mt-1">
                      {matchedOrder.brideName} &amp; {matchedOrder.groomName}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-zinc-500">Status Saat Ini</p>
                    <p className="text-sm font-semibold text-[#1B4332] mt-0.5">
                      {matchedOrder.status}
                    </p>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-zinc-700">
                    Linimasa Pengerjaan
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {ORDER_STAGES.map((stage, index) => {
                      const completed = index <= currentStageIndex;
                      const current = index === currentStageIndex;
                      return (
                        <div
                          key={stage}
                          className={`p-3 rounded-lg border text-xs transition-colors ${
                            current
                              ? 'border-[#1B4332] bg-white text-zinc-900 font-semibold'
                              : completed
                              ? 'border-zinc-300 bg-white text-zinc-800'
                              : 'border-zinc-200 bg-zinc-100/70 text-zinc-400'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 mb-1.5">
                            {completed ? (
                              <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-zinc-300 shrink-0" />
                            )}
                            <span className="font-mono">0{index + 1}</span>
                          </div>
                          <p className="leading-snug">{stage}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-sm">
                  <div className="p-4 rounded-lg bg-white border border-zinc-200 space-y-1.5">
                    <p className="text-xs font-semibold text-zinc-500">Paket &amp; Biaya</p>
                    <p className="font-medium text-zinc-900">
                      {matchedOrder.packageName}
                    </p>
                    <p className="text-xs text-zinc-600">
                      Add-on:{' '}
                      {matchedOrder.addOnNames.length > 0
                        ? matchedOrder.addOnNames.join(', ')
                        : 'Tidak ada'}
                    </p>
                    <p className="font-mono text-base font-semibold text-zinc-900 tabular-nums pt-1">
                      {formatRupiah(matchedOrder.totalAmount)}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-white border border-zinc-200 space-y-1.5">
                    <p className="text-xs font-semibold text-zinc-500">
                      Jadwal &amp; Tautan Aktif
                    </p>
                    <p className="font-medium text-zinc-900">
                      {matchedOrder.eventDate} · {matchedOrder.venueName}
                    </p>
                    <p className="text-xs text-zinc-600">
                      Akad {matchedOrder.akadTime} · Resepsi {matchedOrder.resepsiTime}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-800 truncate">
                        kalakasih.id/{matchedOrder.customSlug}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopySlug(matchedOrder.customSlug)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline shrink-0 cursor-pointer"
                      >
                        {copiedSlug ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Disalin
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Salin
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Studio Simulation Action */}
                <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenOrderDetail(matchedOrder.orderCode)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Buka Detail Pesanan Lengkap
                  </button>
                  {matchedOrder.status !== 'Aktif & Terbit' && (
                    <button
                      type="button"
                      onClick={() => onAdvanceOrderStatus(matchedOrder.orderCode)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Lanjutkan ke Tahap Berikutnya
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
