# BizFlow ERP — Development Roadmap

This roadmap breaks BizFlow down into 10 sequential, testable phases. Each phase must pass TypeScript, ESLint, Prisma validation (from Phase 2 onward), relevant automated tests, and production build checks before moving to the next phase.

---

## Phase 1: Project Setup, Architecture, Design System & Dashboard Shell

**Goal:** Establish the Next.js App Router foundation, enterprise UI design system, reusable component library, and responsive ERP shell.

### Deliverables
- Initialize Next.js (App Router, TypeScript, Tailwind CSS, `pnpm`).
- Install core UI dependencies (`shadcn/ui`, `lucide-react`, `recharts`, `zod`, `react-hook-form`, `@hookform/resolvers`).
- Configure design tokens (clean light theme, deep navy sidebar `#0F172A`, white workspace, consistent typography & tabular numerals).
- Build core layout shell:
  - Collapsible desktop sidebar + mobile responsive drawer.
  - Topbar with dynamic breadcrumbs, organization switcher slot, notification bell, and user profile menu.
- Build reusable UI primitives (`PageHeader`, `StatCard`, `DataTable`, `FilterBar`, `StatusBadge`, `FormDialog`, `ConfirmDialog`, `EmptyState`).
- Build Dashboard page scaffold with KPI card grid, Recharts visualization containers, and recent activity/alerts panels (explicitly wired to real data providers once Phase 2+ DB is ready, zero fake static operational records).

### Verification Gate
- `pnpm tsc --noEmit`, `pnpm lint`, `pnpm build` pass cleanly.
- Responsive navigation verified on desktop and mobile viewports.

---

## Phase 2: Database Schema, Authentication, Organization Management & RBAC

**Goal:** Implement the complete normalized PostgreSQL + Prisma schema, Auth.js authentication, multi-tenant session isolation, 8-role RBAC, and Audit Logging.

### Deliverables
- Configure PostgreSQL connection & Prisma ORM (`prisma/schema.prisma` covering all required modules: Org/Access, CRM, Sales, Products/Inventory, Purchasing, Finance, Operations).
- Validate schema & run initial Prisma migration.
- Configure Auth.js (credentials login with bcrypt/argon2 password hashing, secure server session callbacks carrying active `userId` and `organizationId`).
- Implement server-side authorization layer (`src/lib/rbac.ts`, `requireAuthContext()`, `requirePermission()`).
- Seed 8 standard roles (`Super Admin`, `Business Owner`, `Manager`, `Sales Staff`, `Inventory Manager`, `Accountant`, `HR Manager`, `Employee`) and granular module permissions.
- Implement AuditLog writer (`src/lib/audit.ts`) and Settings module (Organization profile, Branches, Users & Role assignments, Audit log viewer).
- Build `/login`, `/register`, and server route protection middleware.

### Verification Gate
- `npx prisma validate` and migrations succeed.
- Integration tests verify: unauthenticated access blocked, RBAC denies unauthorized actions, and cross-organization ID access is strictly rejected.

---

## Phase 3: Customers, CRM, Products & Categories

**Goal:** Deliver operational Customer management, CRM Lead/Opportunity pipeline with conversion, and Product catalog management.

### Deliverables
- **Customers**: Full CRUD, billing/shipping addresses (`CustomerAddress`), search/sort/filter/pagination, customer profile view (purchase history placeholder, outstanding balance, activity timeline), delete confirmation.
- **CRM**: Lead management, Kanban/pipeline view across statuses (`New`, `Contacted`, `Qualified`, `Proposal`, `Won`, `Lost`), Lead → Customer + Opportunity atomic conversion, communication & activity tracking, follow-up reminders.
- **Products & Categories**: `ProductCategory` CRUD, `Product` CRUD (SKU uniqueness per organization, barcode, cost/selling price, tax category, minimum stock threshold, status, optional Cloudinary image URL).
- Wire Dashboard customer/product counts to live PostgreSQL data.

### Verification Gate
- Unit & integration tests for Customer CRUD, Product duplicate-SKU rejection per organization, and Lead-to-Customer atomic conversion.

---

## Phase 4: Warehouses, Inventory & Stock Movements

**Goal:** Build multi-warehouse inventory tracking with strict transaction safety and zero negative stock.

### Deliverables
- **Warehouses & Locations**: `Warehouse` and `WarehouseLocation` CRUD.
- **Stock Engine (`src/modules/inventory/service.ts`)**:
  - Track `quantityOnHand`, `quantityReserved`, and computed `availableQuantity`.
  - Transactional stock reservation, release, deduction, adjustment (`StockAdjustment`), and inter-warehouse transfer (`StockTransfer`).
  - Immutable `StockMovement` ledger with `idempotencyKey` to prevent duplicate movements.
  - Strictly block negative `quantityOnHand` or negative `availableQuantity`.
  - Low-stock alerts (comparing against `Product.minStockQuantity`) and inventory valuation (`quantityOnHand * costPrice`).
- Wire Dashboard low-stock KPI & alerts panel to live database queries.

### Verification Gate
- Integration tests verifying: negative stock prevention, duplicate movement idempotency, accurate available vs. reserved math, and atomic stock transfers.

---

## Phase 5: Suppliers, Purchasing & Goods Receiving

**Goal:** Complete the procure-to-pay operational cycle integrated with warehouse stock.

