import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';
import { ArrowDown, ArrowUpRight, Calendar } from 'lucide-react';
import { SpecularButton } from './SpecularButton';

gsap.registerPlugin(ScrollTrigger);

interface CinemaChapter {
  roman: string;
  label: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  objectPos: string;
}

const CHAPTERS: CinemaChapter[] = [
  {
    roman: 'I',
    label: 'Fluted Basalt',
    title: 'Gold Sculpted Into Still Light',
    copy: 'Single-ingot 22K collars and collector solitaires crafted quietly by commission, shown strictly by private viewing.',
    image: '/images/hero-necklace.jpg',
    alt: 'Surya Crescent Collar in brushed 22K gold set with graduated pear diamonds on fluted basalt',
    objectPos: '72% 44%',
  },
  {
    roman: 'II',
    label: 'Optical Step',
    title: 'Cut Before The First Sketch',
    copy: 'Type IIa emerald-cut diamonds with hall-of-mirrors clarity suspended in hand-carved platinum talons.',
    image: '/images/ring-solitaire.jpg',
    alt: 'Architectural emerald-cut diamond solitaire ring standing upright on dark stone',
    objectPos: '54% 48%',
  },
  {
    roman: 'III',
    label: 'Kundan Foil',
    title: 'Moonlight Bound In Pure Gold',
    copy: 'Uncut table diamonds cold-welded into hyper-pure 24K kundan foil alongside carved Panjshir emeralds.',
    image: '/images/polki-choker.jpg',
    alt: 'Heirloom Royal Jadau Polki diamond and emerald choker resting on raw champagne silk',
    objectPos: '50% 50%',
  },
  {
    roman: 'IV',
    label: 'Ceylon Fire',
    title: 'Articulated To Move With Breath',
    copy: 'Unheated Ratnapura pear sapphires swinging gently beneath fourteen jointed marquise diamond leaves.',
    image: '/images/sapphire-earrings.jpg',
    alt: 'Pair of cascading marquise diamond and deep blue Ceylon sapphire drop earrings on black slate',
    objectPos: '56% 52%',
  },
  {
    roman: 'V',
    label: 'The Bench',
    title: 'Months For A Single Setting',
    copy: 'Shaped by hand at walnut peg-benches in Kala Ghoda and Johari Bazaar without mass castings or replicas.',
    image: '/images/atelier-bench.jpg',
    alt: 'Master goldsmith hands burnishing gold collet around uncut diamond under tungsten workbench lamp',
    objectPos: '52% 46%',
  },
];

/**
 * 4K-Quality Multi-Chapter Pinned Scroll Film (`440svh` desktop, responsive stacked sequence mobile).
 * Drives crisp native full-resolution studio plates through circular iris wipes, curtain clips,
 * slow optical camera push, and synchronized chapter text strictly inside one GSAP ScrollTrigger clock.
 */
