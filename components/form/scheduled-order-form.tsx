"use client";

import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { getProducts } from "@/api/product.api";
import { useCreateWishlist } from "@/hooks/customer.hook";
import { getErrorMessage } from "@/lib/utils";

import type { AuthUser } from "@/types/auth.type";
import type { Product } from "@/types/product.type";

const fieldClass =
  "mt-1 w-full rounded-[13px] border border-[#d5ddd8] bg-white px-3 py-3 text-sm outline-none focus:border-[#08613f] disabled:opacity-50";

type ScheduledOrderFormProps = {
  user?: AuthUser;
};

export default function ScheduledOrderForm({ user }: ScheduledOrderFormProps) {
  const mutation = useCreateWishlist();

  // Get all available MENU products
  const productsQuery = useQuery({
    queryKey: ["scheduled-order-menu-products"],

    queryFn: async ({ signal }) => {
      let page = 1;
      let totalPages = 1;
      const allProducts: Product[] = [];

      // Fetch every page of MENU products
      do {
        const response = await getProducts(
          {
            section: "MENU",
            page,
            limit: 100,
            sortBy: "name",
            sortOrder: "asc",
          },
          signal,
        );

        const result = response.data;

        if (!result) {
          throw new Error("Unable to load menu products");
        }

        allProducts.push(...result.products);
        totalPages = result.pagination.totalPages;
        page += 1;
      } while (page <= totalPages);

      return allProducts;
    },

    staleTime: 60 * 1000,
    retry: 1,
  });

  const products = productsQuery.data ?? [];

  // Order Information
  const [foodName, setFoodName] = useState("");
  const [foodDescription, setFoodDescription] = useState("");
  const [expectedTime, setExpectedTime] = useState("");

  // Guest Customer Information
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  // Handle Scheduled Order Submit
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mutation.isPending) {
      return;
    }

    // Validate selected Food
    const selectedProduct = products.find(
      (product) => product.name === foodName,
    );

    if (!selectedProduct) {
      toast.error("Please select a valid menu item");
      return;
    }

    // Validate Food Description
    if (foodDescription.trim().length < 5) {
      toast.error("Food description must be at least 5 characters");
      return;
    }

    // Convert Bangladesh Time to ISO Date
    const date = new Date(`${expectedTime}:00+06:00`);

    // Validate Expected Time
    if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) {
      toast.error("Choose a future expected time");
      return;
    }

    // Guest Customer Validation
    if (!user) {
      if (name.trim().length < 2) {
        toast.error("Please enter your full name");
        return;
      }

      if (!/^\+?[0-9]{8,15}$/.test(phone.trim())) {
        toast.error("Please enter a valid phone number");
        return;
      }

      if (address.trim().length < 8) {
        toast.error("Please enter a valid delivery address");
        return;
      }
    }

    try {
      // Create Scheduled Order Request
      const response = await mutation.mutateAsync({
        foodName: selectedProduct.name,
        foodDescription: foodDescription.trim(),
        expectedTime: date.toISOString(),

        // Send personal information only for guests
        ...(!user && {
          customerName: name.trim(),
          customerPhone: phone.trim(),
          customerAddress: address.trim(),

          ...(email.trim() && {
            customerEmail: email.trim(),
          }),
        }),
      });

      toast.success(
        response.message || "Scheduled order request submitted successfully",
      );

      // Reset Order Information
      setFoodName("");
      setFoodDescription("");
      setExpectedTime("");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[17px] border border-[#edf0ec] bg-white p-6 shadow-sm"
    >
      {/* Form Heading */}
      <div>
        <h2 className="text-lg font-bold text-[#052b24]">Schedule Your Food</h2>

        <p className="mt-1 text-sm text-[#66716d]">
          Select your desired food and let us know when you would like to have
          it.
        </p>
      </div>

      {/* Guest Customer Information */}
      {!user && (
        <div className="space-y-4">
          <h3 className="border-b border-[#edf0ec] pb-3 text-sm font-semibold text-[#052b24]">
            Personal Information
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Customer Name */}
            <label className="block text-sm font-medium">
              Full Name
              <span className="ml-1 text-red-500">*</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                value={name}
                disabled={mutation.isPending}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your full name"
                className={fieldClass}
              />
            </label>

            {/* Customer Phone */}
            <label className="block text-sm font-medium">
              Phone Number
              <span className="ml-1 text-red-500">*</span>
              <input
                type="tel"
                required
                pattern="[+]?[0-9]{8,15}"
                autoComplete="tel"
                value={phone}
                disabled={mutation.isPending}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Enter your phone number"
                className={fieldClass}
              />
            </label>
          </div>

          {/* Customer Email */}
          <label className="block text-sm font-medium">
            Email Address
            <span className="ml-1 font-normal text-[#73817b]">(Optional)</span>
            <input
              type="email"
              maxLength={254}
              autoComplete="email"
              value={email}
              disabled={mutation.isPending}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className={fieldClass}
            />
          </label>

          {/* Customer Delivery Address */}
          <label className="block text-sm font-medium">
            Delivery Address
            <span className="ml-1 text-red-500">*</span>
            <textarea
              required
              rows={3}
              minLength={8}
              maxLength={700}
              autoComplete="street-address"
              value={address}
              disabled={mutation.isPending}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Enter house, road, area and city"
              className={`${fieldClass} resize-y`}
            />
          </label>
        </div>
      )}

      {/* Scheduled Food Information */}
      <div className="space-y-4">
        {!user && (
          <h3 className="border-b border-[#edf0ec] pb-3 text-sm font-semibold text-[#052b24]">
            Food Information
          </h3>
        )}

        {/* Food Name Selection */}
        <label className="block text-sm font-medium">
          Select Food
          <span className="ml-1 text-red-500">*</span>
          <select
            required
            value={foodName}
            disabled={
              mutation.isPending ||
              productsQuery.isPending ||
              productsQuery.isError ||
              products.length === 0
            }
            onChange={(event) => setFoodName(event.target.value)}
            className={fieldClass}
          >
            <option value="">
              {productsQuery.isPending
                ? "Loading menu items..."
                : productsQuery.isError
                  ? "Unable to load menu items"
                  : products.length === 0
                    ? "No menu items available"
                    : "Select your desired food"}
            </option>

            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
          {productsQuery.isError && (
            <span className="mt-2 block text-xs text-red-500">
              Unable to load menu items. Please refresh the page and try again.
            </span>
          )}
        </label>

        {/* Food Description */}
        <label className="block text-sm font-medium">
          Food Description
          <span className="ml-1 text-red-500">*</span>
          <textarea
            required
            rows={4}
            minLength={5}
            maxLength={1000}
            value={foodDescription}
            disabled={mutation.isPending}
            onChange={(event) => setFoodDescription(event.target.value)}
            placeholder="Tell us about your preferred quantity, taste or any special requirements..."
            className={`${fieldClass} resize-y`}
          />
          <span className="mt-1 block text-right text-xs font-normal text-[#73817b]">
            {foodDescription.length}/1000
          </span>
        </label>

        {/* Expected Date & Time */}
        <label className="block text-sm font-medium">
          Expected Date & Time
          <span className="ml-1 text-red-500">*</span>
          <input
            type="datetime-local"
            required
            step={60}
            value={expectedTime}
            disabled={mutation.isPending}
            onChange={(event) => setExpectedTime(event.target.value)}
            className={fieldClass}
          />
          <span className="mt-1 block text-xs font-normal text-[#73817b]">
            Please select your preferred date and time (Bangladesh time).
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <div className="border-t border-[#edf0ec] pt-4">
        <button
          type="submit"
          disabled={
            mutation.isPending ||
            productsQuery.isPending ||
            productsQuery.isError ||
            products.length === 0
          }
          className="w-full rounded-full bg-[#08613f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#064d34] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {mutation.isPending ? "Submitting..." : "Submit Scheduled Order"}
        </button>
      </div>
    </form>
  );
}
