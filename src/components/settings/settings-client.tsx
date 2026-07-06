"use client";

import * as React from "react";
import {
  User,
  CreditCard,
  Users,
  SlidersHorizontal,
  Bell,
  Plug,
  ShieldCheck,
  Receipt,
  Info,
  Check,
  Lock,
  Shuffle,
  Monitor,
} from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/app-shell/page-header";
import { PageContainer } from "@/components/app-shell/page-container";
import { VerticalTabs } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { SelectMenu } from "@/components/ui/select-menu";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/ui/avatar";
import { APP_META } from "@/data/fixtures";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { value: "profile", label: "Profile", icon: User },
  { value: "account", label: "Account", icon: CreditCard },
  { value: "team", label: "Team", icon: Users },
  { value: "preferences", label: "Preferences", icon: SlidersHorizontal },
  { value: "notifications", label: "Notifications", icon: Bell },
  { value: "integrations", label: "Integrations", icon: Plug },
  { value: "security", label: "Security", icon: ShieldCheck },
  { value: "billing", label: "Billing", icon: Receipt },
  { value: "about", label: "About", icon: Info },
];

export function SettingsClient() {
  const [section, setSection] = React.useState("profile");

  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/home" }, { label: "Settings" }]} />
      <PageContainer>
        <div className="mb-6">
          <h1 className="t-heading-1">Settings</h1>
          <p className="t-body-md text-[var(--color-ink-muted)] mt-1.5">
            Manage your profile, workspace and preferences.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[200px_1fr] items-start">
          <div className="md:sticky md:top-20">
            <VerticalTabs value={section} onValueChange={setSection} items={SECTIONS} />
          </div>
          <div className="min-w-0">
            {section === "profile" && <ProfileSection />}
            {section === "account" && <AccountSection />}
            {section === "team" && <TeamSection />}
            {section === "preferences" && <PreferencesSection />}
            {section === "notifications" && <NotificationsSection />}
            {section === "integrations" && <IntegrationsSection />}
            {section === "security" && <SecuritySection />}
            {section === "billing" && <BillingSection />}
            {section === "about" && <AboutSection />}
          </div>
        </div>
      </PageContainer>
    </>
  );
}

