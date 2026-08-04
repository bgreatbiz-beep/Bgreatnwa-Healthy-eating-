import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact-links" className="px-6 pb-10 pt-16" style={{ background: "var(--charcoal, #1C2B1E)" }}>
      <div className="mx-auto max-w-6xl text-white">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-3">
          <div>
            <p className="display text-lg font-semibold">
              Bgreatnwa <span className="text-fresh-green">Healthy Lifestyle</span>
            </p>
            <p className="mt-3 text-sm opacity-60">Eat Better. Feel Better. Live Better.</p>
          </div>
          <div>
            <p className="eyebrow mb-4 !text-fresh-green">Explore</p>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/store">Digital Store</Link></li>
              <li><Link href="/resources">Free Resources</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li>
                <a href="https://nestuge.me/bgreatnwa" target="_blank" rel="noopener">
                  All links
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4 !text-fresh-green">Say hello</p>
            <p className="mb-4 text-sm opacity-80">
              Questions about a guide or a partnership? Reach out any time.
            </p>
            <Link href="/#newsletter" className="btn-primary !py-2.5 !px-5 text-sm">
              Join the newsletter
            </Link>
          </div>
        </div>
        <p className="pt-8 text-center text-xs opacity-40">
          © {new Date().getFullYear()} Bgreatnwa Healthy Lifestyle. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
