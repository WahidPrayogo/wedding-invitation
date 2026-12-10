interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-2xl font-semibold text-zinc-900">KalaKasih</p>
          <p className="text-xs text-zinc-500 mt-1">
            Studio Desain Undangan Digital Pernikahan · Senin–Sabtu, 09.00–20.00 WIB
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
          <a href="#portofolio" className="hover:text-zinc-900 transition-colors">
            Portofolio
          </a>
          <a href="#paket" className="hover:text-zinc-900 transition-colors">
            Paket Harga
          </a>
          <a href="#pemesanan" className="hover:text-zinc-900 transition-colors">
            Pesan Online
          </a>
          <a href="#lacak" className="hover:text-zinc-900 transition-colors">
            Lacak Pesanan
          </a>
          <a href="#rekomendasi" className="hover:text-zinc-900 transition-colors">
            Rekomendasi Fitur
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-zinc-900 transition-colors cursor-pointer"
          >
            Dashboard Admin
          </button>
        </div>

        <p className="text-xs text-zinc-400">
          © {new Date().getFullYear()} KalaKasih Studio. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
