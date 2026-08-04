import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Bgreatnwa Healthy Lifestyle — questions, partnerships, and support.",
};

export default function ContactPage() {
  return (
    <>
      <div className="breadcrumb mx-auto max-w-6xl px-6 pt-6">
        <Link href="/">Home</Link> / <span>Contact</span>
      </div>

      <section className="px-6 pb-8 pt-10 text-center">
        <p className="eyebrow mb-4">Contact</p>
        <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Let's <span className="gold-underline">talk</span>
        </h1>
        <p className="mx-auto max-w-xl opacity-70">
          Questions about a guide, a partnership idea, or just want to say hello? Send a message below.
        </p>
      </section>

      <section className="bg-white px-6 pb-24 pt-4 dark:bg-[#182620]">
        <div className="mx-auto grid max-w-5xl gap-14 md:grid-cols-2">
          <ContactForm />

          <div>
            <div className="card mb-6 p-8">
              <p className="eyebrow mb-3">Find us online</p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://bgreatnwa.blogspot.com" target="_blank" rel="noopener" className="hover:text-deep-green">
                    📝 Blog — bgreatnwa.blogspot.com
                  </a>
                </li>
                <li>
                  <a href="https://payhip.com/Bgreat" target="_blank" rel="noopener" className="hover:text-deep-green">
                    🛍️ Store — payhip.com/Bgreat
                  </a>
                </li>
                <li>
                  <a href="https://selar.com/m/borngreatdgmje2jf" target="_blank" rel="noopener" className="hover:text-deep-green">
                    🛒 Selar store
                  </a>
                </li>
                <li>
                  <a href="https://nestuge.me/bgreatnwa" target="_blank" rel="noopener" className="hover:text-deep-green">
                    🔗 All links — nestuge.me/bgreatnwa
                  </a>
                </li>
              </ul>
            </div>
            <div className="card overflow-hidden">
              <div
                className="flex h-56 w-full items-center justify-center text-sm opacity-50"
                style={{
                  background:
                    "repeating-linear-gradient(45deg,#f3f3ef,#f3f3ef 10px,#ececE4 10px,#ececE4 20px)",
                }}
              >
                Map placeholder
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ
        title="Before you write in"
        items={[
          ["How fast do you respond?", "Usually within 1–2 business days."],
          ["Can I request a topic for the blog?", "Yes — send it through the form above and we'll consider it for an upcoming post."],
        ]}
      />
    </>
  );
}
