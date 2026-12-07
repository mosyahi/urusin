import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@/components/Icons";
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
  const title = `Cara Urus ${service.shortName} — Syarat, Alur & Biaya Resmi`;
  const description = `${service.summary} Checklist berkas interaktif dan estimasi biaya resmi (${service.priceSummary}).`;
  return {
    title,
    description,
    openGraph: {
      title: `${title} — Urusin`,
      description,
      url: `/layanan/${service.slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Panduan ${service.name} — Urusin`,
        },
      ],
    },
  };
}

function ServiceDetailFallback() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Memuat panduan layanan">
      <div className="space-y-3 border-b border-[#e5e3dc] pb-6">
        <div className="h-4 w-48 rounded bg-[#ebe8e0]" />
        <div className="h-8 w-72 rounded bg-[#ebe8e0]" />
        <div className="h-4 w-full max-w-xl rounded bg-[#f3f1ea]" />
      </div>
      <div className="h-24 rounded-lg border border-[#e5e3dc] bg-white" />
      <div className="h-48 rounded-lg border border-[#e5e3dc] bg-white" />
    </div>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="no-print mb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Semua layanan</span>
        </Link>
      </div>

      <Suspense fallback={<ServiceDetailFallback />}>
        <ServiceDetailContent params={params} />
      </Suspense>
    </main>
  );
}
