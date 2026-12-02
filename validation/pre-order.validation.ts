
import { z } from "zod";

// Admin event form validation
export const adminPreOrderSchema = z
  .object({
    productId: z.string().min(1, "Please select a product"),

    title: z
      .string()
      .trim()
      .min(2, "Title is required")
      .max(120),

    description: z
      .string()
      .max(1000),

    price: z
      .string()
      .trim()
      .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid price")
      .refine(
        (value) => Number(value) > 0,
        "Price must be greater than zero",
      ),

    servesCount: z
      .number()
      .int()
      .min(1, "At least one serving is required"),

    includedItems: z
      .string()
      .trim()
      .min(1, "Enter at least one included item"),

    bookingOpensAt: z.string().min(1, "Opening date is required"),

    bookingClosesAt: z.string().min(1, "Closing date is required"),

    cookingDate: z.string().min(1, "Cooking date is required"),

    maxQuantity: z
      .number()
      .int()
      .min(1, "Capacity must be at least 1")
      .max(10000),
  })
  .superRefine((value, ctx) => {
    const opening = new Date(value.bookingOpensAt).getTime();
    const closing = new Date(value.bookingClosesAt).getTime();
    const cooking = new Date(value.cookingDate).getTime();

    if (
      !Number.isFinite(opening) ||
      !Number.isFinite(closing) ||
      !Number.isFinite(cooking)
    ) {
      return;
    }

    if (opening >= closing) {
      ctx.addIssue({
        code: "custom",
        path: ["bookingClosesAt"],
        message: "Closing time must be after opening time",
      });
    }

    if (closing >= cooking) {
      ctx.addIssue({
        code: "custom",
        path: ["cookingDate"],
        message: "Cooking date must be after booking deadline",
      });
    }
  });

export type AdminPreOrderFormValues = z.infer<
  typeof adminPreOrderSchema
>;

// Customer and Guest reservation validation
export const preOrderReservationSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80),

  customerPhone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{8,15}$/, "Enter a valid phone number"),

  deliveryAddress: z
    .string()
    .trim()
    .min(8, "Delivery address is required")
    .max(500),

  quantity: z
    .number()
    .int()
    .min(1)
    .max(99),

  orderNote: z
    .string()
    .trim()
    .max(500),

  paymentMethod: z.enum([
    "CASH_ON_DELIVERY",
    "BKASH",
  ]),
});

export type PreOrderReservationFormValues = z.infer<
  typeof preOrderReservationSchema
>;
