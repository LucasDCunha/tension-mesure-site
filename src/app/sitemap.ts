import type { MetadataRoute } from "next";

const baseUrl = "https://peakpull.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/privacy", "/terms", "/contact"];
  const locales = ["en", "pt"];

  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}${locale === "en" ? "" : `/${locale}`}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("monthly" as const) : ("yearly" as const),
      priority: route === "" ? 1 : route === "/contact" ? 0.5 : 0.3,
    }))
  );
}
