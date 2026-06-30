import { brands } from "../data/homeData.js";

export default function Brands() {
  return (
    <section className="py-16">
      <div className="section-shell">
        <div className="rounded-[2rem] border border-white bg-white p-6 shadow-sm">
          <p className="text-center text-sm font-black uppercase tracking-[0.22em] text-neutral-400">Featured food partners</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <div key={brand} className="grid min-h-20 place-items-center rounded-3xl bg-[#fff7ec] px-4 text-center text-sm font-black text-neutral-700">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
