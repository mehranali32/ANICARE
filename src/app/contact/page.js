import { PageHero } from "@/components/common/PageHero";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact Us",
  description: "Questions, feedback or ideas? Get in touch with the AniCare team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 pb-24 text-white">
      <PageHero badge="Contact" title="We'd Love to" highlight="Hear From You">
        Have a question, a suggestion or an animal you would like us to cover? Send us a message.
      </PageHero>

      <section className="px-5 sm:px-8">
        <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
          <ContactForm />
          <p className="mt-6 text-center text-sm text-slate-500">
            Or email us at{" "}
            <a href={`mailto:${site.email}`} className="text-indigo-400 hover:underline">
              {site.email}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
