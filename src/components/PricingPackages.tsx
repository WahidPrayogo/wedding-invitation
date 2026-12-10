import { Check } from 'lucide-react';
import { PACKAGE_TIERS, formatRupiah } from '../data/catalog';
import type { PackageTier } from '../types/invitation';

interface PricingPackagesProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: PackageTier) => void;
}

export function PricingPackages({
  selectedPackageId,
  onSelectPackage,
}: PricingPackagesProps) {
  return (
    <section id="paket" className="py-20 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            02. Paket Layanan & Harga Transparan
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900"
            style={{ textWrap: 'balance' }}
          >
            Investasi Sekali Bayar Tanpa Biaya Tersembunyi.
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Seluruh paket sudah termasuk desain responsif di ponsel maupun desktop,
            optimasi kecepatan gambar, dan pendampingan tim studio hingga acara selesai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGE_TIERS.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const isHighlighted = Boolean(pkg.recommended);

            return (
              <div
                key={pkg.id}
                className={`rounded-xl border p-7 flex flex-col justify-between transition-colors duration-150 ${
                  isHighlighted
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-zinc-50 text-zinc-900 border-zinc-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs mb-3">
                    <span className={isHighlighted ? 'text-zinc-300' : 'text-zinc-500'}>
                      {pkg.turnaround} · {pkg.revisionLimit}
                    </span>
                    {isHighlighted && (
                      <span className="font-medium text-emerald-300 whitespace-nowrap">
                        Paling Diminati
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl font-semibold">{pkg.name}</h3>
                  <p
                    className={`text-sm mt-2 leading-relaxed ${
                      isHighlighted ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <div
                    className={`mt-6 pb-6 border-b ${
                      isHighlighted ? 'border-zinc-800' : 'border-zinc-200'
                    }`}
                  >
                    <p className="font-mono text-3xl font-medium tabular-nums">
                      {formatRupiah(pkg.price)}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        isHighlighted ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      Sekali bayar · Termasuk penyiapan data awal
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isHighlighted ? 'text-emerald-400' : 'text-[#1B4332]'
                          }`}
                        />
                        <span className={isHighlighted ? 'text-zinc-200' : 'text-zinc-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-8 w-full py-3 px-5 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? isHighlighted
                        ? 'bg-emerald-500 text-zinc-950'
                        : 'bg-[#1B4332] text-white'
                      : isHighlighted
                      ? 'bg-white text-zinc-900 hover:bg-zinc-200'
                      : 'bg-zinc-900 text-white hover:bg-[#1B4332]'
                  }`}
                >
                  {isSelected ? 'Paket Sedang Dipilih' : `Pilih ${pkg.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
