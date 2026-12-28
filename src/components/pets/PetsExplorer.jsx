"use client";

import { useState } from "react";
import { PetCard } from "./PetCard";
import { matchesSearch } from "@/lib/search";

/**
 * Search box + category chips + results grid.
 * Receives the (small) summary list from the server page and filters in the browser.
 */
export function PetsExplorer({ pets, categories }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = pets.filter((pet) => {
    const matchesCategory = category === "All" || pet.category === category;
    const matchesQuery = matchesSearch(`${pet.name} ${pet.category} ${pet.summary}`, query);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mx-auto max-w-2xl">
        <label htmlFor="pet-search" className="sr-only">
          Search animals
        </label>
        <input
          id="pet-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search animals, e.g. cat, bird, reptile..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-white placeholder-slate-500 outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/30"
        />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
        {["All", ...categories].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              category === name
                ? "border-transparent bg-linear-to-r from-indigo-500 to-purple-600 text-white"
                : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-slate-500" aria-live="polite">
        Showing {filtered.length} of {pets.length} animals
      </p>

      {filtered.length > 0 ? (
        <div className="mx-auto mt-6 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((pet) => (
            <PetCard key={pet.slug} pet={pet} />
          ))}
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-3 font-semibold text-white">No animals found</p>
          <p className="mt-1 text-sm text-slate-400">Try a different word or choose another category.</p>
        </div>
      )}
    </div>
  );
}
