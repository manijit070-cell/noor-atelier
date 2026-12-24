import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger, svg } from 'animejs';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Triggered Technical Facet Projection Blueprint (Anime.js + GSAP ScrollTrigger).
 */
export function FacetStudyTeaser() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const drawnRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 72%',
      onEnter: () => {
        if (drawnRef.current) return;
        drawnRef.current = true;
        const paths = section.querySelectorAll('.teaser-facet-stroke');
        if (paths.length > 0) {
          animate(svg.createDrawable(paths), {
            draw: ['0 0', '0 1'],
            ease: 'inOutQuad',
            duration: 1450,
            delay: stagger(90),
          });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F3ECE1] text-[#171412] py-24 sm:py-32 border-t border-[#171412]/10"
      aria-label="Emerald Cut Facet Proportion Teaser"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="rounded-[24px] bg-[#0B0A0D] text-[#D5AC5C] p-8 sm:p-12 flex flex-col items-center">
            <svg
              viewBox="0 0 260 220"
              className="w-full max-w-[300px] h-auto"
              fill="none"
              aria-label="Emerald step cut crown and pavilion vector drawing"
            >
              <polygon
                className="teaser-facet-stroke"
                points="62,24 198,24 236,62 236,158 198,196 62,196 24,158 24,62"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <polygon
                className="teaser-facet-stroke"
                points="80,46 180,46 212,78 212,142 180,174 80,174 48,142 48,78"
                stroke="currentColor"
                strokeWidth="1.15"
              />
              <polygon
                className="teaser-facet-stroke"
                points="98,68 162,68 188,94 188,126 162,152 98,152 72,126 72,94"
                stroke="currentColor"
                strokeWidth="1"
              />
              <line className="teaser-facet-stroke" x1="62" y1="24" x2="98" y2="68" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="198" y1="24" x2="162" y2="68" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="236" y1="62" x2="188" y2="94" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="236" y1="158" x2="188" y2="126" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="198" y1="196" x2="162" y2="152" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="62" y1="196" x2="98" y2="152" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="24" y1="158" x2="72" y2="126" stroke="currentColor" strokeWidth="0.9" />
              <line className="teaser-facet-stroke" x1="24" y1="62" x2="72" y2="94" stroke="currentColor" strokeWidth="0.9" />
            </svg>
            <p className="mt-4 text-[12px] text-[#9C9385]">
              Crown 34.5° — Pavilion 40.8° Step Study
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.03] font-medium">
            Built Around Light Before Metal.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5D554B] max-w-[44ch]">
            Explore our four-layer Jadau Polki setting discipline — from molten 24K kundan cold-welding in Jaipur to hand-carved platinum gallery rails in Kala Ghoda.
          </p>
          <div className="mt-7">
            <Link
              to="/savoir-faire"
              className="inline-flex items-center gap-2 rounded-full bg-[#171412] px-6 py-3 text-[13px] font-medium text-[#F7F2E8] hover:bg-[#312A24] transition-colors"
            >
              <span>Study The Savoir-Faire</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
