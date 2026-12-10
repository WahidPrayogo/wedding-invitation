import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { PricingPackages } from './components/PricingPackages';
import { OrderSystem } from './components/OrderSystem';
import { OrderTracker } from './components/OrderTracker';
import { FeatureRecommendations } from './components/FeatureRecommendations';
import { ThemePreviewModal } from './components/ThemePreviewModal';
import { Footer } from './components/Footer';
import { AdminLayout, type AdminView } from './components/admin/AdminLayout';
import { AdminOverview } from './components/admin/AdminOverview';
import { OrderDetailPage } from './components/admin/OrderDetailPage';
import { GuestRsvpManager } from './components/admin/GuestRsvpManager';
import {
  CatalogManagerPage,
  StudioSettingsPage,
} from './components/admin/CatalogAndSettingsPages';
import {
  DEFAULT_STUDIO_SETTINGS,
  INITIAL_GUEST_RSVPS,
  INITIAL_SAMPLE_ORDERS,
  PACKAGE_TIERS,
  PORTFOLIO_THEMES,
} from './data/catalog';
import type {
  GuestRsvpItem,
  OrderStatus,
  PackageTier,
  PortfolioTheme,
  StudioSettings,
  WeddingOrder,
} from './types/invitation';

const ORDERS_STORAGE_KEY = 'kalakasih_orders_v1';
const GUESTS_STORAGE_KEY = 'kalakasih_guests_v1';
const SETTINGS_STORAGE_KEY = 'kalakasih_settings_v1';

const STATUS_SEQUENCE: OrderStatus[] = [
  'Menunggu Pembayaran',
  'Verifikasi Data',
  'Proses Desain',
  'Revisi Klien',
  'Aktif & Terbit',
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Fallback to initial default data
  }
  return fallback;
}

