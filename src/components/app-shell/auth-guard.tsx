"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/lib/demo-state";
import { Spinner } from "@/components/ui/loaders";

/** Refresh resets demo state → bounce to landing when not signed in (PRD acceptance). */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { signedIn } = useDemo();
  const router = useRouter();
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    if (!signedIn) {
      router.replace("/");
    } else {
      setChecked(true);
    }
  }, [signedIn, router]);

  if (!checked) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Spinner size={28} />
      </div>
    );
  }
  return <>{children}</>;
}
