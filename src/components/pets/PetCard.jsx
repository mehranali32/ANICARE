import Link from "next/link";
import { PetVisual } from "./PetVisual";

/** One clickable pet card. Used on the home page and on /animals. */
export function PetCard({ pet }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/4 shadow-xl shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-indigo-500/40 hover:bg-white/[0.07] hover:shadow-indigo-500/10">
      <Link href={`/animals/${pet.slug}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
        <div className="relative h-56 w-full overflow-hidden">
          <PetVisual
            pet={pet}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {pet.tag}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-indigo-400">
              {pet.name}
            </h3>
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-400">
              {pet.difficulty}
            </span>
          </div>

          <p className="mt-2 min-h-18 text-sm leading-6 text-slate-400">{pet.summary}</p>

          <span className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-all duration-300 group-hover:bg-linear-to-r group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white">
            Learn More
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
