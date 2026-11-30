"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

interface BlogTab {
  href: string;
  label: string;
  isActive: (pathname: string) => boolean;
}

const blogTabs: BlogTab[] = [
  {
    href: "/blog",
    label: "Tips",
    isActive: (pathname) =>
      pathname === "/blog" ||
      (pathname.startsWith("/blog/") &&
        !pathname.startsWith("/blog/places") &&
        !pathname.startsWith("/blog/affiliate")),
  },
  {
    href: "/blog/places",
    label: "Places",
    isActive: (pathname) =>
      pathname === "/blog/places" || pathname.startsWith("/blog/places/"),
  },
  {
    href: "/blog/affiliate",
    label: "Affiliate",
    isActive: (pathname) =>
      pathname === "/blog/affiliate" || pathname.startsWith("/blog/affiliate/"),
  },
];

function BlogSubNavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
      {blogTabs.map((tab) => {
        const active = tab.isActive(pathname);
        return (
          <li key={tab.href}>
            <Link
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "inline-block border-b-2 border-blue-600 px-3 py-2.5 text-sm font-semibold text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-400 dark:text-blue-400"
                  : "inline-block border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:border-blue-600/40 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:border-blue-400/40 dark:hover:text-blue-400"
              }
            >
              {tab.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function BlogSubNavFallback() {
  return (
    <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
      {blogTabs.map((tab) => (
        <li key={tab.href}>
          <Link
            href={tab.href}
            className="inline-block border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-neutral-600 dark:text-neutral-400"
          >
            {tab.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BlogSubNav() {
  return (
    <div className="border-b border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-950/70">
      <nav
        aria-label="Blog categories"
        className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        <Suspense fallback={<BlogSubNavFallback />}>
          <BlogSubNavLinks />
        </Suspense>
      </nav>
    </div>
  );
}
