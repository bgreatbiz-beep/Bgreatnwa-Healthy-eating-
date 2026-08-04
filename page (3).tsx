"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products, productCategories } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function StorePage() {
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(
    () => products.filter((p) => category === "All" || p.category === category),
    [category]
  );

  return (
    <>
      <div className="breadcrumb mx-auto max-w-6xl px-6 pt-6">
        <Link href="/">Home</Link> / <span>Digital Store</span>
      </div>

      <section className="px-6 pb-8 pt-10 text-center">
        <p className="eyebrow mb-4">Digital store</p>
        <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Guides that <span className="gold-underline">actually get used</span>
        </h1>
        <p className="mx-auto max-w-xl opacity-70">
          Every product below is instant-download, made for real routines, and backed by our
          tradition-meets-research approach.
        </p>
      </section>

      <section className="px-6 pb-6">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2">
          {productCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`btn-ghost !py-2 !px-4 text-xs ${category === cat ? "active-cat" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-14 dark:bg-[#182620]">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <p className="mb-4 opacity-70">Checkout is handled securely through Payhip and Selar.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://payhip.com/Bgreat" target="_blank" rel="noopener" className="btn-ghost">
            Payhip store →
          </a>
          <a href="https://selar.com/m/borngreatdgmje2jf" target="_blank" rel="noopener" className="btn-ghost">
            Selar store →
          </a>
        </div>
      </section>
    </>
  );
}
