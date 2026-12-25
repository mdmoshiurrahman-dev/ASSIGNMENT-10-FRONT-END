import type { ProductDetail } from "./product-detail-types";

export const dummyProductDetail: ProductDetail = {
  id: "aurora-saas-dashboard-ui-kit",
  title: "Aurora SaaS Dashboard UI Kit",
  category: "UI Kits",
  shortDescription:
    "A modern, dark-mode-ready SaaS dashboard kit built with React, Next.js, and Tailwind CSS. Includes 40+ responsive screens, reusable components, and Figma source files.",
  fullDescription:
    "Aurora is a production-ready SaaS dashboard UI kit designed for founders, designers, and developers who want to ship polished admin experiences faster.\n\nInside the package you will find 42 responsive screens covering analytics, billing, team management, onboarding, settings, and authentication flows. Every component is built with accessibility in mind and uses clean, token-based styling that works in both light and dark mode.\n\nThe download includes the complete Next.js + TypeScript source code, a Figma design file with organized components and variables, and a setup guide to get you from download to running app in under five minutes.\n\nThe kit is ideal for SaaS products, internal tools, analytics platforms, and client projects. Use it as a complete starting point or pick the individual screens you need.",
  thumbnail: "https://picsum.photos/seed/pixelmart-aurora-dashboard/1200/750",
  previewImages: [
    "https://picsum.photos/seed/pixelmart-aurora-analytics/1200/750",
    "https://picsum.photos/seed/pixelmart-aurora-billing/1200/750",
    "https://picsum.photos/seed/pixelmart-aurora-components/1200/750",
  ],
  regularPrice: 2499,
  discountPrice: 700,
  sellerName: "Nadia Rahman",
  averageRating: 4.7,
  reviewCount: 3,
  tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Dashboard", "Figma"],
  fileType: "ZIP",
  fileSize: 28_311_552,
  updatedAt: "2026-12-18T09:15:00.000Z",
  isWishlisted: false,
  reviews: [
    {
      id: "review-1",
      authorName: "Arif Hasan",
      rating: 5,
      comment:
        "Clean structure, great documentation, and the dark mode looks fantastic. Saved me days of work on our admin panel.",
      createdAt: "2026-12-14T11:20:00.000Z",
      isVerifiedPurchase: true,
    },
    {
      id: "review-2",
      authorName: "Maya Chowdhury",
      rating: 5,
      comment:
        "Exactly what I needed for my SaaS MVP. The Figma file is well organized and the components are easy to customize.",
      createdAt: "2026-12-08T16:45:00.000Z",
      isVerifiedPurchase: true,
    },
    {
      id: "review-3",
      authorName: "Tanvir Ahmed",
      rating: 4,
      comment:
        "Solid kit overall. A few screens could use more variants, but the code quality is excellent and setup was painless.",
      createdAt: "2026-11-29T08:10:00.000Z",
      isVerifiedPurchase: true,
    },
  ],
};

export function getDummyProductDetail(id: string): ProductDetail {
  const normalizedId = id.trim() || dummyProductDetail.id;

  return {
    ...dummyProductDetail,
    id: normalizedId,
  };
}
