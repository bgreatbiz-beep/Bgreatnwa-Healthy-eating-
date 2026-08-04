"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { posts, postCategories } from "@/data/posts";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <>
      <div className="breadcrumb mx-auto max-w-6xl px-6 pt-6">
        <Link href="/">Home</Link> / <span>Blog</span>
      </div>

      <section className="px-6 pb-8 pt-10 text-center">
        <p className="eyebrow mb-4">The blog</p>
        <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Practical reads for a <span className="gold-underline">healthier week</span>
        </h1>
        <div className="mx-auto max-w-md">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-black/10 px-5 py-3 outline-none focus:border-deep-green dark:border-white/15 dark:bg-[#1D2C22]"
          />
        </div>
      </section>

      <section className="px-6 pb-6">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2">
          {postCategories.map((cat) => (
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
        <div className="mx-auto max-w-6xl">
          {filtered.length === 0 ? (
            <p className="mt-10 text-center opacity-50">
              No articles match that search yet — try another term or category.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <a
                  key={post.slug}
                  href={post.externalUrl}
                  target="_blank"
                  rel="noopener"
                  className="card block overflow-hidden"
                >
                  <div className="relative h-44 w-full">
                    <Image src={post.image} alt={post.title} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="tag mb-3">{post.category}</span>
                    <h3 className="display mt-3 mb-2 font-semibold leading-snug">{post.title}</h3>
                    <p className="text-xs opacity-50">{post.readTime}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <p className="mb-4 opacity-70">Articles are published on our Blogger site.</p>
        <a href="https://bgreatnwa.blogspot.com" target="_blank" rel="noopener" className="btn-primary">
          Visit the full blog archive →
        </a>
      </section>
    </>
  );
}
