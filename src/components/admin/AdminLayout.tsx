import { useState } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Palette,
  Settings,
  ArrowLeft,
  Download,
  Plus,
  Menu,
  X,
} from 'lucide-react';

export type AdminView =
  | 'overview'
  | 'orders'
  | 'order-detail'
  | 'guests'
  | 'catalog'
  | 'settings';

interface AdminLayoutProps {
  activeView: AdminView;
  breadcrumbTitle: string;
  orderCount: number;
  guestCount: number;
  onNavigateView: (view: AdminView) => void;
  onBackToStorefront: () => void;
  onCreateNewOrder: () => void;
  onExportCsv: () => void;
  children: React.ReactNode;
}

export function AdminLayout({
  activeView,
  breadcrumbTitle,
  orderCount,
  guestCount,
  onNavigateView,
  onBackToStorefront,
  onCreateNewOrder,
  onExportCsv,
  children,
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: {
    id: AdminView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
  }[] = [
    { id: 'overview', label: 'Ringkasan Studio', icon: LayoutDashboard },
    { id: 'orders', label: 'Daftar Pesanan', icon: ClipboardList, count: orderCount },
    { id: 'guests', label: 'Buku Tamu & RSVP', icon: Users, count: guestCount },
    { id: 'catalog', label: 'Katalog Tema & Paket', icon: Palette },
    { id: 'settings', label: 'Pengaturan Studio', icon: Settings },
  ];

  const isNavActive = (id: AdminView) =>
    activeView === id || (id === 'orders' && activeView === 'order-detail');

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-white border-r border-zinc-200 shrink-0">
        <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-200">
          <button
            type="button"
            onClick={() => onNavigateView('overview')}
            className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 cursor-pointer"
          >
            KalaKasih
          </button>
          <span className="text-xs font-mono text-zinc-500">Admin</span>
        </div>

        <nav aria-label="Navigasi Dashboard Admin" className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateView(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1B4332] text-white font-medium'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active ? 'text-emerald-200' : 'text-zinc-400'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-200">
          <button
            type="button"
            onClick={onBackToStorefront}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>Kembali ke Etalase Publik</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50 flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-72 bg-white h-full border-r border-zinc-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-200">
              <span className="font-serif text-2xl font-semibold text-zinc-900">
                KalaKasih
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu admin"
                className="w-10 h-10 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isNavActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigateView(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm rounded-lg transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B4332] text-white font-medium'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span className="font-mono text-xs tabular-nums">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-zinc-200">
              <button
                type="button"
                onClick={onBackToStorefront}
                className="w-full flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-700 bg-zinc-100 rounded-lg cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Etalase Publik</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-zinc-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu admin"
              className="lg:hidden w-10 h-10 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => onNavigateView('overview')}
                className="text-zinc-500 hover:text-zinc-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dashboard Admin
              </button>
              <span className="text-zinc-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-zinc-900 truncate">
                {breadcrumbTitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onExportCsv}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor CSV</span>
            </button>

            <button
              type="button"
              onClick={onCreateNewOrder}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Pesanan Baru</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
