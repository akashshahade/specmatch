"use client";

import * as React from "react";

interface ChromeContextValue {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}
const ChromeContext = React.createContext<ChromeContextValue | null>(null);

export function ChromeProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  return (
    <ChromeContext.Provider
      value={{ sidebarOpen, toggleSidebar: () => setSidebarOpen((v) => !v) }}
    >
      {children}
    </ChromeContext.Provider>
  );
}

export function useChrome() {
  const ctx = React.useContext(ChromeContext);
  if (!ctx) throw new Error("useChrome must be used within ChromeProvider");
  return ctx;
}
