import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_SUITE_IMAGE } from '../data/catalog';

interface HeroSectionProps {
  onBrowsePortfolio: () => void;
  onStartOrder: () => void;
}

const STUDIO_METRICS = [
  {
    value: '1.420+',
    label: 'Undangan Diterbitkan',
    context: 'Resepsi di 34 kota Indonesia',
  },
  {
    value: '24 Jam',
    label: 'Waktu Pengerjaan Cepat',
    context: 'Siap pratinjau di hari berikutnya',
  },
  {
    value: '98,6%',
    label: 'Tingkat Kepuasan Klien',
    context: 'Rata-rata rating pasca acara',
  },
  {
    value: '42 Tema',
    label: 'Koleksi Kurasi Editorial',
    context: 'Adat Nusantara hingga Minimalis',
  },
];

export function HeroSection({ onBrowsePortfolio, onStartOrder }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="hero" className="border-b border-zinc-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500 mb-5">
                Studio Desain Undangan Digital · Jakarta & Yogyakarta
              </p>

              <h1
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-zinc-900 max-w-xl"
                style={{ textWrap: 'balance' }}
              >
                Undangan Digital Pernikahan dengan Keanggunan Editorial.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                Hadirkan kesan pertama yang berkelas bagi setiap tamu undangan. Pilih tema
                kurasi, uji pratinjau langsung di layar ponsel, dan selesaikan pemesanan
                undangan pernikahan Anda secara online dalam hitungan menit.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowsePortfolio}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                Jelajahi Portofolio
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onStartOrder}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                Mulai Pemesanan Online
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] lg:min-h-[460px] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
              {!imageError ? (
                <img
                  src={HERO_SUITE_IMAGE}
                  alt="Tampilan undangan digital pernikahan KalaKasih pada ponsel di atas batu kapur dengan bunga anggrek putih"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-10 bg-zinc-100 text-center">
                  <Sparkles className="w-8 h-8 text-[#1B4332] mb-3" />
                  <p className="font-serif text-2xl text-zinc-900">KalaKasih Atelier</p>
                  <p className="text-sm text-zinc-500 mt-1">
                    Koleksi Undangan Digital Kurasi 2026
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/75 via-black/35 to-transparent text-white">
                <p className="text-xs font-medium text-white/85">
                  Koleksi Terlaris · Pratinjau Interaktif Tersedia
                </p>
                <p className="font-serif text-xl font-medium mt-0.5">
                  Tata Letak Responsif untuk Seluruh Perangkat Tamu
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl sm:text-3xl font-medium text-zinc-900 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-zinc-800 mt-1">{metric.label}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
