"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import type {
  ExpenseCategoryPoint,
  MonthlyCashpoint,
  ProductPerformancePoint,
} from "@/modules/dashboard/types";
import { formatCurrency } from "@/lib/utils";

interface DashboardChartsProps {
  monthlySeries: MonthlyCashpoint[];
  productPerformance: ProductPerformancePoint[];
  expenseBreakdown: ExpenseCategoryPoint[];
}

function ChartEmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <EmptyState
      icon={<BarChart3 className="h-4 w-4" />}
      title={title}
      description={description}
      className="h-64"
    />
  );
}

export function DashboardCharts({
  monthlySeries,
  productPerformance,
  expenseBreakdown,
}: DashboardChartsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Monthly Revenue & Expense Overview */}
      <Card className="lg:col-span-7">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Monthly Revenue & Expenses</CardTitle>
            <CardDescription>
              Recognized invoice revenue vs. recorded operational expenses
            </CardDescription>
          </div>
          <TrendingUp className="h-4 w-4 text-slate-400" />
        </CardHeader>
        <CardContent>
          {monthlySeries.length === 0 ? (
            <ChartEmptyState
              title="No revenue or expense records yet"
              description="Live monthly revenue and expense trends will render here once PostgreSQL records are created."
            />
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value ?? 0))}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#1d4ed8"
                    fill="#dbeafe"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    name="Expenses"
                    stroke="#dc2626"
                    fill="#fee2e2"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sales vs Purchase Trends */}
      <Card className="lg:col-span-5">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Sales & Purchase Trends</CardTitle>
            <CardDescription>
              Monthly sales order volume compared with procurement
            </CardDescription>
          </div>
          <BarChart3 className="h-4 w-4 text-slate-400" />
        </CardHeader>
        <CardContent>
          {monthlySeries.length === 0 ? (
            <ChartEmptyState
              title="No sales or purchase trends yet"
              description="Sales and purchase trend bars populate directly from SalesOrder and PurchaseOrder rows."
            />
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value ?? 0))}
                  />
                  <Bar
                    dataKey="sales"
                    name="Sales"
                    fill="#0f172a"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="purchases"
                    name="Purchases"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Product Performance */}
      <Card className="lg:col-span-7">
        <CardHeader>
          <CardTitle>Product Performance</CardTitle>
          <CardDescription>
            Top products ranked by fulfilled sales revenue
          </CardDescription>
        </CardHeader>
        <CardContent>
          {productPerformance.length === 0 ? (
            <ChartEmptyState
              title="No product sales data yet"
              description="Top-performing SKUs appear once sales orders and invoices are recorded."
            />
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={130}
                    tick={{ fontSize: 12, fill: "#475569" }}
                  />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value ?? 0))}
                  />
                  <Bar
                    dataKey="revenue"
                    name="Revenue"
                    fill="#1d4ed8"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Expense Overview */}
      <Card className="lg:col-span-5">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Expense Overview</CardTitle>
            <CardDescription>
              Operational expenditure breakdown by category
            </CardDescription>
          </div>
          <PieChart className="h-4 w-4 text-slate-400" />
        </CardHeader>
        <CardContent>
          {expenseBreakdown.length === 0 ? (
            <ChartEmptyState
              title="No expenses recorded yet"
              description="Expense category distributions will render from Finance Expense entries."
            />
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="category"
                    tick={{ fontSize: 12, fill: "#64748b" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                  <Tooltip
                    formatter={(value) => formatCurrency(Number(value ?? 0))}
                  />
                  <Bar
                    dataKey="amount"
                    name="Amount"
                    fill="#475569"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
