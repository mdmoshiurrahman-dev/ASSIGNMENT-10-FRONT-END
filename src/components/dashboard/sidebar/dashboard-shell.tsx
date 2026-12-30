"use client";

import type { ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./app-sidebar";
import { DashboardHeader } from "./dashboard-header";
import { useSession } from "@/lib/auth-client";
import { DashboardSkeleton } from "./dashboard-skeleton";
import { DashboardRole, DashboardUser } from "./sidebar-config";

export function DashboardShell({ children }: { children: ReactNode }) {
  const {data, isPending} = useSession()
  if(isPending){
    return <DashboardSkeleton/>
  }

  return (
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar role={data?.user.role as DashboardRole} user={data?.user as DashboardUser} />
            <SidebarInset className="min-w-0">
              <DashboardHeader/>
              <div className="flex min-w-0 flex-1 flex-col">{children}</div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
  );
}
