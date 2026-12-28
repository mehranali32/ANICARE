import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";

export const metadata = {
  title: "Services",
  description:
    "Animal guides, body-language help, safety and toxic-food information, daily care routines and a free pet data API.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: "📚",
    title: "Animal Guides",
    text: "In-depth guides for 24+ animals covering lifespan, diet, size, temperament and care level.",
    href: "/animals",
  },
  {
    icon: "💬",
    title: "Body-Language Decoder",
    text: "Learn what a wagging tail, flattened ears or fluffed feathers actually mean for each animal.",
    href: "/animals",
  },
  {
    icon: "⚠️",
    title: "Safety & Toxic Foods",
    text: "Know the health risks and the foods or plants each animal must never eat.",
    href: "/animals",
  },
  {
    icon: "💚",
    title: "Daily Care Routines",
    text: "Simple, practical care tips you can follow every day to keep your animal healthy.",
    href: "/animals",
  },
  {
    icon: "🔌",
    title: "Open Pet Data API",
    text: "Read-only JSON endpoints with all of our pet data, free to use in your own projects.",
    href: "#api",
  },
  {
    icon: "🩺",
    title: "Ask an Expert",
    text: "Direct questions to animal-care specialists.",
    badge: "Coming soon",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950 pb-24 text-white">
      <PageHero badge="Services" title="What" highlight="AniCare Offers">
        Everything you need to understand your animals, in one simple place.
      </PageHero>

      <section className="px-5 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const body = (
              <>
                <div className="mb-5 text-4xl" aria-hidden="true">{s.icon}</div>
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  {s.title}
                  {s.badge && (
                    <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-semibold text-purple-300">
                      {s.badge}
                    </span>
                  )}
                </h2>
                <p className="mt-3 leading-7 text-slate-400">{s.text}</p>
              </>
            );
            const base =
              "block rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300";
            return s.href ? (
              <Link key={s.title} href={s.href} className={`${base} hover:-translate-y-2 hover:border-indigo-400/30`}>
                {body}
              </Link>
            ) : (
              <div key={s.title} className={`${base} opacity-70`}>{body}</div>
            );
          })}
        </div>
      </section>

      {/* API docs */}
      <section id="api" className="mt-20 scroll-mt-24 px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-indigo-400/20 bg-linear-to-br from-indigo-600/20 via-purple-600/10 to-transparent p-8 sm:p-12">
          <h2 className="text-3xl font-bold">Pet Data API</h2>
          <p className="mt-3 text-slate-400">Free, read-only JSON. No key needed.</p>

          <div className="mt-6 space-y-4 font-mono text-sm">
            <div className="rounded-xl bg-black/40 p-4">
              <p className="text-slate-500">{"// List and search"}</p>
              <p className="text-indigo-300">GET /api/pets?q=cat&amp;category=Mammals&amp;page=1&amp;limit=12</p>
            </div>
            <div className="rounded-xl bg-black/40 p-4">
              <p className="text-slate-500">{"// Full details for one pet"}</p>
              <p className="text-indigo-300">GET /api/pets/cats</p>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Filters: <code>q</code>, <code>category</code>, <code>difficulty</code>, <code>page</code>,{" "}
            <code>limit</code> (max 50).
          </p>

          <Link
            href="/api/pets?limit=5"
            className="mt-6 inline-flex rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-1"
          >
            Try it live →
          </Link>
        </div>
      </section>
    </main>
  );
}
