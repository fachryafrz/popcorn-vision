import { Suspense } from "react";
import { CollectionShell } from "@/components/detail-shells";
import { MediaDetailSkeleton } from "@/components/skeletons";

export default function CollectionPage() {
  return (
    <Suspense fallback={<MediaDetailSkeleton />}>
      <CollectionShell />
    </Suspense>
  );
}
