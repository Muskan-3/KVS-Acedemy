import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/config/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["500", "600", "700"] });

/**
 * Laila (Google Fonts, Open Font License), cut down to the letters in the two greetings: 9 KB instead of 57 KB.
 * For a phrase with other letters, download a new file from
 * https://fonts.googleapis.com/css2?family=Laila:wght@600&text=ALL+PHRASES
 */
const laila = localFont({ variable: "--font-laila", src: "../fonts/laila-greetings.woff2", weight: "600" });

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
        {children}
      </body>
    </html>
  );
}
