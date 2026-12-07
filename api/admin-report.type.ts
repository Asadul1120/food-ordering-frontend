import type { OrderStatus } from "@/types/admin.type";

export interface AdminSalesReportQuery {
  startDate: string;
  endDate: string;
}

export interface AdminSalesReport {
  dateRange: {
    startDate: string;
    endDate: string;
    timeZone: string;
  };

  summary: {
    totalSales: string;
    paidOrders: number;
    paidTransactions: number;
    totalOrders: number;
    completedOrders: number;
    completionRate: number;
  };

  salesByDay: {
    date: string;
    totalSales: string;
    paidOrders: number;
  }[];

  orderStatus: {
    status: OrderStatus;
    count: number;
  }[];

  popularProducts: {
    productId: string;
    productName: string;
    totalQuantity: number;
    totalSales: string;
  }[];
}
