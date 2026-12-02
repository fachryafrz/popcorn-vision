import { Suspense } from "react";
import { UserShell } from "@/components/detail-shells";

export default function UserPage() {
  return (
    <Suspense>
      <UserShell />
    </Suspense>
  );
}
