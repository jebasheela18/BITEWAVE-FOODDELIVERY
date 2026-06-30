import { Quote, Star } from "lucide-react";
import { reviews } from "../data/homeData.js";

export default function Reviews() {
  return (
    <section id="reviews" className="py-16">
      <div className="section-shell">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-berry">Loved by food people</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Reviews with real appetite</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="rounded-[2rem] bg-white p-6 shadow-sm">
              <Quote className="text-tomato" size={30} />
              <div className="mt-5 flex gap-1 text-saffron">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 leading-7 text-neutral-600">{review.text}</p>
              <div className="mt-7 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-tomato to-berry text-sm font-black text-white">
                  {review.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-black">{review.name}</h3>
                  <p className="text-sm font-semibold text-neutral-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
