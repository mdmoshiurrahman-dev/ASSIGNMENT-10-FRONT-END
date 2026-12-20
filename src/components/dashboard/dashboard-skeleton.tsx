import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const skeletonGroups = [
  { labelWidth: "w-16", itemWidths: ["w-24"] },
  { labelWidth: "w-14", itemWidths: ["w-24", "w-20"] },
  { labelWidth: "w-20", itemWidths: ["w-20", "w-24", "w-16"] },
  { labelWidth: "w-16", itemWidths: ["w-24"] },
];

export function DashboardSkeleton() {
  return (
    <SidebarProvider
      role="status"
      aria-label="Loading dashboard"
      aria-busy="true"
    >
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader className="pt-3">
          <div className="flex h-12 items-center gap-2.5 px-2">
            <Skeleton className="size-8 shrink-0 rounded-lg bg-primary/15" />
            <div className="grid gap-2 group-data-[collapsible=icon]:hidden">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-2.5 w-16" />
            </div>
          </div>
        </SidebarHeader>

        <SidebarSeparator className="mx-0 bg-sidebar-border/70" />

        <SidebarContent className="gap-1 py-2">
          {skeletonGroups.map((group, groupIndex) => (
            <SidebarGroup key={groupIndex} className="py-1">
              <SidebarGroupLabel className="px-3">
                <Skeleton className={cn("h-2.5", group.labelWidth)} />
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-1">
                  {group.itemWidths.map((itemWidth, itemIndex) => (
                    <SidebarMenuItem key={itemIndex}>
                      <div className="flex h-9 items-center gap-2.5 rounded-lg px-3">
                        <Skeleton className="size-4 shrink-0 rounded-sm" />
                        <Skeleton className={cn("h-3", itemWidth)} />
                      </div>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>

        <SidebarSeparator className="mx-0 bg-sidebar-border/70" />

        <SidebarFooter className="pb-3">
          <div className="flex h-12 items-center gap-2.5 rounded-lg px-2">
            <Skeleton className="size-8 shrink-0 rounded-lg" />
            <div className="grid flex-1 gap-2 group-data-[collapsible=icon]:hidden">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-2.5 w-32" />
            </div>
            <Skeleton className="size-4 rounded-sm group-data-[collapsible=icon]:hidden" />
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/70 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Skeleton className="size-7 rounded-md" />
            <Skeleton className="h-4 w-32 max-w-[50vw]" />
          </div>
          <div className="flex items-center gap-1.5">
            <Skeleton className="size-7 rounded-md" />
            <Skeleton className="size-9 rounded-lg" />
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 max-w-full" />
            <Skeleton className="h-4 w-80 max-w-full" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="size-8 rounded-lg bg-primary/10" />
                </div>
                <Skeleton className="mt-4 h-7 w-16" />
                <Skeleton className="mt-4 h-2.5 w-32" />
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-7">
            <div className="rounded-xl border border-border bg-card p-4 lg:col-span-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-2.5 w-48 max-w-full" />
                </div>
                <Skeleton className="h-7 w-20 rounded-md" />
              </div>
              <Skeleton className="mt-6 h-52 w-full rounded-lg" />
            </div>

            <div className="rounded-xl border border-border bg-card p-4 lg:col-span-3">
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-2.5 w-40 max-w-full" />
              </div>
              <div className="mt-5 space-y-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-32 max-w-full" />
                      <Skeleton className="h-2.5 w-24" />
                    </div>
                    <Skeleton className="h-6 w-14 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <span className="sr-only">Loading dashboard...</span>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
