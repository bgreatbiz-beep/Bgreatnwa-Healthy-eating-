import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bgreatnwa.com";
  const routes = ["", "/about", "/blog", "/store", "/resources", "/contact"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/blog" || route === "/store" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
