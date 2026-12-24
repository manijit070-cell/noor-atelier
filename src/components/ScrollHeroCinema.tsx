import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { SpecularButton } from './SpecularButton';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_PLATES = [
  {
    id: 'suraj-crescent-collar',
    title: 'Surya Crescent Collar',
    detail: '22K Brushed Gold · Pear Diamonds',
    image: '/images/hero-necklace.jpg',
    alt: 'Surya Crescent Collar in 22K brushed gold with graduated pear diamonds',
  },
  {
    id: 'nizam-emerald-solitaire',
    title: 'The Diwan Step Solitaire',
    detail: '4.82 ct Type IIa · Platinum Gallery',
    image: '/images/ring-solitaire.jpg',
    alt: 'Architectural emerald-cut diamond solitaire ring on dark stone',
  },
  {
    id: 'gulmarg-polki-choker',
    title: 'Gulmarg Polki Collar',
    detail: '24K Kundan Foil · Panjshir Emeralds',
    image: '/images/polki-choker.jpg',
    alt: 'Royal Jadau Polki diamond and emerald choker on raw silk',
  },
  {
    id: 'nilgiri-sapphire-drops',
    title: 'Ceylon Sapphire Drops',
    detail: 'Unheated Sapphires · Marquise Cascade',
    image: '/images/sapphire-earrings.jpg',
    alt: 'Ceylon sapphire and marquise diamond drop earrings on slate',
  },
];

/**
 * Redesigned Scroll Hero Section:
 * Opens as an un-cluttered luxury editorial split beside an asymmetric stepped
 * 3-plate architectural triptych of high-resolution jewellery studies.
 * On scroll (`210svh` pinned on desktop), the copy clears softly while the stepped
 * collage unfolds into a balanced four-column museum gallery wall spanning the canvas.
 */
