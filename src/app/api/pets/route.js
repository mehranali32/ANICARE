import { NextResponse } from "next/server";
import { queryPets } from "@/data/pets";

/**
 * GET /api/pets
 * Query params: q, category, difficulty, page, limit
 * Example: /api/pets?category=Birds&limit=5
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const result = queryPets({
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "",
    difficulty: searchParams.get("difficulty") ?? "",
    page: searchParams.get("page") ?? 1,
    limit: searchParams.get("limit") ?? 12,
  });

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
