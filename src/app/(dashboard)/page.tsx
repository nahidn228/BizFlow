import { getDashboardOverview } from "@/modules/dashboard/service";
import { DashboardView } from "@/modules/dashboard/components/dashboard-view";

export default async function DashboardPage() {
  const overview = await getDashboardOverview("12m");
  return <DashboardView initialData={overview} />;
}
