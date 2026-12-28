import Link from "next/link";
import { notFound } from "next/navigation";
import { PetVisual } from "@/components/pets/PetVisual";
import { PetCard } from "@/components/pets/PetCard";
import { getAllPets, getPetBySlug, getRelatedPets, toSummary } from "@/data/pets";

// Build every pet page at build time (fast + SEO friendly).
export function generateStaticParams() {
  return getAllPets().map((pet) => ({ slug: pet.slug }));
}

// Unique title/description per pet for Google and social sharing.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pet = getPetBySlug(slug);
  if (!pet) return {};

  return {
    title: `${pet.name}: Behavior, Care & Dangers`,
    description: pet.summary,
    alternates: { canonical: `/animals/${pet.slug}` },
    openGraph: {
      title: `${pet.name} | AniCare`,
      description: pet.summary,
      images: pet.image ? [pet.image] : undefined,
    },
  };
}

function Section({ title, icon, children, accent = "indigo" }) {
  const accents = {
    indigo: "border-indigo-400/20",
    red: "border-red-400/30 bg-red-500/5",
    amber: "border-amber-400/30 bg-amber-500/5",
    emerald: "border-emerald-400/20",
  };
  return (
    <section className={`rounded-2xl border bg-white/[0.03] p-6 sm:p-8 ${accents[accent]}`}>
      <h2 className="flex items-center gap-3 text-xl font-bold text-white sm:text-2xl">
        <span aria-hidden="true">{icon}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ items, dot = "bg-indigo-400" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-slate-300">
          <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
          <span className="leading-7">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function PetDetailPage({ params }) {
  const { slug } = await params;
  const pet = getPetBySlug(slug);
  if (!pet) notFound();

  const related = getRelatedPets(pet).map(toSummary);

  const quickFacts = [
    ["Lifespan", pet.facts.lifespan],
    ["Size", pet.facts.size],
    ["Activity", pet.facts.activity],
    ["Care level", pet.facts.difficulty],
    ["Temperament", pet.facts.temperament],
    ["Diet", pet.facts.diet],
  ];

  return (
    <main className="min-h-screen bg-slate-950 pb-24 pt-24 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/animals" className="transition hover:text-indigo-400">
            ← All animals
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-300">{pet.name}</span>
        </nav>

        {/* Hero */}
        <header className="mt-6 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-indigo-500/10 sm:h-96">
            <PetVisual pet={pet} sizes="(max-width: 1024px) 100vw, 50vw" priority />
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                {pet.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                {pet.tag}
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {pet.name}
              </span>
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-400">{pet.summary}</p>
          </div>
        </header>

        {/* Quick facts */}
        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickFacts.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <dt className="text-xs font-semibold uppercase tracking-widest text-indigo-300">{label}</dt>
              <dd className="mt-2 text-slate-200">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Content sections */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Section title="Hobbies & favourite activities" icon="🎾">
            <BulletList items={pet.hobbies} />
          </Section>

          <Section title="Daily care tips" icon="💚" accent="emerald">
            <BulletList items={pet.care} dot="bg-emerald-400" />
          </Section>

          <Section title="Dangers & health risks" icon="⚠️" accent="red">
            <BulletList items={pet.dangers} dot="bg-red-400" />
          </Section>

          <Section title="Foods & things to avoid" icon="🚫" accent="amber">
            <ul className="flex flex-wrap gap-2">
              {pet.toxicFoods.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-amber-400/20 bg-amber-500/10 px-3 py-1.5 text-sm text-amber-100"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Body language */}
        <div className="mt-6">
          <Section title="Understanding emotions & body language" icon="💬">
            <div className="grid gap-4 sm:grid-cols-2">
              {pet.moods.map(([signal, meaning]) => (
                <div key={signal} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="font-semibold text-indigo-300">{signal}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{meaning}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Fun fact */}
        <div className="mt-6 rounded-2xl border border-indigo-400/10 bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-6 text-center sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-300">Did you know?</p>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-8 text-slate-200">{pet.funFact}</p>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-slate-500">
          This page is general educational information and is not veterinary advice. If your animal
          seems unwell or you suspect poisoning, contact a qualified veterinarian immediately.
        </p>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold">More in {pet.category}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PetCard key={p.slug} pet={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
