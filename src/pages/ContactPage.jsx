import { Mail, MapPin, Phone } from "lucide-react";
import Input from "../components/ui/Input.jsx";

export default function ContactPage() {
  return (
    <div className="section-shell animate-page-in py-16 pt-32">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-tomato">Contact</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl dark:text-white">Need help with an order or restaurant partnership?</h1>
          <div className="mt-8 space-y-4">
            {[
              { icon: Phone, text: "+91 98765 43210" },
              { icon: Mail, text: "hello@paintfood.com" },
              { icon: MapPin, text: "Chennai, Tamil Nadu" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-neutral-900">
                  <Icon className="text-tomato" />
                  <span className="font-bold dark:text-white">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
        <form className="rounded-[2rem] bg-white p-6 shadow-soft dark:bg-neutral-900">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" placeholder="Your name" />
            <Input label="Email" placeholder="you@example.com" type="email" />
          </div>
          <div className="mt-4">
            <Input label="Subject" placeholder="Order support, partnership, feedback" />
          </div>
          <label className="mt-4 block">
            <span className="text-sm font-bold text-neutral-700 dark:text-neutral-200">Message</span>
            <textarea className="mt-2 min-h-36 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-tomato dark:border-neutral-700 dark:bg-neutral-950 dark:text-white" placeholder="Tell us how we can help" />
          </label>
          <button type="button" className="mt-6 rounded-full bg-tomato px-7 py-3 text-sm font-black text-white shadow-glow">Send message</button>
        </form>
      </div>
    </div>
  );
}
