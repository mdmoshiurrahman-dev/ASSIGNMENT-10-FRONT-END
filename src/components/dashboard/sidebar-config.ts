import {
  CreditCard,
  Flag,
  LayoutDashboard,
  Package,
  PlusCircle,
  ReceiptText,
  ShoppingBag,
  Star,
  Store,
  UserRound,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type DashboardRole = "buyer" | "seller" | "admin";

export type DashboardUser = {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
};

export type DashboardNavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export type DashboardNavGroup = {
  label: string;
  items: DashboardNavItem[];
};

export type DashboardRoleMeta = {
  label: string;
  title: string;
  badgeClassName: string;
  profileHref?: string;
};

export const dashboardRoleMeta: Record<DashboardRole, DashboardRoleMeta> = {
  buyer: {
    label: "Buyer",
    title: "Buyer Dashboard",
    badgeClassName: "bg-primary/10 text-primary ring-primary/20",
    profileHref: "/dashboard/buyer/profile",
  },
  seller: {
    label: "Seller",
    title: "Seller Dashboard",
    badgeClassName: "bg-accent text-accent-foreground ring-accent-foreground/15",
    profileHref: "/dashboard/seller/profile",
  },
  admin: {
    label: "Admin",
    title: "Admin Dashboard",
    badgeClassName: "bg-secondary text-secondary-foreground ring-secondary-foreground/15",
  },
};

export const dashboardNav: Record<DashboardRole, DashboardNavGroup[]> = {
  buyer: [
    {
      label: "Overview",
      items: [
        {
          title: "Overview",
          href: "/dashboard/buyer",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      label: "Activity",
      items: [
        {
          title: "Purchases",
          href: "/dashboard/buyer/purchases",
          icon: ShoppingBag,
        },
        {
          title: "Reviews",
          href: "/dashboard/buyer/reviews",
          icon: Star,
        },
      ],
    },
    {
      label: "Account",
      items: [
        {
          title: "Profile",
          href: "/dashboard/buyer/profile",
          icon: UserRound,
        },
      ],
    },
  ],
  seller: [
    {
      label: "Overview",
      items: [
        {
          title: "Overview",
          href: "/dashboard/seller",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      label: "Store",
      items: [
        {
          title: "My Products",
          href: "/dashboard/seller/products",
          icon: Package,
        },
        {
          title: "Add Product",
          href: "/dashboard/seller/products/add",
          icon: PlusCircle,
        },
      ],
    },
    {
      label: "Performance",
      items: [
        {
          title: "Sales",
          href: "/dashboard/seller/sales",
          icon: ReceiptText,
        },
        {
          title: "Earnings",
          href: "/dashboard/seller/earnings",
          icon: Wallet,
        },
        {
          title: "Reviews",
          href: "/dashboard/seller/reviews",
          icon: Star,
        },
      ],
    },
    {
      label: "Account",
      items: [
        {
          title: "Profile",
          href: "/dashboard/seller/profile",
          icon: UserRound,
        },
      ],
    },
  ],
  admin: [
    {
      label: "Overview",
      items: [
        {
          title: "Overview",
          href: "/dashboard/admin",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      label: "People",
      items: [
        {
          title: "Users",
          href: "/dashboard/admin/users",
          icon: UsersRound,
        },
        {
          title: "Seller Applications",
          href: "/dashboard/admin/sellers",
          icon: Store,
        },
      ],
    },
    {
      label: "Marketplace",
      items: [
        {
          title: "Products",
          href: "/dashboard/admin/products",
          icon: Package,
        },
        {
          title: "Orders",
          href: "/dashboard/admin/orders",
          icon: ReceiptText,
        },
        {
          title: "Payments",
          href: "/dashboard/admin/payments",
          icon: CreditCard,
        },
      ],
    },
    {
      label: "Moderation",
      items: [
        {
          title: "Reviews",
          href: "/dashboard/admin/reviews",
          icon: Flag,
        },
      ],
    },
  ],
};

export function normalizeRole(role?: string | null): DashboardRole | null {
  const normalized = role?.trim().toLowerCase();

  if (
    normalized === "buyer" ||
    normalized === "seller" ||
    normalized === "admin"
  ) {
    return normalized;
  }

  return null;
}

export function getRoleFromPathname(pathname: string): DashboardRole | null {
  const segment = pathname.split("/")[2];
  return normalizeRole(segment);
}

export function getRoleMeta(role: DashboardRole): DashboardRoleMeta {
  return dashboardRoleMeta[role];
}

export function isNavItemActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function findActiveNavItem(
  pathname: string,
  role: DashboardRole,
): DashboardNavItem | null {
  const items = dashboardNav[role].flatMap((group) => group.items);

  return (
    items
      .filter((item) => isNavItemActive(pathname, item.href))
      .sort((a, b) => b.href.length - a.href.length)[0] ?? null
  );
}
