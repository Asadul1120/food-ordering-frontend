
import OrderTracking from "@/components/order/order-tracking";
import FoodCategoryNav from "@/components/share/FoodCategoryNav";

export const instant = false;

export default function TrackOrderPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#faf7f0] text-[#052b24]">

      <FoodCategoryNav />

      <main className="flex flex-1 items-start justify-center bg-[#faf7f0] pt-[60px] md:pt-0 ">
        <OrderTracking />
      </main>

    </div>
  );
}
