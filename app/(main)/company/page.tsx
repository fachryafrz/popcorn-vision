import { Suspense } from "react";
import { CompanyShell } from "@/components/detail-shells";
import { CompanyDetailSkeleton } from "@/components/skeletons";

export default function CompanyPage() {
  return (
    <Suspense fallback={<CompanyDetailSkeleton />}>
      <CompanyShell />
    </Suspense>
  );
}
