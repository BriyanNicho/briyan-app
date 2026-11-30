import type { Metadata } from "next";
import { getAllAffiliateProducts } from "@/app/blog/affiliate/data";
import { ProductCard } from "@/components/blog/ProductCard";
import { UnderDevelopment } from "@/components/blog/UnderDevelopment";

export const metadata: Metadata = {
  title: "Affiliate | Blog | Briyan Nicho Saputra",
  description:
    "Rekomendasi gear, aksesori desk setup, dan produk produktivitas yang saya gunakan sehari-hari.",
};

export default function AffiliatePage() {
  const products = getAllAffiliateProducts();

  return (
    <section
      aria-labelledby="affiliate-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <header className="mb-10 max-w-2xl">
        <h1
          id="affiliate-heading"
          className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100"
        >
          Affiliate &amp; Gear
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          Daftar produk, perlengkapan desk setup, dan aksesori produktivitas
          yang saya rekomendasikan.
        </p>
      </header>

      {products.length === 0 ? (
        <UnderDevelopment section="Affiliate & Gear" />
      ) : (
        <>
          <p className="mb-6 max-w-2xl rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
            Transparansi: beberapa tautan di halaman ini merupakan tautan
            affiliate. Jika kamu membeli lewat tautan tersebut, saya bisa
            menerima komisi kecil tanpa biaya tambahan untuk kamu.
          </p>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
