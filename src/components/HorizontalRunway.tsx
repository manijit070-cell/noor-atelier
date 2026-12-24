import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { HIGH_JEWELLERY_CREATIONS } from '../data/collections';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sticky Horizontal High Jewellery Runway
 * Uses native CSS `position: sticky; top: 0` inside an explicitly sized scroll track
 * on md+ screens instead of GSAP DOM reparenting (`pin: true`), eliminating any risk
 * of scroll-offset sticking or sudden jumps when entering or leaving the runway.
 */
export function HorizontalRunway() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

        const syncHeight = () => {
          const dist = Math.max(800, getScrollDistance());
          section.style.height = `${window.innerHeight + Math.round(dist)}px`;
        };
        syncHeight();

        const ro = new ResizeObserver(() => {
          syncHeight();
          ScrollTrigger.refresh();
        });
        ro.observe(track);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          ro.disconnect();
          section.style.height = '';
        };
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
      section.style.height = '';
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F3ECE1] text-[#171412] border-t border-[#171412]/10"
      aria-label="Curated Vault Horizontal Runway"
    >
      <div className="py-20 md:py-0 md:sticky md:top-0 md:h-screen md:flex md:flex-col md:justify-center overflow-hidden">
        <div className="max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 md:pt-16 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.03] font-medium">
              Five Singular Commissions.
            </h2>
            <p className="mt-2 text-[14.5px] text-[#5D554B] max-w-[44ch]">
              Scroll across the archival plates to inspect silhouettes held exclusively in our private vaults.
            </p>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium border-b border-[#171412]/30 pb-1 hover:border-[#171412] transition-colors self-start sm:self-auto"
          >
            <span>View Full Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-8 md:flex md:flex-row md:gap-8 md:w-max will-change-transform"
          >
            {HIGH_JEWELLERY_CREATIONS.map((piece) => (
              <article
                key={piece.id}
                className="group w-full md:w-[440px] lg:w-[490px] shrink-0 rounded-[24px] bg-[#EBE1D2] border border-[#171412]/10 overflow-hidden flex flex-col"
              >
                <div className="relative h-[280px] sm:h-[320px] overflow-hidden bg-[#15120F]">
                  <img
                    src={piece.image}
                    alt={piece.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#5D554B]">
                      <span>{piece.collection}</span>
                      <span>{piece.benchHours}</span>
                    </div>
                    <h3 className="font-display mt-2 text-[26px] leading-tight font-medium text-[#171412]">
                      {piece.name}
                    </h3>
                    <p className="mt-2 text-[14px] text-[#5D554B] leading-relaxed">
                      {piece.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#171412]/12 flex items-center justify-between gap-2">
                    <span className="text-[12px] text-[#171412]/80 truncate">{piece.caratSpec}</span>
                    <Link
                      to={`/collections?highlight=${piece.id}`}
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#171412] shrink-0 hover:text-[#7D5C22] transition-colors"
                    >
                      <span>Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
