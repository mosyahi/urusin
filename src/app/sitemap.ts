import type { MetadataRoute } from "next";
import { getAllLifeEvents, getAllServices } from "@/lib/repository";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [services, lifeEvents] = await Promise.all([
    getAllServices(),
    getAllLifeEvents(),
  ]);

  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...services.map((service) => ({
      url: `${siteUrl}/layanan/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...lifeEvents.map((bundle) => ({
      url: `${siteUrl}/situasi/${bundle.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
