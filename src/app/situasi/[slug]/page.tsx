import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon } from "@/components/Icons";
import { LifeEventTracker } from "@/components/LifeEventTracker";
import {
  getAllLifeEvents,
  getAllServices,
  getLifeEventBySlug,
} from "@/lib/repository";
import { getSiteUrl } from "@/lib/site";
import type { BureaucracyService } from "@/types/bureaucracy";

interface LifeEventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const bundles = await getAllLifeEvents();
  return bundles.map((bundle) => ({
    slug: bundle.slug,
  }));
}

export async function generateMetadata({
  params,
}: LifeEventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const bundle = await getLifeEventBySlug(slug);
  if (!bundle) {
    return { title: "Panduan situasi tidak ditemukan" };
  }
  const title = `Panduan ${bundle.title} — Urutan Urus Dokumen`;
  return {
    title,
    description: bundle.summary,
    alternates: {
      canonical: `/situasi/${bundle.slug}`,
    },
    openGraph: {
      title: `${title} — Urusin`,
      description: bundle.summary,
      url: `/situasi/${bundle.slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Panduan ${bundle.title} — Urusin`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Urusin`,
      description: bundle.summary,
      images: ["/og-image.png"],
    },
  };
}

function LifeEventFallback() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Memuat panduan situasi hidup">
      <div className="space-y-3 border-b border-[#e5e3dc] pb-6">
        <div className="h-5 w-40 rounded bg-[#ebe8e0]" />
        <div className="h-8 w-64 rounded bg-[#ebe8e0]" />
        <div className="h-4 w-full max-w-xl rounded bg-[#f3f1ea]" />
      </div>
      <div className="h-24 rounded-lg border border-[#fde68a] bg-[#fffbeb]" />
      <div className="h-36 rounded-lg border border-[#e5e3dc] bg-white" />
    </div>
  );
}

async function LifeEventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bundle, allServices] = await Promise.all([
    getLifeEventBySlug(slug),
    getAllServices(),
  ]);

  if (!bundle) {
    notFound();
  }

  const serviceBySlug = new Map(allServices.map((svc) => [svc.slug, svc]));
  const linkedServices: Record<string, BureaucracyService> = {};
  for (const step of bundle.steps) {
    const svc = serviceBySlug.get(step.serviceSlug);
    if (svc) {
      linkedServices[step.serviceSlug] = svc;
    }
  }

  const siteUrl = getSiteUrl();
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
            name: "Situasi Hidup",
            item: `${siteUrl}/#situasi-hidup`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: bundle.title,
            item: `${siteUrl}/situasi/${bundle.slug}`,
          },
        ],
      },
      {
        "@type": "HowTo",
        name: `Urutan Urus Dokumen: ${bundle.title}`,
        description: bundle.summary,
        step: bundle.steps.map((step) => ({
          "@type": "HowToStep",
          position: step.order,
          name: step.title,
          text: step.reason,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LifeEventTracker bundle={bundle} linkedServices={linkedServices} />
    </>
  );
}

export default function LifeEventDetailPage({ params }: LifeEventPageProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-5">
        <Link
          href="/#situasi-hidup"
          className="inline-flex items-center gap-1.5 text-sm text-stone-600 transition-colors hover:text-stone-900"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Kembali ke Situasi Hidup</span>
        </Link>
      </div>

      <Suspense fallback={<LifeEventFallback />}>
        <LifeEventDetailContent params={params} />
      </Suspense>
    </main>
  );
}
