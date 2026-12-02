import { Suspense } from "react";
import { PersonShell } from "@/components/detail-shells";
import { PersonDetailSkeleton } from "@/components/skeletons";

export default function PersonPage() {
  return (
    <Suspense fallback={<PersonDetailSkeleton />}>
      <PersonShell />
    </Suspense>
  );
}
