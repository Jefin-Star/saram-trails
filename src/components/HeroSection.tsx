import {useEffect, useState} from 'react';
import {ArrowRight, Compass, MessageCircle} from 'lucide-react';
import {CONTACT_INFO, HERO_SLIDES} from '../data/saramData';

interface HeroSectionProps {
  onPlanJourneyClick: () => void;
  onExploreDestinationsClick: () => void;
}

export default function HeroSection({
  onPlanJourneyClick,
  onExploreDestinationsClick,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#072920] text-white"
    >
      {/* Background High-Resolution Slider */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        {/* Measured Contrast Scrim (>= 4.5:1 text legibility) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/35"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto flex min-h-[600px] max-w-[1200px] flex-col justify-between px-4 py-14 sm:px-6 lg:min-h-[680px] lg:px-8 lg:py-20">
        <div className="max-w-3xl pt-4 lg:pt-8">
          <p className="text-sm font-medium tracking-wide text-white/85">
            Saram Trails <span aria-hidden="true">·</span> Kochi, Kerala, India
          </p>

          <h1
            className="mt-4 font-display font-semibold tracking-tight text-white [text-wrap:balance]"
            style={{fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)', lineHeight: 1.08}}
          >
            Travel Designed with Respect &amp; Care
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Personalized chauffeur-driven journeys and calm hospitality across
            God&rsquo;s Own Country, South India, pan-India pilgrimage circuits,
            and chosen global horizons — crafted from Kochi for families,
            senior citizens, and discerning travelers.
          </p>

          {/* Action Row: Single Dominant Primary CTA + Secondary Explore + Direct WhatsApp */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onPlanJourneyClick}
              className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C81E5A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A01446] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#072920]"
            >
              <span>Plan Your Journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreDestinationsClick}
              className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg border border-white/40 bg-black/30 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:border-white/75 hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Explore Destinations</span>
            </button>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#0B3B2E]/85 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#0B3B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Slider Controls & Current Scene Caption */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/20 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-white/75">
              {currentSlide.region}
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              {currentSlide.caption}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Hero showcase scenes"
            className="flex flex-wrap items-center gap-2"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isSelected
                      ? 'bg-white text-[#171B18]'
                      : 'bg-black/35 text-white/85 hover:bg-black/55 hover:text-white'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
