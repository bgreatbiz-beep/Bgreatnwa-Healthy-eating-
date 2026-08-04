import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Our story, mission, and why Bgreatnwa Healthy Lifestyle blends traditional wisdom with modern nutrition science.",
};

export default function AboutPage() {
  return (
    <>
      <div className="breadcrumb mx-auto max-w-6xl px-6 pt-6">
        <Link href="/">Home</Link> / <span>About</span>
      </div>

      <section className="px-6 pb-20 pt-10 text-center">
        <p className="eyebrow mb-4">Our story</p>
        <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Wellness that respects <span className="gold-underline">where you come from</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed opacity-70">
          Bgreatnwa Healthy Lifestyle started with a simple idea: the healthiest habits are often
          the ones already sitting in our own traditions, waiting to be understood a little better.
        </p>
      </section>

      <section className="bg-white px-6 py-20 dark:bg-[#182620]">
        <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-2">
          <div className="relative h-[380px] w-full overflow-hidden rounded-[24px] shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop"
              alt="Fresh produce at a market"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-3">How it started</p>
            <h2 className="mb-5 text-3xl font-semibold">A brand built on two things at once</h2>
            <p className="mb-4 text-[0.98rem] leading-relaxed opacity-70">
              Growing up, so much of what kept people well came from the kitchen and the garden —
              bitter leaf for digestion, moringa for energy, home-cooked meals eaten together. That
              knowledge never stopped being useful, even as the world got busier.
            </p>
            <p className="text-[0.98rem] leading-relaxed opacity-70">
              Bgreatnwa exists to hold both halves of that story: the tradition, and the research
              now catching up to explain why it worked. Every guide we publish tries to honor both.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow mb-3 text-center">What we stand for</p>
          <h2 className="mb-14 text-center text-3xl font-semibold">Our values</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {[
              ["🌿", "Natural first", "Food and habit changes before anything extreme or artificial."],
              ["🔍", "Honesty over hype", "No miracle claims. Just what the evidence and experience actually support."],
              ["🌍", "Cultural respect", "Traditional knowledge is treated as a starting point worth taking seriously, not a footnote."],
              ["🤲", "Accessible guidance", "Written for real budgets, real kitchens, and real amounts of free time."],
            ].map(([icon, title, body]) => (
              <div key={title} className="card p-6">
                <p className="mb-3 text-2xl">{icon}</p>
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed opacity-70">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 dark:bg-[#182620]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3">Why trust us</p>
          <h2 className="mb-6 text-3xl font-semibold">We're not doctors — and we say so</h2>
          <p className="mx-auto mb-8 max-w-xl leading-relaxed opacity-70">
            Everything we publish is educational, cross-checked against current nutrition research,
            and clearly separated from medical advice. We'll always tell you when something needs a
            conversation with your doctor first.
          </p>
          <Link href="/contact" className="btn-primary">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}
