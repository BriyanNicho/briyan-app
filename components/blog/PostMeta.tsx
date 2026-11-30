interface PostMetaProps {
  date: string;
  readingTime: string;
  className?: string;
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function PostMeta({ date, readingTime, className = "" }: PostMetaProps) {
  const formattedDate = dateFormatter.format(new Date(`${date}T00:00:00Z`));

  return (
    <div
      className={`flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 ${className}`.trim()}
    >
      <time dateTime={date}>{formattedDate}</time>
      <span aria-hidden="true">•</span>
      <span>{readingTime}</span>
    </div>
  );
}
