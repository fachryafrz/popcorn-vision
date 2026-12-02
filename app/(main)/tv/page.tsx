import { Suspense } from "react";
import { TvShell } from "@/components/detail-shells";
import { MediaDetailSkeleton } from "@/components/skeletons";

export default function TvPage() {
  return (
    <Suspense fallback={<MediaDetailSkeleton />}>
      <TvShell />
    </Suspense>
  );
}
