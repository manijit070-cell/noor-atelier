import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SpecularButton } from './SpecularButton';

gsap.registerPlugin(ScrollTrigger);

const MASK_EXTENT = 13000;

/**
 * "Noor" means light. The opening is the word itself, cut out of the dark so the
 * collar's gold shows only through its letters, with a slow glint of light passing
 * across them. Uses native CSS `position: sticky` inside a fixed `260svh` scroll
 * runway so GSAP scrubs smoothly with zero DOM pin-spacer shifts or scroll jumps.
 */
export function ScrollHeroCinema() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const textRef = useRef<SVGTextElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const endCapRef = useRef<HTMLDivElement | null>(null);

  // Intro: word rises out of the dark, copy follows (inner wrappers only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const anims: Array<{ revert?: () => void }> = [];

    const word = section.querySelector('.noor-intro-word');
    if (word) {
      anims.push(
        animate(word, {
          opacity: [0, 1],
          translateY: [48, 0],
          duration: 1400,
          ease: 'outExpo',
        })
      );
    }
    const lines = section.querySelectorAll('.noor-intro-line');
    if (lines.length > 0) {
      anims.push(
        animate(lines, {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 900,
          delay: stagger(90, { start: 420 }),
          ease: 'outExpo',
        })
      );
    }
    return () => anims.forEach((a) => a.revert?.());
  }, []);

  // Scroll: synchronously bound to outer sticky track (no pin spacer mutation)
  useEffect(() => {
    let cancelled = false;
    const section = sectionRef.current;
    const svg = svgRef.current;
    const text = textRef.current;
    if (!section || !svg || !text) return;

    const setOrigin = () => {
      try {
        const ext = text.getExtentOfChar(2);
        const k = svg.clientWidth / 1000;
        const ox = (ext.x + ext.width * 0.12) * k;
        const oy = (ext.y + ext.height * 0.62) * k;
        gsap.set(svg, { transformOrigin: `${ox}px ${oy}px` });
      } catch {
        gsap.set(svg, { transformOrigin: '50% 50%' });
      }
    };

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      setOrigin();
      ScrollTrigger.addEventListener('refreshInit', setOrigin);

      gsap.set(endCapRef.current, { autoAlpha: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      tl.to(copyRef.current, { autoAlpha: 0, y: -28, duration: 0.18, ease: 'power1.in' }, 0)
        .to(cueRef.current, { autoAlpha: 0, duration: 0.1 }, 0)
        .to(svg, { scale: 28, duration: 1, ease: 'power3.in' }, 0)
        .to(svg, { opacity: 0, duration: 0.36, ease: 'power2.inOut' }, 0.42)
        .fromTo(imgRef.current, { scale: 1.22 }, { scale: 1, duration: 1, ease: 'none' }, 0)
        .to(endCapRef.current, { autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out' }, 0.82);

      return () => ScrollTrigger.removeEventListener('refreshInit', setOrigin);
    });

    document.fonts.ready.then(() => {
      if (!cancelled) {
        setOrigin();
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[260svh] w-full bg-[#070709] text-[#F7F2E8]"
      aria-label="Noor Atelier opening"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* The jewel, seen only through the letters until the dive */}
        <div className="absolute inset-0 noor-drift" aria-hidden="true">
          <img
            ref={imgRef}
            src="/images/hero-necklace.jpg"
            alt=""
            className="h-full w-full object-cover object-[64%_54%] brightness-[1.16] will-change-transform"
          />
        </div>

        {/* A slow band of light passing across the gold (visible only inside the letters) */}
        <div className="noor-glint pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* The word NOOR cut out of the dark */}
        <div className="pointer-events-none absolute left-1/2 top-[44%] w-[94vw] max-w-[1560px] -translate-x-1/2 -translate-y-1/2 lg:top-[45%]">
          <div className="noor-intro-word">
            <svg
              ref={svgRef}
              viewBox="0 0 1000 250"
              className="block h-auto w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <mask
                  id="noor-word-mask"
                  maskUnits="userSpaceOnUse"
                  x={-MASK_EXTENT / 2}
                  y={-MASK_EXTENT / 2}
                  width={MASK_EXTENT}
                  height={MASK_EXTENT}
                >
                  <rect
                    x={-MASK_EXTENT / 2}
                    y={-MASK_EXTENT / 2}
                    width={MASK_EXTENT}
                    height={MASK_EXTENT}
                    fill="white"
                  />
                  <text
                    ref={textRef}
                    x="0"
                    y="228"
                    textLength="1000"
                    lengthAdjust="spacing"
                    fill="black"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontWeight: 600,
                      fontSize: '310px',
                    }}
                  >
                    NOOR
                  </text>
                </mask>
              </defs>
              <rect
                x={-MASK_EXTENT / 2}
                y={-MASK_EXTENT / 2}
                width={MASK_EXTENT}
                height={MASK_EXTENT}
                fill="#070709"
                mask="url(#noor-word-mask)"
              />
              <text
                x="0"
                y="228"
                textLength="1000"
                lengthAdjust="spacing"
                fill="none"
                stroke="#D5AC5C"
                strokeOpacity="0.32"
                strokeWidth="1.2"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 600,
                  fontSize: '310px',
                }}
              >
                NOOR
              </text>
            </svg>
          </div>
        </div>

        {/* Opening copy */}
        <div
          ref={copyRef}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pb-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-12"
        >
          <div className="max-w-[40ch]">
            <h1 className="noor-intro-line font-display text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.08] text-[#F7F2E8]">
              Noor means light.
              <span className="block italic font-normal text-[#E8CF97]">We set it in gold.</span>
            </h1>
            <p className="noor-intro-line mt-3 text-[14.5px] leading-relaxed text-[#E7DED0]/75">
              Single-ingot 22K collars, Type IIa solitaires and uncut Polki, made by commission in
              Mumbai and Jaipur and shown only by private viewing.
            </p>
          </div>

          <div className="noor-intro-line flex flex-wrap items-center gap-4">
            <Link to="/salon">
              <SpecularButton variant="gold">
                <Calendar className="h-4 w-4 text-[var(--accent-gold)]" />
                <span>Private viewing</span>
              </SpecularButton>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 border-b border-white/30 pb-1 text-[13px] font-medium text-[#F7F2E8] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <span>Browse the vault</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          ref={cueRef}
          className="pointer-events-none absolute left-1/2 top-[66%] z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          aria-hidden="true"
        >
          <span className="text-[12px] text-[#E7DED0]/60">Scroll into the light</span>
          <span className="noor-cue-line block h-10 w-px bg-gradient-to-b from-[var(--accent-gold)] to-transparent" />
        </div>

        {/* Landing caption once the jewel fills the screen */}
        <div ref={endCapRef} className="pointer-events-none invisible absolute inset-0 z-10">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070709]/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 pb-10 sm:px-8 lg:px-12 lg:pb-14">
            <div>
              <p className="text-[12.5px] text-[var(--accent-gold)]">Piece I, the Surya Crescent Collar</p>
              <p className="font-display mt-1 text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight text-[#F7F2E8]">
                14.60 ct of pear diamonds, flush in hammered 22K gold
              </p>
            </div>
            <Link
              to="/collections?highlight=suraj-crescent-collar"
              className="pointer-events-auto hidden shrink-0 items-center gap-2 rounded-full border border-white/25 bg-black/40 px-5 py-2.5 text-[12.5px] font-medium text-[#F7F2E8] backdrop-blur-sm transition-colors hover:border-[var(--accent-gold)] sm:inline-flex"
            >
              <span>Open dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
