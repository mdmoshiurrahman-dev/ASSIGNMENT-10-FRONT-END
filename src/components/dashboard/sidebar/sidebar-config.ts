import {
  ClipboardCheck,
  CreditCard,
  Flag,
  LayoutDashboard,
  Package,
  PersonStanding,
  PlusCircle,
  ReceiptText,
  ShoppingBag,
  ShoppingCart,
  Star,
  Store,
  UserRound,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type DashboardRole = "buyer" | "seller" | "admin";

export type DashboardUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
};

type DashboardNavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

type DashboardNavGroup = {
  label: string;
  items: DashboardNavItem[];
};

type DashboardRoleMeta = {
  label: string;
  badgeClassName: string;
  profileHref?: string;
};

const dashboardRoleMeta: Record<DashboardRole, DashboardRoleMeta> = {
  buyer: {
    label: "Buyer",
    badgeClassName: "bg-primary/10 text-primary ring-primary/20",
    profileHref: "/dashboard/buyer/profile",
  },
  seller: {
    label: "Seller",
    badgeClassName:
      "bg-accent text-accent-foreground ring-accent-foreground/15",
    profileHref: "/dashboard/seller/profile",
  },
  admin: {
    label: "Admin",
    badgeClassName:
      "bg-secondary text-secondary-foreground ring-secondary-foreground/15",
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
          title: "Become a Seller",
          href: "/dashboard/buyer/seller_application",
          icon: PersonStanding,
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
          href: "/dashboard/seller/create",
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
          title: "Withdraw",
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
      label: "My Shopping",
      items: [
        {
          title: "Shopping Summary",
          href: "/dashboard/seller/shopping",
          icon: ShoppingCart,
        },
        {
          title: "Purchases",
          href: "/dashboard/seller/purchases",
          icon: ShoppingBag,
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
        {
          title: "Store Update Review",
          href: "/dashboard/admin/store-update-review",
          icon: ClipboardCheck,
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
          title: "Support Tickets",
          href: "/dashboard/admin/support-tickets",
          icon: Flag,
        },
      ],
    },
  ],
};

export function getRoleMeta(role: DashboardRole): DashboardRoleMeta {
  return dashboardRoleMeta[role];
}

function isNavItemActive(pathname: string, href: string): boolean {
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
