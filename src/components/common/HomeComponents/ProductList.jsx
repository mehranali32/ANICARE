import Link from "next/link";
import { PetCard } from "@/components/pets/PetCard";
import { getAllPets, toSummary } from "@/data/pets";

// Show the first 8 pets on the home page; the rest live on /animals.
const FEATURED_COUNT = 8;

export const ProductList = () => {
  const all = getAllPets();
  const featured = all.slice(0, FEATURED_COUNT).map(toSummary);

  return (
    <section className="w-full bg-slate-950 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      {/* Heading */}
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <span className="inline-block rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Pet Care
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
          Take Care of Your{" "}
          <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Pets
          </span>
        </h2>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-linear-to-r from-indigo-500 to-purple-500" />

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Explore helpful information about your favorite animals and learn how to understand their
          behavior, emotions, and needs.
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((pet) => (
          <PetCard key={pet.slug} pet={pet} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/animals"
          className="inline-flex rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-white/20"
        >
          View all {all.length} animals →
        </Link>
      </div>
    </section>
  );
};
