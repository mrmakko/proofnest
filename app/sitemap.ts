import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://proofnest.org/",
      changeFrequency: "weekly",
      priority: 1,
    },
  ]
}
