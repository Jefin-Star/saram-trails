import {BRAND_LOGO_URL, IMAGES, SARAM_PILLARS} from '../data/saramData';

export default function EthosSection() {
  return (
    <section
      id="ethos"
      className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Intro */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#C81E5A]">
                Who We Are &amp; Our Ethos
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
                Professionally Managed Travel Rooted in Kochi Hospitality
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#565D58]">
                Tailored chauffeur-driven journeys and serene hospitality designed
                around your pace. Departing from Kochi, we craft personalized
                journeys across God&rsquo;s Own Country, South India, revered
                pilgrimage routes, and curated global destinations for families
              </p>

              {/* Core Philosophy Block — Clean surface & hairline border (no thick left bar) */}
              <blockquote className="mt-7 rounded-xl border border-[#E4E0D8] bg-white p-6">
                <p className="font-display text-lg leading-relaxed text-[#171B18] sm:text-xl">
                  &ldquo;We believe that travel is more than merely reaching a
                  destination. It is the peace of mind throughout the road, the
                  reverence in sacred sanctums, and the comfort of your
                  family.&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium text-[#565D58]">
                  Saram Trails Philosophy <span aria-hidden="true">·</span>{' '}
                  Kochi, Kerala
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Brand Emblem + Heritage Retreat Visual */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex items-center justify-center rounded-xl border border-[#E4E0D8] bg-white p-6">
              <img
                src={BRAND_LOGO_URL}
                alt="Saram Trails — Explore, Experience, Evolve lotus emblem"
                referrerPolicy="no-referrer"
                className="h-36 w-auto object-contain sm:h-40"
              />
            </div>

            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#E4E0D8] bg-[#F2EFE9] min-h-[220px]">
              <img
                src={IMAGES.ayurveda}
                alt="Traditional Kerala nalukettu wooden courtyard wellness sanctuary"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-medium text-white/80">
                  Kochi Coordination Desk
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Thoughtful pacing for elders, children &amp; business guests
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* The Saram Trails Promise (4 Core Pillars) */}
        <div className="mt-14 border-t border-[#E4E0D8] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#0B3B2E]">
                The Saram Trails Promise
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#171B18]">
                Four Pillars Guiding Every Kilometer
              </h3>
            </div>
            <p className="text-sm text-[#565D58]">
              Listening first, planning patiently, supporting around the clock.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E4E0D8]">
            {SARAM_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`${idx > 0 ? 'lg:pl-7' : ''} ${
                  idx < SARAM_PILLARS.length - 1 ? 'lg:pr-7' : ''
                }`}
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[#C81E5A]">
                  {pillar.index}
                </span>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#171B18]">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#565D58]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
