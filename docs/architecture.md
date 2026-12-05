# BizFlow ERP — Technical Architecture

## 1. Executive Summary

**BizFlow** is a modular, multi-tenant Enterprise Resource Planning (ERP) platform tailored for small-to-medium general trading, retail, wholesale, and distribution companies. Inspired by Odoo and ERPNext, BizFlow unifies CRM, Customers, Sales, Products, Inventory, Suppliers, Purchasing, Finance, HR, Projects, Support, Reporting, and an AI Business Assistant into a single cohesive platform.

### Core Architectural Principles

1. **Modular Monolith**: All business modules live inside one Next.js App Router codebase with strict internal module boundaries (`src/modules/<domain>`), separating UI components, server actions/API handlers, domain services, and Zod validation schemas.
2. **Multi-Tenant Organization Isolation**: Every tenant-scoped table carries an `organizationId` foreign key. Server-side session context resolves the active organization and enforces tenant scoping on every query and mutation — never trusting client-supplied organization or role identifiers.
3. **Transaction-Safe Business Workflows**: Cross-module state transitions (e.g., Sales Order reservation/fulfilment, Purchase Goods Receipt → Stock update, Invoice → Payment) execute within Prisma interactive database transactions (`prisma.$transaction`) with strict status transition validation and idempotency guards.
4. **Server-Enforced RBAC & Audit Trail**: Every protected Server Action, Route Handler, and RSC page loader validates the authenticated Auth.js session, checks granular `Permission` codes via `RolePermission`, and writes `AuditLog` entries for sensitive mutations.
5. **Future Double-Entry Accounting Readiness**: Operational finance records (`Invoice`, `Payment`, `Expense`) sit alongside foundational ledger models (`Account`, `JournalEntry`, `JournalEntryLine`, `TaxRate`) so estimated P&L today can evolve seamlessly into full double-entry accounting.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router, TypeScript) | Full-stack SSR, Server Components, Server Actions, Route Handlers |
| **UI & Styling** | Tailwind CSS + shadcn/ui + Lucide React | Enterprise light theme, deep navy sidebar, accessible reusable primitives |
| **Charts** | Recharts | Revenue, sales/purchase trends, expenses, product performance visualizations |
| **Forms & Validation** | React Hook Form + Zod | Client-side UX + shared server-side input validation |
| **ORM & Database** | Prisma ORM + PostgreSQL | Normalized relational schema, `Decimal` precision, ACID transactions |
| **Authentication** | Auth.js (NextAuth v5) | Secure session management, credentials/OAuth providers, server session validation |
| **AI Assistant** | Gemini API (`@google/genai`) | Server-side grounded business insights with function calling & confirmation gates |
| **File Storage** | Cloudinary (optional) | Product images and document/attachment storage |
| **Testing** | Vitest + Testing Library + Playwright (optional E2E) | Unit tests for business logic/calculations and integration tests for workflows |
| **Package Manager** | pnpm (`v11.5.2`, Node `v24.16.0`) | Fast deterministic workspace dependency management |

---

## 3. Repository & Module Structure

BizFlow uses a clean layered modular monolith inside `src/`:

```text
bizflow/
├── docs/
│   ├── architecture.md
│   ├── DEVELOPMENT_ROADMAP.md
│   └── PROGRESS.md
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts                 # Idempotent demo seeder (Nova Trading Ltd.)
├── public/
├── src/
│   ├── app/                    # Next.js App Router (routing & layout shell only)
│   │   ├── (auth)/             # Login, register, org selection
│   │   ├── (dashboard)/        # Protected ERP shell (navy sidebar, topbar, breadcrumbs)
│   │   │   ├── page.tsx        # Executive dashboard
│   │   │   ├── crm/
│   │   │   ├── customers/
│   │   │   ├── sales/
│   │   │   ├── products/
│   │   │   ├── inventory/
│   │   │   ├── suppliers/
│   │   │   ├── purchasing/
│   │   │   ├── finance/
│   │   │   ├── hr/
│   │   │   ├── projects/
│   │   │   ├── support/
│   │   │   ├── reports/
│   │   │   ├── assistant/
│   │   │   └── settings/       # Org, branches, users, roles, audit logs
│   │   └── api/
│   │       ├── auth/[...nextauth]/route.ts
│   │       ├── health/route.ts
│   │       ├── reports/export/route.ts
│   │       └── ai/chat/route.ts
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   ├── layout/             # AppShell, Sidebar, Topbar, Breadcrumbs, NotificationBell, UserMenu
│   │   └── shared/             # DataTable, FilterBar, FormDialog, ConfirmDialog, StatCard, StatusBadge
│   ├── lib/
│   │   ├── db.ts               # Prisma singleton client
│   │   ├── auth.ts             # Auth.js configuration & session helpers
│   │   ├── rbac.ts             # Server-side permission guards & tenant isolation helpers
│   │   ├── audit.ts            # AuditLog writer
│   │   ├── decimal.ts          # Safe monetary & quantity arithmetic helpers
│   │   ├── numbering.ts        # Sequential document codes (QT-, SO-, INV-, PO-, GRN-)
│   │   └── errors.ts           # Typed DomainError / AuthorizationError / ConflictError
│   └── modules/                # Domain-driven feature modules (no React inside services)
│       ├── organizations/
│       ├── crm/
│       ├── customers/
│       ├── products/
│       ├── inventory/
│       ├── suppliers/
│       ├── purchasing/
│       ├── sales/
│       ├── finance/
│       ├── hr/
│       ├── projects/
│       ├── support/
│       ├── reports/
│       └── ai/
└── tests/
    ├── unit/
    └── integration/
```

