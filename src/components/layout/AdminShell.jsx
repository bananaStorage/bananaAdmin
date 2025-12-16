"use client";

import AdminHeader from "@/components/layout/AdminHeader";
import AdminGuard from "@/components/layout/AdminGuard";
import Sidebar from "@/components/layout/Sidebar";

export default function AdminShell({ children }) {
  return (
    <AdminGuard>
      <div className="min-h-dvh flex flex-col">
        <AdminHeader />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </AdminGuard>
  );
}