### Deliverables
- **Suppliers**: `Supplier` & `SupplierAddress` CRUD, status management, supplier profile with purchase & payment history.
- **Purchase Orders**: Purchase quotations & `PurchaseOrder` CRUD with multi-line `PurchaseOrderItem` calculations (subtotal, tax, total) and status transitions (`DRAFT` → `SENT` → `ORDERED` → `PARTIALLY_RECEIVED` → `RECEIVED` → `CANCELLED`).
- **Goods Receiving**: `GoodsReceipt` workflow supporting full and partial deliveries; receiving goods transactionally updates `PurchaseOrderItem.quantityReceived`, PO status, `Stock.quantityOnHand`, and `StockMovement`.

### Verification Gate
- Integration tests verifying partial and full goods receipts, PO status transitions, and accurate warehouse stock increments.

---

## Phase 6: Sales, Quotations, Orders, Invoices & Payments

**Goal:** Complete the quote-to-cash workflow integrated with inventory reservation/fulfilment and customer billing.

### Deliverables
- **Quotations**: Multi-line `Quotation` builder (discounts, tax rates, automatic totals) + Convert Quotation → Sales Order.
- **Sales Orders**: `SalesOrder` lifecycle (`DRAFT` → `CONFIRMED` → `PROCESSING` → `FULFILLED` → `CANCELLED`); confirming reserves stock in target warehouse; fulfilling deducts stock and records `StockMovement`.
- **Invoices & Payments**: Generate `Invoice` from `SalesOrder`, printable invoice view (`@media print` layout), record customer `Payment` records, update invoice status & customer outstanding balance.
- Wire Dashboard recent sales orders & sales metrics to live database records.

### Verification Gate
- End-to-end integration tests for `Quotation → SalesOrder (reserve) → Fulfilment (deduct) → Invoice → Payment`, including rollback on insufficient stock.

---

## Phase 7: Finance, Reports & Analytics + Nova Trading Ltd. Demo Seed

**Goal:** Deliver Finance management, real-time Dashboard analytics, filterable Reports with CSV export, and the idempotent **Nova Trading Ltd.** dataset.

### Deliverables
- **Finance**: Revenue overview, `Expense` management, Customer & Supplier payment tracking, Outstanding invoices aging, basic Cash-Flow overview, Estimated P&L (explicitly labeled as estimated operational P&L, not audited accounting profit), `TaxRate` configuration, and foundational `Account` / `JournalEntry` ledger views.
- **Dashboard Completion**: Full real-DB KPIs (revenue, sales, customers, products, outstanding invoices, expenses, estimated profit, low-stock count) and Recharts visualizations (monthly revenue, sales trends, purchase trends, product performance, expense overview).
- **Reporting & Analytics**: Date-filtered reports for Sales, Purchases, Inventory, Customers, Suppliers, Revenue, Expenses, and Product Performance with server-side CSV export.
- **Demo Seeder (`prisma/seed.ts`)**: Idempotent seed for **Nova Trading Ltd.** (25 customers, 15 suppliers, 50 products, 5 categories, 2 warehouses, 30 sales orders, 15 purchase orders, stock movements, invoices, payments, expenses) clearly tagged with `isDemoRecord = true`.

### Verification Gate
- Automated tests verifying financial totals, P&L calculations, report filters, CSV export formatting, and idempotent double-execution of `prisma/seed.ts` without duplicate records.

---

## Phase 8: HR, Projects & Support Management

**Goal:** Deliver internal operations modules integrated with organization staff and customer records.

### Deliverables
- **HR Management**: `Department` & `Employee` profiles, job positions, `Attendance` check-in/out records, `LeaveRequest` submission & manager approval workflow, employee overview dashboard.
- **Project Management**: `Project` creation, employee assignment, `Task` board/list with deadlines, status tracking, and project progress percentage calculation.
- **Support Management**: `SupportTicket` linked to `Customer` and assigned `Employee`, categories, priority levels, status lifecycle, and comment/activity timeline.
- Wire Dashboard pending activities panel to live tasks/tickets/follow-ups.

### Verification Gate
- Tests covering leave approval permissions, task completion progress math, and support ticket tenant isolation.

---

## Phase 9: AI Business Assistant (Gemini API)

**Goal:** Integrate a secure, server-side Gemini AI Business Assistant grounded strictly in authorized organization data.

### Deliverables
- Server-side Gemini client (`src/modules/ai/`) with strict environment secret protection (`GEMINI_API_KEY` server-only).
- Zod-validated read tools querying live tenant-scoped PostgreSQL aggregations (monthly revenue, low-stock products, best-selling products, outstanding invoices, sales summary, reorder recommendations, business performance summary).
- Permission checks ensuring users can only query metrics their role is authorized to view.
- Explicit confirmation flow for any business-changing tool intent.
- Interactive `/assistant` chat interface with suggested executive prompts and structured data cards.

### Verification Gate
- Unit tests for AI tool input Zod validation, tenant/RBAC enforcement on AI tool execution, and zero fabricated metrics.

---

## Phase 10: Testing, Security Review, Optimization & Deployment Readiness

**Goal:** Harden security, performance, test coverage, and deployment documentation.

### Deliverables
- Full security audit: verify server-side auth & RBAC on every Route Handler and Server Action, check for IDOR vulnerabilities, verify zero client secret leakage.
- Database query optimization (review indexes, eliminate N+1 queries on dashboard/reports).
- Complete unit + integration test suite across all critical business workflows.
- Production readiness: `.env.example`, health check endpoint `/api/health`, deployment guide, and clean `pnpm build`.

### Verification Gate
- Full test suite green, `pnpm tsc --noEmit` zero errors, `pnpm lint` zero errors, `pnpm build` succeeds cleanly.