### Internal Anatomy of Each Feature Module (`src/modules/<domain>/`)

- `schema.ts` — Zod validation schemas for create/update/filter/transition payloads.
- `service.ts` — Pure server-side business logic, Prisma queries/transactions, RBAC assertions, and audit logging.
- `actions.ts` — Next.js `"use server"` actions calling `requireAuthContext()`, validating with Zod, invoking `service.ts`, and calling `revalidatePath()`.
- `types.ts` — DTOs and view-model interfaces (serialized cleanly from Prisma `Decimal` / `Date` for client components).
- `components/` — Module-specific UI forms, drawers, and detail views built atop `src/components/shared/`.

---

## 4. Security, Multi-Tenancy, and RBAC Architecture

### 4.1 Request & Authorization Lifecycle

1. **Session Validation**: Every protected page and mutation calls `requireAuthContext()`, which verifies the Auth.js JWT/database session on the server.
2. **Organization Context**: The active `organizationId` is bound to the server session (and validated against `UserRole` membership). Requests never accept a raw `organizationId` override from the client unless the user holds `SUPER_ADMIN` privileges and explicitly switches active tenant in session.
3. **Tenant-Scoped Queries**: All service queries include `where: { organizationId: ctx.organizationId }`. Single-record lookups verify `record.organizationId === ctx.organizationId` before returning or mutating; cross-tenant ID tampering returns `404 Not Found` / `Forbidden`.
4. **Role-Based Access Control (RBAC)**:
   - 8 standard roles seeded per organization (plus platform `Super Admin`):
     1. `Super Admin` — Platform-wide tenant administration.
     2. `Business Owner` — Full organizational access across all modules and settings.
     3. `Manager` — Cross-operational oversight (CRM, Sales, Inventory, Purchasing, Projects, HR approvals, Reports).
     4. `Sales Staff` — CRM leads/opportunities, customers, quotations, sales orders, invoices.
     5. `Inventory Manager` — Products, categories, warehouses, stock adjustments/transfers, goods receiving.
     6. `Accountant` — Invoices, customer/supplier payments, expenses, tax rates, financial reports.
     7. `HR Manager` — Employees, departments, attendance, leave approvals.
     8. `Employee` — Self-service attendance/leave, assigned project tasks, internal support tickets.
   - Permissions follow `<module>:<action>` granularity (e.g., `sales:create`, `sales:approve`, `inventory:adjust`, `finance:record_payment`, `users:manage`).
5. **Audit Logging**: Creates, updates, status transitions, stock adjustments, role assignments, and deletions append immutable rows to `AuditLog` (`actorUserId`, `organizationId`, `entityType`, `entityId`, `action`, `beforeJson`, `afterJson`, `ipAddress`, `createdAt`).

---

## 5. Core Cross-Module Business Workflows

```mermaid
flowchart LR
    L[CRM Lead] -->|Convert| C[Customer]
    C --> Q[Quotation]
    Q -->|Accept| SO[Sales Order]
    SO -->|Reserve Stock| ST[(Stock: available / reserved)]
    SO -->|Fulfil & Deduct| SM[StockMovement OUT]
    SO -->|Generate| INV[Invoice]
    INV -->|Record| PAY[Customer Payment]

    SUP[Supplier] --> PO[Purchase Order]
    PO -->|Receive Goods| GRN[GoodsReceipt]
    GRN -->|Increment & Log| SM_IN[StockMovement IN]
    GRN -->|Update| ST
    PO -->|Pay Supplier| SPAY[Supplier Payment]

    PAY --> FIN[Finance & Dashboard Metrics]
    SPAY --> FIN
    EXP[Expenses] --> FIN
```

