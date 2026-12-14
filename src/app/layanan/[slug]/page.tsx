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
import { CATEGORY_LABELS } from "@/lib/rules";
import { getSiteUrl } from "@/lib/site";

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
    alternates: {
      canonical: `/layanan/${service.slug}`,
    },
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
    twitter: {
      card: "summary_large_image",
      title: `${title} — Urusin`,
      description,
      images: ["/og-image.png"],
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

  const siteUrl = getSiteUrl();
  const primaryDocs = service.requirements
    .filter((r) => !r.optional)
    .slice(0, 5)
    .map((r) => r.title);
  const onlineSteps = service.steps.filter((s) => s.channel === "online");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: CATEGORY_LABELS[service.category],
            item: `${siteUrl}/#daftar-layanan`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: `${siteUrl}/layanan/${service.slug}`,
          },
        ],
      },
      {
        "@type": "HowTo",
        name: `Cara Mengurus ${service.name}`,
        description: service.summary,
        step: service.steps.map((step, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `Berapa biaya resmi untuk mengurus ${service.shortName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Patokan tarif resmi (PNBP) untuk ${service.name} adalah ${service.priceSummary}. Detail komponen biaya bergantung pada kondisi pengurusan dan dapat dihitung pada kalkulator PNBP di halaman ini.`,
            },
          },
          {
            "@type": "Question",
            name: `Apa saja syarat berkas utama untuk mengurus ${service.shortName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Berkas utama yang umumnya diperlukan antara lain: ${primaryDocs.join("; ")}. Gunakan fitur checklist kondisi di atas untuk melihat daftar berkas yang tepat sesuai keperluan Anda.`,
            },
          },
          {
            "@type": "Question",
            name: `Berapa lama waktu proses pengurusan ${service.shortName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Estimasi waktu penyelesaian ${service.name} di ${service.agency} sekitar ${service.estimatedTime}.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah ${service.shortName} bisa diurus secara online?`,
            acceptedAnswer: {
              "@type": "Answer",
              text:
                onlineSteps.length > 0
                  ? `Ya, sebagian atau seluruh tahap pendaftaran ${service.shortName} dapat dimulai secara online (${onlineSteps[0].title}). Lihat detail langkah online vs datang langsung di panduan ini.`
                  : `Pengurusan ${service.shortName} umumnya memerlukan kehadiran langsung atau verifikasi fisik di kantor ${service.agency} setempat.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceWorkspace
        service={service}
        regions={regions}
        overrides={overrides}
      />
    </>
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
