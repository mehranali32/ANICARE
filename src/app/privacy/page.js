import { PageHero } from "@/components/common/PageHero";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How AniCare collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "26 November 2026";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 pb-24 text-white">
      <PageHero badge="Legal" title="Privacy Policy">
        Last updated: {LAST_UPDATED}
      </PageHero>

      <article className="mx-auto max-w-3xl space-y-8 px-5 leading-8 text-slate-300 sm:px-8">
        <section>
          <h2 className="text-2xl font-bold text-white">1. Overview</h2>
          <p className="mt-3">
            {site.name} is an educational website about animal behavior and care. This policy
            explains what information we collect and how we use it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">2. Information we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Contact form:</strong> your name, email address and message, only when you
              send them to us.
            </li>
            <li>
              <strong>Usage analytics:</strong> we use Vercel Analytics to understand which pages
              are visited. It collects anonymous, aggregated data and does not use cookies to
              track you across sites.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">3. How we use it</h2>
          <p className="mt-3">
            We use your contact details only to reply to your message. We use analytics to improve
            the site. We do not sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">4. Third parties</h2>
          <p className="mt-3">
            The site is hosted on Vercel, and some images are loaded from Unsplash. These services
            may process technical data such as your IP address under their own privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">5. Your rights</h2>
          <p className="mt-3">
            You can ask us to access, correct or delete the personal information we hold about you
            by emailing{" "}
            <a className="text-indigo-400 hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white">6. Changes</h2>
          <p className="mt-3">
            We may update this policy from time to time. The date at the top shows when it last
            changed.
          </p>
        </section>
      </article>
    </main>
  );
}
