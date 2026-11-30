"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
}

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();

  const isCurrentPage =
    !href.includes("#") &&
    (href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={isCurrentPage ? "page" : undefined}
      className={
        isCurrentPage
          ? "rounded-md px-3 py-2 text-sm font-semibold text-blue-600 underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400"
          : "rounded-md px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-neutral-300 dark:hover:text-blue-400"
      }
    >
      {children}
    </Link>
  );
}
