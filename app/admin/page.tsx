import type { Metadata } from "next";
import { AdminDashboardClient } from "../components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard — FICTION STUDIO",
  description:
    "Manage Fiction Studio website content, services, pricing, software used, portfolio projects, websites, apps, vision and inquiries.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
