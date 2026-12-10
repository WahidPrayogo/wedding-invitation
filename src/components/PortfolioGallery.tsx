import { useState } from 'react';
import { Eye, ArrowUpRight, Layers } from 'lucide-react';
import { PORTFOLIO_THEMES, formatRupiah } from '../data/catalog';
import type { PortfolioTheme, ThemeCategory } from '../types/invitation';

interface PortfolioGalleryProps {
  selectedThemeId: string;
  onPreviewTheme: (theme: PortfolioTheme) => void;
  onSelectTheme: (theme: PortfolioTheme) => void;
}

const CATEGORIES: ThemeCategory[] = [
  'Semua',
  'Adat & Tradisional',
  'Botanical',
  'Editorial',
  'Minimalis',
];

function BespokeMonogramCard({ theme }: { theme: PortfolioTheme }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-8 text-center select-none"
      style={{ backgroundColor: theme.surfaceHex, color: theme.textHex }}
    >
      <svg
        viewBox="0 0 180 180"
        className="w-32 h-32 mb-4"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="90"
          cy="90"
          r="76"
          stroke={theme.accentHex}
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <circle cx="90" cy="90" r="64" stroke={theme.accentHex} strokeWidth="1.2" />
        <path
          d="M90 26C95 40 105 46 118 46C105 50 96 58 90 70C84 58 75 50 62 46C75 46 85 40 90 26Z"
          stroke={theme.accentHex}
          strokeWidth="1.1"
        />
        <path
          d="M90 154C95 140 105 134 118 134C105 130 96 122 90 110C84 122 75 130 62 134C75 134 85 140 90 154Z"
          stroke={theme.accentHex}
          strokeWidth="1.1"
        />
        <text
          x="90"
          y="98"
          textAnchor="middle"
          fill={theme.accentHex}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '34px',
            fontWeight: 600,
          }}
        >
          P &amp; F
        </text>
      </svg>
      <p className="font-serif text-xl font-semibold tracking-wide">
        {theme.sampleCouple.bride} &amp; {theme.sampleCouple.groom}
      </p>
      <p className="text-xs opacity-75 mt-1">{theme.sampleCouple.dateLabel}</p>
    </div>
  );
}

export function PortfolioGallery({
  selectedThemeId,
  onPreviewTheme,
  onSelectTheme,
}: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ThemeCategory>('Semua');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredThemes =
    activeCategory === 'Semua'
      ? PORTFOLIO_THEMES
      : PORTFOLIO_THEMES.filter((item) => item.category === activeCategory);

  return (
    <section id="portofolio" className="py-20 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              01. Galeri Portofolio Kurasi
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 max-w-xl"
              style={{ textWrap: 'balance' }}
            >
              Tema Desain Siap Uji Coba untuk Setiap Karakter Pernikahan.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori tema undangan"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredThemes.map((theme) => {
            const isSelected = selectedThemeId === theme.id;
            const hasImage = Boolean(theme.imageUrl) && !failedImages[theme.id];

            return (
              <article
                key={theme.id}
                className={`group bg-white rounded-xl border transition-all duration-150 overflow-hidden flex flex-col ${
                  isSelected
                    ? 'border-[#1B4332] ring-1 ring-[#1B4332]'
                    : 'border-zinc-200 hover:-translate-y-0.5 hover:border-zinc-300'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 border-b border-zinc-100">
                  {hasImage ? (
                    <img
                      src={theme.imageUrl}
                      alt={`Portofolio tema undangan pernikahan ${theme.title} — ${theme.styleTag}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [theme.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <BespokeMonogramCard theme={theme} />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                    <span className="text-xs font-medium text-white">
                      {theme.sampleCouple.bride} &amp; {theme.sampleCouple.groom}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPreviewTheme(theme)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white text-zinc-900 rounded-md hover:bg-zinc-100 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Pratinjau Live
                    </button>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                      <span>{theme.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Estimasi {theme.turnaroundDays}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-zinc-900">
                        {theme.title}
                      </h3>
                      <span className="font-mono text-sm font-medium text-zinc-900 tabular-nums shrink-0">
                        {formatRupiah(theme.basePrice)}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-zinc-500 mt-1">{theme.styleTag}</p>

                    <p className="text-sm text-zinc-600 leading-relaxed mt-3">
                      {theme.description}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
                      {theme.includedHighlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onPreviewTheme(theme)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Uji Pratinjau
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1B4332] text-white'
                          : 'bg-zinc-900 text-white hover:bg-[#1B4332]'
                      }`}
                    >
                      {isSelected ? 'Tema Dipilih' : 'Pesan Tema Ini'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
