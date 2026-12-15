import { siteUrl } from "@/lib/data";
import type { MetadataRoute } from "next";

export const dynamic = "force-static"; // required for `output: export`

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: "2026-12-16",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
