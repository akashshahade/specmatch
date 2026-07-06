"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useDemo } from "@/lib/demo-state";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Footer } from "@/components/app-shell/footer";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";

export default function LoginPage() {
  const { signIn, profile, updateProfile } = useDemo();
  const router = useRouter();
  const { toast } = useToast();
  const [mode, setMode] = React.useState<Mode>("signin");
  const [name, setName] = React.useState(profile.name);
  const [email, setEmail] = React.useState(profile.email);
  const [password, setPassword] = React.useState("demo1234");
  const [loading, setLoading] = React.useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (mode === "signup" && name.trim()) {
        updateProfile({ name: name.trim(), email, avatarSeed: name.trim() });
      }
      signIn();
      router.push("/home");
    }, 700);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* white top header */}
      <header className="h-14 flex items-center px-6 md:px-10 bg-[var(--color-surface)] border-b border-[var(--color-hairline)]">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid place-items-center h-8 w-8 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white">
            <ShieldCheck className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="t-title">SpecMatch</span>
        </Link>
      </header>

      <main className="flex-1 grid place-items-center px-6 py-10">
        <div className="w-full max-w-sm">
          <div className="text-center mb-6">
            <h1 className="t-heading-2">{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
            <p className="t-body-sm text-[var(--color-ink-muted)] mt-1.5">
              {mode === "signin"
                ? "Sign in to your SpecMatch workspace."
                : "Start verifying vendor offers in minutes."}
            </p>
          </div>

          {/* sign in / sign up toggle */}
          <div className="grid grid-cols-2 gap-1 p-1 mb-5 rounded-full bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)]">
            {(["signin", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={cn(
                  "h-9 rounded-full t-body-sm font-medium transition-colors",
                  mode === m
                    ? "bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm"
                    : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                )}
              >
                {m === "signin" ? "Sign in" : "Sign up"}
              </button>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-xl)] p-6 shadow-soft"
          >
            {mode === "signup" && (
              <div className="mb-4">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
            )}
            <div className="mb-4">
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>
            <div className="mb-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </div>
            {mode === "signin" && (
              <div className="flex justify-end mb-5">
                <button
                  type="button"
                  onClick={() => toast({ tone: "info", title: "Password reset is available in the full product" })}
                  className="t-caption font-medium text-[var(--color-primary)] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}
            <Button type="submit" size="lg" className={cn("w-full", mode === "signup" && "mt-3")} loading={loading}>
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <p className="text-center t-body-sm text-[var(--color-ink-muted)] mt-5">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button onClick={() => setMode("signup")} className="font-medium text-[var(--color-primary)] hover:underline">
                  Create account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button onClick={() => setMode("signin")} className="font-medium text-[var(--color-primary)] hover:underline">
                  Sign in
                </button>
              </>
            )}
          </p>
          <p className="text-center t-caption text-[var(--color-ink-faint)] mt-3">
            Demo environment — any credentials are accepted.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