### Critical Transactional Guarantees

1. **Inventory Integrity (`Stock`, `StockMovement`, `StockAdjustment`, `StockTransfer`)**:
   - `Stock` tracks `quantityOnHand` and `quantityReserved` per `(organizationId, productId, warehouseId, locationId?)`.
   - `availableQuantity = quantityOnHand - quantityReserved`.
   - Any deduction or reservation acquires row locks / conditional atomic updates inside `prisma.$transaction` and rejects operations that would result in negative on-hand or negative available stock.
   - Every stock change writes an immutable `StockMovement` row with a unique `idempotencyKey` (preventing duplicate movements on retries/double-clicks).
2. **Sales Workflow (`Quotation` → `SalesOrder` → `Fulfilment` → `Invoice` → `Payment`)**:
   - Confirming a `SalesOrder` validates stock availability and reserves quantities (`quantityReserved += qty`).
   - Fulfilling a `SalesOrder` deducts `quantityOnHand` and releases `quantityReserved`, recording `StockMovement(type = SALES_FULFILMENT)`.
   - Generating an `Invoice` snapshots totals (`subtotal`, `discountAmount`, `taxAmount`, `totalAmount`) and tracks `amountPaid` / `balanceDue`.
   - Recording a `Payment` updates `Invoice.amountPaid`, transitions invoice status (`UNPAID` → `PARTIALLY_PAID` → `PAID`), and feeds dashboard revenue/receivable aggregations.
3. **Purchasing Workflow (`Supplier` → `PurchaseOrder` → `GoodsReceipt` → `Stock`)**:
   - Supports full or partial deliveries via `GoodsReceipt` linked to `PurchaseOrder` and `PurchaseOrderItem.quantityReceived`.
   - Confirming a `GoodsReceipt` atomically increments `PurchaseOrderItem.quantityReceived`, transitions PO status (`ORDERED` → `PARTIALLY_RECEIVED` → `RECEIVED`), increments `Stock.quantityOnHand` in the target warehouse, and creates `StockMovement(type = PURCHASE_RECEIPT)`.
4. **CRM Lead Conversion**:
   - Converting a `Lead` (status → `WON`) atomically creates or links a `Customer` record, optionally spawns an `Opportunity`, and preserves all `Activity` history.

---

## 6. Database Architecture & ER Diagram

All monetary fields use `Decimal(14, 2)` (unit costs/prices `Decimal(14, 4)` where appropriate) and quantities use `Decimal(14, 3)` to support fractional units if needed. All tenant-owned entities carry `organizationId`, `createdAt`, `updatedAt`, and composite indexes beginning with `organizationId`.

### Entity-Relationship Diagram

```mermaid
erDiagram
    Organization ||--o{ Branch : has
    Organization ||--o{ UserRole : scopes
    Organization ||--o{ Role : defines
    Organization ||--o{ AuditLog : records
    User ||--o{ UserRole : holds
    Role ||--o{ UserRole : assigned_to
    Role ||--o{ RolePermission : grants
    Permission ||--o{ RolePermission : included_in

    Organization ||--o{ Customer : owns
    Customer ||--o{ CustomerAddress : has
    Organization ||--o{ Lead : tracks
    Lead ||--o| Customer : converts_to
    Lead ||--o{ Opportunity : spawns
    Customer ||--o{ Opportunity : associated_with
    Organization ||--o{ Activity : logs
    Lead ||--o{ Activity : has
    Opportunity ||--o{ Activity : has
    Customer ||--o{ Activity : has

    Organization ||--o{ ProductCategory : categorizes
    ProductCategory ||--o{ Product : contains
    Organization ||--o{ Product : sells
    Organization ||--o{ Warehouse : operates
    Warehouse ||--o{ WarehouseLocation : contains
    Product ||--o{ Stock : stored_in
    Warehouse ||--o{ Stock : holds
    Product ||--o{ StockMovement : moves
    Warehouse ||--o{ StockMovement : records
    Warehouse ||--o{ StockAdjustment : adjusts
    Warehouse ||--o{ StockTransfer : sources_or_targets

    Customer ||--o{ Quotation : receives
    Quotation ||--o{ QuotationItem : contains
    Product ||--o{ QuotationItem : quoted_in
    Customer ||--o{ SalesOrder : places
    Quotation ||--o| SalesOrder : converts_to
    SalesOrder ||--o{ SalesOrderItem : contains
    Product ||--o{ SalesOrderItem : ordered_in
    SalesOrder ||--o{ Invoice : billed_by
    Customer ||--o{ Invoice : billed_to

    Organization ||--o{ Supplier : registers
    Supplier ||--o{ SupplierAddress : has
    Supplier ||--o{ PurchaseOrder : fulfills
    PurchaseOrder ||--o{ PurchaseOrderItem : contains
    Product ||--o{ PurchaseOrderItem : purchased_in
    PurchaseOrder ||--o{ GoodsReceipt : receives_via
    Warehouse ||--o{ GoodsReceipt : stocks_into

    Organization ||--o{ Payment : records
    Invoice ||--o{ Payment : settled_by
    PurchaseOrder ||--o{ Payment : paid_for
    Organization ||--o{ Expense : incurs
    Organization ||--o{ TaxRate : configures
    Organization ||--o{ Account : maintains
    Organization ||--o{ JournalEntry : posts
    JournalEntry ||--o{ JournalEntryLine : balances
    Account ||--o{ JournalEntryLine : referenced_by

    Organization ||--o{ Department : structures
    Department ||--o{ Employee : employs
    User ||--o| Employee : linked_to
    Employee ||--o{ Attendance : clocks
    Employee ||--o{ LeaveRequest : requests
    Organization ||--o{ Project : manages
    Project ||--o{ Task : breaks_into
    Employee ||--o{ Task : assigned_to
    Customer ||--o{ SupportTicket : opens
    Employee ||--o{ SupportTicket : handles
    User ||--o{ Notification : receives
```

