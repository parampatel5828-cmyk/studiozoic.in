import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ARCHIVE_STUDIES, CREATOR_TRANSMISSIONS } from "@/data/universe";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const archiveRoutes: MetadataRoute.Sitemap = ARCHIVE_STUDIES.map((study) => ({
    url: `${baseUrl}/archive/${study.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const transmissionRoutes: MetadataRoute.Sitemap = CREATOR_TRANSMISSIONS.map(
    (item) => ({
      url: `${baseUrl}/transmissions/${item.id}`,
      changeFrequency: "monthly",
      priority: 0.65,
    })
  );

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...archiveRoutes,
    ...transmissionRoutes,
  ];
}
