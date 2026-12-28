"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    // In production, send this to an error tracker such as Sentry.
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-950 px-5 pt-24 text-center text-white">
      <div>
        <p className="text-6xl" aria-hidden="true">😿</p>
        <h1 className="mt-4 text-3xl font-extrabold">Something went wrong</h1>
        <p className="mt-2 text-slate-400">An unexpected error happened. Please try again.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-3 text-sm font-semibold"
          >
            Try again
          </button>
          <Link href="/" className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold hover:bg-white/20">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
