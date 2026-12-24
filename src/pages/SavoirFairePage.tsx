import { useEffect, useRef, useState } from 'react';
import { animate, stagger, svg } from 'animejs';

const POLKI_LAYERS = [
  {
    step: 'First Discipline',
    title: 'Carved 22K Chassis & Natural Lac',
    detail:
      'Every Jadau Polki necklace begins as a hollow 22K gold frame packed internally with heated tree-resin lac so the collar drapes naturally along the collarbone.',
  },
  {
    step: 'Second Discipline',
    title: 'Hyper-Purified 24K Foil Cold-Welding',
    detail:
      'No claws grip an authentic Polki. Paper-thin ribbons of 999.9 pure gold are warmed beside glowing embers and burnished down until molecules fuse around each stone perimeter.',
  },
  {
    step: 'Third Discipline',
    title: 'Uncut Cleaved Diamond Crystals',
    detail:
      'Flat silvered foils sit beneath natural octahedral diamond slices, returning soft moonlight rather than harsh prism splinters across candlelight gatherings.',
  },
  {
    step: 'Fourth Discipline',
    title: 'Hidden Champlevé Meenakari',
    detail:
      'Even the unseen reverse against the skin receives hand-painted mineral enamels fired five times inside Jaipur ateliers—reserved privately for the wearer.',
  },
];

export function SavoirFairePage() {
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    const el = diagramRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const strokes = el.querySelectorAll('.noor-facet-stroke');
    if (strokes.length === 0) return;

    const anim = animate(svg.createDrawable(strokes), {
      draw: ['0 0', '0 1'],
      ease: 'inOutQuad',
      duration: 1600,
      delay: stagger(95),
    });

    return () => {
      anim.revert?.();
    };
  }, []);

  return (
    <div className="bg-[#F3ECE1] text-[#171412] min-h-screen pt-28 sm:pt-36 pb-24">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Intro + Live SVG Facet Blueprint */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-[#171412]/12">
          <div className="lg:col-span-6">
            <h1 className="font-display text-[clamp(2.4rem,4.8vw,4.3rem)] leading-[0.98] font-medium">
              Built Around The Stone, Never From A Mold.
            </h1>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#5D554B] max-w-[46ch]">
              In our Kala Ghoda and Johari Bazaar workrooms, a solitaire stone arrives before a sketch touches paper. Each gold collet is carved by hand to trace that individual diamond’s exact pavilion angles.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-[#171412]/12">
              <div>
                <dt className="text-[12px] text-[#5D554B]">Kundan Purity</dt>
                <dd className="font-display mt-1 text-[28px] font-medium">24K (999)</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#5D554B]">Refractive Index</dt>
                <dd className="font-display mt-1 text-[28px] font-medium">2.417</dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#5D554B]">Study Time</dt>
                <dd className="font-display mt-1 text-[28px] font-medium">180–680 hrs</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div
              ref={diagramRef}
              className="rounded-[26px] bg-[#0B0A0D] text-[#F7F2E8] p-8 sm:p-10 border border-[#171412]/15 flex flex-col items-center"
            >
              <svg
                viewBox="0 0 260 220"
                className="w-full max-w-[300px] h-auto text-[#D5AC5C]"
                fill="none"
                aria-label="Technical emerald step cut pavilion geometry drawing"
              >
                <polygon
                  className="noor-facet-stroke"
                  points="62,24 198,24 236,62 236,158 198,196 62,196 24,158 24,62"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <polygon
                  className="noor-facet-stroke"
                  points="80,46 180,46 212,78 212,142 180,174 80,174 48,142 48,78"
                  stroke="currentColor"
                  strokeWidth="1.15"
                />
                <polygon
                  className="noor-facet-stroke"
                  points="98,68 162,68 188,94 188,126 162,152 98,152 72,126 72,94"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line className="noor-facet-stroke" x1="62" y1="24" x2="98" y2="68" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="198" y1="24" x2="162" y2="68" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="236" y1="62" x2="188" y2="94" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="236" y1="158" x2="188" y2="126" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="198" y1="196" x2="162" y2="152" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="62" y1="196" x2="98" y2="152" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="24" y1="158" x2="72" y2="126" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="24" y1="62" x2="72" y2="94" stroke="currentColor" strokeWidth="0.9" />
                <line className="noor-facet-stroke" x1="130" y1="10" x2="130" y2="210" stroke="rgba(247,242,232,0.22)" strokeDasharray="3 4" />
                <line className="noor-facet-stroke" x1="10" y1="110" x2="250" y2="110" stroke="rgba(247,242,232,0.22)" strokeDasharray="3 4" />
              </svg>
              <p className="mt-4 text-center text-[12px] text-[#9C9385]">
                Concentric Step Geometry — Crown 34.5°, Pavilion 40.8°
              </p>
            </div>
          </div>
        </section>

        {/* Four-Layer Jadau & Goldsmithing Interactive Study */}
        <section className="pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[26px] overflow-hidden border border-[#171412]/12 shadow-xl">
              <img
                src="/images/atelier-bench.jpg"
                alt="Master craftsman hands burnishing 18K gold around an uncut stone at the workbench"
                className="w-full h-[360px] sm:h-[460px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] font-medium">
              Four Invisible Setting Disciplines.
            </h2>

            <div className="mt-7 space-y-3">
              {POLKI_LAYERS.map((layer, idx) => {
                const open = idx === activeLayer;
                return (
                  <button
                    key={layer.step}
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    className={`w-full text-left rounded-2xl border p-5 transition-colors cursor-pointer ${
                      open
                        ? 'bg-[#171412] text-[#F7F2E8] border-[#171412]'
                        : 'bg-[#EBE1D2] text-[#171412] border-[#171412]/10 hover:border-[#171412]/35'
                    }`}
                  >
                    <p
                      className={`text-[12px] ${
                        open ? 'text-[var(--accent-gold)]' : 'text-[#7D5C22]'
                      }`}
                    >
                      {layer.step}
                    </p>
                    <h3 className="font-display mt-1 text-[23px] font-medium">{layer.title}</h3>
                    {open && (
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#E7DED0]/85">
                        {layer.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
