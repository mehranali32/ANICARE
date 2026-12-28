import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/common/Header";
import { Footer } from  "@/components/common/Footer";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#020617",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-950 text-white">
        {/* Lets keyboard users skip the navigation */}
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-indigo-600 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>

        <Header />
        <div id="main" className="flex-1">
          {children}
        </div>
        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
