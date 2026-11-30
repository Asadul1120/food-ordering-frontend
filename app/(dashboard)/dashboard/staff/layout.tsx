
import { Suspense, type ReactNode } from "react";

import StaffShell from "@/components/staff/staff-shell";

import StaffLoading from "./loading";

export default function StaffLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<StaffLoading />}>
      <StaffShell>{children}</StaffShell>
    </Suspense>
  );
}




