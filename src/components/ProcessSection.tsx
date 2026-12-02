import {JOURNEY_STEPS, TRAVEL_YOUR_WAY} from '../data/saramData';

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[#E4E0D8] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Part A: Travel Your Way */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C81E5A]">Travel Your Way</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
            Every Journey Adapts to Who Is Traveling
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#565D58]">
            Whether you are traveling with elderly parents, planning a
            multi-family reunion, or embarking on a sacred yatra, our
            arrangements match your exact comfort needs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRAVEL_YOUR_WAY.map((mode) => (
            <div
              key={mode.title}
              className="flex flex-col justify-between rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#C81E5A]">
                    {mode.index}
                  </span>
                  <span className="text-xs font-medium text-[#0B3B2E]">
                    {mode.tagline}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#171B18]">
                  {mode.title}
                </h3>
                <ul className="mt-5 space-y-3 border-t border-[#E4E0D8] pt-5 text-sm leading-relaxed text-[#565D58]">
                  {mode.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B3B2E]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Part B: Your Journey in 4 Simple Steps */}
        <div className="mt-16 border-t border-[#E4E0D8] pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#0B3B2E]">
                How It Works
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#171B18] sm:text-3xl">
                Your Journey in 4 Simple Steps
              </h3>
            </div>
            <p className="text-sm text-[#565D58]">
              Clear communication from your first message to your safe return.
            </p>
          </div>

          <ol className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <li
                key={step.index}
                className="rounded-xl border border-[#E4E0D8] bg-white p-6"
              >
                <span className="font-mono text-sm font-medium tabular-nums text-[#C81E5A]">
                  {step.index}
                </span>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#171B18]">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#565D58]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
