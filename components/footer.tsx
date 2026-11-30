import Link from "next/link";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

interface SocialLink {
  label: string;
  href: string;
  Icon: IconType;
}

const footerNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:briyannicho14@gmail.com",
    Icon: MdEmail,
  },
  {
    label: "GitHub",
    href: "https://github.com/BriyanNicho",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/briyan-saputra-a4211533a/",
    Icon: FaLinkedin,
  }
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-neutral-200 bg-neutral-50/60 dark:border-neutral-800 dark:bg-neutral-950/60"
    >
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-base font-bold tracking-tight text-neutral-900 dark:text-neutral-100"
            >
              Briyan Nicho Saputra
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Frontend Developer dari Indonesia yang fokus membangun aplikasi
              web modern, cepat, dan rapi.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
              Menu
            </h2>
            <nav aria-label="Footer navigation" className="mt-3">
              <ul className="space-y-2 text-sm">
                {footerNavLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-neutral-600 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact / Social */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-100">
              Contact
            </h2>
            <ul
              className="mt-3 flex flex-wrap items-center gap-2"
              aria-label="Kontak dan media sosial"
            >
              {socialLinks.map(({ label, href, Icon }) => {
                const isExternal = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-600 hover:shadow-[4px_4px_12px_-1px_rgba(37,99,235,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-blue-400/60 dark:hover:text-blue-400 dark:hover:shadow-[4px_4px_14px_-1px_rgba(59,130,246,0.45)]"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="mailto:briyannicho14@gmail.com"
              className="mt-3 inline-block text-sm text-neutral-600 hover:text-neutral-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              briyannicho14@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          © 2026 Briyan Nicho Saputra. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
