import type { AffiliateProduct } from "@/app/blog/affiliate/types";

interface ProductCardProps {
  product: AffiliateProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {product.category}
        </span>
        {product.badge && (
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {product.badge}
          </span>
        )}
      </div>

      <h2 className="mt-2 text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        {product.name}
      </h2>

      <p className="mt-1 font-mono text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {product.priceRange}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        {product.summary}
      </p>

      {product.reasons.length > 0 && (
        <ul className="mt-4 flex-1 list-disc space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-400">
          {product.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}

      <div className="mt-6 border-t border-neutral-100 pt-4 dark:border-neutral-900">
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          <span>Lihat Produk</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
