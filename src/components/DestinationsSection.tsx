import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Compass,
  Globe,
  MessageCircle,
  Mountain,
  Sparkles,
  Waves,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  DESTINATION_CATEGORIES,
  DESTINATIONS,
  type DestinationCategory,
  type DestinationCircuit,
} from '../data/saramData';

interface DestinationsSectionProps {
  onEnquireCircuit: (enquiryType: string, destinationName: string) => void;
}

function MotifArtwork({motif}: {motif: DestinationCircuit['motif']}) {
  if (motif === 'wave') {
    return <Waves className="h-6 w-6 text-[#0B3B2E]" aria-hidden="true" />;
  }
  if (motif === 'mountain') {
    return <Mountain className="h-6 w-6 text-[#0B3B2E]" aria-hidden="true" />;
  }
  if (motif === 'globe') {
    return <Globe className="h-6 w-6 text-[#0B3B2E]" aria-hidden="true" />;
  }
  if (motif === 'lotus' || motif === 'temple') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-[#C81E5A]"
        aria-hidden="true"
      >
        <path d="M12 3c2.4 2.7 3.5 5.4 3.5 8.2 0 2.1-1.5 3.8-3.5 4.8-2-1-3.5-2.7-3.5-4.8C8.5 8.4 9.6 5.7 12 3Z" />
        <path d="M5 10.5c2.2.4 4.1 1.7 5.2 3.8-2.2.8-4.5.3-6.2-1.3-.3-.9.1-1.9 1-2.5Z" />
        <path d="M19 10.5c-2.2.4-4.1 1.7-5.2 3.8 2.2.8 4.5.3 6.2-1.3.3-.9-.1-1.9-1-2.5Z" />
        <path d="M4 18.5c2.6-1 5.3-1 8 0 2.7-1 5.4-1 8 0" />
      </svg>
    );
  }
  return <Compass className="h-6 w-6 text-[#0B3B2E]" aria-hidden="true" />;
}

