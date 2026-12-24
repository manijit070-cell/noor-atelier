import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SpecularButton } from './SpecularButton';
import { mountDiamondCausticShader } from '../shaders/DiamondCausticShader';

gsap.registerPlugin(ScrollTrigger);

/**
 * Architectural Monumental Exhibition Hero (2026 Four-Corners + Diagonal Display Occlusion):
 * - At rest: Living Scrolltide WebGL2 golden caustic shimmer behind a sharp-edged centered
 *   monolith portrait framed diagonally by monumental display type ("Sculpted" / "in Light.")
 *   and classic four-corner luxury metadata/actions. Zero boxy cards or slideshow chrome.
 * - On scroll: Giant wing headlines glide outward off-canvas while the center jewel monolith
 *   expands seamlessly from gallery frame into full-viewport 4K macro immersion.
 */
export function ScrollHeroCinema() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const causticBgRef = useRef<HTMLCanvasElement | null>(null);
  const monolithRef = useRef<HTMLDivElement | null>(null);
  const monolithImgRef = useRef<HTMLImageElement | null>(null);
  const topWordRef = useRef<HTMLDivElement | null>(null);
  const bottomWordRef = useRef<HTMLDivElement | null>(null);
  const bottomCornersRef = useRef<HTMLDivElement | null>(null);
  const titleOverlayRef = useRef<HTMLDivElement | null>(null);

  // Subtle living WebGL2 golden caustic aura behind the obsidian gallery stage
  useEffect(() => {
    const canvas = causticBgRef.current;
    if (!canvas) return;
    return mountDiamondCausticShader(canvas, 18, 41) ?? undefined;
  }, []);

  // Crisp initial entrance reveal on load
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const anims: Array<{ revert?: () => void }> = [];
    const entryTargets = section.querySelectorAll('.monument-entry');
    if (entryTargets.length > 0) {
      anims.push(
        animate(entryTargets, {
          translateY: [28, 0],
          opacity: [0, 1],
          duration: 900,
          delay: stagger(110, { start: 90 }),
          ease: 'outExpo',
        })
      );
    }

    return () => {
      anims.forEach((a) => a.revert?.());
    };
  }, []);

  // Subtle mouse-linked depth lean on monumental type wings (fine pointers only)
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    if (topWordRef.current) {
      gsap.to(topWordRef.current, { x: nx * -26, y: ny * -14, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    }
    if (bottomWordRef.current) {
      gsap.to(bottomWordRef.current, { x: nx * 26, y: ny * 14, duration: 0.9, ease: 'power3.out', overwrite: 'auto' });
    }
  };

  // Master pinned scroll expansion: center monolith opens to 100vw x 100vh while wing typography clears
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (titleOverlayRef.current) {
          gsap.set(titleOverlayRef.current, { opacity: 0, y: 24 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.75,
            start: 'top top',
            end: '+=155%',
            anticipatePin: 1,
          },
        });

        // 1. Expand center architectural frame edge-to-edge into full-bleed macro immersion
        if (monolithRef.current) {
          tl.fromTo(
            monolithRef.current,
            {
              width: '44vw',
              height: '64vh',
            },
            {
              width: '100vw',
              height: '100vh',
              duration: 0.85,
              ease: 'power2.inOut',
            },
            0
          );
        }

        // 2. Inside the expanding window, photo settles smoothly from 1.12 -> 1.0 optical dolly
        if (monolithImgRef.current) {
          tl.fromTo(
            monolithImgRef.current,
            { scale: 1.12 },
            { scale: 1.0, duration: 1, ease: 'none' },
            0
          );
        }

        // 3. Giant typographic wings sweep cleanly off-stage horizontally
        if (topWordRef.current) {
          tl.to(
            topWordRef.current,
            { xPercent: -55, opacity: 0, duration: 0.55, ease: 'power2.in' },
            0
          );
        }
        if (bottomWordRef.current) {
          tl.to(
            bottomWordRef.current,
            { xPercent: 55, opacity: 0, duration: 0.55, ease: 'power2.in' },
            0
          );
        }

        // 4. Bottom four-corner action row fades gently before full-screen stone study appears
        if (bottomCornersRef.current) {
          tl.to(
            bottomCornersRef.current,
            { opacity: 0, y: 24, duration: 0.4, ease: 'power2.in' },
            0
          );
        }

        // 5. Full-bleed final resting caption emerges quietly on dark gradient anchor
        if (titleOverlayRef.current) {
          tl.to(
            titleOverlayRef.current,
            { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
            0.62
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
    <>
      {/* Desktop (>= lg): Monumental Diagonal Type Straddling Centered Expanding Monolith */}
      <section
        ref={sectionRef}
        onPointerMove={handlePointerMove}
        className="hidden lg:flex relative h-screen w-full bg-[#070709] text-[#F7F2E8] overflow-hidden items-center justify-center"
        aria-label="Noor Atelier Exhibition Opening"
      >
        {/* Subtle Alive WebGL2 Caustic Shimmer Backdrop */}
        <canvas
          ref={causticBgRef}
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070709_88%)]"
          aria-hidden="true"
        />

        {/* Central Razor-Sharp Architectural Monolith (Expands to Full Bleed on Scroll) */}
        <div
          ref={monolithRef}
          className="relative z-10 w-[44vw] h-[64vh] overflow-hidden shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95)] will-change-[width,height]"
        >
          <img
            ref={monolithImgRef}
            src="/images/hero-necklace.jpg"
            alt="Surya Crescent Collar in 22K brushed gold with graduated pear-cut diamonds on dark fluted basalt"
            className="w-full h-full object-cover object-[66%_46%] will-change-transform"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/65 via-transparent to-[#070709]/25"
            aria-hidden="true"
          />
        </div>

        {/* Top-Left Giant Display Wing */}
        <div
          ref={topWordRef}
          className="monument-entry pointer-events-none absolute left-10 xl:left-16 top-[16vh] z-20 will-change-transform"
        >
          <h1 className="font-display text-[clamp(4.6rem,9.2vw,8.8rem)] leading-[0.86] tracking-[-0.035em] font-medium text-[#F7F2E8] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
            Sculpted
          </h1>
        </div>

        {/* Mid-Right Giant Display Wing */}
        <div
          ref={bottomWordRef}
          className="monument-entry pointer-events-none absolute right-10 xl:right-16 bottom-[19vh] z-20 text-right will-change-transform"
        >
          <p className="font-display italic text-[clamp(4.6rem,9.2vw,8.8rem)] leading-[0.86] tracking-[-0.03em] font-normal text-[#E8CF97] drop-shadow-[0_12px_36px_rgba(0,0,0,0.75)]">
            in Light.
          </p>
        </div>

        {/* Classic Four-Corners Bottom Bar (Copy Left · CTA Right) */}
        <div
          ref={bottomCornersRef}
          className="monument-entry absolute inset-x-0 bottom-8 z-30 max-w-[1440px] mx-auto px-10 xl:px-16 flex items-end justify-between gap-8"
        >
          <p className="text-[14.5px] leading-relaxed text-[#E7DED0]/82 max-w-[34ch]">
            Single-ingot twenty-two karat collars and Type IIa solitaires carved quietly by commission in Mumbai and Jaipur.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F7F2E8] border-b border-white/30 pb-1 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <span>Browse The Vault</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/salon">
              <SpecularButton variant="gold">
                <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>Private Viewing</span>
              </SpecularButton>
            </Link>
          </div>
        </div>

        {/* Revealed Quiet Caption Once Monolith Opens Full Viewport */}
        <div
          ref={titleOverlayRef}
          className="pointer-events-none absolute bottom-12 left-12 right-12 z-20 flex items-end justify-between"
        >
          <div>
            <p className="text-[12.5px] text-[var(--accent-gold)]">Surya Crescent Collar — Piece I</p>
            <p className="font-display mt-1 text-[34px] leading-none text-[#F7F2E8]">
              14.60 ct Graduated Pear Diamonds on Fluted Basalt
            </p>
          </div>
          <Link
            to="/collections?highlight=suraj-crescent-collar"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm px-5 py-2.5 text-[12.5px] font-medium text-[#F7F2E8] hover:border-[var(--accent-gold)] transition-colors"
          >
            <span>Open Dossier</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Tablet & Mobile (< lg): Sharp Un-mudded Architectural Poster */}
      <section
        className="lg:hidden bg-[#070709] text-[#F7F2E8] pt-24 pb-14 px-5 sm:px-8"
        aria-label="Noor Atelier Mobile Opening"
      >
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display text-[clamp(3.2rem,13vw,5.2rem)] leading-[0.88] tracking-[-0.03em] font-medium">
            Sculpted
            <span className="block italic font-normal text-[#E8CF97]">in Light.</span>
          </h1>

          <div className="mt-6 aspect-[4/5] w-full overflow-hidden bg-[#12100E]">
            <img
              src="/images/hero-necklace.jpg"
              alt="Surya Crescent Collar in 22K brushed gold with graduated pear-cut diamonds"
              className="w-full h-full object-cover object-[70%_45%]"
            />
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-[#E7DED0]/82 max-w-[38ch]">
            Single-ingot twenty-two karat collars and Type IIa solitaires crafted quietly by commission — shown strictly by private viewing.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <Link to="/salon">
              <SpecularButton variant="gold">
                <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>Private Viewing</span>
              </SpecularButton>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F7F2E8] border-b border-white/30 pb-1"
            >
              <span>Browse Vault</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
