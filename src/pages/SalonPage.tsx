import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, MapPin } from 'lucide-react';
import { MAISON_INFO } from '../data/collections';
import { mountDiamondCausticShader } from '../shaders/DiamondCausticShader';
import { SpecularButton } from '../components/SpecularButton';

export function SalonPage() {
  const [searchParams] = useSearchParams();
  const requestedPiece = searchParams.get('piece') || 'High Diamond & Solitaire Study';

  const shaderRef = useRef<HTMLCanvasElement | null>(null);
  const [city, setCity] = useState(MAISON_INFO.cities[0].city);
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const canvas = shaderRef.current;
    if (!canvas) return;
    return mountDiamondCausticShader(canvas, 16, 29) ?? undefined;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#070709] text-[#F7F2E8] min-h-screen pt-28 sm:pt-36 pb-24 relative overflow-hidden">
      <canvas
        ref={shaderRef}
        className="absolute inset-x-0 top-0 h-[560px] w-full pointer-events-none opacity-75"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-[#070709]/45 via-[#070709]/60 to-[#070709] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <h1 className="font-display text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.98] font-medium">
            Step Inside For Natural Light &amp; Quiet Study.
          </h1>
          <p className="mt-5 text-[15.5px] leading-relaxed text-[#E7DED0]/82 max-w-[46ch]">
            Our salons hold one suite on the table at a time. There are no bright retail counters, no online prices, and no public stock lists — only private appointments tailored around the stones you wish to examine.
          </p>

          <div className="mt-8 rounded-[26px] overflow-hidden border border-white/15">
            <img
              src="/images/salon-interior.jpg"
              alt="Noor Atelier travertine consultation salon"
              className="w-full h-[290px] sm:h-[340px] object-cover"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {MAISON_INFO.cities.map((salon) => (
              <div
                key={salon.city}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center gap-1.5 text-[12.5px] text-[var(--accent-gold)]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{salon.city}</span>
                </div>
                <p className="mt-2 text-[13.5px] font-medium text-[#F7F2E8]">{salon.district}</p>
                <p className="mt-1 text-[12px] text-[#9C9385]">{salon.hours}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Appointment Request Card */}
        <div className="lg:col-span-6">
          <div className="rounded-[28px] border border-white/14 bg-[#100E12]/90 backdrop-blur-md p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#1C1610] border border-[var(--accent-gold)] flex items-center justify-center text-[var(--accent-gold)]">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-display mt-5 text-[32px] font-medium text-[#F7F2E8]">
                  Dossier Request Noted
                </h2>
                <p className="mt-3 text-[14.5px] text-[#9C9385] max-w-md mx-auto leading-relaxed">
                  Thank you, {guestName}. Our {city} curator will arrange a private viewing window for{' '}
                  <span className="text-[#F7F2E8]">{requestedPiece}</span> and confirm at{' '}
                  <span className="text-[#F7F2E8]">{contact}</span>.
                </p>
                <p className="mt-4 text-[12px] text-[var(--accent-gold)]">
                  Showcase preview mode — no external booking message was dispatched
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-full border border-white/20 px-6 py-2.5 text-[12.5px] text-[#F7F2E8] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
                >
                  Amend Viewing Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-display text-[30px] font-medium">
                    Request Private Salon Hour
                  </h2>
                </div>

                <div>
                  <label className="block text-[12px] text-[#9C9385] mb-2">
                    Preferred Salon
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {MAISON_INFO.cities.map((c) => (
                      <button
                        key={c.city}
                        type="button"
                        onClick={() => setCity(c.city)}
                        className={`rounded-xl border py-2.5 text-[13px] font-medium transition-colors cursor-pointer ${
                          city === c.city
                            ? 'border-[var(--accent-gold)] bg-[#1B160F] text-[#F7F2E8]'
                            : 'border-white/12 bg-white/[0.02] text-[#9C9385] hover:text-[#F7F2E8]'
                        }`}
                      >
                        {c.city}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="salon-subject"
                    className="block text-[12px] text-[#9C9385] mb-2"
                  >
                    Suite of Interest
                  </label>
                  <input
                    id="salon-subject"
                    type="text"
                    readOnly
                    value={requestedPiece}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-[14px] text-[#E8CF97]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-[12px] text-[#9C9385] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="guest-name"
                      required
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Aarav Kapoor"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-[14px] text-[#F7F2E8] placeholder:text-[#9C9385]/50 focus:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-contact"
                      className="block text-[12px] text-[#9C9385] mb-2"
                    >
                      Telephone or Email
                    </label>
                    <input
                      id="guest-contact"
                      required
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98... or email"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-[14px] text-[#F7F2E8] placeholder:text-[#9C9385]/50 focus:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-[12px] text-[#9C9385] mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-[14px] text-[#F7F2E8] focus:border-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                  />
                </div>

                <div className="pt-2">
                  <SpecularButton type="submit" variant="gold" className="w-full">
                    <span>Confirm Private Salon Request</span>
                  </SpecularButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
