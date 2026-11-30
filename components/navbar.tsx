import Link from "next/link";
import { Suspense } from "react";
import { NavLink } from "@/components/navlink";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-100"
        >
          Briyan
        </Link>

        <nav aria-label="Primary">
          <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Suspense
                  fallback={
                    <Link
                      href={item.href}
                      className="rounded-md px-3 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {item.label}
                    </Link>
                  }
                >
                  <NavLink href={item.href}>{item.label}</NavLink>
                </Suspense>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
