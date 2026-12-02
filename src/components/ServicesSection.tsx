import {ArrowUpRight} from 'lucide-react';
import {TRAVEL_SERVICES, WHY_CHOOSE_US} from '../data/saramData';

interface ServicesSectionProps {
  onSelectService: (enquiryType: string, destinationHint: string) => void;
}

export default function ServicesSection({onSelectService}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white">
      {/* Part A: 10 Core Travel Services */}
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C81E5A]">What We Offer</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
              Ten Essential Travel Services Under One Trusted Roof
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#565D58]">
            Select any service below to begin planning a tailored itinerary with
            our Kochi travel desk.
          </p>
        </div>

        {/* Asymmetric Editorial Bento / Grid for all 10 services */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {TRAVEL_SERVICES.map((service) => {
            const spanClass = service.featured
              ? 'lg:col-span-6'
              : 'lg:col-span-4';

            return (
              <div
                key={service.index}
                className={`${spanClass} group flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-6 transition-colors duration-150 hover:border-[#0B3B2E]/40 hover:bg-white`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#C81E5A]">
                      {service.index}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService(service.enquiryType, service.title)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#0B3B2E] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] rounded-sm"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#171B18]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#0B3B2E]">
                    {service.summary}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#565D58]">
                    {service.details}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part B: Why Choose Us (6 Highlights) on Deep Kerala Forest Green Band */}
      <div className="bg-[#0B3B2E] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#F5C2D3]">
                Why Choose Saram Trails
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
                Crafted for Comfort, Reverence, and Complete Reliability
              </h3>
            </div>
            <p className="max-w-sm text-sm text-white/80">
              Six commitments honored across every car, houseboat, temple route,
              and international departure.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/15 bg-white/[0.04] p-6"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[#F5C2D3]">
                  {item.index}
                </span>
                <h4 className="mt-2 font-display text-xl font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
