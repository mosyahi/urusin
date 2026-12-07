import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LifeEventTracker } from "@/components/LifeEventTracker";
import {
  getAllLifeEvents,
  getAllServices,
  getLifeEventBySlug,
} from "@/lib/repository";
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
  return {
    title: `Panduan ${bundle.title} — Urutan Urus Dokumen`,
    description: bundle.summary,
  };
}

export default async function LifeEventDetailPage({
  params,
}: LifeEventPageProps) {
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

  return <LifeEventTracker bundle={bundle} linkedServices={linkedServices} />;
}
