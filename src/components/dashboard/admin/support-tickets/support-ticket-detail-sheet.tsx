"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  RotateCcw,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

import {
  buildReplyMailtoHref,
  formatTicketDateTime,
  SUPPORT_STATUS_META,
  SUPPORT_TOPIC_META,
} from "./support-tickets-utils";
import type { SupportTicket } from "./types";

type SupportTicketDetailSheetProps = {
  ticket: SupportTicket | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleStatus: (ticketId: string) => void;
  onSaveNote: (ticketId: string, note: string) => void;
};

export function SupportTicketDetailSheet({
  ticket,
  open,
  onOpenChange,
  onToggleStatus,
  onSaveNote,
}: SupportTicketDetailSheetProps) {
  const [noteDraft, setNoteDraft] = useState("");
  const [lastTicketId, setLastTicketId] = useState<string | null>(null);

  if (ticket && ticket.id !== lastTicketId) {
    setLastTicketId(ticket.id);
    setNoteDraft(ticket.internalNote);
  }

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.add({
        title: `${label} copied`,
        description: value,
        type: "success",
      });
    } catch {
      toast.add({
        title: `Could not copy ${label.toLowerCase()}`,
        type: "error",
      });
    }
  }

  function handleSaveNote() {
    if (!ticket) return;
    onSaveNote(ticket.id, noteDraft.trim());
    toast.add({
      title: "Internal note saved",
      description: `Saved locally for ${ticket.id}.`,
      type: "success",
    });
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 sm:max-w-lg"
      >
        {ticket ? (
          <>
            <SheetHeader className="gap-2 border-b border-border/70 pb-4">
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {ticket.id}
                </span>
                <Badge
                  variant="outline"
                  className={SUPPORT_STATUS_META[ticket.status].className}
                >
                  {SUPPORT_STATUS_META[ticket.status].label}
                </Badge>
                <Badge
                  variant="outline"
                  className={SUPPORT_TOPIC_META[ticket.topic].className}
                >
                  {SUPPORT_TOPIC_META[ticket.topic].label}
                </Badge>
              </div>
              <SheetTitle className="text-lg">{ticket.name}</SheetTitle>
              <SheetDescription>
                Submitted {formatTicketDateTime(ticket.createdAt)}
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5">
              {/* Contact & External Reply */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Requester
                </p>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2.5">
                  <span className="truncate text-sm font-medium">
                    {ticket.email}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy("Email", ticket.email)}
                    className="h-7 shrink-0 gap-1.5 px-2 text-xs"
                  >
                    <Copy className="size-3.5" aria-hidden="true" />
                    Copy
                  </Button>
                </div>

                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={buildReplyMailtoHref(ticket)}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                  variant="outline"
                  className="w-full gap-2"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Reply via Email
                  <ExternalLink
                    className="ml-auto size-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                </Button>
              </div>

              {/* Order ID */}
              {ticket.orderId ? (
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Order / Transaction ID
                  </p>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2">
                    <span className="font-mono text-sm font-medium">
                      {ticket.orderId}
                    </span>
                    <div className="flex items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleCopy("Order ID", ticket.orderId ?? "")
                        }
                        className="h-7 gap-1.5 px-2 text-xs"
                      >
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy
                      </Button>
                      <Button
                        nativeButton={false}
                        render={<Link href="/dashboard/admin/orders" />}
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 px-2 text-xs"
                      >
                        Orders
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}

              <Separator />

              {/* Full Message */}
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Message
                </p>
                <div className="rounded-lg border border-border bg-card p-3.5 text-sm leading-relaxed text-foreground">
                  {ticket.message}
                </div>
              </div>

              <Separator />

              {/* Internal Note (Admin-only) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ticket-internal-note"
                    className="text-xs font-medium tracking-wide text-muted-foreground uppercase"
                  >
                    Internal Note (Admin only)
                  </label>
                  <span className="text-[11px] text-muted-foreground">
                    Not sent to user
                  </span>
                </div>
                <Textarea
                  id="ticket-internal-note"
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  placeholder="e.g. Replied via Gmail on Dec 30, confirmed payment status..."
                  rows={3}
                />
                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleSaveNote}
                    disabled={noteDraft.trim() === ticket.internalNote}
                  >
                    Save Note
                  </Button>
                </div>
              </div>
            </div>

            <SheetFooter className="border-t border-border/70 bg-muted/20">
              <Button
                type="button"
                onClick={() => onToggleStatus(ticket.id)}
                variant={ticket.status === "open" ? "default" : "outline"}
                className="w-full gap-2"
              >
                {ticket.status === "open" ? (
                  <>
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    Mark as Resolved
                  </>
                ) : (
                  <>
                    <RotateCcw className="size-4" aria-hidden="true" />
                    Reopen Ticket
                  </>
                )}
              </Button>
            </SheetFooter>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
