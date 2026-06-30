import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { fullCategories } from "../data/homeData.js";

const gradients = [
  "from-[#FF6B35] to-[#FF3B30]",
  "from-[#FFC107] to-[#FF6B35]",
  "from-[#22C55E] to-[#06B6D4]",
  "from-[#9B2CFF] to-[#FF3B30]",
];

export default function CategoriesPage() {
  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      <div className="rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-red-500 to-yellow-400 p-8 text-white shadow-soft sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-white/80">Cuisine directory</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">Every craving has a colorful lane.</h1>
        <div className="mt-7 flex max-w-xl items-center gap-3 rounded-full bg-white/20 px-5 py-4 backdrop-blur-xl">
          <Search size={20} />
          <span className="text-sm font-bold text-white/90">Search pizza, biryani, coffee, desserts and more</span>
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {fullCategories.map((category, index) => (
          <Link
            key={category}
            to={`/restaurants?q=${encodeURIComponent(category)}`}
            className="group overflow-hidden rounded-[2rem] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:bg-neutral-900"
          >
            <div className={`h-32 rounded-[1.5rem] bg-gradient-to-br ${gradients[index % gradients.length]} p-4 text-white`}>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-black uppercase tracking-wide">Open restaurants</span>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black dark:text-white">{category}</h2>
                <p className="mt-1 text-sm font-semibold text-neutral-500">Curated kitchens near you</p>
              </div>
              <ArrowRight className="text-tomato transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
