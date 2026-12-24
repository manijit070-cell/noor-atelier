import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FLOWING_COLLECTION_BANDS } from '../data/collections';

/**
 * Interactive Archive Chapters adapted cleanly from React Bits FlowingMenu.
 * Quiet sentence-case serif typography at rest; hovering or focusing reveals
 * flowing warm-limestone photographic ribbons linking straight into /collections.
 */
export function FlowingCollectionsMenu() {
  const [activeBand, setActiveBand] = useState<number>(0);

  return (
    <section
      className="bg-[#070709] text-[#F7F2E8] py-20 sm:py-28 border-t border-white/10"
      aria-label="Haute Joaillerie Chapters Directory"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04]">
          Four Houses of Light.
        </h2>
        <p className="text-[14px] text-[#9C9385] max-w-[38ch]">
          Select any house to enter the curated archival sheets and gemological dossiers.
        </p>
      </div>

      <div className="border-t border-white/12">
        {FLOWING_COLLECTION_BANDS.map((band, idx) => {
          const isActive = activeBand === idx;
          return (
            <div
              key={band.title}
              onMouseEnter={() => setActiveBand(idx)}
              className="relative overflow-hidden border-b border-white/12"
            >
              <Link
                to={`/collections?suite=${encodeURIComponent(band.category)}`}
                onFocus={() => setActiveBand(idx)}
                className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[88px] sm:h-[108px] flex items-center justify-between gap-4"
              >
                <span className="font-display text-[clamp(1.65rem,3.6vw,3.1rem)] font-medium tracking-[-0.015em]">
                  {band.title}
                </span>
                <div className="flex items-center gap-3 text-[13px] text-[#9C9385]">
                  <span className="hidden sm:inline">{band.subtitle}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold)]" />
                </div>
              </Link>

              {/* Sliding Marquee Curtain Overlay */}
              <Link
                to={`/collections?suite=${encodeURIComponent(band.category)}`}
                aria-hidden="true"
                tabIndex={-1}
                className={`absolute inset-0 z-20 bg-[#F3ECE1] text-[#171412] flex items-center overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] ${
                  isActive ? 'translate-y-0' : 'translate-y-full pointer-events-none'
                }`}
              >
                <div className="noor-marquee-track items-center gap-8">
                  {Array.from({ length: 6 }).map((_, copyIdx) => (
                    <div key={copyIdx} className="inline-flex items-center gap-7 pr-7">
                      <span className="font-display text-[clamp(1.75rem,3.4vw,2.9rem)] italic font-medium whitespace-nowrap">
                        {band.title}
                      </span>
                      <div className="w-[104px] h-[54px] sm:w-[136px] sm:h-[66px] rounded-full overflow-hidden border border-[#171412]/15 shrink-0">
                        <img
                          src={band.image}
                          alt={band.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[13px] text-[#5D554B] whitespace-nowrap">
                        {band.subtitle}
                      </span>
                    </div>
                  ))}
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
