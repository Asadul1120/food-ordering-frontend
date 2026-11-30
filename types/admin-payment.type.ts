
import type {
  AdminPayment,
  OrderStatus,
} from "@/types/admin.type";

export type PaymentStatus = AdminPayment["paymentStatus"];

export type PaymentMethod = AdminPayment["paymentMethod"];

// Payment details
export interface AdminPaymentDetails extends AdminPayment {
  orderId: string;

  transactionId: string | null;
  paymentProvider: string | null;

  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// Payment with order information
export interface AdminPaymentRecord extends AdminPaymentDetails {
  order: {
    id: string;
    orderNumber: string;
    customerName: string;
    customerPhone: string;
    orderStatus: OrderStatus;
  };
}

// Payment query
export interface AdminPaymentQuery {
  page: number;
  limit: number;
  search?: string;

  paymentMethod?: "BKASH" | "CASH_ON_DELIVERY";

  paymentStatus?: PaymentStatus;
}

// Payment list response
export interface AdminPaymentList {
  payments: AdminPaymentRecord[];

  pagination: {
    totalPayments: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

// Update payment status payload
export interface UpdatePaymentStatusPayload {
  id: string;

  body: {
    paymentStatus: "PAID" | "FAILED";
  };
}
