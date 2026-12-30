import type { SupportTicket } from "./types";

export const DUMMY_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "TKT-1042",
    name: "Amina Rahman",
    email: "amina.rahman@example.com",
    topic: "payment",
    orderId: "ORD-88412",
    message:
      "My SSLCommerz payment was deducted from my card about 30 minutes ago, but the order still shows as Pending and the download button hasn't unlocked. Please check transaction ORD-88412.",
    status: "open",
    createdAt: "2026-12-30T10:15:00Z",
    internalNote: "",
  },
  {
    id: "TKT-1041",
    name: "Daniel Kim",
    email: "daniel.kim@example.com",
    topic: "download",
    orderId: "ORD-88397",
    message:
      "When I click Download on the Minimal Portfolio UI Kit, the link returns a 403 error after a few seconds. I tried both Chrome and Firefox with the same result.",
    status: "open",
    createdAt: "2026-12-30T08:40:00Z",
    internalNote: "",
  },
  {
    id: "TKT-1040",
    name: "Nadia Hossain",
    email: "nadia.hossain@example.com",
    topic: "selling",
    orderId: null,
    message:
      "I updated my store description and contact email yesterday, and the status is still pending. Could you let me know how long store update reviews usually take?",
    status: "open",
    createdAt: "2026-12-29T16:22:00Z",
    internalNote: "Checked store-update-review queue; still awaiting review.",
  },
  {
    id: "TKT-1039",
    name: "Lucas Meyer",
    email: "lucas.meyer@example.com",
    topic: "account",
    orderId: null,
    message:
      "I signed up with Google last month and now I am trying to log in with the same email on a new laptop, but it says my account session expired repeatedly.",
    status: "open",
    createdAt: "2026-12-29T13:05:00Z",
    internalNote: "",
  },
  {
    id: "TKT-1038",
    name: "Farhan Ahmed",
    email: "farhan.ahmed@example.com",
    topic: "payment",
    orderId: "ORD-88240",
    message:
      "I accidentally clicked checkout twice and want to confirm that only one charge went through for the React Dashboard Template.",
    status: "resolved",
    createdAt: "2026-12-28T19:30:00Z",
    internalNote: "Verified in Payments tab — only 1 Paid transaction. Replied via email on Dec 29.",
  },
  {
    id: "TKT-1037",
    name: "Sophia Patel",
    email: "sophia.patel@example.com",
    topic: "reviews",
    orderId: "ORD-88195",
    message:
      "Someone left a 1-star review on my icon pack saying it is missing SVG files, even though all 200 SVGs are inside the ZIP folder. Can someone take a look?",
    status: "open",
    createdAt: "2026-12-28T14:50:00Z",
    internalNote: "",
  },
  {
    id: "TKT-1036",
    name: "Tariq Mahmud",
    email: "tariq.mahmud@example.com",
    topic: "other",
    orderId: null,
    message:
      "Do you offer educational discounts or bulk licenses for university design labs purchasing templates for students?",
    status: "open",
    createdAt: "2026-12-27T11:10:00Z",
    internalNote: "",
  },
  {
    id: "TKT-1035",
    name: "Elena Vance",
    email: "elena.vance@example.com",
    topic: "download",
    orderId: "ORD-88011",
    message:
      "The ZIP file for the Notion Freelance OS downloaded fine, but macOS says the archive is incomplete. Could you check if the uploaded file is corrupted?",
    status: "resolved",
    createdAt: "2026-12-26T09:20:00Z",
    internalNote: "Confirmed seller re-uploaded file; emailed buyer to re-download.",
  },
  {
    id: "TKT-1034",
    name: "Marcus Chen",
    email: "marcus.chen@example.com",
    topic: "selling",
    orderId: "ORD-87964",
    message:
      "My net earnings on the dashboard look slightly different than expected for order ORD-87964. Can you confirm how the 10% platform commission is calculated on discounted products?",
    status: "resolved",
    createdAt: "2026-12-25T15:45:00Z",
    internalNote: "Explained 10% commission applies to effectivePrice. Replied via email.",
  },
];
