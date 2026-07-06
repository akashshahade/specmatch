"use client";

import { DemoStateProvider } from "@/lib/demo-state";
import { ToastProvider } from "@/components/ui/toast";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <DemoStateProvider>
      <ToastProvider>{children}</ToastProvider>
    </DemoStateProvider>
  );
}
