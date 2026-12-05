export interface ModuleSpec {
  title: string;
  description: string;
  phase: number;
  capabilities: string[];
}

export const MODULE_SPECS: Record<string, ModuleSpec> = {
  crm: {
    title: "CRM & Leads",
    description:
      "Lead management, pipeline stages, activity tracking, and lead-to-customer conversion.",
    phase: 3,
    capabilities: [
      "Lead pipeline across New, Contacted, Qualified, Proposal, Won, and Lost stages",
      "Atomic conversion from Won Lead to Customer and Opportunity",
      "Communication history, activity logs, and follow-up reminders",
    ],
  },
  customers: {
    title: "Customer Management",
    description:
      "Centralized customer directory, addresses, purchase history, and outstanding balances.",
    phase: 3,
    capabilities: [
      "Create, edit, search, sort, filter, and paginate customers",
      "Multiple billing and shipping addresses per customer",
      "Customer profile with order history, balance tracking, and activity timeline",
    ],
  },
  sales: {
    title: "Sales Management",
    description:
      "End-to-end quote-to-cash workflow: quotations, sales orders, fulfilment, invoices, and payments.",
    phase: 6,
    capabilities: [
      "Multi-line quotations and sales orders with automatic tax and discount calculation",
      "Inventory reservation on confirmation and stock deduction on fulfilment",
      "Printable invoices and payment tracking linked to Finance",
    ],
  },
  products: {
    title: "Product Catalog",
    description:
      "Product catalog, categories, unique SKUs, barcodes, pricing, and stock thresholds.",
    phase: 3,
    capabilities: [
      "Product categories and catalog status management",
      "Per-organization unique SKU enforcement and barcode fields",
      "Cost price, selling price, tax categories, and minimum stock levels",
    ],
  },
  inventory: {
    title: "Inventory & Warehouses",
    description:
      "Multi-warehouse stock tracking, reservations, adjustments, transfers, and movement history.",
    phase: 4,
    capabilities: [
      "Multiple warehouses and bin locations with available vs. reserved stock math",
      "Transactional stock adjustments and inter-warehouse transfers",
      "Idempotent StockMovement ledger preventing negative stock and duplicates",
    ],
  },
  suppliers: {
    title: "Supplier Management",
    description:
      "Vendor profiles, addresses, purchase history, and supplier payment tracking.",
    phase: 5,
    capabilities: [
      "Supplier registration and contact/address management",
      "Supplier purchase order and goods receipt history",
      "Supplier payable and payment history overview",
    ],
  },
  purchasing: {
    title: "Purchase Management",
    description:
      "Purchase quotations, orders, partial deliveries, and warehouse goods receiving.",
    phase: 5,
    capabilities: [
      "Multi-line purchase orders linked to suppliers and warehouses",
      "Full and partial GoodsReceipt processing with automatic PO status updates",
      "Transactional warehouse inventory increments on goods receipt",
    ],
  },
  finance: {
    title: "Finance Management",
    description:
      "Revenue overview, expenses, customer/supplier payments, cash flow, and estimated P&L.",
    phase: 7,
    capabilities: [
      "Customer and supplier payment reconciliation against invoices and POs",
      "Categorized operational expense management and tax rate configuration",
      "Estimated P&L and foundational double-entry Account / JournalEntry ledger",
    ],
  },
  hr: {
    title: "HR Management",
    description:
      "Employee profiles, departments, job positions, attendance, and leave requests.",
    phase: 8,
    capabilities: [
      "Department hierarchy and employee directory linked to user accounts",
      "Attendance check-in/out records and leave request approvals",
      "Role-protected HR overview dashboard",
    ],
  },
  projects: {
    title: "Project Management",
    description:
      "Internal projects, staff assignments, task deadlines, and completion tracking.",
    phase: 8,
    capabilities: [
      "Project creation with assigned employees and target milestones",
      "Task status workflows with real-time progress calculation",
      "Deadline monitoring integrated with dashboard pending activities",
    ],
  },
  support: {
    title: "Support Management",
    description:
      "Customer support tickets, categories, priority levels, staff assignment, and comment threads.",
    phase: 8,
    capabilities: [
      "Customer-linked support tickets with categories and priority levels",
      "Staff assignment and status transition workflows",
      "Ticket comment threads and activity audit history",
    ],
  },
  reports: {
    title: "Reports & Analytics",
    description:
      "Date-filtered operational and financial reports with server-side CSV export.",
    phase: 7,
    capabilities: [
      "Sales, purchases, inventory valuation, customer, and supplier reports",
      "Revenue, expense, and product performance analytics",
      "Date range filtering and downloadable CSV exports",
    ],
  },
  assistant: {
    title: "AI Business Assistant",
    description:
      "Gemini-powered assistant grounded in authorized organization database records.",
    phase: 9,
    capabilities: [
      "Server-only Gemini API integration with strict organization isolation",
      "Zod-validated tools querying live revenue, low stock, top products, and receivables",
      "Explicit confirmation gates prior to any business-changing action",
    ],
  },
  settings: {
    title: "Organization & Settings",
    description:
      "Multi-tenant organization setup, branches, users, 8-role RBAC permissions, and audit logs.",
    phase: 2,
    capabilities: [
      "PostgreSQL + Prisma schema initialization and Auth.js session security",
      "Organization, branch, user, and 8-role RBAC permission management",
      "Immutable AuditLog viewer and Nova Trading Ltd. demo dataset controls",
    ],
  },
};
