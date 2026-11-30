export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  stack: string[];
  content: string[];
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}
