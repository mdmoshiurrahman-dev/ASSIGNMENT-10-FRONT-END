export type SupportTicketTopic =
  | "account"
  | "payment"
  | "download"
  | "selling"
  | "reviews"
  | "other";

export type SupportTicketStatus = "open" | "resolved";

export type SupportTicket = {
  id: string;
  name: string;
  email: string;
  topic: SupportTicketTopic;
  orderId: string | null;
  message: string;
  status: SupportTicketStatus;
  createdAt: string;
  internalNote: string;
};