### Important Schema Constraints & Relationships

- **Tenant Uniqueness**: Composite unique keys prevent cross-tenant collisions while allowing separate tenants to reuse codes:
  - `Customer`: `@@unique([organizationId, code])`
  - `Product`: `@@unique([organizationId, sku])` (strictly prevents duplicate SKUs per organization)
  - `Warehouse`: `@@unique([organizationId, code])`
  - `Quotation` / `SalesOrder` / `Invoice` / `PurchaseOrder` / `GoodsReceipt`: `@@unique([organizationId, number])`
  - `Stock`: `@@unique([organizationId, productId, warehouseId, locationId])`
  - `StockMovement`: `@@unique([organizationId, idempotencyKey])`
- **Cascading & Integrity Rules**:
  - Financial, sales, purchasing, and stock movement foreign keys use `onDelete: Restrict` so historical documents cannot be orphaned or silently wiped by deleting a customer, supplier, or product.
  - Addresses, line items (`QuotationItem`, `SalesOrderItem`, `PurchaseOrderItem`, `JournalEntryLine`), and `RolePermission` use `onDelete: Cascade` relative to their owning parent document.
- **Demo vs. Real Data Distinction**:
  - Core business tables (or `Organization.isDemo` + `isDemoRecord` boolean flags on seeded business records) clearly distinguish demonstration records (`Nova Trading Ltd.`) from real customer records and enable safe, idempotent re-seeding.

---

## 7. AI Business Assistant Architecture

- **Server-Only Gemini Integration**: `@google/genai` runs exclusively inside `src/modules/ai/` and `/api/ai/chat`. The `GEMINI_API_KEY` environment variable is never exposed to client bundles.
- **Grounded Tool-Calling Layer**: Rather than feeding raw database dumps into prompts, the AI service defines typed, Zod-validated read tools (`getRevenueSummary`, `getLowStockProducts`, `getTopSellingProducts`, `getOutstandingInvoices`, `getMonthlySalesSummary`, `getReorderRecommendations`, `getBusinessPerformanceOverview`), each scoped to `ctx.organizationId` and gated by user RBAC permissions.
- **Strict Grounding & Confirmation Policy**:
  - Every figure returned by the assistant comes directly from tool results backed by PostgreSQL queries.
  - Any future or optional state-changing action requested via AI requires an explicit, server-verified two-step confirmation token before execution.

---

## 8. UI/UX Design System

- **Theme**: Clean enterprise light surface (`#F8FAFC` / `#FFFFFF`), subtle `1px` slate borders, crisp tabular numerals (`tabular-nums`) for all financial and inventory figures.
- **Navigation Shell**:
  - **Deep Navy Sidebar** (`#0F172A` / `#1E293B`): Collapsible on desktop, slide-over drawer on mobile, grouped by business domain (Overview, CRM & Sales, Catalog & Inventory, Purchasing, Finance, Operations, Analytics & AI, Settings).
  - **Topbar**: Global breadcrumb trail, active organization/branch indicator, quick search/command trigger, Notification Centre popover, and User Profile menu.
- **Reusable Patterns**: Standardized `PageHeader`, `StatCard`, `DataTable` (search, sort, filter, pagination, mobile card fallback), `StatusBadge`, `FormDialog`, and `ConfirmDialog`.
