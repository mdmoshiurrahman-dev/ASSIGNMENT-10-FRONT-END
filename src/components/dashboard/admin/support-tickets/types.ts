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
  internalNote?: string;
};

export type SupportTicketsResponse = {
  success: boolean;
  message?: string;
  data?: {
    items: SupportTicket[];
    counts: {
      total: number;
      open: number;
      resolved: number;
      paymentIssues: number;
    };
    meta: {
      totalCount: number;
      currentPage: number;
      totalPages: number;
      pageSize: number;
    };
  };
};

export type UpdateSupportTicketResponse = {
  success: boolean;
};
