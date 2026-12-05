export type DashboardPeriod = "30d" | "90d" | "12m";

export interface DashboardKpis {
  totalRevenue: number;
  totalSalesCount: number;
  totalCustomers: number;
  totalProducts: number;
  outstandingInvoicesAmount: number;
  outstandingInvoicesCount: number;
  totalExpenses: number;
  estimatedProfit: number;
  lowStockProductsCount: number;
}

export interface MonthlyCashpoint {
  month: string;
  revenue: number;
  expenses: number;
  sales: number;
  purchases: number;
}

export interface ProductPerformancePoint {
  sku: string;
  name: string;
  unitsSold: number;
  revenue: number;
}

export interface ExpenseCategoryPoint {
  category: string;
  amount: number;
}

export interface RecentSalesOrderRow {
  id: string;
  orderNumber: string;
  customerName: string;
  status: string;
  totalAmount: number;
  orderDate: string;
}

export interface RecentPurchaseRow {
  id: string;
  orderNumber: string;
  supplierName: string;
  status: string;
  totalAmount: number;
  orderDate: string;
}

export interface RecentCustomerRow {
  id: string;
  code: string;
  name: string;
  email: string;
  outstandingBalance: number;
}

export interface PendingActivityRow {
  id: string;
  title: string;
  module: string;
  dueDate: string;
  status: string;
}

export interface LowStockAlertRow {
  id: string;
  sku: string;
  productName: string;
  warehouseName: string;
  availableQuantity: number;
  minStockQuantity: number;
}

export interface DashboardOverviewData {
  databaseConnected: boolean;
  period: DashboardPeriod;
  kpis: DashboardKpis;
  monthlySeries: MonthlyCashpoint[];
  productPerformance: ProductPerformancePoint[];
  expenseBreakdown: ExpenseCategoryPoint[];
  recentSalesOrders: RecentSalesOrderRow[];
  recentPurchases: RecentPurchaseRow[];
  recentCustomers: RecentCustomerRow[];
  pendingActivities: PendingActivityRow[];
  lowStockAlerts: LowStockAlertRow[];
}
