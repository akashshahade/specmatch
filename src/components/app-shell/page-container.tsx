import { cn } from "@/lib/utils";

/** Consistent centred content column with page padding. */
export function PageContainer({
  children,
  className,
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 md:px-6 py-6 md:py-8",
        size === "default" && "max-w-6xl",
        size === "wide" && "max-w-[1400px]",
        size === "narrow" && "max-w-3xl",
        className
      )}
    >
      {children}
    </div>
  );
}

export function PageTitle({
  title,
  context,
  className,
}: {
  title: string;
  context?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      <h1 className="t-heading-1">{title}</h1>
      {context && <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">{context}</p>}
    </div>
  );
}
