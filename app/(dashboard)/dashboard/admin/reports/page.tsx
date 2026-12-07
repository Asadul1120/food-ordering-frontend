import ReportsAnalysis from "@/components/admin/reports-analysis";

export const instant = false;

export default function AdminReportsPage() {
  return (
    <div>
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
          Restaurant analytics
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#052b24]">
          Reports & Analytics
        </h1>

        <p className="mt-2 text-sm text-[#73817b]">
          Analyze sales, orders, popular products and order performance.
        </p>
      </div>

      <ReportsAnalysis />
    </div>
  );
}
