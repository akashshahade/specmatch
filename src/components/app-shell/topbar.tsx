"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PanelLeft,
  Search,
  ShieldCheck,
  LifeBuoy,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useChrome } from "./chrome";
import { useDemo } from "@/lib/demo-state";
import { useToast } from "@/components/ui/toast";
import { Avatar } from "@/components/ui/avatar";
import { Tooltip } from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "@/components/ui/dropdown";

export function TopBar() {
  const { toggleSidebar } = useChrome();
  const { profile, signOut } = useDemo();
  const { toast } = useToast();
  const router = useRouter();
  const [q, setQ] = React.useState("");

  const handleSignOut = () => {
    signOut();
    router.push("/");
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ tone: "info", title: "Search is available in the full product" });
    setQ("");
  };

  return (
    <header className="sticky top-0 z-50 h-14 shrink-0 flex items-center gap-3 px-3 md:px-4 bg-[var(--color-surface)] border-b border-[var(--color-hairline)]">
      <Tooltip content="Toggle sidebar" side="bottom">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-full text-[var(--color-ink-muted)] hover:bg-black/[0.05] transition-colors shrink-0"
          aria-label="Toggle sidebar"
        >
          <PanelLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </Tooltip>

      <Link href="/home" className="flex items-center gap-2.5 shrink-0" aria-label="SpecMatch home">
        <span className="grid place-items-center h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white">
          <ShieldCheck className="h-5 w-5" strokeWidth={2} />
        </span>
        <span className="t-title hidden sm:inline">SpecMatch</span>
      </Link>

      {/* search */}
      <form onSubmit={onSearch} className="flex-1 max-w-xl mx-auto">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-ink-faint)]"
            strokeWidth={1.75}
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search comparisons, vendors, requirements…"
            className="w-full h-9 pl-9 pr-3 rounded-full bg-[var(--color-canvas-soft)] border border-transparent hover:border-[var(--color-hairline)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:ring-2 focus:ring-[var(--color-primary)]/15 t-body-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none transition-colors"
          />
        </div>
      </form>

      <div className="flex items-center gap-1.5 shrink-0">
        <Tooltip content="Help & support" side="bottom">
          <Link
            href="/help"
            className="p-2 rounded-full text-[var(--color-ink-muted)] hover:bg-black/[0.05] transition-colors hidden sm:grid place-items-center"
            aria-label="Help"
          >
            <LifeBuoy className="h-5 w-5" strokeWidth={1.75} />
          </Link>
        </Tooltip>

        <DropdownMenu>
          <DropdownTrigger>
            <button
              className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/40 transition-transform hover:scale-105"
              aria-label="Account menu"
            >
              <Avatar seed={profile.avatarSeed} name={profile.name} size={34} />
            </button>
          </DropdownTrigger>
          <DropdownContent className="min-w-60">
            <div className="flex items-center gap-3 px-2.5 py-2.5">
              <Avatar seed={profile.avatarSeed} name={profile.name} size={40} variant="glass" />
              <div className="min-w-0">
                <p className="t-body-sm font-medium text-[var(--color-ink)] truncate">{profile.name}</p>
                <p className="t-caption text-[var(--color-ink-muted)] truncate">{profile.email}</p>
              </div>
            </div>
            <DropdownSeparator />
            <DropdownLabel>Account</DropdownLabel>
            <Link href="/settings"><DropdownItem icon={User}>Profile</DropdownItem></Link>
            <Link href="/settings"><DropdownItem icon={Settings}>Settings</DropdownItem></Link>
            <Link href="/help"><DropdownItem icon={LifeBuoy}>Help &amp; support</DropdownItem></Link>
            <DropdownSeparator />
            <DropdownItem icon={LogOut} onSelect={handleSignOut}>
              Sign out
            </DropdownItem>
          </DropdownContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
