import { BadgePercent, Clock, Gift, Zap } from "lucide-react";
import { mockOffers } from "../data/mockData.js";

const offerTypes = [
  { title: "Festival Offers", text: "Up to 40% off premium restaurants", icon: Gift, gradient: "from-tomato to-saffron" },
  { title: "Buy 1 Get 1", text: "Limited dishes refreshed every evening", icon: BadgePercent, gradient: "from-berry to-pink-500" },
  { title: "Flash Sales", text: "Countdown deals for fast delivery", icon: Zap, gradient: "from-mint to-cyan-400" },
];

export default function OffersPage() {
  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      <div className="rounded-[2.5rem] bg-ink p-8 text-white shadow-soft sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-saffron">Best offers</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">Coupons, cashback, combo deals and free delivery.</h1>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {offerTypes.map((offer) => {
          const Icon = offer.icon;
          return (
            <article key={offer.title} className={`rounded-[2rem] bg-gradient-to-br ${offer.gradient} p-6 text-white shadow-soft`}>
              <Icon size={32} />
              <h2 className="mt-8 text-2xl font-black">{offer.title}</h2>
              <p className="mt-2 text-white/80">{offer.text}</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-black">
                <Clock size={16} /> Ends in 02:18:44
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {mockOffers.map((offer) => (
          <article key={offer.id} className="rounded-[2rem] border border-dashed border-tomato/40 bg-white p-6 shadow-sm dark:bg-neutral-900">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-tomato">{offer.code}</p>
            <h2 className="mt-3 text-xl font-black dark:text-white">{offer.description}</h2>
            <p className="mt-2 text-sm font-semibold text-neutral-500">Valid until {offer.expires}</p>
            <button className="mt-6 rounded-full bg-tomato px-5 py-3 text-sm font-black text-white shadow-glow">Apply coupon</button>
          </article>
        ))}
      </div>
    </div>
  );
}
