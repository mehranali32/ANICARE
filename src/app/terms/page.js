import { PageHero } from "@/components/common/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the AniCare website.",
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "26 November 2026";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 pb-24 text-white">
      <PageHero badge="Legal" title="Terms & Conditions">
        Last updated: {LAST_UPDATED}
      </PageHero>

      <article className="mx-auto max-w-3xl space-y-8 px-5 leading-8 text-slate-300 sm:px-8">
        <section>
          <h2 className="text-2xl font-bold text-white">1. Acceptance</h2>
          <p className="mt-3">
            By using {site.name} you agree to these terms. If you do not agree, please do not use
            the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">2. Not veterinary advice</h2>
          <p className="mt-3">
            All content is for general education only. It is not a substitute for professional
            veterinary advice, diagnosis or treatment. If your animal is sick, injured or may have
            eaten something harmful, contact a qualified veterinarian immediately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">3. Acceptable use</h2>
          <p className="mt-3">
            You agree not to misuse the site, attempt to disrupt it, or use automated tools in a way
            that overloads our servers. The public API is provided for fair, reasonable use.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">4. Intellectual property</h2>
          <p className="mt-3">
            The site design and text belong to {site.name}. Third-party images remain the property
            of their respective owners.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">5. Disclaimer & liability</h2>
          <p className="mt-3">
            The site is provided &quot;as is&quot; without warranties of any kind. To the fullest
            extent permitted by law, {site.name} is not liable for any loss or harm arising from use
            of the site or reliance on its content.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">6. Contact</h2>
          <p className="mt-3">
            Questions about these terms? Email{" "}
            <a className="text-indigo-400 hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
