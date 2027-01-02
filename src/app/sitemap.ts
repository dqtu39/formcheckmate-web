import type { MetadataRoute } from "next";
import { config } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: config.siteUrl, lastModified: now, priority: 1 },
    { url: `${config.siteUrl}/support`, lastModified: now, priority: 0.5 },
    { url: `${config.siteUrl}/privacy`, lastModified: now, priority: 0.3 },
    { url: `${config.siteUrl}/terms`, lastModified: now, priority: 0.3 },
  ];
}
