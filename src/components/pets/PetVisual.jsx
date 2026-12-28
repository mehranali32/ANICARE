import Image from "next/image";
import { categoryStyles } from "@/data/pets";

/**
 * Shows the pet photo if it has one, otherwise a gradient with its emoji.
 * The parent must be `relative` and have a fixed height.
 */
export function PetVisual({ pet, sizes, priority = false, className = "" }) {
  if (pet.image) {
    return (
      <Image
        src={pet.image}
        alt={pet.name}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={pet.name}
      className={`absolute inset-0 flex items-center justify-center bg-linear-to-br ${
        categoryStyles[pet.category] ?? "from-indigo-600/40 to-purple-600/40"
      } ${className}`}
    >
      <span className="text-7xl drop-shadow-lg" aria-hidden="true">
        {pet.emoji}
      </span>
    </div>
  );
}
