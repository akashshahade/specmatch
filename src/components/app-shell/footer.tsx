import Link from "next/link";
import { APP_META } from "@/data/fixtures";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--color-hairline)] bg-[var(--color-surface)]">
      <div className="flex items-center gap-4 px-4 md:px-6 h-12 t-caption text-[var(--color-ink-muted)]">
        <span>SpecMatch © {APP_META.year}</span>
        <Link href="/help" className="hover:text-[var(--color-ink)] transition-colors">
          Help
        </Link>
        <span className="hidden sm:inline text-[var(--color-ink-faint)]">
          Demo — don&apos;t upload confidential documents
        </span>
        <span className="ml-auto text-[var(--color-ink-faint)]">{APP_META.build}</span>
      </div>
    </footer>
  );
}
