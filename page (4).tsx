import Link from "next/link";
import type { Metadata } from "next";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Free Resources",
  description: "Free habit trackers, meal planners, water trackers, fitness calendars, and wellness checklists.",
};

const resources = [
  ["✅", "Healthy Habit Tracker", "A simple 30-day grid to check off the habits you're building, one day at a time."],
  ["🥗", "Weekly Meal Planner", "Plan breakfast, lunch, and dinner for the week, plus a matching grocery list."],
  ["💧", "Daily Water Tracker", "A printable sheet to track hydration goals through the week."],
  ["🗓️", "Fitness Calendar", "A simple weekly layout to schedule movement around your real life."],
  ["📋", "Wellness Checklist", "A quick self-check for sleep, stress, movement, and nutrition basics."],
] as const;

export default function ResourcesPage() {
  return (
    <>
      <div className="breadcrumb mx-auto max-w-6xl px-6 pt-6">
        <Link href="/">Home</Link> / <span>Free Resources</span>
      </div>

      <section className="px-6 pb-14 pt-10 text-center">
        <p className="eyebrow mb-4">Free resources</p>
        <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Start today, at <span className="gold-underline">no cost</span>
        </h1>
        <p className="mx-auto max-w-xl opacity-70">
          Five simple, printable tools to build momentum before you buy anything.
        </p>
      </section>

      <section className="bg-white px-6 pb-16 pt-4 dark:bg-[#182620]">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 md:grid-cols-3">
          {resources.map(([icon, title, body]) => (
            <div key={title} className="card p-7">
              <p className="mb-4 text-3xl">{icon}</p>
              <h3 className="display mb-2 text-lg font-semibold">{title}</h3>
              <p className="mb-5 text-sm leading-relaxed opacity-70">{body}</p>
              <a href="#get" className="btn-ghost block w-full text-center">
                Download free
              </a>
            </div>
          ))}
          <div className="card p-7" style={{ background: "linear-gradient(135deg,#EFF7EF,#FBF3DE)" }}>
            <p className="mb-4 text-3xl">🌿</p>
            <h3 className="display mb-2 text-lg font-semibold">Want all five at once?</h3>
            <p className="mb-5 text-sm leading-relaxed opacity-70">
              Join the newsletter and get the full bundle delivered straight to your inbox.
            </p>
            <a href="#get" className="btn-primary w-full justify-center">
              Get the bundle →
            </a>
          </div>
        </div>
      </section>

      <section id="get" className="px-6 py-20">
        <div
          className="card mx-auto max-w-3xl p-10 text-center md:p-14"
          style={{ background: "linear-gradient(135deg,#EFF7EF,#FBF3DE)" }}
        >
          <p className="eyebrow mb-3">Get your free resources</p>
          <h2 className="mb-4 text-3xl font-semibold">Enter your email to unlock all five</h2>
          <p className="mx-auto mb-8 max-w-md opacity-70">
            You'll also get one useful tip a week — nothing else.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
