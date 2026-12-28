import type {
  SellerOrder,
  SellerOrderFilters,
  SellerOrderPaymentStatus,
  SellerOrdersResult,
  SellerProductDetail,
} from "./types";

export const SELLER_ORDERS_PAGE_SIZE = 8;

const APPROVED_PRODUCT: Omit<SellerProductDetail, "_id"> = {
  title: "Nova SaaS Landing Page Template",
  thumbnail:
    "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
  category: "Website Templates",
  shortDescription:
    "Conversion-focused SaaS landing page built with Next.js and Tailwind CSS.",
  fullDescription:
    "Nova is a conversion-focused SaaS landing page template built with Next.js and Tailwind CSS.\n\nIt includes a responsive hero, feature grid, pricing section, testimonial slider, FAQ, and reusable call-to-action blocks. Every section is componentized and easy to customize with your own brand colors and copy.",
  tags: ["template", "react", "nextjs", "modern"],
  status: "approved",
  regularPrice: 3200,
  discountPrice: 2400,
  totalSales: 12,
  rejectionReason: null,
  previewImages: [
    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  ],
  digitalFile: {
    originalFilename: "nova-saas-landing-template-v2.zip",
    resourceType: "raw",
    size: 5_452_800,
  },
  createdAt: "2026-11-05T08:30:00.000Z",
  updatedAt: "2026-12-27T09:15:00.000Z",
};

const DUMMY_PRODUCT_OVERRIDES: Record<
  string,
  Partial<SellerProductDetail>
> = {
  "pm-prd-1004": {
    title: "Minimal Portfolio Template",
    thumbnail:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    category: "Website Templates",
    shortDescription:
      "Clean single-page portfolio template for designers and frontend developers.",
    fullDescription:
      "A clean, minimal single-page portfolio template for designers and frontend developers.\n\nIncludes an about section, selected work grid, services list, and contact form. Built with semantic HTML and responsive CSS so it is easy to adapt to any personal brand.",
    tags: ["template", "minimal", "html-css"],
    status: "pending",
    regularPrice: 1800,
    discountPrice: 1400,
    totalSales: 0,
    rejectionReason: null,
    previewImages: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1400&q=80",
    ],
    digitalFile: {
      originalFilename: "minimal-portfolio-template.zip",
      resourceType: "raw",
      size: 2_310_400,
    },
    createdAt: "2026-12-27T07:45:00.000Z",
    updatedAt: "2026-12-27T07:45:00.000Z",
  },
  "pm-prd-1009": {
    title: "Abstract Gradient Background Pack",
    thumbnail:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
    category: "Graphics",
    shortDescription:
      "40 high-resolution abstract gradient backgrounds for social and web use.",
    fullDescription:
      "A pack of 40 high-resolution abstract gradient backgrounds for social media posts, presentations, and website hero sections.\n\nEach background is delivered as a high-quality PNG with a 16:9 aspect ratio and can be cropped for square or vertical formats.",
    tags: ["graphics", "modern"],
    status: "rejected",
    regularPrice: 900,
    discountPrice: null,
    totalSales: 0,
    rejectionReason:
      "Preview images contain third-party brand logos. Remove them and resubmit.",
    previewImages: [
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
    ],
    digitalFile: {
      originalFilename: "abstract-gradient-pack.zip",
      resourceType: "raw",
      size: 18_874_368,
    },
    createdAt: "2026-12-18T10:30:00.000Z",
    updatedAt: "2026-12-23T15:25:00.000Z",
  },
};

export function getDummySellerProductDetail(
  id: string,
): SellerProductDetail | null {
  const normalizedId = id.trim();

  if (!normalizedId) {
    return null;
  }

  return {
    ...APPROVED_PRODUCT,
    ...(DUMMY_PRODUCT_OVERRIDES[normalizedId] ?? {}),
    _id: normalizedId,
  };
}

const DUMMY_BUYERS = [
  { name: "Rahim Ahmed", email: "rahim.ahmed@example.com" },
  { name: "Nusrat Jahan", email: "nusrat.jahan@example.com" },
  { name: "Tanvir Hasan", email: "tanvir.hasan@example.com" },
  { name: "Sadia Islam", email: "sadia.islam@example.com" },
  { name: "Mehedi Karim", email: "mehedi.karim@example.com" },
  { name: "Farhana Akter", email: "farhana.akter@example.com" },
  { name: "Arif Hossain", email: "arif.hossain@example.com" },
  { name: "Jannatul Ferdous", email: "jannatul.ferdous@example.com" },
];

const DUMMY_ORDER_STATUSES: SellerOrderPaymentStatus[] = [
  "Paid",
  "Paid",
  "Pending",
  "Paid",
  "Failed",
  "Paid",
  "Paid",
  "Pending",
  "Paid",
  "Paid",
  "Failed",
  "Paid",
  "Paid",
  "Pending",
  "Paid",
  "Paid",
  "Failed",
  "Paid",
];

const FIRST_DUMMY_ORDER_DATE = new Date("2026-12-27T10:30:00.000Z");
const HOURS_BETWEEN_ORDERS = 26;

function buildDummyOrders(unitPrice: number): SellerOrder[] {
  return DUMMY_ORDER_STATUSES.map((paymentStatus, index) => {
    const createdAt = new Date(
      FIRST_DUMMY_ORDER_DATE.getTime() -
        index * HOURS_BETWEEN_ORDERS * 60 * 60 * 1000,
    );

    return {
      _id: `67d0a1b2c3d4e5f6a7b8${String(index + 1).padStart(4, "0")}`,
      buyer: DUMMY_BUYERS[index % DUMMY_BUYERS.length],
      paymentStatus,
      finalAmount: unitPrice,
      createdAt: createdAt.toISOString(),
      paidAt:
        paymentStatus === "Paid"
          ? new Date(createdAt.getTime() + 5 * 60 * 1000).toISOString()
          : null,
    };
  });
}

export function getDummySellerOrders(
  productId: string,
  filters: SellerOrderFilters,
): SellerOrdersResult {
  const product = getDummySellerProductDetail(productId);
  const pageSize = SELLER_ORDERS_PAGE_SIZE;
  const emptyMeta = {
    totalCount: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize,
  };

  if (!product || product.status !== "approved") {
    return { orders: [], meta: emptyMeta };
  }

  const allOrders = buildDummyOrders(
    product.discountPrice ?? product.regularPrice,
  );
  const filteredOrders =
    filters.status === "all"
      ? allOrders
      : allOrders.filter(
          (order) => order.paymentStatus.toLowerCase() === filters.status,
        );

  const totalCount = filteredOrders.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  const requestedPage =
    filters.page > 0 && Number.isInteger(filters.page) ? filters.page : 1;
  const currentPage = totalPages > 0 ? Math.min(requestedPage, totalPages) : 1;
  const startIndex = (currentPage - 1) * pageSize;

  return {
    orders: filteredOrders.slice(startIndex, startIndex + pageSize),
    meta: { totalCount, currentPage, totalPages, pageSize },
  };
}
