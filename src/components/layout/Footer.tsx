import Link from "next/link";
import { isPlaceholder, navLinks, site, telHref } from "@/config/site";
import { FortSilhouette } from "../decor/FortSilhouette";
import { Greeting } from "../decor/Greeting";
import { Container } from "../ui/Container";
import { Icon, type IconName } from "../ui/Icon";
import { PlaceholderText } from "../ui/PlaceholderText";
import { Logo } from "./Logo";

const contactRows: Array<{ icon: IconName; label: string; value: string; href?: string | null }> = [
  { icon: "mapPin", label: "Address", value: site.address, href: site.mapUrl },
  { icon: "phone", label: "Phone", value: site.phone, href: telHref(site.phone) },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export function Footer() {
  return (
    <footer className="pt-8 sm:pt-12">
      <FortSilhouette />
      <div className="bg-dusk-900">
        <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">{site.description}</p>
            <Greeting phrase="खम्मा घणी" meaning="Khamma ghani: warm greetings" className="mt-5" />
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-saffron-400">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {[...navLinks, { href: "/register", label: "Register" }].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-saffron-400">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {contactRows.map((row) => (
                <li key={row.label} className="flex gap-3">
                  <Icon name={row.icon} className="mt-0.5 size-5 shrink-0 text-saffron-400" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">
                    <span className="sr-only">{row.label}: </span>
                    {row.href && !isPlaceholder(row.value) ? (
                      <a href={row.href} className="hover:text-white hover:underline">
                        {row.value}
                      </a>
                    ) : (
                      <PlaceholderText value={row.value} />
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <div className="border-t border-white/10">
          <Container className="flex flex-col gap-2 py-5 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {site.name}, {site.city}
            </p>
            <Link href="/register#privacy" className="underline hover:text-white">
              How we use your details
            </Link>
          </Container>
        </div>
      </div>
    </footer>
  );
}