export default function App() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    PORTFOLIO_THEMES[0].id,
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    PACKAGE_TIERS[1].id,
  );
  const [previewTheme, setPreviewTheme] = useState<PortfolioTheme | null>(null);

  const [orders, setOrders] = useState<WeddingOrder[]>(() => {
    const saved = loadFromStorage<WeddingOrder[]>(
      ORDERS_STORAGE_KEY,
      INITIAL_SAMPLE_ORDERS,
    );
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_SAMPLE_ORDERS;
  });

  const [guests, setGuests] = useState<GuestRsvpItem[]>(() => {
    const saved = loadFromStorage<GuestRsvpItem[]>(
      GUESTS_STORAGE_KEY,
      INITIAL_GUEST_RSVPS,
    );
    return Array.isArray(saved) ? saved : INITIAL_GUEST_RSVPS;
  });

  const [studioSettings, setStudioSettings] = useState<StudioSettings>(() =>
    loadFromStorage<StudioSettings>(SETTINGS_STORAGE_KEY, DEFAULT_STUDIO_SETTINGS),
  );

  const [activeTrackedCode, setActiveTrackedCode] = useState<string | null>(null);

  // Page & Admin routing state (hash-safe for static GitHub Pages)
  const [pageMode, setPageMode] = useState<'storefront' | 'admin'>('storefront');
  const [adminView, setAdminView] = useState<AdminView>('overview');
  const [detailOrderCode, setDetailOrderCode] = useState<string>(
    orders[0]?.orderCode ?? INITIAL_SAMPLE_ORDERS[0].orderCode,
  );

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(GUESTS_STORAGE_KEY, JSON.stringify(guests));
    } catch {
      // Ignore storage quota errors
    }
  }, [guests]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(studioSettings));
    } catch {
      // Ignore storage quota errors
    }
  }, [studioSettings]);

  // Sync hash navigation for browser back/forward compatibility
  useEffect(() => {
    const applyHashRoute = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/admin/pesanan/')) {
        const code = decodeURIComponent(hash.replace('#/admin/pesanan/', ''));
        setPageMode('admin');
        setDetailOrderCode(code);
        setAdminView('order-detail');
      } else if (hash === '#/admin/pesanan') {
        setPageMode('admin');
        setAdminView('orders');
      } else if (hash === '#/admin/tamu') {
        setPageMode('admin');
        setAdminView('guests');
      } else if (hash === '#/admin/katalog') {
        setPageMode('admin');
        setAdminView('catalog');
      } else if (hash === '#/admin/pengaturan') {
        setPageMode('admin');
        setAdminView('settings');
      } else if (hash === '#/admin') {
        setPageMode('admin');
        setAdminView('overview');
      }
    };

    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);
    return () => window.removeEventListener('hashchange', applyHashRoute);
  }, []);

  const navigateToAdmin = (view: AdminView, orderCode?: string) => {
    setPageMode('admin');
    setAdminView(view);
    if (orderCode) {
      setDetailOrderCode(orderCode);
    }

    if (view === 'overview') window.location.hash = '#/admin';
    else if (view === 'orders') window.location.hash = '#/admin/pesanan';
    else if (view === 'order-detail')
      window.location.hash = `#/admin/pesanan/${encodeURIComponent(
        orderCode ?? detailOrderCode,
      )}`;
    else if (view === 'guests') window.location.hash = '#/admin/tamu';
    else if (view === 'catalog') window.location.hash = '#/admin/katalog';
    else if (view === 'settings') window.location.hash = '#/admin/pengaturan';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToStorefront = (sectionId?: string) => {
    setPageMode('storefront');
    if (window.location.hash.startsWith('#/admin')) {
      window.location.hash = '';
    }
    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTheme = (theme: PortfolioTheme) => {
    setSelectedThemeId(theme.id);
    setPreviewTheme(null);
    if (pageMode === 'admin') {
      navigateToStorefront('pemesanan');
    } else {
      scrollToSection('pemesanan');
    }
  };

  const handleSelectPackage = (pkg: PackageTier) => {
    setSelectedPackageId(pkg.id);
    scrollToSection('pemesanan');
  };

  const handleOrderCreated = (newOrder: WeddingOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackedCode(newOrder.orderCode);
  };

  const handleTrackOrder = (orderCode: string) => {
    setActiveTrackedCode(orderCode);
    scrollToSection('lacak');
  };

  const handleAdvanceOrderStatus = (orderCode: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.orderCode !== orderCode) return order;
        const currentIdx = STATUS_SEQUENCE.indexOf(order.status);
        const nextIdx = Math.min(currentIdx + 1, STATUS_SEQUENCE.length - 1);
        return { ...order, status: STATUS_SEQUENCE[nextIdx] };
      }),
    );
  };

  const handleUpdateOrder = (orderCode: string, patch: Partial<WeddingOrder>) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderCode === orderCode ? { ...order, ...patch } : order,
      ),
    );
  };

  const handleDeleteOrder = (orderCode: string) => {
    setOrders((prev) => prev.filter((order) => order.orderCode !== orderCode));
    setGuests((prev) => prev.filter((g) => g.orderCode !== orderCode));
    navigateToAdmin('orders');
  };

  const handleAddGuest = (guestData: Omit<GuestRsvpItem, 'id'>) => {
    const newGuest: GuestRsvpItem = {
      ...guestData,
      id: `guest-${Date.now()}`,
    };
    setGuests((prev) => [newGuest, ...prev]);
  };

  const handleToggleGuestCheckIn = (guestId: string) => {
    setGuests((prev) =>
      prev.map((g) =>
        g.id === guestId ? { ...g, checkedIn: !g.checkedIn } : g,
      ),
    );
  };

  const handleToggleGuestApproval = (guestId: string) => {
    setGuests((prev) =>
      prev.map((g) =>
        g.id === guestId ? { ...g, isApproved: !g.isApproved } : g,
      ),
    );
  };

  const handleExportOrdersCsv = () => {
    const header = [
      'Kode Pesanan',
      'Tanggal Masuk',
      'Mempelai Wanita',
      'Mempelai Pria',
      'Tema',
      'Paket',
      'Tanggal Acara',
      'Kota',
      'Status Pengerjaan',
      'Status Pembayaran',
      'Total Biaya',
    ];
    const rows = orders.map((o) => [
      o.orderCode,
      o.createdAt.slice(0, 10),
      `"${o.brideName.replace(/"/g, '""')}"`,
      `"${o.groomName.replace(/"/g, '""')}"`,
      `"${o.themeTitle}"`,
      `"${o.packageName}"`,
      o.eventDate,
      `"${o.venueCity}"`,
      o.status,
      o.paymentStatus ?? 'Belum Bayar',
      String(o.totalAmount),
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'daftar-pesanan-kalakasih.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const detailOrder =
    orders.find((o) => o.orderCode === detailOrderCode) ?? orders[0] ?? null;

  const breadcrumbLabel =
    adminView === 'overview'
      ? 'Ringkasan Studio'
      : adminView === 'orders'
      ? 'Daftar Pesanan'
      : adminView === 'order-detail'
      ? `Detail Pesanan #${detailOrder?.orderCode ?? ''}`
      : adminView === 'guests'
      ? 'Buku Tamu & RSVP'
      : adminView === 'catalog'
      ? 'Katalog Tema & Paket'
      : 'Pengaturan Studio';

  if (pageMode === 'admin') {
    return (
      <>
        <AdminLayout
          activeView={adminView}
          breadcrumbTitle={breadcrumbLabel}
          orderCount={orders.length}
          guestCount={guests.length}
          onNavigateView={(view) => navigateToAdmin(view)}
          onBackToStorefront={() => navigateToStorefront()}
          onCreateNewOrder={() => navigateToStorefront('pemesanan')}
          onExportCsv={handleExportOrdersCsv}
        >
          {(adminView === 'overview' || adminView === 'orders') && (
            <AdminOverview
              mode={adminView}
              orders={orders}
              guests={guests}
              onOpenOrderDetail={(code) => navigateToAdmin('order-detail', code)}
              onNavigateToAllOrders={() => navigateToAdmin('orders')}
              onCreateNewOrder={() => navigateToStorefront('pemesanan')}
            />
          )}

          {adminView === 'order-detail' && detailOrder && (
            <OrderDetailPage
              order={detailOrder}
              guests={guests}
              studioSettings={studioSettings}
              onBack={() => navigateToAdmin('orders')}
              onUpdateOrder={handleUpdateOrder}
              onDeleteOrder={handleDeleteOrder}
              onAddGuest={handleAddGuest}
              onToggleGuestCheckIn={handleToggleGuestCheckIn}
              onPreviewTheme={(theme) => setPreviewTheme(theme)}
            />
          )}

          {adminView === 'order-detail' && !detailOrder && (
            <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-zinc-900">
                Pesanan Tidak Ditemukan
              </h2>
              <button
                type="button"
                onClick={() => navigateToAdmin('orders')}
                className="px-4 py-2 text-xs font-medium text-white bg-[#1B4332] rounded-lg cursor-pointer"
              >
                Kembali ke Daftar Pesanan
              </button>
            </div>
          )}

          {adminView === 'guests' && (
            <GuestRsvpManager
              orders={orders}
              guests={guests}
              onToggleApproval={handleToggleGuestApproval}
              onToggleCheckIn={handleToggleGuestCheckIn}
              onOpenOrderDetail={(code) => navigateToAdmin('order-detail', code)}
            />
          )}

          {adminView === 'catalog' && (
            <CatalogManagerPage
              orders={orders}
              onPreviewTheme={(theme) => setPreviewTheme(theme)}
            />
          )}

          {adminView === 'settings' && (
            <StudioSettingsPage
              settings={studioSettings}
              onSaveSettings={setStudioSettings}
            />
          )}
        </AdminLayout>

        <ThemePreviewModal
          theme={previewTheme}
          onClose={() => setPreviewTheme(null)}
          onUseTheme={handleSelectTheme}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Navbar
        onStartOrder={() => scrollToSection('pemesanan')}
        onOpenAdmin={() => navigateToAdmin('overview')}
      />

      <main className="flex-1">
        <HeroSection
          onBrowsePortfolio={() => scrollToSection('portofolio')}
          onStartOrder={() => scrollToSection('pemesanan')}
        />

        <PortfolioGallery
          selectedThemeId={selectedThemeId}
          onPreviewTheme={(theme) => setPreviewTheme(theme)}
          onSelectTheme={handleSelectTheme}
        />

        <PricingPackages
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />

        <OrderSystem
          selectedThemeId={selectedThemeId}
          selectedPackageId={selectedPackageId}
          studioSettings={studioSettings}
          onThemeChange={setSelectedThemeId}
          onPackageChange={setSelectedPackageId}
          onOrderCreated={handleOrderCreated}
          onTrackOrder={handleTrackOrder}
        />

        <OrderTracker
          orders={orders}
          activeOrderCode={activeTrackedCode}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
          onOpenOrderDetail={(code) => navigateToAdmin('order-detail', code)}
        />

        <FeatureRecommendations />
      </main>

      <Footer onOpenAdmin={() => navigateToAdmin('overview')} />

      <ThemePreviewModal
        theme={previewTheme}
        onClose={() => setPreviewTheme(null)}
        onUseTheme={handleSelectTheme}
      />
    </div>
  );
}
