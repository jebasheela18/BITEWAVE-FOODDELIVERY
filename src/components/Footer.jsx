import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { footerLinks, footerSocial } from "../data/homeData.js";

export default function Footer() {
  return (
    <footer className="bg-ink py-14 text-white">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink">
                <Sparkles size={23} />
              </span>
              <div>
                <h2 className="text-2xl font-black">Paint</h2>
                <p className="text-sm font-semibold text-white/55">Premium food delivery and discovery</p>
              </div>
            </div>
            <p className="mt-6 max-w-lg leading-7 text-white/65">
              A modern restaurant marketplace for discovering standout meals, ordering fast delivery, and turning every night into a tasting tour.
            </p>
            <div className="mt-6 flex gap-3">
              {footerSocial.map((Icon, index) => (
                <button key={index} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-tomato">
                  <Icon size={19} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="font-black">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition hover:text-white">
                        {item.label} <ArrowUpRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm font-semibold text-white/45 sm:flex-row">
          <p>© 2026 Paint Food Studio. All rights reserved.</p>
          <p>Made for premium delivery experiences.</p>
        </div>
      </div>
    </footer>
  );
}
