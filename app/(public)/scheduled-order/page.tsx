import PublicScheduledOrder from "@/components/customer/public-scheduled-order";

export default function ScheduledOrderPage() {
  return (
    <div className="min-h-screen bg-[#f8f6ee] px-4 py-10 text-[#052b24]">
      <div className="mx-auto max-w-2xl pt-[60px] md:pt-0">
        <PublicScheduledOrder />
      </div>
    </div>
  );
}
