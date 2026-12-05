"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Banknote,
  CalendarClock,
  ClipboardList,
  Database,
  DollarSign,
  FileWarning,
  Package,
  Receipt,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DashboardCharts } from "@/modules/dashboard/components/dashboard-charts";
import type {
  DashboardOverviewData,
  DashboardPeriod,
} from "@/modules/dashboard/types";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface DashboardViewProps {
  initialData: DashboardOverviewData;
}

const PERIOD_LABELS: Record<DashboardPeriod, string> = {
  "30d": "Last 30 Days",
  "90d": "Last 90 Days",
  "12m": "Last 12 Months",
};

export function DashboardView({ initialData }: DashboardViewProps) {
  const [period, setPeriod] = React.useState<DashboardPeriod>(
    initialData.period
  );
  const { kpis } = initialData;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Dashboard"
        description="Centralized overview of revenue, sales, inventory, procurement, and operational alerts."
        badge={
          <Badge variant={initialData.databaseConnected ? "success" : "info"}>
            {initialData.databaseConnected
              ? "Live Database"
              : "Phase 1 Design Shell"}
          </Badge>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Dashboard reporting period"
              className="inline-flex rounded-md border border-slate-200 bg-white p-0.5"
            >
              {(["30d", "90d", "12m"] as DashboardPeriod[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    period === p
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
            <Link href="/reports">
              <Button variant="outline" size="sm">
                View Reports
              </Button>
            </Link>
            <Link href="/sales">
              <Button variant="primary" size="sm">
                Sales Workspace
              </Button>
            </Link>
          </div>
        }
      />

      {!initialData.databaseConnected ? (
        <div className="flex flex-col gap-2 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-900 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 sm:mt-0" />
            <span>
              <strong>Database connection pending (Phase 2):</strong> Metrics
              below reflect empty live-ready queries for{" "}
              <span className="font-medium">{PERIOD_LABELS[period]}</span>. No
              fabricated operational figures are displayed.
            </span>
          </div>
          <Link
            href="/settings"
            className="font-semibold text-blue-700 underline-offset-2 hover:underline shrink-0"
          >
            View Phase 2 Setup →
          </Link>
        </div>
      ) : null}

      {/* 8 KPI Summary Cards */}
      <section aria-label="Key business metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(kpis.totalRevenue)}
          subtitle={`Period: ${PERIOD_LABELS[period]}`}
          icon={<DollarSign className="h-4 w-4" />}
          tone="info"
          href="/finance"
        />
        <StatCard
          title="Total Sales"
          value={formatNumber(kpis.totalSalesCount)}
          subtitle="Confirmed & fulfilled orders"
          icon={<ShoppingCart className="h-4 w-4" />}
          tone="default"
          href="/sales"
        />
        <StatCard
          title="Total Customers"
          value={formatNumber(kpis.totalCustomers)}
          subtitle="Active customer accounts"
          icon={<Users className="h-4 w-4" />}
          tone="default"
          href="/customers"
        />
        <StatCard
          title="Total Products"
          value={formatNumber(kpis.totalProducts)}
          subtitle="Active catalog SKUs"
          icon={<Package className="h-4 w-4" />}
          tone="default"
          href="/products"
        />
        <StatCard
          title="Outstanding Invoices"
          value={formatCurrency(kpis.outstandingInvoicesAmount)}
          subtitle={`${formatNumber(kpis.outstandingInvoicesCount)} unpaid or partial`}
          icon={<FileWarning className="h-4 w-4" />}
          tone="warning"
          href="/finance"
        />
        <StatCard
          title="Total Expenses"
          value={formatCurrency(kpis.totalExpenses)}
          subtitle={`Recorded in ${PERIOD_LABELS[period].toLowerCase()}`}
          icon={<Receipt className="h-4 w-4" />}
          tone="danger"
          href="/finance"
        />
        <StatCard
          title="Estimated Profit"
          value={formatCurrency(kpis.estimatedProfit)}
          subtitle="Operational estimate (unaudited)"
          icon={<TrendingUp className="h-4 w-4" />}
          tone="success"
          href="/finance"
        />
        <StatCard
          title="Low-Stock Products"
          value={formatNumber(kpis.lowStockProductsCount)}
          subtitle="Below minimum threshold"
          icon={<AlertTriangle className="h-4 w-4" />}
          tone={kpis.lowStockProductsCount > 0 ? "danger" : "default"}
          href="/inventory"
        />
      </section>

      {/* Recharts Visualizations */}
      <DashboardCharts
        monthlySeries={initialData.monthlySeries}
        productPerformance={initialData.productPerformance}
        expenseBreakdown={initialData.expenseBreakdown}
      />

      {/* Operational Lists & Alerts */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Recent Sales Orders */}
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Sales Orders</CardTitle>
              <CardDescription>Latest customer orders across warehouses</CardDescription>
            </div>
            <Link
              href="/sales"
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Open Sales
            </Link>
          </CardHeader>
          <CardContent>
            {initialData.recentSalesOrders.length === 0 ? (
              <EmptyState
                icon={<ShoppingCart className="h-4 w-4" />}
                title="No sales orders yet"
                description="Sales orders will appear here once Phase 6 sales workflows and database seeding are active."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {initialData.recentSalesOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">
                        {order.orderNumber}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {order.customerName} · {order.orderDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <StatusBadge status={order.status} />
                      <span className="font-medium text-slate-900 tabular-nums">
                        {formatCurrency(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Purchases */}
        <Card className="lg:col-span-6">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Purchases</CardTitle>
              <CardDescription>Latest supplier purchase orders & receipts</CardDescription>
            </div>
            <Link
              href="/purchasing"
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Open Purchasing
            </Link>
          </CardHeader>
          <CardContent>
            {initialData.recentPurchases.length === 0 ? (
              <EmptyState
                icon={<ClipboardList className="h-4 w-4" />}
                title="No purchase orders yet"
                description="Supplier purchase orders will display here once Phase 5 purchasing is connected."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {initialData.recentPurchases.map((po) => (
                  <div
                    key={po.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">
                        {po.orderNumber}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {po.supplierName} · {po.orderDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <StatusBadge status={po.status} />
                      <span className="font-medium text-slate-900 tabular-nums">
                        {formatCurrency(po.totalAmount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent Customers</CardTitle>
              <CardDescription>Newest accounts & balances</CardDescription>
            </div>
            <Link
              href="/customers"
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Directory
            </Link>
          </CardHeader>
          <CardContent>
            {initialData.recentCustomers.length === 0 ? (
              <EmptyState
                icon={<Banknote className="h-4 w-4" />}
                title="No customers registered"
                description="Customer profiles and balances appear after Phase 3 setup."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {initialData.recentCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {customer.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {customer.code} · {customer.email}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-700 tabular-nums shrink-0">
                      {formatCurrency(customer.outstandingBalance)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Activities */}
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Pending Activities</CardTitle>
              <CardDescription>Follow-ups, tasks & open tickets</CardDescription>
            </div>
            <Link
              href="/crm"
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              CRM
            </Link>
          </CardHeader>
          <CardContent>
            {initialData.pendingActivities.length === 0 ? (
              <EmptyState
                icon={<CalendarClock className="h-4 w-4" />}
                title="No pending activities"
                description="CRM reminders, project tasks, and support follow-ups will list here."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {initialData.pendingActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {activity.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {activity.module} · Due {activity.dueDate}
                      </p>
                    </div>
                    <StatusBadge status={activity.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Low-Stock Alerts */}
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Low-Stock Alerts</CardTitle>
              <CardDescription>SKUs requiring reorder attention</CardDescription>
            </div>
            <Link
              href="/inventory"
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Inventory
            </Link>
          </CardHeader>
          <CardContent>
            {initialData.lowStockAlerts.length === 0 ? (
              <EmptyState
                icon={<AlertTriangle className="h-4 w-4" />}
                title="No low-stock alerts"
                description="Warehouse threshold alerts appear once inventory tracking is enabled in Phase 4."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {initialData.lowStockAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {alert.productName}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {alert.sku} · {alert.warehouseName}
                      </p>
                    </div>
                    <Badge variant="danger" className="tabular-nums shrink-0">
                      {alert.availableQuantity} / {alert.minStockQuantity}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
