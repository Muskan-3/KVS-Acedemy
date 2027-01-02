"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { showChat } from "@/config/site";
import { cn } from "@/lib/cn";
import { Container } from "../ui/Container";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/students", label: "Students" },
  { href: "/admin/messages", label: "Messages" },
  ...(showChat ? [{ href: "/admin/chats", label: "Chats" }] : []),
  { href: "/admin/updates", label: "Tips & news" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/account", label: "Password" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="border-b border-sand-300/70 bg-sand-100">
      <Container>
        <ul className="flex flex-wrap gap-1 py-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "block rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                  pathname === link.href ? "bg-maroon-700 text-white" : "text-dusk-900 hover:bg-sand-200",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
