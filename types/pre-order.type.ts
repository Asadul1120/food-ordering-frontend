
import type { PaymentMethod } from "@/types/order.type";

// Event status
export type PreOrderEventStatus =
  | "DRAFT"
  | "ACTIVE"
  | "PAUSED"
  | "CANCELLED"
  | "COMPLETED";

// Dynamic booking status
export type PreOrderBookingStatus =
  | PreOrderEventStatus
  | "UPCOMING"
  | "OPEN"
  | "SOLD_OUT"
  | "CLOSED";

// Event product information
export interface PreOrderProduct {
  id: string;
  name: string;
  slug?: string;
  imageUrl: string;
}

// Pre-order event
export interface PreOrderEvent {
  id: string;
  productId: string;

  title: string;
  description: string | null;

  price: string;
  servesCount: number;

  includedItems: string[];

  bookingOpensAt: string;
  bookingClosesAt: string;
  cookingDate: string;

  maxQuantity: number;
  reservedQuantity: number;

  availableQuantity?: number;

  status: PreOrderEventStatus;
  bookingStatus?: PreOrderBookingStatus;

  product: PreOrderProduct;

  createdAt: string;
  updatedAt: string;
}

// Create event payload
export interface CreatePreOrderEventPayload {
  productId: string;

  title: string;
  description?: string;

  price: string;
  servesCount: number;

  includedItems: string[];

  bookingOpensAt: string;
  bookingClosesAt: string;
  cookingDate: string;

  maxQuantity: number;
}

// Update event payload
export type UpdatePreOrderEventPayload =
  Partial<CreatePreOrderEventPayload>;

// Reservation payload
export interface CreatePreOrderReservationPayload {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;

  quantity: number;

  orderNote?: string;

  paymentMethod: PaymentMethod;
}

// Order item
export interface PreOrderItem {
  id: string;
  productId: string;
  productName: string;
  productPrice: string;
  quantity: number;
  subtotal: string;
}

// Payment information
export interface PreOrderPayment {
  id: string;
  amount: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
}

// Pre-order reservation
export interface PreOrderReservation {
  id: string;
  orderNumber: string;

  userId: string | null;

  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  orderNote: string | null;

  subtotal: string;
  totalAmount: string;

  orderStatus:
    | "PENDING"
    | "CONFIRMED"
    | "PREPARING"
    | "READY"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "CANCELLED";

  orderItems: PreOrderItem[];

  payments: PreOrderPayment[];

  preOrderEvent?: {
    id: string;
    title: string;
    cookingDate: string;
    bookingClosesAt: string;
  } | null;

  createdAt: string;
  updatedAt: string;

  guestToken?: string | null;
}

// Create reservation response
export interface CreatedPreOrderReservation
  extends PreOrderReservation {
  guestToken?: string | null;
}
