import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.APP_URL || "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/desk", "/sentences", "/filings", "/passed", "/held", "/calendar", "/export", "/guide", "/notices", "/profile", "/settings"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
