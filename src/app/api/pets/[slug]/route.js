import { NextResponse } from "next/server";
import { getPetBySlug } from "@/data/pets";

/**
 * GET /api/pets/cats
 * Returns the full record: hobbies, moods, dangers, toxic foods, care tips...
 */
export async function GET(_request, { params }) {
  // In Next.js 16, `params` is a Promise and must be awaited.
  const { slug } = await params;
  const pet = getPetBySlug(slug);

  if (!pet) {
    return NextResponse.json({ error: "Pet not found" }, { status: 404 });
  }

  return NextResponse.json(pet, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
