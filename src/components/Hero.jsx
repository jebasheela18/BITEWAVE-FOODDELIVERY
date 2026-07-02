import { ArrowRight, MapPin, Play, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { heroHighlights, stats } from "../data/homeData.js";

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 overflow-hidden">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-tomato/10 blur-3xl animate-float" />
      <div className="absolute right-0 top-28 h-80 w-80 rounded-full bg-mint/10 blur-3xl animate-float [animation-delay:2s]" />

      <div className="section-shell grid min-h-[760px] items-center gap-12 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
        <div className="relative z-10 animate-slide-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-tomato/20 bg-white px-4 py-2 text-sm font-bold text-tomato shadow-sm dark:bg-neutral-900 dark:border-tomato/30 dark:text-tomato">
            <Star size={16} fill="currentColor" className="animate-spin-slow" />
            Premium restaurant discovery and delivery
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl dark:text-white">
            Taste the city in <span className="text-tomato animate-pulse-glow">full color.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl dark:text-neutral-300">
            Discover chef-loved restaurants, order beautiful meals, and track premium delivery from one vibrant food platform.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/restaurants"
              id="hero-start-ordering-btn"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-tomato px-7 text-base font-extrabold text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-105"
            >
              Start ordering <ArrowRight size={19} />
            </Link>
            <button
              id="hero-watch-preview-btn"
              className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-neutral-200 bg-white px-6 text-base font-extrabold text-ink shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-105 dark:bg-neutral-900 dark:border-neutral-700 dark:text-white"
              onClick={() => document.getElementById('cuisines')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-saffron text-ink">
                <Play size={15} fill="currentColor" />
              </span>
              Explore cuisines
            </button>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="rounded-[2rem] border border-white bg-white/80 p-4 shadow-sm transition hover:scale-105 dark:bg-neutral-900 dark:border-neutral-800"
              >
                <p className="text-2xl font-black text-ink dark:text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 animate-scale-in [animation-delay:150ms]">
          <div className="relative mx-auto max-w-xl">
            {/* Floating Live Badge */}
            <div className="absolute -left-5 top-16 z-20 rounded-3xl bg-white p-4 shadow-soft animate-float dark:bg-neutral-900">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint/15 text-mint">
                  <MapPin size={22} className="animate-pulse" />
                </span>
                <div>
                  <p className="text-sm font-black dark:text-white">Live in downtown</p>
                  <p className="text-xs font-semibold text-neutral-500">247 places near you</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.5rem] bg-ink shadow-soft group">
              <img
                className="h-[520px] w-full object-cover opacity-95 transition duration-700 group-hover:scale-105"
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
                alt="Premium table of colorful restaurant dishes"
              />
            </div>

            {/* Floating Order Status Card */}
            <div className="absolute -bottom-5 right-0 z-20 w-[92%] rounded-[2rem] bg-white p-4 shadow-soft sm:w-96 animate-float [animation-delay:2s] dark:bg-neutral-900">
              <div className="flex gap-4">
                <img
                  className="h-20 w-20 rounded-3xl object-cover animate-spin-slow"
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"
                  alt="Pizza dish"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="truncate text-lg font-black dark:text-white">Margherita Luxe</h3>
                    <span className="rounded-full bg-saffron px-2.5 py-1 text-xs font-black">4.9</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-neutral-500">Arrives in 19 minutes</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                    <div className="h-full w-3/4 rounded-full bg-tomato animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell grid gap-4 pb-12 lg:grid-cols-3">
        {heroHighlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              style={{ animationDelay: `${index * 150}ms` }}
              className="rounded-[2rem] border border-white bg-white/75 p-5 shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-soft dark:bg-neutral-900 dark:border-neutral-800 animate-slide-up"
            >
              <Icon className="text-tomato" size={24} />
              <h3 className="mt-4 text-lg font-black dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
