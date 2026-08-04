import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { posts } from "@/data/posts";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-24 pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-5">Rooted in tradition · Backed by science</p>
            <h1 className="mb-6 text-[2.6rem] font-semibold leading-[1.08] md:text-[3.4rem]">
              Eat better.
              <br />
              Feel better.
              <br />
              <span className="gold-underline">Live better.</span>
            </h1>
            <p className="mb-8 max-w-md text-[1.05rem] leading-relaxed text-charcoal/70 dark:text-white/70">
              Practical meal plans, herbal wisdom passed down through generations, and honest
              wellness guidance — built for real, busy lives, not perfect ones.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/store" className="btn-primary">
                Browse the store →
              </Link>
              <Link href="/resources" className="btn-ghost">
                Get a free tracker
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=900&auto=format&fit=crop"
                alt="Fresh vegetables and healthy ingredients laid out on a table"
                width={900}
                height={440}
                className="h-[440px] w-full object-cover"
                priority
              />
            </div>
            <div className="card absolute -bottom-8 -left-8 hidden w-56 p-5 sm:block">
              <p className="eyebrow mb-1">This week's herb</p>
              <p className="display font-semibold">Bitter Leaf</p>
              <p className="mt-1 text-xs opacity-60">
                Traditional digestive support, now in clinical review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white px-6 py-20 dark:bg-[#182620]">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow mb-3 text-center">Why people stay</p>
          <h2 className="mx-auto mb-14 max-w-2xl text-center text-3xl font-semibold md:text-4xl">
            Healthy living that fits into your actual day
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              ["🌿", "Natural first", "Food, herbs, and habits before anything else — nothing extreme, nothing gimmicky."],
              ["⏱️", "Built for busy people", "Plans and recipes designed around real schedules, not a life with hours to spare."],
              ["📚", "Grounded in research", "Traditional wisdom, checked against what current nutrition science actually shows."],
              ["🤝", "No perfection required", "Guidance that meets you where you are, and grows with you from there."],
            ].map(([icon, title, body]) => (
              <div key={title} className="p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F5E9] dark:bg-[#25392c]">
                  {icon}
                </div>
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed opacity-70">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">Digital store</p>
              <h2 className="text-3xl font-semibold md:text-4xl">Guides, plans & trackers</h2>
            </div>
            <Link href="/store" className="btn-ghost">
              Visit full store →
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="bg-white px-6 py-24 dark:bg-[#182620]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">From the blog</p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Weight loss, recipes & wellness tips
              </h2>
            </div>
            <Link href="/blog" className="btn-ghost">
              Read the blog →
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link key={post.slug} href="/blog" className="card block overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="mb-2 text-xs opacity-60">{post.category}</p>
                  <h3 className="display font-semibold leading-snug">{post.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-3">What readers say</p>
          <h2 className="mb-14 text-2xl font-semibold leading-snug md:text-3xl">
            "Real, honest guidance — not another quick-fix promise."
          </h2>
          <div className="grid gap-8 text-left md:grid-cols-3">
            {[
              ["The meal plan actually fit my work schedule. First time I've followed one for a full week.", "Amaka, Lagos"],
              ["I grew up with these herbs but never knew the research behind them. Loved the magazine.", "Chuka, Abuja"],
              ["Simple, practical, no pressure. Exactly what I needed to get started.", "Ifeoma, Houston"],
            ].map(([quote, author]) => (
              <div key={author} className="card p-6">
                <p className="mb-4 text-sm leading-relaxed">"{quote}"</p>
                <p className="text-xs font-semibold">— {author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="px-6 py-20">
        <div
          className="card mx-auto max-w-3xl p-10 text-center md:p-14"
          style={{ background: "linear-gradient(135deg,#EFF7EF,#FBF3DE)" }}
        >
          <p className="eyebrow mb-3">Newsletter</p>
          <h2 className="mb-4 text-3xl font-semibold">One useful tip a week. Nothing else.</h2>
          <p className="mx-auto mb-8 max-w-md opacity-70">
            Join for free trackers, new recipes, and the occasional first look at new guides.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* FAQ */}
      <FAQ
        items={[
          ["Are the meal plans beginner-friendly?", "Yes. Every plan is written for people just starting out — simple ingredients, clear steps, no special equipment."],
          ["Where do I download my purchase?", "Everything is delivered instantly through Payhip or Selar after checkout, with a copy also emailed to you."],
          ["Do you offer refunds?", "Because these are digital downloads, sales are final — but reach out if something isn't working and we'll make it right."],
          ["Is the herb research medical advice?", "No. Our content is educational, drawn from tradition and current research. Always check with a doctor before changing your diet or health routine."],
        ]}
      />
    </>
  );
}
