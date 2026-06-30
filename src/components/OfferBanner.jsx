import { ArrowRight, BadgePercent } from "lucide-react";

export default function OfferBanner() {
  return (
    <section id="deals" className="py-16">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-ink px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_center,#ffb703_0,#ff4d3d_32%,transparent_58%)] opacity-70" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-black">
                <BadgePercent size={18} /> Weekend tasting pass
              </div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Get 30% off your first premium table-to-door order.</h2>
              <p className="mt-4 text-base leading-7 text-white/75">
                Use code PAINT30 on curated restaurants, chef specials, and late-night favorites.
              </p>
            </div>
            <button className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-white px-7 text-base font-black text-ink transition hover:-translate-y-1">
              Claim offer <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
