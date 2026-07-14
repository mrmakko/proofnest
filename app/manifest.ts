import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Proofnest - Verify Evidence. Build Trust.",
    short_name: "Proofnest",
    description: "Independent, evidence-based verification for specific claims.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
  }
}
