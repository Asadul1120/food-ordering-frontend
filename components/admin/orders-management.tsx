"use client";

import { useState } from "react";
import { Trash2, X, LoaderCircle } from "lucide-react";
import { toast } from "sonner";

import AdminOrderFilterForm from "@/components/form/admin-order-filter-form";
import OrderActions from "@/components/admin/order-actions";
import OrderDetails from "@/components/admin/order-details";
import DeleteOrderModal from "@/components/admin/delete-order-modal";

import { useGetMe } from "@/hooks/auth.hook";

import {
  useAdminOrders,
  useDeleteAdminOrders,
} from "@/hooks/admin.hook";

import {
  formatAdminDate,
  formatAdminMoney,
  statusColors,
  statusLabels,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

import type {
  AdminOrder,
  AdminOrderQuery,
} from "@/types/admin.type";

type OrdersManagementProps = {
  allowCancel?: boolean;
};

export default function OrdersManagement({
  allowCancel = true,
}: OrdersManagementProps) {
  // Get current user
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  const isAdmin = user?.role === "ADMIN";

  const isStaff = user?.role === "STAFF";

  // Search, status and pagination
  const [filters, setFilters] = useState<AdminOrderQuery>({
    page: 1,
    limit: 10,
  });

  // Selected order for details dialog
  const [selectedOrderId, setSelectedOrderId] =
    useState<string | null>(null);

  // Selected orders for bulk delete
  const [selectedIds, setSelectedIds] = useState<string[]>(
    [],
  );

  // Orders selected for delete modal
  const [deleteTargets, setDeleteTargets] = useState<
    AdminOrder[]
  >([]);

  // Existing TanStack Query hook
  const ordersQuery = useAdminOrders(filters);

  // Delete orders hook
  const deleteOrders = useDeleteAdminOrders();

  const orders = ordersQuery.data?.orders ?? [];

  const pagination = ordersQuery.data?.pagination;

  // Get selected orders from current page
  const selectedOrders = orders.filter((order) =>
    selectedIds.includes(order.id),
  );

  // Check if all visible orders are selected
  const allSelected =
    orders.length > 0 &&
    orders.every((order) =>
      selectedIds.includes(order.id),
    );

  // Select single order
  const handleSelectOrder = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((orderId) => orderId !== id)
        : [...current, id],
    );
  };

  // Select all orders on current page
  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(orders.map((order) => order.id));
    }
  };

  // Clear selected orders
  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  // Open single delete modal
  const handleSingleDelete = (order: AdminOrder) => {
    const canDelete =
      isAdmin ||
      (isStaff && order.orderStatus === "CANCELLED");

    if (!canDelete || deleteOrders.isPending) return;

    setDeleteTargets([order]);
  };

  // Open bulk delete modal
  const handleBulkDelete = () => {
    if (!isAdmin || selectedOrders.length === 0) return;

    setDeleteTargets(selectedOrders);
  };

  // Close delete modal
  const handleCloseDeleteModal = () => {
    if (deleteOrders.isPending) return;

    setDeleteTargets([]);
  };

  // Confirm single or bulk delete
  const handleConfirmDelete = async () => {
    if (
      deleteTargets.length === 0 ||
      deleteOrders.isPending
    ) {
      return;
    }

    // Check delete permission
    const canDelete =
      isAdmin ||
      (isStaff &&
        deleteTargets.length === 1 &&
        deleteTargets[0].orderStatus === "CANCELLED");

    if (!canDelete) return;

    try {
      const ids = deleteTargets.map((order) => order.id);

      const result = await deleteOrders.mutateAsync(ids);

      const successCount = result.deletedIds.length;

      const failedCount = result.failedOrders.length;

      // Success message
      if (successCount > 0) {
        toast.success(
          successCount === 1
            ? "Order deleted successfully"
            : `${successCount} orders deleted successfully`,
        );

        setSelectedIds([]);

        // Reset pagination
        setFilters((current) => ({
          ...current,
          page: 1,
        }));
      }

      // Failed message
      if (failedCount > 0) {
        toast.error(
          `${failedCount} order(s) could not be deleted. ${result.failedOrders[0].message}`,
        );
      }

      // Close modal
      setDeleteTargets([]);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  // Previous page
  const handlePreviousPage = () => {
    setSelectedIds([]);

    setFilters((current) => ({
      ...current,
      page: Math.max(1, current.page - 1),
    }));
  };

  // Next page
  const handleNextPage = () => {
    if (!pagination) return;

    setSelectedIds([]);

    setFilters((current) => ({
      ...current,
      page: Math.min(
        pagination.totalPages,
        current.page + 1,
      ),
    }));
  };

  return (
    <>
      <section
        id="orders"
        className="scroll-mt-6 overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm"
      >
        {/* Header and filters */}
        <div className="border-b border-[#edf0ec] p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                Orders
              </h2>

              <p className="mt-1 text-xs text-[#73817b]">
                Newest first · Search, review and update
                orders
              </p>
            </div>

            {pagination && (
              <span className="rounded-full bg-[#edf7f1] px-3 py-1 text-xs font-semibold">
                {pagination.totalOrders} results
              </span>
            )}
          </div>

          {/* Existing filter form */}
          <AdminOrderFilterForm
            onApply={({ search, orderStatus }) => {
              setSelectedIds([]);

              setFilters({
                page: 1,
                limit: 10,
                search: search || undefined,
                orderStatus: orderStatus || undefined,
              });
            }}
          />
        </div>

        {/* Bulk Delete Toolbar - Admin Only */}
        {isAdmin && selectedOrders.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcebe1] bg-[#f1f8f3] px-5 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#08613f] px-2.5 py-1 text-xs font-semibold text-white">
                {selectedOrders.length}
              </span>

              <p className="text-sm font-medium text-[#08613f]">
                {selectedOrders.length === 1
                  ? "Order selected"
                  : "Orders selected"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Clear Selection */}
              <button
                type="button"
                disabled={deleteOrders.isPending}
                onClick={handleClearSelection}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d5ddd8] bg-white px-3 py-2 text-xs font-medium transition hover:bg-[#edf0ec] disabled:opacity-50"
              >
                <X size={14} />

                Clear
              </button>

              {/* Bulk Delete Button */}
              <button
                type="button"
                disabled={deleteOrders.isPending}
                onClick={handleBulkDelete}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {deleteOrders.isPending ? (
                  <LoaderCircle
                    size={14}
                    className="animate-spin"
                  />
                ) : (
                  <Trash2 size={14} />
                )}

                Delete Selected
              </button>
            </div>
          </div>
        )}

        {/* Loading */}
        {ordersQuery.isPending ? (
          <p
            role="status"
            className="p-10 text-center text-sm text-[#73817b]"
          >
            Loading orders...
          </p>
        ) : ordersQuery.isError ? (
          /* Error */
          <div
            role="alert"
            className="p-10 text-center text-sm"
          >
            <p>{getErrorMessage(ordersQuery.error)}</p>

            <button
              type="button"
              onClick={() => void ordersQuery.refetch()}
              className="mt-3 text-[#08613f] underline"
            >
              Try again
            </button>
          </div>
        ) : orders.length === 0 ? (
          /* Empty result */
          <p className="p-10 text-center text-sm text-[#73817b]">
            No orders found for these filters.
          </p>
        ) : (
          /* Orders Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                <tr>
                  {/* Select All - Admin Only */}
                  {isAdmin && (
                    <th
                      scope="col"
                      className="w-12 px-5 py-4"
                    >
                      <input
                        type="checkbox"
                        checked={allSelected}
                        disabled={deleteOrders.isPending}
                        onChange={handleSelectAll}
                        ref={(input) => {
                          if (input) {
                            input.indeterminate =
                              selectedOrders.length > 0 &&
                              !allSelected;
                          }
                        }}
                        aria-label="Select all orders on this page"
                        title="Select all orders on this page"
                        className="h-4 w-4 cursor-pointer rounded border-[#d5ddd8] accent-[#08613f]"
                      />
                    </th>
                  )}

                  {[
                    "Order",
                    "Customer",
                    "Amount",
                    "Payment",
                    "Status",
                    "Actions",
                  ].map((title) => (
                    <th
                      key={title}
                      scope="col"
                      className="px-5 py-4 font-medium"
                    >
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#edf0ec]">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className={`align-top transition ${
                      isAdmin &&
                      selectedIds.includes(order.id)
                        ? "bg-[#edf7f1]"
                        : "hover:bg-[#fafcf9]"
                    }`}
                  >
                    {/* Single Checkbox - Admin Only */}
                    {isAdmin && (
                      <td className="px-5 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(
                            order.id,
                          )}
                          disabled={deleteOrders.isPending}
                          onChange={() =>
                            handleSelectOrder(order.id)
                          }
                          aria-label={`Select order ${order.orderNumber}`}
                          className="h-4 w-4 cursor-pointer rounded border-[#d5ddd8] accent-[#08613f]"
                        />
                      </td>
                    )}

                    {/* Order Number */}
                    <td className="px-5 py-4">
                      <p
                        title={order.orderNumber}
                        className="max-w-[160px] truncate font-semibold"
                      >
                        {order.orderNumber}
                      </p>

                      <p className="mt-1 whitespace-nowrap text-xs text-[#73817b]">
                        {formatAdminDate(order.createdAt)}
                      </p>
                    </td>

                    {/* Customer */}
                    <td className="px-5 py-4">
                      <p className="font-medium">
                        {order.customerName}
                      </p>

                      <p className="mt-1 text-xs text-[#73817b]">
                        {order.customerPhone}
                      </p>
                    </td>

                    {/* Total Amount */}
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">
                      {formatAdminMoney(order.totalAmount)}
                    </td>

                    {/* Payments */}
                    <td className="px-5 py-4">
                      {order.payments.length === 0 ? (
                        <span className="text-xs text-[#73817b]">
                          No payment record
                        </span>
                      ) : (
                        order.payments.map((payment) => (
                          <div
                            key={payment.id}
                            className="mb-2"
                          >
                            <p className="text-[11px] text-[#73817b]">
                              {payment.paymentMethod.replaceAll(
                                "_",
                                " ",
                              )}
                            </p>

                            <p
                              className={`mt-1 text-xs font-semibold ${
                                payment.paymentStatus ===
                                "PAID"
                                  ? "text-emerald-700"
                                  : "text-[#73817b]"
                              }`}
                            >
                              {payment.paymentStatus}
                            </p>
                          </div>
                        ))
                      )}
                    </td>

                    {/* Order Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                          statusColors[order.orderStatus]
                        }`}
                      >
                        {statusLabels[order.orderStatus]}
                      </span>
                    </td>

                    {/* Order Actions */}
                    <td className="min-w-[250px] px-5 py-4">
                      <OrderActions
                        order={order}
                        allowCancel={allowCancel}
                        isDeleting={deleteOrders.isPending}
                        onView={() =>
                          setSelectedOrderId(order.id)
                        }
                        onDelete={() =>
                          handleSingleDelete(order)
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination && !ordersQuery.isError && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ec] p-5 text-sm">
            <span className="text-xs text-[#73817b]">
              Page {pagination.currentPage} of{" "}
              {Math.max(1, pagination.totalPages)}
              {" · "}
              {pagination.totalOrders} matching orders
            </span>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={
                  filters.page <= 1 ||
                  ordersQuery.isFetching ||
                  deleteOrders.isPending
                }
                onClick={handlePreviousPage}
                className="rounded-full border border-[#d5ddd8] px-4 py-2 disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={
                  filters.page >= pagination.totalPages ||
                  ordersQuery.isFetching ||
                  deleteOrders.isPending
                }
                onClick={handleNextPage}
                className="rounded-full border border-[#d5ddd8] px-4 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Existing Order Details Dialog */}
      {selectedOrderId && (
        <OrderDetails
          id={selectedOrderId}
          onClose={() => setSelectedOrderId(null)}
        />
      )}

      {/* Single and Bulk Delete Modal */}
      {deleteTargets.length > 0 && (
        <DeleteOrderModal
          count={deleteTargets.length}
          orderNumber={
            deleteTargets.length === 1
              ? deleteTargets[0].orderNumber
              : undefined
          }
          isDeleting={deleteOrders.isPending}
          onClose={handleCloseDeleteModal}
          onConfirm={() => void handleConfirmDelete()}
        />
      )}
    </>
  );
}