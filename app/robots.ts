import type { MetadataRoute } from "next"

const disallow = ["/admin/", "/dashboard", "/new", "/auth/", "/api/"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
      { userAgent: "GPTBot", allow: "/", disallow },
      { userAgent: "PerplexityBot", allow: "/", disallow },
    ],
    sitemap: "https://proofnest.org/sitemap.xml",
    host: "https://proofnest.org",
  }
}
