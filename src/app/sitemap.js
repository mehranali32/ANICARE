import { site } from "@/lib/site";
import { getAllPets } from "@/data/pets";

export default function sitemap() {
  const staticPages = ["", "/animals", "/services", "/about-us", "/contact", "/privacy", "/terms"];

  const pages = staticPages.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const petPages = getAllPets().map((pet) => ({
    url: `${site.url}/animals/${pet.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...petPages];
}
