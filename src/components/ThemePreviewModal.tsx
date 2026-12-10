import { useEffect, useState } from 'react';
import {
  X,
  Calendar,
  MapPin,
  Copy,
  Check,
  Music,
  VolumeX,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import { formatRupiah } from '../data/catalog';
import type { PortfolioTheme } from '../types/invitation';

interface ThemePreviewModalProps {
  theme: PortfolioTheme | null;
  onClose: () => void;
  onUseTheme: (theme: PortfolioTheme) => void;
}

export function ThemePreviewModal({
  theme,
  onClose,
  onUseTheme,
}: ThemePreviewModalProps) {
  const [guestName, setGuestName] = useState('Bapak/Ibu Pratama & Keluarga');
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [rsvpChoice, setRsvpChoice] = useState<'Hadir' | 'Berhalangan'>('Hadir');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  useEffect(() => {
    if (!theme) return;
    setIsOpened(false);
    setRsvpSubmitted(false);
    setRsvpMessage('');
    setCopiedAccount(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theme, onClose]);

  if (!theme) return null;

  const isDarkTheme =
    theme.id === 'kraton-emerald' || theme.id === 'atelier-noir';

  const handleCopyAccount = () => {
    navigator.clipboard?.writeText('7140889210').catch(() => {});
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleRsvpSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setRsvpSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau interaktif tema ${theme.title}`}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-zinc-200 max-w-5xl w-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Interactive Controls & Info */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200 bg-zinc-50">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-zinc-500">
                Simulasi Undangan Interaktif · {theme.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="w-9 h-9 rounded-lg border border-zinc-200 bg-white flex items-center justify-center text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-serif text-3xl font-semibold text-zinc-900 mt-4">
              {theme.title}
            </h3>
            <p className="text-xs font-medium text-zinc-500 mt-1">{theme.styleTag}</p>
            <p className="text-sm text-zinc-600 leading-relaxed mt-3">
              {theme.description}
            </p>

            <div className="mt-6 pt-6 border-t border-zinc-200">
              <label
                htmlFor="sim-guest-name"
                className="block text-xs font-semibold text-zinc-800 mb-2"
              >
                Uji Personalisasi Nama Tamu (?to=Nama)
              </label>
              <input
                id="sim-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ketik nama tamu..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1B4332]"
              />
              <p className="text-xs text-zinc-500 mt-1.5 font-mono truncate">
                kalakasih.id/{theme.id}?to={encodeURIComponent(guestName || 'Tamu')}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between text-sm py-3 px-4 bg-white border border-zinc-200 rounded-lg">
              <span className="text-zinc-600">Estimasi Harga Tema</span>
              <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                {formatRupiah(theme.basePrice)}
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => onUseTheme(theme)}
              className="w-full py-3.5 px-5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Gunakan Tema Ini untuk Memesan
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpened((prev) => !prev)}
              className="w-full py-2.5 px-4 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
            >
              {isOpened ? 'Reset ke Sampul Depan' : 'Buka Isi Undangan'}
            </button>
          </div>
        </div>

        {/* Right: Mobile Device Simulator */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-zinc-200/70 flex items-center justify-center">
          <div className="w-full max-w-[360px] h-[580px] rounded-[2rem] border-[6px] border-zinc-900 shadow-lg overflow-hidden flex flex-col relative bg-white">
            {/* Simulated Phone Top Bar */}
            <div className="h-7 bg-zinc-900 text-white px-5 flex items-center justify-between text-[10px] font-mono shrink-0">
              <span>09:41</span>
              <span>kalakasih.id</span>
            </div>

            {/* Simulated Invitation Screen */}
            <div
              className="flex-1 overflow-y-auto relative"
              style={{ backgroundColor: theme.surfaceHex, color: theme.textHex }}
            >
              {!isOpened ? (
                <div className="h-full flex flex-col justify-between p-6 text-center">
                  <div className="pt-4">
                    <p className="text-[11px] tracking-widest uppercase opacity-75">
                      Undangan Pernikahan
                    </p>
                    <h4 className="font-serif text-3xl font-semibold mt-3 leading-tight">
                      {theme.sampleCouple.bride}
                      <span className="block italic text-xl my-1 opacity-80">&amp;</span>
                      {theme.sampleCouple.groom}
                    </h4>
                  </div>

                  {theme.imageUrl ? (
                    <div className="my-4 rounded-xl overflow-hidden aspect-[4/3] border border-white/15">
                      <img
                        src={theme.imageUrl}
                        alt={theme.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="my-6 py-8 border-y border-current/15">
                      <p className="font-serif text-4xl italic">P &amp; F</p>
                    </div>
                  )}

                  <div className="pb-2">
                    <p className="text-xs opacity-75">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                    <p className="text-sm font-semibold mt-1 truncate px-2">
                      {guestName || 'Tamu Undangan'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpened(true);
                        setIsMusicPlaying(true);
                      }}
                      className="mt-4 w-full py-2.5 px-4 text-xs font-medium rounded-lg transition-opacity hover:opacity-90 cursor-pointer"
                      style={{
                        backgroundColor: isDarkTheme ? '#F4EFE6' : theme.accentHex,
                        color: isDarkTheme ? '#111113' : '#FFFFFF',
                      }}
                    >
                      Buka Undangan
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-6 space-y-6 text-center">
                  <div className="flex items-center justify-between text-xs opacity-80">
                    <span>{theme.sampleCouple.dateLabel}</span>
                    <button
                      type="button"
                      onClick={() => setIsMusicPlaying((p) => !p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-current/20 cursor-pointer"
                    >
                      {isMusicPlaying ? (
                        <>
                          <Music className="w-3 h-3" />
                          <span>Musik Aktif</span>
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-3 h-3" />
                          <span>Musik Jeda</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4 border-y border-current/15">
                    <p className="text-xs leading-relaxed opacity-85">
                      {theme.sampleCouple.quote}
                    </p>
                    <h4 className="font-serif text-3xl font-semibold mt-4">
                      {theme.sampleCouple.bride} &amp; {theme.sampleCouple.groom}
                    </h4>
                  </div>

                  {/* Countdown Simulation */}
                  <div className="grid grid-cols-4 gap-2 text-center font-mono">
                    {[
                      { val: '18', label: 'Hari' },
                      { val: '09', label: 'Jam' },
                      { val: '42', label: 'Menit' },
                      { val: '15', label: 'Detik' },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="py-2 rounded-lg border border-current/15"
                      >
                        <p className="text-base font-semibold tabular-nums">{unit.val}</p>
                        <p className="text-[10px] opacity-75">{unit.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Schedule */}
                  <div className="text-left p-4 rounded-xl border border-current/15 space-y-2.5 text-xs">
                    <div className="flex items-start gap-2">
                      <Calendar className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                      <div>
                        <p className="font-semibold">Akad Nikah &amp; Resepsi</p>
                        <p className="opacity-80">Akad: {theme.sampleCouple.akadTime}</p>
                        <p className="opacity-80">
                          Resepsi: {theme.sampleCouple.resepsiTime}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-80" />
                      <div>
                        <p className="font-semibold">{theme.sampleCouple.venue}</p>
                        <p className="opacity-80">{theme.sampleCouple.city}</p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive RSVP Test */}
                  <form
                    onSubmit={handleRsvpSubmit}
                    className="text-left p-4 rounded-xl border border-current/15 space-y-3 text-xs"
                  >
                    <p className="font-semibold">Simulasi Konfirmasi Kehadiran (RSVP)</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Hadir', 'Berhalangan'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setRsvpChoice(opt)}
                          className={`py-1.5 rounded-md border text-center cursor-pointer ${
                            rsvpChoice === opt
                              ? 'border-current font-semibold'
                              : 'border-current/20 opacity-70'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={rsvpMessage}
                      onChange={(e) => setRsvpMessage(e.target.value)}
                      placeholder="Tulis ucapan & doa singkat..."
                      className="w-full px-3 py-2 rounded-md border border-current/25 bg-transparent text-xs placeholder:opacity-60 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 rounded-md font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: isDarkTheme ? '#F4EFE6' : theme.accentHex,
                        color: isDarkTheme ? '#111113' : '#FFFFFF',
                      }}
                    >
                      <Send className="w-3 h-3" />
                      {rsvpSubmitted ? 'RSVP Simulasi Terkirim' : 'Kirim Simulasi RSVP'}
                    </button>
                  </form>

                  {/* Digital Envelope Test */}
                  <div className="text-left p-4 rounded-xl border border-current/15 space-y-2 text-xs">
                    <p className="font-semibold">Amplop Digital (Simulasi)</p>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="opacity-80">BCA · a.n. {theme.sampleCouple.bride}</p>
                        <p className="font-mono font-medium">7140889210</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-current/25 cursor-pointer"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
