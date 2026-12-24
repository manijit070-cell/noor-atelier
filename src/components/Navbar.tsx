import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Exhibition' },
  { to: '/collections', label: 'Collections' },
  { to: '/savoir-faire', label: 'Savoir-Faire' },
  { to: '/salon', label: 'Private Salon' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isLightPage = (pathname === '/savoir-faire' || pathname === '/collections') && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#070709]/85 backdrop-blur-md border-b border-white/10 text-[#F7F2E8]'
          : isLightPage
          ? 'bg-transparent text-[#171412]'
          : 'bg-transparent text-[#F7F2E8]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-center gap-2.5 group focus-visible:outline-none">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[var(--accent-gold)] shrink-0 transition-transform duration-500 group-hover:rotate-45"
            aria-hidden="true"
          >
            <polygon points="12 2 22 12 12 22 2 12" stroke="currentColor" strokeWidth="1.35" />
            <polygon points="12 6.5 17.5 12 12 17.5 6.5 12" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="font-display text-[21px] sm:text-[23px] tracking-[-0.01em] font-medium">
            Noor Atelier
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[13.5px]" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 transition-colors ${
                  active
                    ? isLightPage
                      ? 'text-[#171412] font-medium'
                      : 'text-[#F7F2E8] font-medium'
                    : isLightPage
                    ? 'text-[#5D554B] hover:text-[#171412]'
                    : 'text-[#9C9385] hover:text-[#F7F2E8]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent-gold)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/salon"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
              isLightPage
                ? 'bg-[#171412] text-[#F7F2E8] hover:bg-[#312A24]'
                : 'border border-[var(--accent-gold)]/45 bg-[#120F0B]/70 text-[#F7F2E8] hover:border-[var(--accent-gold)] hover:bg-[#1C1610]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            <span>Private Viewing</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isLightPage
                ? 'border-[#171412]/20 text-[#171412]'
                : 'border-white/15 text-[#F7F2E8]'
            }`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#0A090C] border-b border-white/10 px-6 py-6 text-[#F7F2E8]">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`font-display text-[26px] leading-tight transition-colors ${
                    active ? 'text-[var(--accent-gold)]' : 'text-[#F7F2E8]/85 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