export function ScrollHeroCinema() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyColRef = useRef<HTMLDivElement | null>(null);
  const spreadBarRef = useRef<HTMLDivElement | null>(null);
  const plateRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initial mount entrance animation via Anime.js
  useEffect(() => {
    const copyEl = copyColRef.current;
    if (!copyEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lines = copyEl.querySelectorAll('.hero-entry-anim');
    if (lines.length === 0) return;

    const anim = animate(lines, {
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 820,
      delay: stagger(95, { start: 80 }),
      ease: 'outExpo',
    });
    return () => {
      anim.revert?.();
    };
  }, []);

  // Desktop scroll choreography: stepped asymmetrical triptych -> full symmetric 4-plate gallery
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const vw = window.innerWidth;
        const containerW = Math.min(1380, vw - 96);
        const cardW = (containerW - 72) / 4; // target final column width across 4 aligned plates
        const leftGap = (vw - containerW) / 2;

        const targetPositions = [0, 1, 2, 3].map((i) => ({
          x: leftGap + i * (cardW + 24),
          width: cardW,
          height: 410,
        }));

        const p0 = plateRefs.current[0]; // Surya Collar (Center-Right Main Portrait initially)
        const p1 = plateRefs.current[1]; // Diwan Solitaire (Upper-Right Floating Accent initially)
        const p2 = plateRefs.current[2]; // Gulmarg Polki (Lower-Left Floating Accent initially)
        const p3 = plateRefs.current[3]; // Ceylon Sapphires (Enters smoothly on spread)

        // Initial composed asymmetric triptych coordinates on right 56% of viewport
        if (p0) {
          gsap.set(p0, {
            x: vw * 0.56,
            y: -18,
            width: Math.min(390, vw * 0.27),
            height: 480,
            zIndex: 12,
          });
        }
        if (p1) {
          gsap.set(p1, {
            x: vw * 0.77,
            y: -165,
            width: Math.min(230, vw * 0.16),
            height: 270,
            zIndex: 14,
          });
        }
        if (p2) {
          gsap.set(p2, {
            x: vw * 0.44,
            y: 135,
            width: Math.min(245, vw * 0.175),
            height: 265,
            zIndex: 16,
          });
        }
        if (p3) {
          gsap.set(p3, {
            x: vw + 120,
            y: 40,
            width: cardW,
            height: 410,
            opacity: 0,
            zIndex: 10,
          });
        }

        captionRefs.current.forEach((cap) => {
          if (cap) gsap.set(cap, { opacity: 0, y: 12 });
        });
        if (spreadBarRef.current) {
          gsap.set(spreadBarRef.current, { opacity: 0, y: -16 });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.85,
            start: 'top top',
            end: '+=165%',
            anticipatePin: 1,
          },
        });

        // 1. Editorial column drifts gently upward and dissolves as canvas opens
        if (copyColRef.current) {
          tl.to(
            copyColRef.current,
            { opacity: 0, y: -55, duration: 0.42, ease: 'power2.inOut' },
            0
          );
        }

        // 2. Gallery header fades cleanly into place once text clears
        if (spreadBarRef.current) {
          tl.to(
            spreadBarRef.current,
            { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
            0.35
          );
        }

        // 3. Unfold the stepped triptych into four crisp aligned exhibition columns
        if (p0) {
          tl.to(
            p0,
            {
              x: targetPositions[0].x,
              y: 26,
              width: targetPositions[0].width,
              height: targetPositions[0].height,
              duration: 0.72,
              ease: 'power3.inOut',
            },
            0.08
          );
        }
        if (p1) {
          tl.to(
            p1,
            {
              x: targetPositions[1].x,
              y: 26,
              width: targetPositions[1].width,
              height: targetPositions[1].height,
              duration: 0.76,
              ease: 'power3.inOut',
            },
            0.08
          );
        }
        if (p2) {
          tl.to(
            p2,
            {
              x: targetPositions[2].x,
              y: 26,
              width: targetPositions[2].width,
              height: targetPositions[2].height,
              duration: 0.76,
              ease: 'power3.inOut',
            },
            0.1
          );
        }
        if (p3) {
          tl.to(
            p3,
            {
              x: targetPositions[3].x,
              y: 26,
              width: targetPositions[3].width,
              height: targetPositions[3].height,
              opacity: 1,
              duration: 0.74,
              ease: 'power3.inOut',
            },
            0.14
          );
        }

        // 4. Reveal subtle piece titles beneath the aligned exhibition frames
        captionRefs.current.forEach((cap, idx) => {
          if (!cap) return;
          tl.to(
            cap,
            { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
            0.55 + idx * 0.05
          );
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* Desktop (>= lg): Pinned Architectural Triptych -> Four-Column Gallery Unfold */}
      <section
        ref={sectionRef}
        className="hidden lg:flex relative h-screen w-full bg-[#080709] text-[#F7F2E8] overflow-hidden items-center"
        aria-label="Noor Atelier Exhibition Opening"
      >
        {/* Subtle Warm Studio Depth Glow behind Triptych (keeps solid obsidian backdrop clean) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 60% at 70% 50%, rgba(164, 122, 52, 0.09) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        {/* Revealed Header Title Above Unfolded 4-Plate Exhibition Wall */}
        <div
          ref={spreadBarRef}
          className="pointer-events-none absolute top-28 inset-x-0 z-20 max-w-[1380px] mx-auto px-12 flex items-end justify-between"
        >
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none font-medium text-[#F7F2E8]">
            The Opening Exhibition
          </h2>
          <span className="text-[13px] text-[#9C9385]">
            Select any work to open its gemological study
          </span>
        </div>

        {/* Left Opening Typography Column */}
        <div className="relative z-20 w-full max-w-[1380px] mx-auto px-12 pointer-events-none">
          <div ref={copyColRef} className="max-w-[460px] pointer-events-auto">
            <h1 className="hero-entry-anim font-display text-[clamp(3.2rem,5.2vw,4.9rem)] leading-[0.96] tracking-[-0.025em] font-medium text-[#F7F2E8]">
              Gold Sculpted
              <br />
              Into Still Light.
            </h1>

            <p className="hero-entry-anim mt-6 text-[16px] leading-relaxed text-[#E7DED0]/80 max-w-[40ch]">
              Single-ingot 22K collars and collector Type IIa solitaires crafted quietly by commission in Mumbai and Jaipur — shown strictly by private viewing.
            </p>

            <div className="hero-entry-anim mt-8 flex flex-wrap items-center gap-4">
              <Link to="/salon">
                <SpecularButton variant="gold">
                  <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                  <span>Request Private Viewing</span>
                </SpecularButton>
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[13px] font-medium text-[#F7F2E8] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
              >
                <span>Browse Vault</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Spatial Exhibition Plates (position controlled dynamically by GSAP ScrollTrigger) */}
        <div className="absolute inset-0 flex items-center pointer-events-none">
          {GALLERY_PLATES.map((plate, idx) => (
            <Link
              key={plate.id}
              to={`/collections?highlight=${plate.id}`}
              ref={(el) => {
                plateRefs.current[idx] = el;
              }}
              className="group pointer-events-auto absolute left-0 flex flex-col will-change-transform focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
            >
              <div className="w-full flex-1 min-h-0 rounded-[20px] overflow-hidden border border-white/15 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.85)] bg-[#110F0D]">
                <img
                  src={plate.image}
                  alt={plate.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className="pt-3.5 shrink-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-[21px] font-medium text-[#F7F2E8] truncate">
                    {plate.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold)] shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-[12.5px] text-[#9C9385] truncate">{plate.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tablet & Mobile (< lg): Clean Editorial Poster + 2x2 Curated Works Grid */}
      <section
        className="lg:hidden bg-[#080709] text-[#F7F2E8] pt-24 pb-16 px-5 sm:px-8"
        aria-label="Noor Atelier Mobile Opening Exhibition"
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-[clamp(2.5rem,7.5vw,3.8rem)] leading-[0.98] font-medium">
            Gold Sculpted
            <br />
            Into Still Light.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#E7DED0]/80 max-w-[40ch]">
            Single-ingot 22K collars and Type IIa solitaires crafted quietly by commission — shown strictly by appointment.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/salon">
              <SpecularButton variant="gold">
                <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>Private Viewing</span>
              </SpecularButton>
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-3 text-[13px] font-medium"
            >
              <span>Browse Vault</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {GALLERY_PLATES.map((plate) => (
              <Link
                key={plate.id}
                to={`/collections?highlight=${plate.id}`}
                className="group block"
              >
                <div className="rounded-[20px] overflow-hidden border border-white/12 aspect-[4/5] bg-[#12100E]">
                  <img
                    src={plate.image}
                    alt={plate.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="font-display mt-3 text-[22px] font-medium text-[#F7F2E8]">
                  {plate.title}
                </h2>
                <p className="text-[12.5px] text-[#9C9385]">{plate.detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
