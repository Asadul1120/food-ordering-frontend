import { useQuery } from "@tanstack/react-query";

import { getAdminSalesReport } from "@/api/admin-report.api";

import type { AdminSalesReportQuery } from "@/types/admin-report.type";

// Get admin sales report.
export const useAdminSalesReport = (query: AdminSalesReportQuery) => {
  return useQuery({
    queryKey: ["admin", "reports", "sales", query],

    queryFn: ({ signal }) => getAdminSalesReport(query, signal),

    staleTime: 30_000,

    refetchInterval: 60_000,

    retry: 1,
  });
};
