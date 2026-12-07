import apiClient from "@/lib/apiClient";

import type { ApiResponse } from "@/types/auth.type";

import type {
  AdminSalesReport,
  AdminSalesReportQuery,
} from "@/types/admin-report.type";

// Get sales and order reports.
export const getAdminSalesReport = async (
  query: AdminSalesReportQuery,
  signal?: AbortSignal,
) => {
  const response = await apiClient<ApiResponse<AdminSalesReport>>(
    "/api/v1/reports/sales",
    {
      method: "GET",
      query,
      signal,
    },
  );

  if (!response.data) {
    throw new Error("Sales report data is unavailable");
  }

  return response.data;
};
