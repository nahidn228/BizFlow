export interface NavItem {
  title: string;
  href: string;
  icon: string;
  description: string;
  phase: number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const ERP_NAVIGATION: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/",
        icon: "LayoutDashboard",
        description: "Executive business overview, revenue, sales, inventory & alerts",
        phase: 1,
      },
    ],
  },
  {
    label: "CRM & Sales",
    items: [
      {
        title: "CRM & Leads",
        href: "/crm",
        icon: "Target",
        description: "Lead pipeline, opportunities, communication history & conversion",
        phase: 3,
      },
      {
        title: "Customers",
        href: "/customers",
        icon: "Users",
        description: "Customer directory, billing/shipping addresses & balances",
        phase: 3,
      },
      {
        title: "Sales",
        href: "/sales",
        icon: "ShoppingCart",
        description: "Quotations, sales orders, fulfilment, invoices & payments",
        phase: 6,
      },
    ],
  },
  {
    label: "Catalog & Stock",
    items: [
      {
        title: "Products",
        href: "/products",
        icon: "Package",
        description: "Product catalog, categories, SKUs, barcodes & pricing",
        phase: 3,
      },
      {
        title: "Inventory",
        href: "/inventory",
        icon: "Warehouse",
        description: "Warehouses, available vs. reserved stock, transfers & movements",
        phase: 4,
      },
    ],
  },
  {
    label: "Procurement",
    items: [
      {
        title: "Suppliers",
        href: "/suppliers",
        icon: "Building2",
        description: "Supplier directory, purchase history & payment status",
        phase: 5,
      },
      {
        title: "Purchasing",
        href: "/purchasing",
        icon: "ClipboardList",
        description: "Purchase quotations, orders, partial deliveries & goods receipts",
        phase: 5,
      },
    ],
  },
  {
    label: "Finance & Ops",
    items: [
      {
        title: "Finance",
        href: "/finance",
        icon: "Landmark",
        description: "Revenue, expenses, payments, cash-flow & estimated P&L",
        phase: 7,
      },
      {
        title: "HR & Staff",
        href: "/hr",
        icon: "IdCard",
        description: "Employees, departments, attendance & leave requests",
        phase: 8,
      },
      {
        title: "Projects",
        href: "/projects",
        icon: "FolderKanban",
        description: "Projects, assigned staff, tasks, deadlines & progress",
        phase: 8,
      },
      {
        title: "Support",
        href: "/support",
        icon: "LifeBuoy",
        description: "Customer support tickets, priorities & resolution history",
        phase: 8,
      },
    ],
  },
  {
    label: "Intelligence & Admin",
    items: [
      {
        title: "Reports",
        href: "/reports",
        icon: "BarChart3",
        description: "Sales, inventory, finance & performance reports with CSV export",
        phase: 7,
      },
      {
        title: "AI Assistant",
        href: "/assistant",
        icon: "Sparkles",
        description: "Gemini-powered grounded business assistant",
        phase: 9,
      },
      {
        title: "Settings",
        href: "/settings",
        icon: "Settings",
        description: "Organization, branches, users, roles, permissions & audit logs",
        phase: 2,
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = ERP_NAVIGATION.flatMap(
  (group) => group.items
);

export function findNavItemByPath(pathname: string): NavItem | undefined {
  if (pathname === "/") {
    return ALL_NAV_ITEMS.find((item) => item.href === "/");
  }
  return ALL_NAV_ITEMS.find(
    (item) => item.href !== "/" && pathname.startsWith(item.href)
  );
}
