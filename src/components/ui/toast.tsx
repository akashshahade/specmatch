"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Info, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastTone = "success" | "info" | "warning";
interface Toast {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
  href?: string;
  actionLabel?: string;
}

interface ToastContextValue {
  toast: (t: Omit<Toast, "id">) => void;
}
const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

const icons = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
} as const;

const toneColor = {
  success: "var(--verdict-complies)",
  info: "var(--color-primary)",
  warning: "var(--verdict-review)",
} as const;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const remove = React.useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = React.useCallback(
    (t: Omit<Toast, "id">) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { ...t, id }]);
      setTimeout(() => remove(id), 5000);
    },
    [remove]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {mounted &&
        createPortal(
          <div className="fixed top-[68px] right-5 z-[200] flex flex-col gap-2.5 w-[360px] max-w-[calc(100vw-2.5rem)]">
            {toasts.map((t) => {
              const Icon = icons[t.tone];
              return (
                <div
                  key={t.id}
                  role="status"
                  className="flex items-start gap-3 p-3.5 bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] shadow-elevated animate-fade-up"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    style={{ color: toneColor[t.tone] }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="t-body-sm font-medium text-[var(--color-ink)]">{t.title}</p>
                    {t.description && (
                      <p className="t-caption text-[var(--color-ink-muted)] mt-0.5">{t.description}</p>
                    )}
                    {t.href && t.actionLabel && (
                      <a
                        href={t.href}
                        className="inline-block mt-1.5 t-caption font-medium text-[var(--color-primary)] hover:underline"
                      >
                        {t.actionLabel}
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => remove(t.id)}
                    className="p-0.5 rounded text-[var(--color-ink-faint)] hover:text-[var(--color-ink)]"
                    aria-label="Dismiss"
                  >
                    <X className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}

export { cn };
