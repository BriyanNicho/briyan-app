import type { ComponentType, SVGProps } from "react";
import BashOriginal from "devicons-react/icons/BashOriginal";
import Css3Original from "devicons-react/icons/Css3Original";
import ExpressOriginal from "devicons-react/icons/ExpressOriginal";
import GitOriginal from "devicons-react/icons/GitOriginal";
import GithubOriginal from "devicons-react/icons/GithubOriginal";
import Html5Original from "devicons-react/icons/Html5Original";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import NextjsOriginal from "devicons-react/icons/NextjsOriginal";
import PostgresqlOriginal from "devicons-react/icons/PostgresqlOriginal";
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import TailwindcssOriginal from "devicons-react/icons/TailwindcssOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";

export interface SkillItem {
  name: string;
  Icon: ComponentType<SVGProps<SVGElement> & { size?: number | string }>;
  iconClassName?: string;
}

export const skills: SkillItem[] = [
  { name: "HTML", Icon: Html5Original },
  { name: "CSS Native", Icon: Css3Original },
  { name: "JavaScript", Icon: JavascriptOriginal },
  { name: "TypeScript", Icon: TypescriptOriginal },
  { name: "React", Icon: ReactOriginal },
  { name: "Next.js", Icon: NextjsOriginal, iconClassName: "dark:invert" },
  { name: "Tailwind CSS", Icon: TailwindcssOriginal },
  { name: "Express.js", Icon: ExpressOriginal, iconClassName: "dark:invert" },
  { name: "PostgreSQL", Icon: PostgresqlOriginal },
  { name: "Git", Icon: GitOriginal },
  { name: "GitHub", Icon: GithubOriginal, iconClassName: "dark:invert" },
  { name: "Terminal", Icon: BashOriginal, iconClassName: "dark:invert" },
];

export function SkillBadges() {
  return (
    <ul className="mt-3 flex flex-wrap gap-2.5">
      {skills.map(({ name, Icon, iconClassName }) => (
        <li
          key={name}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-sm font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
        >
          <Icon size={18} aria-hidden="true" className={iconClassName} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
