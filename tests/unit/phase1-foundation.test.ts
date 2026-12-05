import { describe, expect, it } from "vitest";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { ALL_NAV_ITEMS, findNavItemByPath } from "@/lib/navigation";
import { MODULE_SPECS } from "@/lib/module-metadata";
import { getDashboardOverview } from "@/modules/dashboard/service";

describe("Phase 1 Foundation", () => {
  it("formats currency and numbers consistently", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
    expect(formatCurrency(0)).toBe("$0.00");
    expect(formatNumber(12500)).toBe("12,500");
  });

  it("maps every non-root navigation route to a valid module spec", () => {
    const moduleRoutes = ALL_NAV_ITEMS.filter((item) => item.href !== "/");
    expect(moduleRoutes.length).toBe(14);
    for (const item of moduleRoutes) {
      const slug = item.href.replace(/^\//, "");
      expect(MODULE_SPECS[slug]).toBeDefined();
      expect(findNavItemByPath(item.href)?.href).toBe(item.href);
    }
    expect(findNavItemByPath("/")?.title).toBe("Dashboard");
  });

  it("returns zeroed database-ready metrics without fake operational data", async () => {
    const overview = await getDashboardOverview("12m");
    expect(overview.databaseConnected).toBe(false);
    expect(overview.kpis.totalRevenue).toBe(0);
    expect(overview.kpis.totalSalesCount).toBe(0);
    expect(overview.monthlySeries).toEqual([]);
    expect(overview.recentSalesOrders).toEqual([]);
    expect(overview.lowStockAlerts).toEqual([]);
  });
});
