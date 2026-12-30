import { ORDER_TABLE_COLUMNS } from "@/components/dashboard/admin/orders";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const SKELETON_ROWS = 8;
const SKELETON_STATS = 4;

export default function AdminOrdersLoading() {
  return (
    <div
      className="flex w-full min-w-0 flex-1 flex-col gap-5 p-4 md:p-6"
      role="status"
      aria-label="Loading orders"
    >
      <header className="flex flex-col gap-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: SKELETON_STATS }, (_, index) => (
          <Card key={index} size="sm" className="py-0">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-7 w-14" />
              </div>
              <Skeleton className="size-10 rounded-xl" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Skeleton className="h-8 w-full rounded-lg sm:max-w-sm sm:flex-1" />
        <Skeleton className="h-8 w-full rounded-lg sm:w-[160px]" />
      </div>

      <Card className="w-full min-w-0 max-w-full gap-0 overflow-hidden py-0">
        <Table className="w-full min-w-[940px]">
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              {ORDER_TABLE_COLUMNS.map((column) => (
                <TableHead
                  key={column.label}
                  className={cn(
                    "h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase",
                    column.className,
                  )}
                >
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {Array.from({ length: SKELETON_ROWS }, (_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24" />
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 rounded-full" />
                    <div className="flex flex-col gap-1.5">
                      <Skeleton className="h-3.5 w-28" />
                      <Skeleton className="h-3 w-40" />
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-10 rounded-lg" />
                    <div className="flex flex-col gap-1.5">
                      <Skeleton className="h-3.5 w-44" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="flex justify-end">
                    <Skeleton className="h-4 w-16" />
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <Skeleton className="h-6 w-20 rounded-full" />
                </TableCell>

                <TableCell className="px-4 py-3">
                  <Skeleton className="h-4 w-24" />
                </TableCell>

                <TableCell className="px-4 py-3">
                  <div className="flex justify-end">
                    <Skeleton className="h-7 w-16 rounded-full" />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
          Swipe to see all columns
        </p>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Skeleton className="h-3 w-36" />
        <div className="flex items-center justify-center gap-1 sm:justify-end">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
