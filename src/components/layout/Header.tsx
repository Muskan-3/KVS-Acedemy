"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/cn";
import { buttonClasses } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Compact once the top of the page has scrolled away. No scroll listener, and no re-render.
  const pageTop = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!pageTop.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      header.current?.toggleAttribute("data-compact", !entry.isIntersecting),
    );
    observer.observe(pageTop.current);
    return () => observer.disconnect();
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div ref={pageTop} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-6 w-px" />
      <header
        ref={header}
        data-theme="sand"
        data-open={open || undefined}
        className="site-header sticky top-0 z-50 border-b border-transparent"
      >
        <div aria-hidden="true" className="header-surface" />
        <Container className="header-bar relative flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive(link.href) ? "bg-sand-200 text-maroon-700" : "text-dusk-900 hover:bg-sand-100",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Link href="/register" className={buttonClasses("primary", "min-h-10 px-5 text-sm")}>
                Register
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full text-dusk-900 hover:bg-sand-200 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </Container>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="relative border-t border-sand-300/60 bg-sand-50 lg:hidden"
        >
          <Container className="py-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-4 py-3 text-base font-medium",
                      isActive(link.href) ? "bg-sand-200 text-maroon-700" : "text-dusk-900 hover:bg-sand-100",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/register" onClick={() => setOpen(false)} className={buttonClasses("primary", "mt-4 w-full")}>
              Register Now
            </Link>
          </Container>
        </nav>
      </header>
    </>
  );
}
