import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-950 px-5 pt-24 text-center text-white">
      <div>
        <p className="text-6xl" aria-hidden="true">🐾</p>
        <h1 className="mt-4 text-5xl font-extrabold">
          <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            404
          </span>
        </h1>
        <p className="mt-3 text-xl font-semibold">This page wandered off.</p>
        <p className="mt-2 text-slate-400">The page you are looking for does not exist or was moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold">
            Go home
          </Link>
          <Link href="/animals" className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/20">
            Browse animals
          </Link>
        </div>
      </div>
    </main>
  );
}
