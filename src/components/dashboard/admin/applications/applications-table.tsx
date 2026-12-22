import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { ApplicationTableRow } from "./application-table-row";
import { APPLICATION_TABLE_COLUMNS } from "./application-utils";
import type { AdminSellerApplicationListItem } from "./types";

type ApplicationsTableProps = {
  applications: AdminSellerApplicationListItem[];
};

export function ApplicationsTable({ applications }: ApplicationsTableProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <Table className="min-w-[760px]">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            {APPLICATION_TABLE_COLUMNS.map((column) => (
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
          {applications.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={APPLICATION_TABLE_COLUMNS.length}
                className="h-24 text-center text-sm text-muted-foreground"
              >
                No seller applications found.
              </TableCell>
            </TableRow>
          ) : (
            applications.map((application) => (
              <ApplicationTableRow
                key={application._id}
                application={application}
              />
            ))
          )}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>
    </Card>
  );
}
