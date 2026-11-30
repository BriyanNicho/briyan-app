import { BlogSubNav } from "@/components/blog/BlogSubNav";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <div className="flex flex-1 flex-col">
      <BlogSubNav />
      <div className="flex-1">{children}</div>
    </div>
  );
}
