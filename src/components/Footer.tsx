import { Link } from 'react-router-dom';
import { MAISON_INFO } from '../data/collections';

export function Footer() {
  return (
    <footer className="bg-[#070709] text-[#F7F2E8] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-display text-[28px] font-medium">Noor Atelier</p>
            <p className="mt-3 text-[14px] text-[#9C9385] leading-relaxed max-w-[38ch]">
              A non-commercial haute joaillerie house devoted to single-ingot 22K goldsmithing, uncut Jadau Polki settings, and collector-grade solitaires.
            </p>
            <p className="mt-5 text-[12.5px] text-[var(--accent-gold)]">
              Private Concierge — {MAISON_INFO.phone}
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {MAISON_INFO.cities.map((salon) => (
              <div key={salon.city}>
                <p className="text-[12.5px] font-medium text-[var(--accent-gold)]">{salon.city}</p>
                <p className="mt-2 text-[13.5px] font-medium text-[#F7F2E8]">{salon.district}</p>
                <p className="mt-1 text-[12.5px] text-[#9C9385] leading-relaxed">{salon.address}</p>
                <p className="mt-2 text-[12px] text-[#9C9385]">{salon.hours}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[#9C9385]">
          <p>© {new Date().getFullYear()} Noor Atelier Haute Joaillerie</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/" className="hover:text-[#F7F2E8] transition-colors">
              Exhibition
            </Link>
            <Link to="/collections" className="hover:text-[#F7F2E8] transition-colors">
              Collections
            </Link>
            <Link to="/savoir-faire" className="hover:text-[#F7F2E8] transition-colors">
              Savoir-Faire
            </Link>
            <Link to="/salon" className="hover:text-[#F7F2E8] transition-colors">
              Private Viewing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
