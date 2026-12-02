import { Suspense } from "react";
import { ListShell } from "@/components/detail-shells";

export default function ListDetailShellPage() {
  return (
    <Suspense>
      <ListShell />
    </Suspense>
  );
}
