import { ArrowRight, MapPin, Play, Star } from "lucide-react";
import { heroHighlights, stats } from "../data/homeData.js";

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-tomato/10 blur-3xl" />
      <div className="absolute right-0 top-28 h-80 w-80 rounded-full bg-mint/10 blur-3xl" />

      <div className="section-shell grid min-h-[760px] items-center gap-12 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-tomato/20 bg-white px-4 py-2 text-sm font-bold text-tomato shadow-sm">
            <Star size={16} fill="currentColor" />
            Premium restaurant discovery and delivery
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Taste the city in full color.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl">
            Discover chef-loved restaurants, order beautiful meals, and track premium delivery from one vibrant food platform.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-tomato px-7 text-base font-extrabold text-white shadow-glow transition hover:-translate-y-1">
              Start ordering <ArrowRight size={19} />
            </button>
            <button className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-neutral-200 bg-white px-6 text-base font-extrabold text-ink shadow-sm transition hover:-translate-y-1">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-saffron text-ink">
                <Play size={15} fill="currentColor" />
              </span>
              Watch preview
            </button>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[2rem] border border-white bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-black text-ink">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative mx-auto max-w-xl">
            <div className="absolute -left-5 top-16 z-20 rounded-3xl bg-white p-4 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint/15 text-mint">
                  <MapPin size={22} />
                </span>
                <div>
                  <p className="text-sm font-black">Live in downtown</p>
                  <p className="text-xs font-semibold text-neutral-500">247 places near you</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.5rem] bg-ink shadow-soft">
              <img
                className="h-[520px] w-full object-cover opacity-95"
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
                alt="Premium table of colorful restaurant dishes"
              />
            </div>

            <div className="absolute -bottom-5 right-0 z-20 w-[92%] rounded-[2rem] bg-white p-4 shadow-soft sm:w-96">
              <div className="flex gap-4">
                <img
                  className="h-20 w-20 rounded-3xl object-cover"
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
                  alt="Pizza dish"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="truncate text-lg font-black">Margherita Luxe</h3>
                    <span className="rounded-full bg-saffron px-2.5 py-1 text-xs font-black">4.9</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-neutral-500">Arrives in 19 minutes</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100">
                    <div className="h-full w-3/4 rounded-full bg-tomato" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell grid gap-4 pb-12 lg:grid-cols-3">
        {heroHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-[2rem] border border-white bg-white/75 p-5 shadow-sm">
              <Icon className="text-tomato" size={24} />
              <h3 className="mt-4 text-lg font-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
