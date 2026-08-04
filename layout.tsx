import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookieBanner from "@/components/CookieBanner";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bgreatnwa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bgreatnwa Healthy Lifestyle — Eat Better. Feel Better. Live Better.",
    template: "%s — Bgreatnwa Healthy Lifestyle",
  },
  description:
    "Practical, natural wellness guidance rooted in tradition and backed by science. Meal plans, herb wisdom, and healthy-living guides.",
  openGraph: {
    type: "website",
    siteName: "Bgreatnwa Healthy Lifestyle",
    url: siteUrl,
    title: "Bgreatnwa Healthy Lifestyle — Eat Better. Feel Better. Live Better.",
    description:
      "Practical, natural wellness guidance rooted in tradition and backed by science.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bgreatnwa Healthy Lifestyle",
    description:
      "Practical, natural wellness guidance rooted in tradition and backed by science.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Bgreatnwa Healthy Lifestyle",
              url: siteUrl,
              sameAs: [
                "https://bgreatnwa.blogspot.com",
                "https://payhip.com/Bgreat",
                "https://nestuge.me/bgreatnwa",
                "https://selar.com/m/borngreatdgmje2jf",
              ],
            }),
          }}
        />
        <Header />
        <main className="pt-[76px]">{children}</main>
        <Footer />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
