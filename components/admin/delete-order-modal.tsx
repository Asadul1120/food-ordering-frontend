"use client";

import { useEffect, useRef } from "react";
import { Trash2, X, AlertTriangle, LoaderCircle } from "lucide-react";

type DeleteOrderModalProps = {
  count: number;
  orderNumber?: string;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function DeleteOrderModal({
  count,
  orderNumber,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteOrderModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open modal
  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-order-title"
      aria-describedby="delete-order-description"
      onCancel={(event) => {
        event.preventDefault();

        if (!isDeleting) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-md rounded-[26px] border-0 bg-white p-6 text-[#052b24] shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm sm:p-7"
    >
      {/* Close Button */}
      <button
        type="button"
        disabled={isDeleting}
        onClick={onClose}
        aria-label="Close delete modal"
        className="absolute right-4 top-4 cursor-pointer rounded-full bg-[#f3f5f3] p-2 text-[#73817b] transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
      >
        <X size={18} />
      </button>

      {/* Delete Icon */}
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/50">
        <Trash2 size={28} className="text-red-600" />
      </div>

      {/* Modal Title */}
      <div className="text-center">
        <h2
          id="delete-order-title"
          className="text-xl font-bold"
        >
          {count === 1
            ? "Delete Order?"
            : `Delete ${count} Orders?`}
        </h2>

        <p
          id="delete-order-description"
          className="mt-2 text-sm leading-6 text-[#73817b]"
        >
          Are you sure you want to permanently delete{" "}
          {count === 1
            ? "this order?"
            : "the selected orders?"}
        </p>
      </div>

      {/* Order Number */}
      {count === 1 && orderNumber && (
        <div className="mt-4 break-all rounded-xl bg-[#f5f8f5] px-4 py-3 text-center text-xs font-semibold">
          {orderNumber}
        </div>
      )}

      {/* Warning Message */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50/70 p-4">
        <AlertTriangle
          size={19}
          className="mt-0.5 shrink-0 text-red-500"
        />

        <div>
          <p className="text-xs font-semibold text-red-700">
            This action cannot be undone.
          </p>

          <p className="mt-1 text-xs leading-5 text-red-600/80">
            Order items and payment records will also be
            permanently deleted. Payments will not be
            refunded automatically.
          </p>
        </div>
      </div>

      {/* Modal Buttons */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          autoFocus
          disabled={isDeleting}
          onClick={onClose}
          className="cursor-pointer rounded-full border border-[#d5ddd8] px-4 py-3 text-sm font-semibold transition hover:bg-[#f5f8f5] disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={isDeleting}
          onClick={onConfirm}
          className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isDeleting ? (
            <>
              <LoaderCircle
                size={16}
                className="animate-spin"
              />

              Deleting...
            </>
          ) : (
            <>
              <Trash2 size={16} />

              Confirm Delete
            </>
          )}
        </button>
      </div>
    </dialog>
  );
}