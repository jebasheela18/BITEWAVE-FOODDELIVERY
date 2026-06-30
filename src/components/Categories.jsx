import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/homeData.js";

export default function Categories() {
  return (
    <section id="cuisines" className="py-16">
      <div className="section-shell">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-mint">Explore cravings</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Color-coded cuisine lanes</h2>
          </div>
          <button className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-3 text-sm font-black shadow-sm">
            View all <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <article
                key={category.name}
                className="group rounded-[2rem] border border-white bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
              >
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${category.color}`}>
                  <Icon size={26} />
                </span>
                <div className="mt-7 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-black">{category.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-neutral-500">{category.count}</p>
                  </div>
                  <ArrowUpRight className="text-neutral-300 transition group-hover:text-tomato" size={21} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
