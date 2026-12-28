import { site } from "@/lib/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/contact"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
