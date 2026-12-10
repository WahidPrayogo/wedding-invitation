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
import {
  INITIAL_SAMPLE_ORDERS,
  PACKAGE_TIERS,
  PORTFOLIO_THEMES,
} from './data/catalog';
import type {
  OrderStatus,
  PackageTier,
  PortfolioTheme,
  WeddingOrder,
} from './types/invitation';

const STORAGE_KEY = 'kalakasih_orders_v1';

const STATUS_SEQUENCE: OrderStatus[] = [
  'Menunggu Pembayaran',
  'Verifikasi Data',
  'Proses Desain',
  'Revisi Klien',
  'Aktif & Terbit',
];

function loadInitialOrders(): WeddingOrder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WeddingOrder[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial sample orders
  }
  return INITIAL_SAMPLE_ORDERS;
}

export default function App() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    PORTFOLIO_THEMES[0].id,
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    PACKAGE_TIERS[1].id,
  );
  const [previewTheme, setPreviewTheme] = useState<PortfolioTheme | null>(null);
  const [orders, setOrders] = useState<WeddingOrder[]>(loadInitialOrders);
  const [activeTrackedCode, setActiveTrackedCode] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTheme = (theme: PortfolioTheme) => {
    setSelectedThemeId(theme.id);
    setPreviewTheme(null);
    scrollToSection('pemesanan');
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Navbar onStartOrder={() => scrollToSection('pemesanan')} />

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
          onThemeChange={setSelectedThemeId}
          onPackageChange={setSelectedPackageId}
          onOrderCreated={handleOrderCreated}
          onTrackOrder={handleTrackOrder}
        />

        <OrderTracker
          orders={orders}
          activeOrderCode={activeTrackedCode}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
        />

        <FeatureRecommendations />
      </main>

      <Footer />

      <ThemePreviewModal
        theme={previewTheme}
        onClose={() => setPreviewTheme(null)}
        onUseTheme={handleSelectTheme}
      />
    </div>
  );
}
