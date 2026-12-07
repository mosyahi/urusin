import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceWorkspace } from "@/components/ServiceWorkspace";
import {
  getAllRegions,
  getAllServices,
  getOverridesForService,
  getServiceBySlug,
} from "@/lib/repository";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const services = await getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Layanan tidak ditemukan" };
  }
  return {
    title: `Cara Urus ${service.shortName} — Syarat, Alur & Biaya Resmi`,
    description: `${service.summary} Checklist berkas interaktif dan estimasi biaya resmi (${service.priceSummary}).`,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const [regions, overrides] = await Promise.all([
    getAllRegions(),
    getOverridesForService(service.slug),
  ]);

  return (
    <ServiceWorkspace
      service={service}
      regions={regions}
      overrides={overrides}
    />
  );
}
