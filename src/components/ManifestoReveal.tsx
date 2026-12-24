import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  'We begin with a single uncut crystal or brushed bar of twenty-two karat bullion. Every proportion unfolds at the bench over months of patient handwork, created strictly for private collection and never repeated.'.split(
    ' '
  );

/**
 * Scrubbed Editorial Typography Reveal on Warm Travertine Paper.
 * Each word illuminates progressively in sync with scroll position (`scrub: 0.6`).
 */
export function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (words.length === 0) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(words, { opacity: 0.22 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        });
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
      className="bg-[#F3ECE1] text-[#171412] py-24 sm:py-36 border-t border-[#171412]/10"
      aria-label="Maison Philosophy Statement"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="font-display text-[clamp(1.85rem,3.6vw,3.35rem)] leading-[1.22] tracking-[-0.015em] font-medium">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="inline-block mr-[0.26em] transition-opacity"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
