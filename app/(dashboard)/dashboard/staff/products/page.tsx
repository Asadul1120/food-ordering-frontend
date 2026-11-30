
import StaffProductsManagement from "@/components/staff/staff-products-management";

export const instant = false;

export default function StaffProductsPage() {
  return (
    <div>
      {/* Page Heading */}
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
          Restaurant operations
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#052b24]">
          Food Availability
        </h1>

        <p className="mt-2 text-sm text-[#73817b]">
          Update food availability based on kitchen stock.
        </p>
      </div>

      {/* Food Availability Management */}
      <StaffProductsManagement />
    </div>
  );
}
