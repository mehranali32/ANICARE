/** Shared heading block used at the top of simple pages. */
export function PageHero({ badge, title, highlight, children }) {
  return (
    <section className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 lg:px-16">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl text-center">
        {badge && (
          <span className="inline-flex rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-indigo-300">
            {badge}
          </span>
        )}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
          {highlight && (
            <span className="block bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </h1>
        {children && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">{children}</p>
        )}
      </div>
    </section>
  );
}
