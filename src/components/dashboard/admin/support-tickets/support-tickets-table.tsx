import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { SupportTicketViewButton } from "./support-ticket-view-button";
import { SupportTicketsPagination } from "./support-tickets-pagination";
import {
  formatTicketDate,
  SUPPORT_STATUS_META,
  SUPPORT_TOPIC_META,
} from "./support-tickets-utils";
import type { SupportTicket } from "./types";

type SupportTicketsTableProps = {
  tickets: SupportTicket[];
  currentPage: number;
  totalPages: number;
  status: string;
  sort: string;
};

export function SupportTicketsTable({
  tickets,
  currentPage,
  totalPages,
  status,
  sort,
}: SupportTicketsTableProps) {
  return (
    <Card className="w-full min-w-0 max-w-full gap-0 overflow-hidden py-0">
      <Table className="w-full min-w-[640px]" aria-label="Support tickets">
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              User
            </TableHead>
            <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Topic
            </TableHead>
            <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Status
            </TableHead>
            <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Submitted
            </TableHead>
            <TableHead className="h-10 text-right text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell>
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">
                    {ticket.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {ticket.email}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    (SUPPORT_TOPIC_META[ticket.topic] ?? SUPPORT_TOPIC_META.other)
                      .className
                  }
                >
                  {(SUPPORT_TOPIC_META[ticket.topic] ?? SUPPORT_TOPIC_META.other)
                    .label}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={SUPPORT_STATUS_META[ticket.status].className}
                >
                  {SUPPORT_STATUS_META[ticket.status].label}
                </Badge>
              </TableCell>
              <TableCell className="text-xs whitespace-nowrap text-muted-foreground">
                {formatTicketDate(ticket.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                <SupportTicketViewButton ticket={ticket} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
        Swipe to see all columns
      </p>

      <SupportTicketsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        status={status}
        sort={sort}
      />
    </Card>
  );
}
