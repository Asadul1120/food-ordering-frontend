
"use client";

import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";

import { useAdminProducts } from "@/hooks/admin-product.hook";
import { usePreOrderEventActions } from "@/hooks/pre-order.hook";

import type { PreOrderEvent } from "@/types/pre-order.type";

import {
  adminPreOrderSchema,
  type AdminPreOrderFormValues,
} from "@/validation/pre-order.validation";

import { getErrorMessage, getFieldError } from "@/lib/utils";

interface Props {
  event: PreOrderEvent | null;
  onClose: () => void;
  onSaved: () => void;
}

const inputClass =
  "h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm text-[#052b24] outline-none focus:border-[#08613f]";

const labelClass =
  "mb-2 block text-sm font-medium text-[#052b24]";

function FieldError({
  errors,
}: {
  errors: readonly unknown[];
}) {
  const message = getFieldError(errors);

  if (!message) return null;

  return (
    <p role="alert" className="mt-1 text-xs text-red-600">
      {message}
    </p>
  );
}

// Convert date to datetime-local input format
const toLocalDateTime = (date: Date) => {
  const offset = date.getTimezoneOffset();

  const localDate = new Date(
    date.getTime() - offset * 60 * 1000,
  );

  return localDate.toISOString().slice(0, 16);
};

// Prepare default form values
const getDefaultValues = (
  event: PreOrderEvent | null,
): AdminPreOrderFormValues => {
  const now = new Date();

  const bookingClose = new Date(now);
  bookingClose.setDate(bookingClose.getDate() + 3);

  const cookingDate = new Date(now);
  cookingDate.setDate(cookingDate.getDate() + 5);

  return {
    productId: event?.productId ?? "",

    title: event?.title ?? "",
    description: event?.description ?? "",

    price: event?.price ?? "0",

    servesCount: event?.servesCount ?? 1,

    includedItems: event?.includedItems.join("\n") ?? "",

    bookingOpensAt: event
      ? toLocalDateTime(new Date(event.bookingOpensAt))
      : toLocalDateTime(now),

    bookingClosesAt: event
      ? toLocalDateTime(new Date(event.bookingClosesAt))
      : toLocalDateTime(bookingClose),

    cookingDate: event
      ? toLocalDateTime(new Date(event.cookingDate))
      : toLocalDateTime(cookingDate),

    maxQuantity: event?.maxQuantity ?? 80,
  };
};

