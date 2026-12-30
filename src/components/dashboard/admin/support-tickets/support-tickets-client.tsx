"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Eye,
  Inbox,
  LifeBuoy,
  Search,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

import { SupportTicketDetailSheet } from "./support-ticket-detail-sheet";
import { DUMMY_SUPPORT_TICKETS } from "./support-tickets-data";
import {
  formatTicketDate,
  SUPPORT_STATUS_META,
  SUPPORT_TOPIC_META,
  SUPPORT_TOPIC_OPTIONS,
} from "./support-tickets-utils";
import type {
  SupportTicket,
  SupportTicketStatus,
  SupportTicketTopic,
} from "./types";

type StatusTab = "all" | SupportTicketStatus;
type TopicFilter = "all" | SupportTicketTopic;
type SortOrder = "newest" | "oldest";

const PAGE_SIZE = 6;

const STATUS_TABS: { value: StatusTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "resolved", label: "Resolved" },
];

export function SupportTicketsClient() {
  const [tickets, setTickets] = useState<SupportTicket[]>(DUMMY_SUPPORT_TICKETS);
  const [activeTab, setActiveTab] = useState<StatusTab>("all");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((ticket) => ticket.status === "open").length;
    const resolved = total - open;
    const paymentIssues = tickets.filter(
      (ticket) => ticket.topic === "payment" && ticket.status === "open",
    ).length;

    return { total, open, resolved, paymentIssues };
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return tickets
      .filter((ticket) => {
        if (activeTab !== "all" && ticket.status !== activeTab) return false;
        if (topicFilter !== "all" && ticket.topic !== topicFilter) return false;

        if (!normalizedSearch) return true;

        return (
          ticket.id.toLowerCase().includes(normalizedSearch) ||
          ticket.name.toLowerCase().includes(normalizedSearch) ||
          ticket.email.toLowerCase().includes(normalizedSearch) ||
          (ticket.orderId?.toLowerCase().includes(normalizedSearch) ?? false) ||
          ticket.message.toLowerCase().includes(normalizedSearch)
        );
      })
      .sort((a, b) => {
        const diff =
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return sortOrder === "newest" ? diff : -diff;
      });
  }, [tickets, activeTab, topicFilter, sortOrder, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedTickets = filteredTickets.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const selectedTicket =
    tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;

  const hasActiveFilters =
    activeTab !== "all" ||
    topicFilter !== "all" ||
    searchQuery.trim().length > 0;

  function handleResetFilters() {
    setActiveTab("all");
    setTopicFilter("all");
    setSearchQuery("");
    setSortOrder("newest");
    setCurrentPage(1);
  }

  function handleOpenTicket(ticketId: string) {
    setSelectedTicketId(ticketId);
    setSheetOpen(true);
  }

  function handleToggleStatus(ticketId: string) {
    let nextStatus: SupportTicketStatus = "resolved";

    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        nextStatus = ticket.status === "open" ? "resolved" : "open";
        return { ...ticket, status: nextStatus };
      }),
    );

    toast.add({
      title:
        nextStatus === "resolved" ? "Ticket marked resolved" : "Ticket reopened",
      description: `${ticketId} status updated locally.`,
      type: "success",
    });
  }

  function handleSaveNote(ticketId: string, note: string) {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, internalNote: note } : ticket,
      ),
    );
  }

  async function handleCopyOrderId(orderId: string) {
    try {
      await navigator.clipboard.writeText(orderId);
      toast.add({
        title: "Order ID copied",
        description: orderId,
        type: "success",
      });
    } catch {
      toast.add({
        title: "Could not copy order ID",
        type: "error",
      });
    }
  }

  const statCards = [
    {
      label: "Total Tickets",
      value: stats.total,
      icon: LifeBuoy,
      iconClass: "bg-primary/10 text-primary",
    },
    {
      label: "Open",
      value: stats.open,
      icon: Clock,
      iconClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Open Payment Issues",
      value: stats.paymentIssues,
      icon: CreditCard,
      iconClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <div className="flex-1 space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Support Tickets</h1>
          <p className="text-sm text-muted-foreground">
            Review incoming customer inquiries, track internal status, and
            follow up via email.
          </p>
        </div>
        <Badge variant="outline" className="w-fit text-xs text-muted-foreground">
          Sample data (UI preview)
        </Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="py-4">
              <CardContent className="flex items-center justify-between gap-3 px-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
                </div>
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",
                    stat.iconClass,
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabs + Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav
          aria-label="Ticket status filter"
          className="inline-flex w-fit items-center gap-0.5 rounded-lg border border-border bg-muted/60 p-0.5"
        >
          {STATUS_TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            const count =
              tab.value === "all"
                ? stats.total
                : tab.value === "open"
                  ? stats.open
                  : stats.resolved;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  setActiveTab(tab.value);
                  setCurrentPage(1);
                }}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors sm:text-sm",
                  isActive
                    ? "bg-card font-semibold text-foreground shadow-sm"
                    : "font-medium text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-64 lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, order ID..."
              aria-label="Search support tickets"
              className="h-9 bg-background pr-9 pl-8"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-1 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <Select
            value={topicFilter}
            onValueChange={(value) => {
              if (value) {
                setTopicFilter(value as TopicFilter);
                setCurrentPage(1);
              }
            }}
          >
            <SelectTrigger className="h-9 w-full bg-background sm:w-44">
              <SelectValue placeholder="All topics" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All topics</SelectItem>
              {SUPPORT_TOPIC_OPTIONS.map((topic) => (
                <SelectItem key={topic.value} value={topic.value}>
                  {topic.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sortOrder}
            onValueChange={(value) => {
              if (value) {
                setSortOrder(value as SortOrder);
                setCurrentPage(1);
              }
            }}
          >
            <SelectTrigger className="h-9 w-full bg-background sm:w-36">
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table or Empty State */}
      {paginatedTickets.length === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Inbox className="size-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-base font-semibold">No support tickets found</h2>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
          {hasActiveFilters ? (
            <Button variant="outline" size="sm" onClick={handleResetFilters}>
              Reset filters
            </Button>
          ) : null}
        </Card>
      ) : (
        <Card className="w-full min-w-0 max-w-full gap-0 overflow-hidden py-0">
          <Table className="w-full min-w-[820px]" aria-label="Support tickets">
            <TableHeader className="bg-muted/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Ticket
                </TableHead>
                <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  User
                </TableHead>
                <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Topic
                </TableHead>
                <TableHead className="h-10 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Order ID
                </TableHead>
                <TableHead className="h-10 max-w-[240px] text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Message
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
              {paginatedTickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  className="cursor-pointer"
                  onClick={() => handleOpenTicket(ticket.id)}
                >
                  <TableCell className="font-mono text-xs font-medium text-muted-foreground">
                    {ticket.id}
                  </TableCell>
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
                      className={SUPPORT_TOPIC_META[ticket.topic].className}
                    >
                      {SUPPORT_TOPIC_META[ticket.topic].label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {ticket.orderId ? (
                      <div className="inline-flex items-center gap-1">
                        <span className="font-mono text-xs font-medium">
                          {ticket.orderId}
                        </span>
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleCopyOrderId(ticket.orderId ?? "");
                          }}
                          aria-label={`Copy ${ticket.orderId}`}
                          className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Copy className="size-3" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-[240px]">
                    <p className="truncate text-sm text-muted-foreground">
                      {ticket.message}
                    </p>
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
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleOpenTicket(ticket.id);
                      }}
                      className="h-8 gap-1.5"
                    >
                      <Eye className="size-3.5" aria-hidden="true" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <p className="border-t border-border/70 px-4 py-2 text-xs text-muted-foreground sm:hidden">
            Swipe to see all columns
          </p>

          {/* Pagination Footer */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-border/70 px-4 py-3 text-xs text-muted-foreground sm:flex-row">
            <span>
              Showing{" "}
              <strong className="font-medium text-foreground">
                {(safePage - 1) * PAGE_SIZE + 1}–
                {Math.min(safePage * PAGE_SIZE, filteredTickets.length)}
              </strong>{" "}
              of{" "}
              <strong className="font-medium text-foreground">
                {filteredTickets.length}
              </strong>{" "}
              tickets
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={safePage <= 1}
                className="h-8"
              >
                Previous
              </Button>
              <span className="tabular-nums">
                Page {safePage} of {totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={safePage >= totalPages}
                className="h-8"
              >
                Next
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Detail Slide-over */}
      <SupportTicketDetailSheet
        ticket={selectedTicket}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onToggleStatus={handleToggleStatus}
        onSaveNote={handleSaveNote}
      />
    </div>
  );
}
