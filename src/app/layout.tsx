import type { Metadata } from "next";
import { Inter, Laila, Oswald } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["500", "600", "700"] });

/** Devanagari, for the Rajasthani phrases. */
const laila = Laila({ variable: "--font-laila", subsets: ["devanagari"], weight: "600" });

export const metadata: Metadata = {
  title: {
    default: `${site.name}, ${site.city} | ${site.tagline}`,
    template: `%s | ${site.name}, ${site.city}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} ${laila.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-saffron-500 focus:px-4 focus:py-2 focus:text-dusk-900"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" data-theme="sand" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
