import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Asymmetric Twin-Plate Opposing Scroll Parallax
 * Counter-gliding vertical macro studies surrounded by calm stone paper whitespace.
 */
export function TwinPlateParallax() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftPlateRef = useRef<HTMLDivElement | null>(null);
  const rightPlateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (leftPlateRef.current) {
          gsap.fromTo(
            leftPlateRef.current,
            { y: 42 },
            {
              y: -48,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }

        if (rightPlateRef.current) {
          gsap.fromTo(
            rightPlateRef.current,
            { y: -42 },
            {
              y: 48,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F3ECE1] text-[#171412] pt-8 pb-24 sm:pb-32 overflow-hidden"
      aria-label="Opposing Gemological Studies"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div ref={leftPlateRef} className="md:col-span-6 will-change-transform">
          <div className="rounded-[24px] overflow-hidden bg-[#171412] aspect-[4/5]">
            <img
              src="/images/sapphire-earrings.jpg"
              alt="Ceylon Sapphire Foliage Drops over slate and brass"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[25px] font-medium">Rare Coloured Stones</h3>
            <Link
              to="/collections?suite=Rare%20Gemstones"
              className="inline-flex items-center gap-1 text-[13px] text-[#5D554B] hover:text-[#171412] transition-colors"
            >
              <span>Inspect Suite</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-[14px] text-[#5D554B] max-w-[40ch]">
            Unheated Ratnapura pear sapphires paired symmetrically below articulated marquise leaves.
          </p>
        </div>

        <div ref={rightPlateRef} className="md:col-span-5 md:col-start-8 md:mt-24 will-change-transform">
          <div className="rounded-[24px] overflow-hidden bg-[#171412] aspect-[4/5]">
            <img
              src="/images/ring-solitaire.jpg"
              alt="The Diwan Step Solitaire on dark travertine"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[25px] font-medium">Singular Solitaires</h3>
            <Link
              to="/collections?suite=High%20Diamonds"
              className="inline-flex items-center gap-1 text-[13px] text-[#5D554B] hover:text-[#171412] transition-colors"
            >
              <span>Inspect Suite</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-[14px] text-[#5D554B] max-w-[40ch]">
            Knife-edge platinum talons elevating optically pure emerald step cuts above brushed gold.
          </p>
        </div>
      </div>
    </section>
  );
}
