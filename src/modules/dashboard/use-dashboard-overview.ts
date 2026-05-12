import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "@/modules/dashboard/dashboard.service";

export function useDashboardOverview() {
  return useQuery({
    queryKey: ["dashboard-overview"],
    queryFn: dashboardService.getOverview,
  });
}
