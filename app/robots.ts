import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/haruna_admin"],
    },
    sitemap: "https://haruna.nl/sitemap.xml",
    host: "https://haruna.nl",
  };
}
