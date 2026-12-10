import { useState } from 'react';
import { Check } from 'lucide-react';
import { RECOMMENDED_FEATURES } from '../data/catalog';
import type { RecommendationScope } from '../types/invitation';

const SCOPES: RecommendationScope[] = [
  'Semua',
  'Pengalaman Tamu',
  'Operasional Studio',
];

export function FeatureRecommendations() {
  const [activeScope, setActiveScope] = useState<RecommendationScope>('Semua');

  const filtered =
    activeScope === 'Semua'
      ? RECOMMENDED_FEATURES
      : RECOMMENDED_FEATURES.filter((item) => item.scope === activeScope);

  return (
    <section id="rekomendasi" className="py-20 bg-zinc-50 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-500 mb-2">
              05. Rekomendasi Arsitektur &amp; Fitur Penting
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900"
              style={{ textWrap: 'balance' }}
            >
              6 Fitur Krusial untuk Mengubah Pengunjung Menjadi Pembeli.
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">
              Selain tampilan visual yang memikat, bisnis jasa undangan digital
              membutuhkan alur pemesanan yang minim hambatan dan fitur hari-H yang
              benar-benar dipakai oleh pengantin maupun tamu.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter cakupan rekomendasi fitur"
            className="flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start lg:self-auto"
          >
            {SCOPES.map((scope) => {
              const active = activeScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveScope(scope)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((feature) => (
            <article
              key={feature.id}
              className="bg-white rounded-xl border border-zinc-200 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 mb-3">
                  <span className="font-mono font-medium text-zinc-900">
                    {feature.index}. {feature.scope}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#1B4332]">{feature.priority}</span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-zinc-900 leading-snug">
                  {feature.title}
                </h3>

                <p className="text-sm text-zinc-600 leading-relaxed mt-3">
                  {feature.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-zinc-100">
                  <p className="text-xs font-semibold text-zinc-800">
                    Dampak Bisnis
                  </p>
                  <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                    {feature.businessImpact}
                  </p>
                </div>
              </div>

              <ul className="mt-5 pt-4 border-t border-zinc-100 space-y-2">
                {feature.technicalChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-zinc-700">
                    <Check className="w-3.5 h-3.5 text-[#1B4332] mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
