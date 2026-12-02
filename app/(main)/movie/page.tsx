import { Suspense } from "react";
import { MovieShell } from "@/components/detail-shells";
import { MediaDetailSkeleton } from "@/components/skeletons";

export default function MoviePage() {
  return (
    <Suspense fallback={<MediaDetailSkeleton />}>
      <MovieShell />
    </Suspense>
  );
}
