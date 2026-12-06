import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/source";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const posts = getPosts();

  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/classic`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...(posts.length
      ? [
          { url: `${SITE_URL}/writing`, lastModified, changeFrequency: "weekly" as const, priority: 0.7 },
          ...posts.map((page) => ({
            url: `${SITE_URL}${page.url}`,
            lastModified: new Date(`${page.data.date}T00:00:00Z`),
            changeFrequency: "yearly" as const,
            priority: 0.7,
          })),
        ]
      : []),
    { url: `${SITE_URL}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/llms-full.txt`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