export default function DestinationsSection({
  onEnquireCircuit,
}: DestinationsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<DestinationCategory>('all');
  const [selectedCircuit, setSelectedCircuit] =
    useState<DestinationCircuit | null>(null);

  useEffect(() => {
    if (!selectedCircuit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCircuit(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCircuit]);

  const filteredDestinations =
    activeCategory === 'all'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.category === activeCategory);

  const shivalayaFeature = DESTINATIONS.find(
    (d) => d.id === 'sacred-108-shivalaya',
  );

  const handlePlanCircuit = (circuit: DestinationCircuit) => {
    setSelectedCircuit(null);
    onEnquireCircuit(circuit.enquiryType, circuit.title);
  };

  return (
    <section
      id="destinations"
      className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C81E5A]">
              Curated Destinations &amp; Circuits
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
              From Kerala Backwaters to Sacred Shivalayas &amp; Global Horizons
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#565D58]">
            Filter by region or spiritual tradition. Select any circuit to
            preview full highlights, elder-care notes, and private transit
            options.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Destination categories"
          className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-[#E4E0D8] bg-[#F2EFE9] p-1.5"
        >
          {DESTINATION_CATEGORIES.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] sm:text-sm ${
                  isActive
                    ? 'bg-white text-[#171B18] shadow-sm'
                    : 'text-[#565D58] hover:bg-white/60 hover:text-[#171B18]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Highlight Spotlight for 108 Shivalaya when viewing All or Sacred India */}
        {(activeCategory === 'all' || activeCategory === 'sacred-india') &&
          shivalayaFeature && (
            <div className="mt-8 overflow-hidden rounded-xl border border-[#E4E0D8] bg-white">
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="relative min-h-[240px] bg-[#072920] lg:col-span-5 lg:h-full">
                  {shivalayaFeature.image && (
                    <img
                      src={shivalayaFeature.image}
                      alt="Sacred South Indian stone temple glowing with brass oil lamps"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-medium text-[#F5C2D3]">
                      Signature Pilgrimage <span aria-hidden="true">·</span>{' '}
                      Kerala, Kanyakumari &amp; Gokarna
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold">
                      108 Shivalaya Journey
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#C81E5A]">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Vedic Rituals <span aria-hidden="true">·</span> Senior-Friendly AC Transit
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#171B18]">
                      Sacred Shivalaya Circuits Tailored with Devotion
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#565D58]">
                      Personalized temple yatras encompassing Vadakkunnathan
                      (Thrissur), Vaikom Mahadeva, Ettumanoor Mahadeva,
                      Kottiyoor Mahadeva, Thiruvanchikulam Mahadeva,
                      Sthanumalayan Temple (Suchindram, Kanyakumari), and
                      Mahabaleshwar Temple (Gokarna) — planned around Nirmalya
                      and Abhishekam timings.
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#171B18] sm:grid-cols-2">
                      {shivalayaFeature.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E5A]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E4E0D8] pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedCircuit(shivalayaFeature)}
                      className="inline-flex min-h-[42px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C81E5A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A01446] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A]"
                    >
                      <span>View 108 Shivalaya Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePlanCircuit(shivalayaFeature)}
                      className="inline-flex min-h-[42px] whitespace-nowrap shrink-0 items-center justify-center rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-2.5 text-sm font-medium text-[#171B18] transition-colors hover:bg-[#F2EFE9]"
                    >
                      Plan This Pilgrimage
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Destinations & Circuits Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((circuit) => (
            <article
              key={circuit.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4E0D8] bg-white transition-colors duration-150 hover:border-[#0B3B2E]/45"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9]">
                  <img
                    src={circuit.image}
                    alt={`${circuit.title} — ${circuit.regionTag}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="relative z-10 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Zero-Broken-Image fallback layer beneath image */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F2EFE9] to-[#E4E0D8] p-6 text-center">
                    <MotifArtwork motif={circuit.motif} />
                    <span className="text-xs font-medium text-[#565D58]">
                      {circuit.categoryLabel}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
                  />
                </div>

                <div className="p-6">
                  {/* Quiet Unboxed Metadata (Zero-Pill Discipline) */}
                  <p className="text-xs font-medium text-[#565D58]">
                    <span>{circuit.categoryLabel}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{circuit.regionTag}</span>
                  </p>

                  <h3 className="mt-2 font-display text-xl font-semibold text-[#171B18]">
                    {circuit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#565D58]">
                    {circuit.subtitle}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E4E0D8] pt-4 text-xs leading-relaxed text-[#171B18]">
                    {circuit.highlights.slice(0, 3).map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0B3B2E]"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#E4E0D8] bg-[#FAF9F6]/60 px-6 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedCircuit(circuit)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#0B3B2E] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] rounded-sm"
                >
                  <span>Preview Circuit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handlePlanCircuit(circuit)}
                  className="inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center rounded-md bg-white px-3.5 py-1.5 text-xs font-medium text-[#171B18] border border-[#E4E0D8] transition-colors hover:border-[#C81E5A] hover:text-[#C81E5A]"
                >
                  Enquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Circuit Detail Modal */}
      {selectedCircuit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="circuit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCircuit(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E4E0D8] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedCircuit.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#072920]">
                <img
                  src={selectedCircuit.image}
                  alt={selectedCircuit.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-medium text-white/85">
                    {selectedCircuit.categoryLabel} <span aria-hidden="true">·</span>{' '}
                    {selectedCircuit.regionTag}
                  </p>
                  <h3
                    id="circuit-modal-title"
                    className="mt-1 font-display text-2xl font-semibold sm:text-3xl"
                  >
                    {selectedCircuit.title}
                  </h3>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedCircuit(null)}
              aria-label="Close circuit preview"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white/95 text-[#171B18] transition-colors hover:bg-[#F2EFE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8">
              {!selectedCircuit.image && (
                <div className="mb-5 pr-10">
                  <p className="text-xs font-medium text-[#565D58]">
                    {selectedCircuit.categoryLabel} <span aria-hidden="true">·</span>{' '}
                    {selectedCircuit.regionTag}
                  </p>
                  <h3
                    id="circuit-modal-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#171B18] sm:text-3xl"
                  >
                    {selectedCircuit.title}
                  </h3>
                </div>
              )}

              <p className="text-base leading-relaxed text-[#565D58]">
                {selectedCircuit.subtitle}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[#171B18]">
                  Key Places &amp; Experiences
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#171B18]">
                  {selectedCircuit.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E5A]"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-4">
                <p className="text-xs font-semibold text-[#0B3B2E]">
                  Saram Trails Respect &amp; Care Standard
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#565D58]">
                  {selectedCircuit.careNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E4E0D8] pt-6">
                <button
                  type="button"
                  onClick={() => handlePlanCircuit(selectedCircuit)}
                  className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C81E5A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A01446]"
                >
                  <span>Enquire About This Circuit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={`${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
                    `Namaste Saram Trails, I would like to enquire about: ${selectedCircuit.title} (${selectedCircuit.regionTag}).`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0B3B2E] bg-white px-5 py-2.5 text-sm font-medium text-[#0B3B2E] transition-colors hover:bg-[#0B3B2E] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