export default function AdminPreOrderForm({
  event,
  onClose,
  onSaved,
}: Props) {
  const isEdit = Boolean(event);

  const actions = usePreOrderEventActions();

  // Get products for the dropdown
  const productsQuery = useAdminProducts({
    page: 1,
    limit: 100,
    sortBy: "name",
    sortOrder: "asc",
  });

  const products = productsQuery.data?.products ?? [];

  const isSaving =
    actions.createEvent.isPending ||
    actions.updateEvent.isPending;

  const form = useForm({
    defaultValues: getDefaultValues(event),

    validators: {
      onSubmit: adminPreOrderSchema,
    },

    onSubmit: async ({ value }) => {
      // Convert included food items into an array
      const includedItems = value.includedItems
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);

      const payload = {
        productId: value.productId,

        title: value.title.trim(),

        description: value.description.trim(),

        price: value.price.trim(),

        servesCount: value.servesCount,

        includedItems,

        bookingOpensAt: new Date(
          value.bookingOpensAt,
        ).toISOString(),

        bookingClosesAt: new Date(
          value.bookingClosesAt,
        ).toISOString(),

        cookingDate: new Date(
          value.cookingDate,
        ).toISOString(),

        maxQuantity: value.maxQuantity,
      };

      try {
        if (event) {
          // Update existing event
          await actions.updateEvent.mutateAsync({
            id: event.id,
            payload,
          });

          toast.success("Pre-order event updated successfully");
        } else {
          // Create new event
          await actions.createEvent.mutateAsync(payload);

          toast.success("Pre-order event created successfully");
        }

        onSaved();
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();

        void form.handleSubmit();
      }}
      className="space-y-5"
    >
      {/* Product */}
      <form.Field name="productId">
        {(field) => (
          <div>
            <label htmlFor="pre-order-product" className={labelClass}>
              Select Product *
            </label>

            <select
              id="pre-order-product"
              name={field.name}
              required
              disabled={
                productsQuery.isPending ||
                Boolean(event && event.reservedQuantity > 0)
              }
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value)
              }
              className={inputClass}
            >
              <option value="">Choose a product</option>

              {products
                .filter((product) => product.isAvailable)
                .map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
            </select>

            {event && event.reservedQuantity > 0 && (
              <p className="mt-1 text-xs text-[#73817b]">
                Product cannot be changed after reservations.
              </p>
            )}

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Event Title */}
      <form.Field name="title">
        {(field) => (
          <div>
            <label htmlFor="pre-order-title" className={labelClass}>
              Event Title *
            </label>

            <input
              id="pre-order-title"
              name={field.name}
              required
              maxLength={120}
              placeholder="Slow Lamb Harvest Feast"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value)
              }
              className={inputClass}
            />

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Description */}
      <form.Field name="description">
        {(field) => (
          <div>
            <label htmlFor="pre-order-description" className={labelClass}>
              Description
            </label>

            <textarea
              id="pre-order-description"
              rows={3}
              maxLength={1000}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value)
              }
              placeholder="Describe this special food event..."
              className="w-full rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-sm outline-none focus:border-[#08613f]"
            />

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Price and Serves */}
      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="price">
          {(field) => (
            <div>
              <label htmlFor="pre-order-price" className={labelClass}>
                Price per Box (৳) *
              </label>

              <input
                id="pre-order-price"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(e.target.value)
                }
                className={inputClass}
              />

              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>

        <form.Field name="servesCount">
          {(field) => (
            <div>
              <label htmlFor="pre-order-serves" className={labelClass}>
                Serves (People) *
              </label>

              <input
                id="pre-order-serves"
                type="number"
                min="1"
                required
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(Number(e.target.value))
                }
                className={inputClass}
              />

              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>
      </div>

      {/* Included Food Items */}
      <form.Field name="includedItems">
        {(field) => (
          <div>
            <label htmlFor="pre-order-items" className={labelClass}>
              Included Food Items *
            </label>

            <textarea
              id="pre-order-items"
              rows={5}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value)
              }
              placeholder={
                "Slow-roasted lamb shoulder\nSaffron & barberry rice\nPomegranate herb salad\nGarlic yogurt"
              }
              className="w-full rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-sm outline-none focus:border-[#08613f]"
            />

            <p className="mt-1 text-xs text-[#73817b]">
              Enter each food item on a separate line.
            </p>

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Booking and Cooking Dates */}
      <div className="grid gap-4 sm:grid-cols-2">
        <form.Field name="bookingOpensAt">
          {(field) => (
            <div>
              <label htmlFor="booking-opens" className={labelClass}>
                Booking Opens *
              </label>

              <input
                id="booking-opens"
                type="datetime-local"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(e.target.value)
                }
                className={inputClass}
              />

              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>

        <form.Field name="bookingClosesAt">
          {(field) => (
            <div>
              <label htmlFor="booking-closes" className={labelClass}>
                Booking Closes *
              </label>

              <input
                id="booking-closes"
                type="datetime-local"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(e.target.value)
                }
                className={inputClass}
              />

              <FieldError errors={field.state.meta.errors} />
            </div>
          )}
        </form.Field>
      </div>

      <form.Field name="cookingDate">
        {(field) => (
          <div>
            <label htmlFor="cooking-date" className={labelClass}>
              Cooking Date *
            </label>

            <input
              id="cooking-date"
              type="datetime-local"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value)
              }
              className={inputClass}
            />

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Capacity */}
      <form.Field name="maxQuantity">
        {(field) => (
          <div>
            <label htmlFor="pre-order-capacity" className={labelClass}>
              Maximum Available Boxes *
            </label>

            <input
              id="pre-order-capacity"
              type="number"
              min={event?.reservedQuantity ?? 1}
              max="10000"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(Number(e.target.value))
              }
              className={inputClass}
            />

            {event && (
              <p className="mt-1 text-xs text-[#73817b]">
                Already reserved: {event.reservedQuantity}
              </p>
            )}

            <FieldError errors={field.state.meta.errors} />
          </div>
        )}
      </form.Field>

      {/* Buttons */}
      <div className="flex flex-wrap justify-end gap-3 border-t border-[#edf0ec] pt-5">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-[#d5ddd8] px-6 py-3 text-sm font-semibold"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSaving || productsQuery.isPending}
          className="rounded-full bg-[#08613f] px-7 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {isSaving
            ? "Saving..."
            : isEdit
              ? "Update Event"
              : "Create Event"}
        </button>
      </div>
    </form>
  );
}
