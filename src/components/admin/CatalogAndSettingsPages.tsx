import { useState } from 'react';
import { Eye, Check } from 'lucide-react';
import {
  ORDER_ADDONS,
  PACKAGE_TIERS,
  PORTFOLIO_THEMES,
  formatRupiah,
} from '../../data/catalog';
import type {
  PortfolioTheme,
  StudioSettings,
  WeddingOrder,
} from '../../types/invitation';

interface CatalogManagerPageProps {
  orders: WeddingOrder[];
  onPreviewTheme: (theme: PortfolioTheme) => void;
}

export function CatalogManagerPage({
  orders,
  onPreviewTheme,
}: CatalogManagerPageProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-zinc-900">
          Katalog Tema, Paket &amp; Layanan Tambahan
        </h1>
        <p className="text-sm text-zinc-600 mt-1">
          Pantau performa penjualan tiap tema koleksi dan daftar tarif resmi yang tampil
          pada etalase pemesanan online.
        </p>
      </div>

      {/* Themes Performance Table */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="p-5 border-b border-zinc-200">
          <h2 className="text-sm font-semibold text-zinc-900">
            Koleksi Tema Portofolio ({PORTFOLIO_THEMES.length} Tema)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                <th className="py-3 px-5">Nama Tema</th>
                <th className="py-3 px-5">Kategori &amp; Gaya</th>
                <th className="py-3 px-5">Estimasi Kerja</th>
                <th className="py-3 px-5">Pesanan Tercatat</th>
                <th className="py-3 px-5 text-right">Harga Dasar</th>
                <th className="py-3 px-5 text-right">Pratinjau</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {PORTFOLIO_THEMES.map((theme) => {
                const count = orders.filter((o) => o.themeId === theme.id).length;
                return (
                  <tr key={theme.id} className="hover:bg-zinc-50">
                    <td className="py-3.5 px-5 font-medium text-zinc-900">
                      {theme.title}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-zinc-600">
                      {theme.category} · {theme.styleTag}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-zinc-600">
                      {theme.turnaroundDays}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-zinc-900 tabular-nums">
                      {count} pesanan
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-xs font-semibold text-zinc-900 tabular-nums">
                      {formatRupiah(theme.basePrice)}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onPreviewTheme(theme)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Uji Live</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Packages & Add-ons Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-zinc-900">Daftar Paket Layanan</h2>
          <div className="divide-y divide-zinc-100">
            {PACKAGE_TIERS.map((pkg) => (
              <div key={pkg.id} className="py-3.5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{pkg.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {pkg.turnaround} · {pkg.revisionLimit}
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-zinc-900 tabular-nums">
                  {formatRupiah(pkg.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-zinc-900">
            Daftar Add-On Tambahan
          </h2>
          <div className="divide-y divide-zinc-100">
            {ORDER_ADDONS.map((addon) => (
              <div key={addon.id} className="py-3.5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{addon.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{addon.description}</p>
                </div>
                <span className="font-mono text-sm font-semibold text-zinc-900 tabular-nums shrink-0">
                  +{formatRupiah(addon.price)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface StudioSettingsPageProps {
  settings: StudioSettings;
  onSaveSettings: (next: StudioSettings) => void;
}

export function StudioSettingsPage({
  settings,
  onSaveSettings,
}: StudioSettingsPageProps) {
  const [formState, setFormState] = useState<StudioSettings>(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveSettings(formState);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-zinc-900">
          Pengaturan Studio &amp; Rekening Pembayaran
        </h1>
        <p className="text-sm text-zinc-600 mt-1">
          Data ini digunakan secara otomatis pada invoice pesanan online dan template
          pesan konfirmasi WhatsApp ke pelanggan.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="set-studio-name"
              className="block text-xs font-semibold text-zinc-700 mb-1.5"
            >
              Nama Studio
            </label>
            <input
              id="set-studio-name"
              type="text"
              value={formState.studioName}
              onChange={(e) =>
                setFormState((p) => ({ ...p, studioName: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label
              htmlFor="set-admin-wa"
              className="block text-xs font-semibold text-zinc-700 mb-1.5"
            >
              Nomor WhatsApp Admin
            </label>
            <input
              id="set-admin-wa"
              type="text"
              value={formState.adminWhatsapp}
              onChange={(e) =>
                setFormState((p) => ({ ...p, adminWhatsapp: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label
              htmlFor="set-bank-name"
              className="block text-xs font-semibold text-zinc-700 mb-1.5"
            >
              Nama Bank Penerima
            </label>
            <input
              id="set-bank-name"
              type="text"
              value={formState.bankName}
              onChange={(e) =>
                setFormState((p) => ({ ...p, bankName: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>

          <div>
            <label
              htmlFor="set-account-num"
              className="block text-xs font-semibold text-zinc-700 mb-1.5"
            >
              Nomor Rekening
            </label>
            <input
              id="set-account-num"
              type="text"
              value={formState.accountNumber}
              onChange={(e) =>
                setFormState((p) => ({ ...p, accountNumber: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="set-account-holder"
            className="block text-xs font-semibold text-zinc-700 mb-1.5"
          >
            Nama Pemilik Rekening
          </label>
          <input
            id="set-account-holder"
            type="text"
            value={formState.accountHolder}
            onChange={(e) =>
              setFormState((p) => ({ ...p, accountHolder: e.target.value }))
            }
            className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
          />
        </div>

        <div>
          <label
            htmlFor="set-invoice-note"
            className="block text-xs font-semibold text-zinc-700 mb-1.5"
          >
            Catatan Bawah Invoice
          </label>
          <textarea
            id="set-invoice-note"
            rows={3}
            value={formState.invoiceNote}
            onChange={(e) =>
              setFormState((p) => ({ ...p, invoiceNote: e.target.value }))
            }
            className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
          />
        </div>

        <div className="pt-2 flex items-center justify-between gap-4">
          <span className="text-xs text-[#1B4332] font-medium inline-flex items-center gap-1.5">
            {saved && (
              <>
                <Check className="w-4 h-4" />
                <span>Pengaturan studio berhasil disimpan.</span>
              </>
            )}
          </span>

          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors cursor-pointer"
          >
            Simpan Pengaturan
          </button>
        </div>
      </form>
    </div>
  );
}
