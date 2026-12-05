import type {
  DashboardOverviewData,
  DashboardPeriod,
} from "@/modules/dashboard/types";

/**
 * Fetches executive dashboard metrics for the active organization.
 *
 * Phase 1 returns an empty database-backed contract (`databaseConnected: false`)
 * rather than fabricated operational figures. Phase 2+ wires these queries
 * directly to PostgreSQL via Prisma scoped by `organizationId`.
 */
export async function getDashboardOverview(
  period: DashboardPeriod = "12m"
): Promise<DashboardOverviewData> {
  return {
    databaseConnected: false,
    period,
    kpis: {
      totalRevenue: 0,
      totalSalesCount: 0,
      totalCustomers: 0,
      totalProducts: 0,
      outstandingInvoicesAmount: 0,
      outstandingInvoicesCount: 0,
      totalExpenses: 0,
      estimatedProfit: 0,
      lowStockProductsCount: 0,
    },
    monthlySeries: [],
    productPerformance: [],
    expenseBreakdown: [],
    recentSalesOrders: [],
    recentPurchases: [],
    recentCustomers: [],
    pendingActivities: [],
    lowStockAlerts: [],
  };
}
