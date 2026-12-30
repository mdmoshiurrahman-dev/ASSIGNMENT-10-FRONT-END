"use client";

import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { fetcher } from "@/lib/fetcher";
import { getJwtTokenInClient } from "@/lib/getJwtInClient";

import { SupportTicketDetailSheet } from "./support-ticket-detail-sheet";
import type {
  SupportTicket,
  SupportTicketStatus,
  UpdateSupportTicketResponse,
} from "./types";

type SupportTicketViewButtonProps = {
  ticket: SupportTicket;
};

export function SupportTicketViewButton({
  ticket,
}: SupportTicketViewButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<SupportTicketStatus>(ticket.status);
  const [internalNote, setInternalNote] = useState(ticket.internalNote ?? "");
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isSavingNote, setIsSavingNote] = useState(false);

  async function patchTicket(payload: {
    status?: SupportTicketStatus;
    internalNote?: string;
  }): Promise<boolean> {
    const token = await getJwtTokenInClient();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/support-tickets/${ticket.id}`;
    const res = await fetcher(url, token, "PATCH", payload);
    const json = (await res.json().catch(() => null)) as
      | UpdateSupportTicketResponse
      | null;

    if (!res.ok || !json?.success) {
      toast.add({
        title: "Update failed",
        description: "Could not update support ticket.",
        type: "error",
      });
      return false;
    }

    if (payload.status) {
      setStatus(payload.status);
    }
    if (payload.internalNote) {
      setInternalNote(payload.internalNote);
    }
    router.refresh();
    return true;
  }

  async function handleToggleStatus() {
    if (isUpdatingStatus) return;

    const nextStatus: SupportTicketStatus =
      status === "open" ? "resolved" : "open";

    setIsUpdatingStatus(true);
    try {
      const success = await patchTicket({ status: nextStatus });
      if (success) {
        toast.add({
          title:
            nextStatus === "resolved"
              ? "Ticket marked resolved"
              : "Ticket reopened",
          description: `Status updated for ${ticket.name}.`,
          type: "success",
        });
      }
    } catch {
      toast.add({
        title: "Update failed",
        description: "Network error. Please try again.",
        type: "error",
      });
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  async function handleSaveNote(note: string) {
    if (isSavingNote) return;

    setIsSavingNote(true);
    try {
      const success = await patchTicket({ internalNote: note });
      if (success) {
        toast.add({
          title: "Internal note saved",
          description: `Note updated for ${ticket.name}.`,
          type: "success",
        });
      }
    } catch {
      toast.add({
        title: "Could not save note",
        description: "Network error. Please try again.",
        type: "error",
      });
    } finally {
      setIsSavingNote(false);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
        className="h-8 gap-1.5"
      >
        <Eye className="size-3.5" aria-hidden="true" />
        View
      </Button>

      <SupportTicketDetailSheet
        ticket={{ ...ticket, status, internalNote }}
        open={open}
        onOpenChange={setOpen}
        isUpdatingStatus={isUpdatingStatus}
        isSavingNote={isSavingNote}
        onToggleStatus={handleToggleStatus}
        onSaveNote={handleSaveNote}
      />
    </>
  );
}
