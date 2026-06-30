import { Bike, ChefHat, ShieldCheck, Sparkles } from "lucide-react";

const pillars = [
  { icon: ChefHat, title: "Chef-led curation", text: "Menus are reviewed around taste, packaging, freshness, and reliability." },
  { icon: Bike, title: "Smart delivery", text: "Priority routing, ETA transparency, and premium handoff experiences." },
  { icon: ShieldCheck, title: "Trust first", text: "Verified restaurants, accessible flows, and clear pricing from cart to checkout." },
];

export default function AboutPage() {
  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-mint">About Paint</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl dark:text-white">A premium food discovery platform for people who eat with curiosity.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            Paint blends restaurant discovery, delivery, offers, order tracking, wishlists, and admin operations into a polished portfolio-grade app.
          </p>
        </div>
        <div className="rounded-[2.5rem] bg-gradient-to-br from-tomato to-saffron p-8 text-white shadow-soft">
          <Sparkles size={42} />
          <p className="mt-16 text-5xl font-black">18k+</p>
          <p className="mt-2 font-bold text-white/80">curated food experiences</p>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article key={pillar.title} className="rounded-[2rem] bg-white p-6 shadow-sm dark:bg-neutral-900">
              <Icon className="text-tomato" />
              <h2 className="mt-5 text-xl font-black dark:text-white">{pillar.title}</h2>
              <p className="mt-2 text-neutral-500">{pillar.text}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