// ── Shell primitives ─────────────────────────────────────────
function Panel({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <section className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-lg)] shadow-soft mb-5">
      <div className="p-5 border-b border-[var(--color-hairline)]">
        <h2 className="t-title">{title}</h2>
        {description && <p className="t-body-sm text-[var(--color-ink-muted)] mt-0.5">{description}</p>}
      </div>
      <div className="p-5">{children}</div>
      {footer && (
        <div className="p-5 pt-0 flex justify-end gap-2">{footer}</div>
      )}
    </section>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[var(--color-hairline)] last:border-0">
      <div className="min-w-0">
        <p className="t-body-sm font-medium text-[var(--color-ink)]">{label}</p>
        {hint && <p className="t-caption text-[var(--color-ink-muted)] mt-0.5">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

// ── Profile ──────────────────────────────────────────────────
function ProfileSection() {
  const { profile, updateProfile } = useDemo();
  const { toast } = useToast();
  const [form, setForm] = React.useState(profile);
  const [variant, setVariant] = React.useState<"initials" | "glass">("initials");
  const [seed, setSeed] = React.useState(profile.avatarSeed);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    updateProfile({ ...form, avatarSeed: variant === "initials" ? form.name : seed });
    toast({ tone: "success", title: "Profile updated" });
  };

  return (
    <Panel
      title="Profile"
      description="This information appears on your reports and account menu."
      footer={<Button onClick={save}>Save changes</Button>}
    >
      <div className="flex items-center gap-4 pb-5 mb-2 border-b border-[var(--color-hairline)]">
        <Avatar seed={variant === "initials" ? form.name : seed} name={form.name} size={64} variant={variant} />
        <div>
          <p className="t-body-sm font-medium">Avatar</p>
          <p className="t-caption text-[var(--color-ink-muted)] mb-2">Generated from your name.</p>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={variant === "initials" ? "subtle" : "secondary"}
              onClick={() => setVariant("initials")}
            >
              Initials
            </Button>
            <Button
              size="sm"
              variant={variant === "glass" ? "subtle" : "secondary"}
              onClick={() => setVariant("glass")}
            >
              Sticker
            </Button>
            {variant === "glass" && (
              <Button size="sm" variant="ghost" onClick={() => setSeed(Math.random().toString(36).slice(2))}>
                <Shuffle className="h-4 w-4" strokeWidth={1.75} />
                Shuffle
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" value={form.name} onChange={set("name")} />
        </div>
        <div>
          <Label htmlFor="jobTitle">Job title</Label>
          <Input id="jobTitle" value={form.jobTitle} onChange={set("jobTitle")} />
        </div>
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" value={form.email} onChange={set("email")} />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" value={form.phone} onChange={set("phone")} />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" value={form.company} onChange={set("company")} />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Input id="role" value={form.role} onChange={set("role")} />
        </div>
      </div>
    </Panel>
  );
}

// ── Account ──────────────────────────────────────────────────
function AccountSection() {
  return (
    <>
      <Panel title="Plan" description="Your current workspace subscription.">
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="t-title">Pro</span>
              <Badge tone="amber">Demo</Badge>
            </div>
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-0.5">
              Unlimited comparisons · vendor matrix · exports
            </p>
          </div>
          <Button variant="secondary" disabled>
            Manage plan
          </Button>
        </div>
      </Panel>

      <Panel title="Usage" description="This billing period.">
        <UsageMeter label="Comparisons" used={1} total={50} />
        <UsageMeter label="Vendor offers processed" used={2} total={200} />
        <UsageMeter label="Exports generated" used={6} total={100} />
        <Row label="Member since" hint="Owner of this workspace">
          <span className="t-body-sm text-[var(--color-ink-secondary)]">March 2026</span>
        </Row>
      </Panel>
    </>
  );
}

function UsageMeter({ label, used, total }: { label: string; used: number; total: number }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div className="py-3.5 border-b border-[var(--color-hairline)] last:border-0">
      <div className="flex items-center justify-between mb-2">
        <span className="t-body-sm font-medium text-[var(--color-ink)]">{label}</span>
        <span className="t-caption text-[var(--color-ink-muted)] tabular-nums">
          {used} / {total}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-black/[0.06] overflow-hidden">
        <div className="h-full rounded-full bg-[var(--color-primary)]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// ── Team ─────────────────────────────────────────────────────
const TEAM = [
  { name: "John Doe", email: "john.doe@vertexpumps.in", role: "Owner", status: "Active" },
  { name: "Divya Rao", email: "divya.rao@vertexpumps.in", role: "Engineer", status: "Active" },
  { name: "Karthik Iyer", email: "karthik.iyer@vertexpumps.in", role: "Reviewer", status: "Active" },
  { name: "Sneha Nair", email: "sneha.nair@vertexpumps.in", role: "Engineer", status: "Invited" },
];

function TeamSection() {
  const { toast } = useToast();
  return (
    <Panel
      title="Team"
      description="People with access to this workspace."
      footer={
        <Button onClick={() => toast({ tone: "info", title: "Invites are disabled in the demo" })}>
          Invite member
        </Button>
      }
    >
      <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-hairline)]">
        <table className="w-full border-collapse min-w-[480px]">
          <thead>
            <tr className="bg-[var(--color-canvas-soft)] text-left">
              <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Member</th>
              <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Role</th>
              <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {TEAM.map((m) => (
              <tr key={m.email} className="border-t border-[var(--color-hairline)]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar seed={m.name} name={m.name} size={30} />
                    <div className="min-w-0">
                      <p className="t-body-sm font-medium truncate">{m.name}</p>
                      <p className="t-caption text-[var(--color-ink-faint)] truncate">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 t-body-sm text-[var(--color-ink-secondary)]">{m.role}</td>
                <td className="px-4 py-3">
                  <Badge tone={m.status === "Active" ? "green" : "neutral"}>{m.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

// ── Preferences ──────────────────────────────────────────────
function PreferencesSection() {
  const [density, setDensity] = React.useState(false);
  const [language, setLanguage] = React.useState("en");
  const [dateFormat, setDateFormat] = React.useState("dmy");
  const [defaultSubject, setDefaultSubject] = React.useState("motor");
  return (
    <Panel title="Preferences" description="Personalise how the workspace looks and behaves.">
      <Row label="Theme" hint="This demo is light-first by design.">
        <span className="inline-flex items-center gap-1.5 t-body-sm text-[var(--color-ink-secondary)]">
          <Monitor className="h-4 w-4" strokeWidth={1.75} /> Light
          <Lock className="h-3.5 w-3.5 text-[var(--color-ink-faint)]" strokeWidth={1.75} />
        </span>
      </Row>
      <Row label="Language">
        <SelectMenu
          className="w-44"
          value={language}
          onChange={setLanguage}
          options={[
            { value: "en", label: "English" },
            { value: "hi", label: "हिन्दी" },
          ]}
        />
      </Row>
      <Row label="Date format">
        <SelectMenu
          className="w-44"
          value={dateFormat}
          onChange={setDateFormat}
          options={[
            { value: "dmy", label: "DD/MM/YYYY" },
            { value: "mdy", label: "MM/DD/YYYY" },
            { value: "iso", label: "YYYY-MM-DD" },
          ]}
        />
      </Row>
      <Row label="Default subject item" hint="Pre-selected when creating a comparison.">
        <SelectMenu
          className="w-44"
          value={defaultSubject}
          onChange={setDefaultSubject}
          options={[
            { value: "motor", label: "Motor" },
            { value: "pump", label: "Pump" },
            { value: "valve", label: "Valve" },
          ]}
        />
      </Row>
      <Row label="Compact tables" hint="Denser rows in verdict tables.">
        <Switch checked={density} onCheckedChange={setDensity} label="Compact tables" />
      </Row>
    </Panel>
  );
}

// ── Notifications ────────────────────────────────────────────
function NotificationsSection() {
  const [prefs, setPrefs] = React.useState({
    reportReady: true,
    weekly: false,
    product: true,
    security: true,
  });
  const toggle = (k: keyof typeof prefs) => (v: boolean) => setPrefs((p) => ({ ...p, [k]: v }));
  return (
    <Panel title="Notifications" description="Choose what SpecMatch emails you about.">
      <Row label="Comparison ready" hint="When a vendor comparison finishes processing.">
        <Switch checked={prefs.reportReady} onCheckedChange={toggle("reportReady")} />
      </Row>
      <Row label="Weekly digest" hint="A Monday summary of open deviations.">
        <Switch checked={prefs.weekly} onCheckedChange={toggle("weekly")} />
      </Row>
      <Row label="Product updates" hint="New features and improvements.">
        <Switch checked={prefs.product} onCheckedChange={toggle("product")} />
      </Row>
      <Row label="Security alerts" hint="Sign-ins and account changes.">
        <Switch checked={prefs.security} onCheckedChange={toggle("security")} />
      </Row>
    </Panel>
  );
}

// ── Integrations / AI providers ──────────────────────────────
function IntegrationsSection() {
  const providers = [
    { name: "Anthropic", desc: "Requirement & offer extraction, verdict judgment" },
    { name: "Google Document AI", desc: "Text recognition for scanned tender pages" },
    { name: "Vercel Blob", desc: "Document & export storage" },
  ];
  return (
    <Panel
      title="Integrations"
      description="Connect the services that power extraction and comparison."
    >
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-4 mb-4 flex items-center gap-2.5">
        <Lock className="h-4 w-4 text-[var(--color-ink-faint)]" strokeWidth={1.75} />
        <p className="t-body-sm text-[var(--color-ink-muted)]">
          Provider configuration is available in the full product.
        </p>
      </div>
      <div className="space-y-2.5">
        {providers.map((p) => (
          <div
            key={p.name}
            className="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-4"
          >
            <div className="min-w-0">
              <p className="t-body-sm font-medium text-[var(--color-ink)]">{p.name}</p>
              <p className="t-caption text-[var(--color-ink-muted)]">{p.desc}</p>
            </div>
            <Badge tone="neutral">Available in full product</Badge>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// ── Security ─────────────────────────────────────────────────
function SecuritySection() {
  const { toast } = useToast();
  return (
    <>
      <Panel
        title="Password"
        description="Change the password for this account."
        footer={
          <Button onClick={() => toast({ tone: "info", title: "Password changes are disabled in the demo" })}>
            Update password
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="cur">Current password</Label>
            <Input id="cur" type="password" defaultValue="demo1234" />
          </div>
          <div>
            <Label htmlFor="new">New password</Label>
            <Input id="new" type="password" placeholder="••••••••" />
          </div>
          <div>
            <Label htmlFor="conf">Confirm password</Label>
            <Input id="conf" type="password" placeholder="••••••••" />
          </div>
        </div>
      </Panel>

      <Panel title="Two-factor authentication" description="Add a second layer of protection.">
        <Row label="Authenticator app" hint="Not configured in the demo.">
          <Badge tone="neutral">Not configured</Badge>
        </Row>
      </Panel>

      <Panel title="Active sessions">
        <Row label="This device — Chrome on Windows" hint="Bengaluru, India · current session">
          <Badge tone="green">Active now</Badge>
        </Row>
      </Panel>
    </>
  );
}

// ── Billing ──────────────────────────────────────────────────
const INVOICES = [
  { id: "INV-2026-006", date: "1 Jun 2026", amount: "₹0.00", status: "Demo" },
  { id: "INV-2026-005", date: "1 May 2026", amount: "₹0.00", status: "Demo" },
  { id: "INV-2026-004", date: "1 Apr 2026", amount: "₹0.00", status: "Demo" },
];

function BillingSection() {
  return (
    <>
      <Panel
        title="Payment method"
        description="No card is on file in the demo environment."
        footer={
          <Button variant="secondary" disabled>
            Manage billing
          </Button>
        }
      >
        <div className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--color-hairline)] p-4">
          <CreditCard className="h-6 w-6 text-[var(--color-ink-faint)]" strokeWidth={1.5} />
          <div>
            <p className="t-body-sm font-medium text-[var(--color-ink)]">No payment method</p>
            <p className="t-caption text-[var(--color-ink-muted)]">Billing is disabled in the demo.</p>
          </div>
        </div>
      </Panel>

      <Panel title="Invoices">
        <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-hairline)]">
          <table className="w-full border-collapse min-w-[420px]">
            <thead>
              <tr className="bg-[var(--color-canvas-soft)] text-left">
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Invoice</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Date</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Amount</th>
                <th className="t-eyebrow text-[var(--color-ink-faint)] px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id} className="border-t border-[var(--color-hairline)]">
                  <td className="px-4 py-3 t-body-sm font-medium text-[var(--color-ink)]">{inv.id}</td>
                  <td className="px-4 py-3 t-body-sm text-[var(--color-ink-secondary)]">{inv.date}</td>
                  <td className="px-4 py-3 t-body-sm tabular-nums text-[var(--color-ink-secondary)]">{inv.amount}</td>
                  <td className="px-4 py-3"><Badge tone="amber">{inv.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

// ── About ────────────────────────────────────────────────────
function AboutSection() {
  const rows = [
    { label: "App version", value: APP_META.version },
    { label: "Build", value: APP_META.build },
    { label: "Domain pack", value: `${APP_META.domainPack} · ${APP_META.domainPackVersion}` },
  ];
  return (
    <Panel title="About" description="Version and build information.">
      {rows.map((r) => (
        <Row key={r.label} label={r.label}>
          <span className="t-body-sm text-[var(--color-ink-secondary)] tabular-nums">{r.value}</span>
        </Row>
      ))}
      <Row label="Extraction & comparison" hint="This demo plays back pre-verified sample data.">
        <span className="inline-flex items-center gap-1.5 t-body-sm text-[var(--color-ink-secondary)]">
          <span className={cn("h-2 w-2 rounded-full bg-[var(--color-amber)]")} /> Demo data
        </span>
      </Row>
      <Row label="Document rendering">
        <span className="inline-flex items-center gap-1.5 t-body-sm text-[var(--verdict-complies)]">
          <Check className="h-4 w-4" strokeWidth={2} /> Sample documents bundled
        </span>
      </Row>
    </Panel>
  );
}