export function ScrollHeroCinema() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const introTextRef = useRef<HTMLDivElement | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);

  // Subtle initial typography entrance on mount
  useEffect(() => {
    const el = introTextRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = el.querySelectorAll('.hero-intro-line');
    if (targets.length === 0) return;

    const anim = animate(targets, {
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 780,
      delay: stagger(90, { start: 80 }),
      ease: 'outExpo',
    });
    return () => {
      anim.revert?.();
    };
  }, []);

  // Master Pinned 100-unit ScrollTrigger Timeline (desktop md+, gracefully stacked flow on mobile)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const layers = layerRefs.current;
        const imgs = imgRefs.current;
        const captions = captionRefs.current;

        // Initial states for chapters II..V
        layers.forEach((layer, i) => {
          if (!layer) return;
          if (i === 0) {
            gsap.set(layer, { opacity: 1, clipPath: 'circle(150% at 50% 50%)' });
          } else {
            gsap.set(layer, {
              opacity: 1,
              clipPath:
                i % 2 === 1
                  ? 'circle(0% at 68% 50%)'
                  : 'inset(100% 0% 0% 0%)',
            });
          }
        });

        imgs.forEach((img, i) => {
          if (!img) return;
          gsap.set(img, { scale: i === 0 ? 1.07 : 1.12 });
        });

        captions.forEach((cap, i) => {
          if (!cap) return;
          gsap.set(cap, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 28 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.7,
            start: 'top top',
            end: '+=360%',
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
              }
              const idx = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length * 0.999));
              setActiveIdx(idx);
            },
          },
        });

        // Smooth optical camera pull on Chapter I
        tl.to(imgs[0], { scale: 1.0, duration: 20, ease: 'none' }, 0);

        // Sequenced Chapter transitions (80 units across 4 transitions)
        for (let i = 1; i < CHAPTERS.length; i += 1) {
          const start = (i - 1) * 20 + 14;
          const prevCap = captions[i - 1];
          const curLayer = layers[i];
          const curImg = imgs[i];
          const curCap = captions[i];

          if (prevCap) {
            tl.to(prevCap, { autoAlpha: 0, y: -22, duration: 7, ease: 'power2.inOut' }, start);
          }

          if (curLayer) {
            tl.to(
              curLayer,
              {
                clipPath:
                  i % 2 === 1
                    ? 'circle(150% at 68% 50%)'
                    : 'inset(0% 0% 0% 0%)',
                duration: 14,
                ease: 'power2.inOut',
              },
              start + 2
            );
          }

          if (curImg) {
            tl.to(curImg, { scale: 1.0, duration: 22, ease: 'none' }, start + 2);
          }

          if (curCap) {
            tl.to(curCap, { autoAlpha: 1, y: 0, duration: 8, ease: 'power3.out' }, start + 8);
          }
        }
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const jumpToChapter = (targetIdx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const st = ScrollTrigger.getAll().find((t) => t.trigger === section);
    if (st) {
      const targetProgress = targetIdx / Math.max(1, CHAPTERS.length - 1);
      const y = st.start + (st.end - st.start) * targetProgress * 0.92;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop: Pinned Full-Bleed Multi-Chapter Scroll Film */}
      <section
        ref={sectionRef}
        className="hidden md:block relative h-screen w-full bg-[#070709] text-[#F7F2E8] overflow-hidden"
        aria-label="Haute Joaillerie Scroll Film Showcase"
      >
        {/* Stacked Full-Bleed Photographic Plates */}
        {CHAPTERS.map((ch, idx) => (
          <div
            key={ch.roman}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ zIndex: idx + 1 }}
          >
            <img
              ref={(el) => {
                imgRefs.current[idx] = el;
              }}
              src={ch.image}
              alt={ch.alt}
              className="w-full h-full object-cover will-change-transform"
              style={{ objectPosition: ch.objectPos }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#070709]/92 via-[#070709]/55 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070709]/90 to-transparent"
              aria-hidden="true"
            />
          </div>
        ))}

        {/* Persistent Synchronized Chapter Captions */}
        <div className="relative z-20 h-full max-w-[1380px] mx-auto px-8 lg:px-12 flex items-center">
          <div className="relative w-full max-w-2xl h-[340px]">
            {CHAPTERS.map((ch, idx) => (
              <div
                key={ch.roman}
                ref={(el) => {
                  captionRefs.current[idx] = el;
                }}
                className="absolute inset-0 flex flex-col justify-center"
              >
                <div ref={idx === 0 ? introTextRef : undefined}>
                  <p className="hero-intro-line text-[13px] tracking-[0.06em] text-[var(--accent-gold)]">
                    Chapter {ch.roman} — {ch.label}
                  </p>
                  <h1 className="hero-intro-line font-display mt-3 text-[clamp(3rem,5.4vw,5.25rem)] leading-[0.95] font-medium tracking-[-0.025em] text-[#F7F2E8]">
                    {ch.title}
                  </h1>
                  <p className="hero-intro-line mt-5 text-[16px] leading-relaxed text-[#E7DED0]/85 max-w-[42ch]">
                    {ch.copy}
                  </p>

                  {idx === 0 && (
                    <div className="hero-intro-line mt-8 flex flex-wrap items-center gap-4">
                      <Link to="/salon">
                        <SpecularButton variant="gold">
                          <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                          <span>Request Private Viewing</span>
                        </SpecularButton>
                      </Link>
                      <Link
                        to="/collections"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 backdrop-blur-sm px-6 py-3 text-[13px] font-medium text-[#F7F2E8] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
                      >
                        <span>Explore Pieces</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Right-Edge Chapter Indicator Rail */}
        <nav
          className="hidden lg:flex flex-col gap-3 absolute right-8 top-1/2 -translate-y-1/2 z-30"
          aria-label="Scroll exhibition chapters"
        >
          {CHAPTERS.map((ch, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={ch.roman}
                type="button"
                onClick={() => jumpToChapter(idx)}
                aria-label={`Jump to chapter ${ch.roman}: ${ch.label}`}
                className="group flex items-center justify-end gap-3 cursor-pointer"
              >
                <span
                  className={`text-[11px] transition-opacity duration-300 ${
                    active
                      ? 'opacity-100 text-[var(--accent-gold)]'
                      : 'opacity-0 group-hover:opacity-80 text-[#F7F2E8]'
                  }`}
                >
                  {ch.label}
                </span>
                <span
                  className={`block h-[1.5px] transition-all duration-300 ${
                    active ? 'w-7 bg-[var(--accent-gold)]' : 'w-3 bg-white/35 group-hover:w-5'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Bottom Subtle Scroll Hint + Continuous Progress Line */}
        <div className="absolute bottom-6 left-8 right-8 lg:left-12 lg:right-12 z-30 flex items-center justify-between text-[12px] text-[#E7DED0]/75">
          <span>Scroll gently through five chambers</span>
          <ArrowDown className="w-4 h-4 text-[var(--accent-gold)]" />
        </div>
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-30" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="h-full bg-[var(--accent-gold)] origin-left scale-x-0 will-change-transform"
          />
        </div>
      </section>

      {/* Mobile: Dedicated Full-Resolution Opening + Stacked Chapter Sequence (no pin trapping) */}
      <section
        className="md:hidden bg-[#070709] text-[#F7F2E8]"
        aria-label="Haute Joaillerie Mobile Exhibition"
      >
        <div className="relative min-h-[92svh] flex items-end pt-24 pb-12 px-5 overflow-hidden">
          <img
            src={CHAPTERS[0].image}
            alt={CHAPTERS[0].alt}
            className="absolute inset-0 w-full h-full object-cover object-[76%_42%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/35"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full">
            <p className="text-[12.5px] text-[var(--accent-gold)]">
              Chapter I — {CHAPTERS[0].label}
            </p>
            <h1 className="font-display mt-2.5 text-[42px] leading-[0.98] font-medium">
              {CHAPTERS[0].title}
            </h1>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#E7DED0]/85 max-w-[36ch]">
              {CHAPTERS[0].copy}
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
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-5 py-3 text-[13px] font-medium"
              >
                <span>Explore Pieces</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Chapters II–IV Smooth Visual Stills on Mobile */}
        <div className="px-5 py-12 space-y-12">
          {CHAPTERS.slice(1, 4).map((ch) => (
            <article key={ch.roman} className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#12100E]">
                <img src={ch.image} alt={ch.alt} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-[12px] text-[var(--accent-gold)]">
                  Chapter {ch.roman} — {ch.label}
                </p>
                <h2 className="font-display mt-1 text-[30px] leading-[1.06] font-medium">
                  {ch.title}
                </h2>
                <p className="mt-2 text-[14px] text-[#9C9385] leading-relaxed">{ch.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
