import type { Metadata } from "next";
import { AdminReportsPanel } from "@/components/AdminReportsPanel";

export const metadata: Metadata = {
  title: "Moderasi Laporan",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminReportsPage() {
  return <AdminReportsPanel />;
}
