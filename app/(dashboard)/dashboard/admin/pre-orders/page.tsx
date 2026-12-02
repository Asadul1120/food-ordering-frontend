
import PreOrdersManagement from "@/components/admin/pre-orders-management";

export const instant = false;

export default function AdminPreOrdersPage() {
  return (
    <div>
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
          Restaurant Operations
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#052b24]">
          Pre-order Management
        </h1>

        <p className="mt-2 text-sm text-[#73817b]">
          Create special food events, manage booking capacity and
          view customer reservations.
        </p>
      </div>

      <PreOrdersManagement />
    </div>
  );
}
