import { AppHeader } from "@/components/app-header/app-header";
import AppSidebar from "@/components/app-sidebar/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { redirect } from "next/navigation";
import React from "react";

import { verifySession } from "@/lib/dal";
import { UserSession, UserType } from "@/types/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await verifySession();
  if (!session) {
    redirect("/login");
  }

  const user: UserSession = {
    username: session.username,
    email: session.email,
    avatar: session.avatar ?? undefined,
    role: session.role,
  };

  return (
    <section className="dashboard-layout">
      <SidebarProvider>
        <AppSidebar role={session.role} />
        <div className="flex min-h-screen w-full flex-col">
          <AppHeader user={user} />
          <main className="flex-1 overflow-auto">
            <div className="p-6">{children}</div>
          </main>
        </div>
      </SidebarProvider>
    </section>
  );
}
