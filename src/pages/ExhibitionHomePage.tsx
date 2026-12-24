import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { ScrollHeroCinema } from '../components/ScrollHeroCinema';
import { ManifestoReveal } from '../components/ManifestoReveal';
import { TwinPlateParallax } from '../components/TwinPlateParallax';
import { HorizontalRunway } from '../components/HorizontalRunway';
import { AtelierAperture } from '../components/AtelierAperture';
import { FlowingCollectionsMenu } from '../components/FlowingCollectionsMenu';
import { FacetStudyTeaser } from '../components/FacetStudyTeaser';
import { SpecularButton } from '../components/SpecularButton';
import { mountDiamondCausticShader } from '../shaders/DiamondCausticShader';

export function ExhibitionHomePage() {
  const shaderCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = shaderCanvasRef.current;
    if (!canvas) return;
    return mountDiamondCausticShader(canvas, 16, 19) ?? undefined;
  }, []);

  return (
    <div>
      {/* 1. Pinned 5-Chapter 4K Scroll Film */}
      <ScrollHeroCinema />

      {/* 2. Scrubbed Word-by-Word Philosophy Reveal */}
      <ManifestoReveal />

      {/* 3. Counter-Gliding Twin Photographic Parallax */}
      <TwinPlateParallax />

      {/* 4. Pinned Horizontal Archival Suite Runway */}
      <HorizontalRunway />

      {/* 5. Scroll-Expanded Workbench Full-Bleed Aperture */}
      <AtelierAperture />

      {/* 6. Interactive Ribbon Collection Index */}
      <FlowingCollectionsMenu />

      {/* 7. Scroll-Drawn Technical Facet Blueprint Teaser */}
      <FacetStudyTeaser />

      {/* 8. Private Salon Invitation Over Scrolltide Caustic Light */}
      <section
        className="relative bg-[#070709] text-[#F7F2E8] py-24 sm:py-32 overflow-hidden"
        aria-label="Private Viewing Invitation"
      >
        <canvas
          ref={shaderCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/85 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] font-medium">
              Shown Unhurriedly,
              <br />
              Never Sold Online.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#E7DED0]/82 max-w-[44ch]">
              High jewellery belongs to natural light, hand weight, and quiet conversation across honed travertine tables. Schedule a private salon hour in Kala Ghoda, Johari Bazaar, or Geneva.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/salon">
                <SpecularButton variant="gold">
                  <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                  <span>Arrange Private Appointment</span>
                </SpecularButton>
              </Link>
              <Link
                to="/collections"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#F7F2E8]/90 border-b border-white/25 pb-1 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
              >
                <span>Open Archival Vault</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/images/salon-interior.jpg"
                alt="Minimalist limestone private jewellery consultation room at Noor Atelier"
                className="w-full h-[300px] sm:h-[380px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
