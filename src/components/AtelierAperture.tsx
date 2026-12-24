import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-Bleed Workbench Scroll Expand Aperture
 * Clip-path smoothly opens an inset framed craft plate into full-width immersion as the visitor scrolls.
 */
export function AtelierAperture() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 14% round 28px)' },
          {
            clipPath: 'inset(0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'center center',
              scrub: 0.75,
            },
          }
        );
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
      className="relative bg-[#070709] text-[#F7F2E8] py-16 md:py-0 md:min-h-[88vh] flex items-center overflow-hidden"
      aria-label="Master Goldsmith Bench Reveal"
    >
      <div ref={frameRef} className="relative w-full min-h-[540px] md:min-h-[88vh] will-change-[clip-path]">
        <img
          src="/images/atelier-bench.jpg"
          alt="Master artisan hands shaping 22K gold bezels at a walnut workbench"
          className="w-full h-full object-cover min-h-[540px] md:min-h-[88vh]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/25"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 bottom-0 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.8rem)] leading-[1.02] font-medium">
              Carved Directly To The Pavilion Angle.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#E7DED0]/85 max-w-[44ch]">
              No standard mounts exist inside the workshop. Each bezel wall is hand-formed from rolled ingot strip around its companion crystal.
            </p>
          </div>
          <Link
            to="/savoir-faire"
            className="inline-flex items-center gap-2 rounded-full bg-[#F7F2E8] px-6 py-3 text-[13px] font-medium text-[#171412] hover:bg-[#E8CF97] transition-colors self-start md:self-auto shrink-0"
          >
            <span>Explore Savoir-Faire</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
