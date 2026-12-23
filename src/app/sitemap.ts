import type { MetadataRoute } from "next";
import { config } from "@/data/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: config.site, changeFrequency: "monthly", priority: 1 },
    { url: `${config.site}/about`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${config.site}/gallery`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${config.site}/achievements`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${config.site}/resume`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${config.site}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
