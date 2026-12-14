import type { MetadataRoute } from "next";
import { getAllLifeEvents, getAllServices } from "@/lib/repository";
import { getSiteUrl } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-14");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [services, lifeEvents] = await Promise.all([
    getAllServices(),
    getAllLifeEvents(),
  ]);

  return [
    {
      url: siteUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...services.map((service) => ({
      url: `${siteUrl}/layanan/${service.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...lifeEvents.map((bundle) => ({
      url: `${siteUrl}/situasi/${bundle.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
