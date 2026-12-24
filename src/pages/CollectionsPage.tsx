import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import {
  HIGH_JEWELLERY_CREATIONS,
  type JewelleryCreation,
  type SuiteCategory,
} from '../data/collections';

const CATEGORIES: SuiteCategory[] = [
  'All Suites',
  'High Diamonds',
  '22K Gold',
  'Royal Polki',
  'Rare Gemstones',
];

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSuite = (searchParams.get('suite') as SuiteCategory) || 'All Suites';
  const validInitial = CATEGORIES.includes(initialSuite) ? initialSuite : 'All Suites';

  const [selectedCategory, setSelectedCategory] = useState<SuiteCategory>(validInitial);
  const [inspecting, setInspecting] = useState<JewelleryCreation | null>(() => {
    const hl = searchParams.get('highlight');
    return HIGH_JEWELLERY_CREATIONS.find((p) => p.id === hl) ?? null;
  });

  const gridRef = useRef<HTMLDivElement | null>(null);

  const visiblePieces =
    selectedCategory === 'All Suites'
      ? HIGH_JEWELLERY_CREATIONS
      : HIGH_JEWELLERY_CREATIONS.filter((p) => p.collection === selectedCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = grid.querySelectorAll('.noor-catalog-card');
    if (cards.length === 0) return;

    const anim = animate(cards, {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 580,
      delay: stagger(70),
      ease: 'outExpo',
    });
    return () => {
      anim.revert?.();
    };
  }, [selectedCategory]);

  const handleFilter = (cat: SuiteCategory) => {
    setSelectedCategory(cat);
    if (cat === 'All Suites') {
      setSearchParams({});
    } else {
      setSearchParams({ suite: cat });
    }
  };

  return (
    <div className="bg-[#F3ECE1] text-[#171412] min-h-screen pt-28 sm:pt-36 pb-24">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-medium">
            Haute Joaillerie Suites.
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5D554B] max-w-[48ch]">
            Each numbered plate is crafted once or as a singular stone study. Examine full gemological provenance notes below or arrange a private viewing.
          </p>
        </header>

        {/* Suite Filter Bar */}
        <div
          className="mt-10 flex flex-wrap gap-2 pb-8 border-b border-[#171412]/12"
          role="tablist"
          aria-label="Filter jewellery collections"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilter(cat)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171412] text-[#F7F2E8]'
                    : 'bg-[#E7DEC9] text-[#5D554B] hover:text-[#171412]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Exhibition Plates Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visiblePieces.map((piece) => (
            <article
              key={piece.id}
              className="noor-catalog-card group rounded-[24px] bg-[#EBE1D2] border border-[#171412]/10 overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setInspecting(piece)}
                className="relative h-[300px] overflow-hidden bg-[#15120F] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                aria-label={`Inspect ${piece.name}`}
              >
                <img
                  src={piece.image}
                  alt={piece.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[#5D554B]">
                    <span>{piece.collection}</span>
                    <span>{piece.benchHours}</span>
                  </div>
                  <h2 className="font-display mt-2 text-[26px] leading-tight font-medium">
                    {piece.name}
                  </h2>
                  <p className="mt-2 text-[14px] text-[#5D554B] leading-relaxed">
                    {piece.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#171412]/12 flex items-center justify-between gap-2">
                  <span className="text-[12px] text-[#171412]/80 truncate">{piece.metal}</span>
                  <button
                    type="button"
                    onClick={() => setInspecting(piece)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#171412] hover:text-[#7D5C22] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Archival Dossier Inspection Modal */}
      {inspecting && (
        <div
          className="fixed inset-0 z-50 bg-[#070709]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${inspecting.name} archival dossier`}
        >
          <div className="relative bg-[#F3ECE1] text-[#171412] rounded-[28px] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 border border-[#171412]/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setInspecting(null)}
              aria-label="Close dossier"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#171412] text-[#F7F2E8] flex items-center justify-center hover:bg-[#3A3025] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-6 bg-[#14110D] min-h-[280px]">
              <img
                src={inspecting.image}
                alt={inspecting.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[12px] text-[#7D5C22]">{inspecting.catalogNo}</p>
                <h2 className="font-display mt-2 text-[32px] leading-tight font-medium">
                  {inspecting.name}
                </h2>
                <p className="mt-3 text-[14.5px] text-[#5D554B] leading-relaxed">
                  {inspecting.story}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#171412]/12 pt-5 text-[13.5px]">
                  <div>
                    <dt className="text-[12px] text-[#5D554B]">Gemological Specification</dt>
                    <dd className="mt-0.5 font-medium">{inspecting.caratSpec}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#5D554B]">Precious Alloy</dt>
                    <dd className="mt-0.5 font-medium">{inspecting.metal}</dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#5D554B]">Provenance &amp; Hours</dt>
                    <dd className="mt-0.5 font-medium">
                      {inspecting.origin}, {inspecting.benchHours}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {inspecting.aspects.map((asp) => (
                    <li
                      key={asp}
                      className="rounded-full bg-[#E4DAC9] px-3 py-1 text-[11.5px] text-[#171412]"
                    >
                      {asp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#171412]/12 flex items-center justify-between gap-4">
                <span className="text-[12px] text-[#5D554B]">Shown by private invitation</span>
                <Link
                  to={`/salon?piece=${encodeURIComponent(inspecting.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171412] text-[#F7F2E8] px-5 py-2.5 text-[12.5px] font-medium hover:bg-[#3A3025] transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  <span>Request Viewing</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
