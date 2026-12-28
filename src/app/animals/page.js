import { PageHero } from "@/components/common/PageHero";
import { PetsExplorer } from "@/components/pets/PetsExplorer";
import { categories, getAllPets, toSummary } from "@/data/pets";

export const metadata = {
  title: "Animals",
  description:
    "Browse guides for cats, dogs, birds, reptiles, small pets and farm animals: behavior, hobbies, dangers and daily care.",
  alternates: { canonical: "/animals" },
};

export default function AnimalsPage() {
  const pets = getAllPets().map(toSummary);

  return (
    <main className="min-h-screen bg-slate-950">
      <PageHero badge="Animal Guides" title="Explore" highlight="Every Animal">
        Pick an animal to learn about its hobbies, body language, health risks and the foods
        it must never eat.
      </PageHero>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <PetsExplorer pets={pets} categories={categories} />
      </section>
    </main>
  );
}
