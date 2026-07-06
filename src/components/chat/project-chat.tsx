"use client";

import * as React from "react";
import { MessageCircle, X, Send, Bot, RotateCcw, Minus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { DotsLoader } from "@/components/ui/loaders";
import { Tooltip } from "@/components/ui/tooltip";

interface Msg {
  id: number;
  role: "user" | "bot";
  text: string;
  cite?: string;
}

const GREETING: Msg = {
  id: 0,
  role: "bot",
  text: "Hi, I'm Spex \ud83d\udc4b Ask me anything about this comparison \u2014 the BARC motor spec and the two vendor offers.",
};

const SUGGESTIONS = [
  "What's the outcome for each vendor?",
  "Where does Shakti deviate?",
  "Does the terminal box meet IP66?",
  "Which requirements are not stated?",
];

/** Deterministic canned answers over the BARC motor demo data. */
function answer(qRaw: string): { text: string; cite?: string } {
  const q = qRaw.toLowerCase();
  const has = (...w: string[]) => w.some((x) => q.includes(x));

  if (has("outcome", "acceptable", "verdict", "result", "summary"))
    return {
      text:
        "Apex Motors is Acceptable for bid — 12 complies, 1 superior. Shakti Electricals is Not acceptable as-is — 3 complies, 6 deviates, 2 needs review, 2 not stated.",
    };
  if (has("ip66", "terminal box", "terminal"))
    return {
      text:
        "R4 requires the terminal box to be IP66 or better. Apex offers IP66 cast iron (complies); Shakti offers IP55 sheet steel (deviates).",
      cite: "BARC tender p.19 · Section B 4.6",
    };
  if (has("efficiency", "ie3", "ie4"))
    return {
      text:
        "R2 requires IE3 minimum. Apex offers IE4 at 93.3% (superior — exceeds the minimum); Shakti offers IE3 at 91.2% (complies).",
      cite: "BARC tender p.22 · Annexure-II 2(g)",
    };
  if (has("thermostat", "winding"))
    return {
      text:
        "R10 requires a stator winding thermostat, one per phase. Apex complies (wired to the auxiliary terminal box). Shakti never mentions it — recorded as Not stated, not compliance.",
      cite: "BARC tender p.5 · Section A 3.7(A)",
    };
  if (has("vibration", "iso 10816", "10816"))
    return {
      text:
        "R12 requires vibration per ISO 10816. Apex complies (Zone A, 1.8 mm/s RMS). Shakti gives only a noise figure — vibration is Not stated.",
      cite: "BARC tender p.23 · Annexure-II 16",
    };
  if (has("not stated", "silence", "silent", "missing"))
    return {
      text:
        "Shakti is silent on two requirements: R10 (winding thermostat) and R12 (vibration per ISO 10816). Vendor silence never auto-resolves to complies.",
    };
  if (has("kw", "rating", "power", "output"))
    return {
      text:
        "R1 applies the 110% rule (≈22 kW under the pump assumption). Apex offers 22 kW (complies); Shakti offers 18.5 kW (deviates — below the required rating).",
      cite: "BARC tender p.22 · Annexure-II 2(b)",
    };
  if (has("deviat", "shakti", "fail", "problem", "issue"))
    return {
      text:
        "Shakti deviates on 6 requirements: R1 (18.5 kW vs ~22 kW), R3 (IP54 < IP55), R4 (IP55 < IP66), R5 (rise Class F not B), R6 (7.0× > 6.0× FLC) and R8 (45 °C < 50 °C). R7 and R13 need review.",
    };
  if (has("apex"))
    return {
      text:
        "Apex Motors meets or exceeds every requirement — 12 complies and 1 superior (IE4 efficiency). Outcome: Acceptable for bid.",
    };
  if (has("export", "pdf", "excel", "download", "report"))
    return {
      text: "Open any vendor report and use the Export report menu — PDF, Excel and JSON, each ending in a human sign-off line.",
    };
  if (has("hello", "hi", "hey", "spex"))
    return { text: "Hi! I'm Spex. Ask me about deviations, IP ratings, efficiency, vibration, or the outcome for each vendor." };

  return {
    text:
      "I can answer questions about the BARC motor comparison — try asking about deviations, IP66, efficiency, vibration, or the outcome for each vendor.",
  };
}

export function ProjectChat() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([
    {
      id: 0,
      role: "bot",
      text: "Ask me anything about this comparison — the BARC motor spec and the two vendor offers.",
    },
  ]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    const uid = Date.now();
    setMessages((m) => [...m, { id: uid, role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const a = answer(q);
      setMessages((m) => [...m, { id: uid + 1, role: "bot", text: a.text, cite: a.cite }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {/* launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="fixed bottom-5 right-5 z-[150] grid place-items-center h-[52px] w-[52px] rounded-full bg-[var(--color-primary)] text-white shadow-elevated hover:bg-[var(--color-primary-active)] transition-colors"
      >
        {open ? <X className="h-6 w-6" strokeWidth={2} /> : <MessageCircle className="h-6 w-6" strokeWidth={2} />}
      </button>

      {open && (
        <div className="fixed bottom-[84px] right-5 z-[150] w-[380px] max-w-[calc(100vw-2.5rem)] h-[520px] max-h-[calc(100vh-140px)] bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-[var(--radius-xl)] shadow-elevated flex flex-col overflow-hidden animate-fade-up">
          {/* header */}
          <div className="flex items-center gap-2.5 px-4 h-14 border-b border-[var(--color-hairline)] shrink-0">
            <span className="grid place-items-center h-8 w-8 rounded-full bg-[var(--color-primary)]/[0.10] text-[var(--color-primary)]">
              <Sparkles className="h-4.5 w-4.5" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <p className="t-body-sm font-semibold text-[var(--color-ink)] leading-tight">Ask SpecMatch</p>
              <p className="t-caption text-[var(--color-ink-faint)] leading-tight">Answers cited to the documents</p>
            </div>
          </div>

          {/* messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[85%] px-3 py-2 rounded-[var(--radius-lg)] t-body-sm",
                    m.role === "user"
                      ? "bg-[var(--color-primary)] text-white rounded-br-sm"
                      : "bg-[var(--color-canvas-soft)] text-[var(--color-ink)] rounded-bl-sm"
                  )}
                >
                  <p>{m.text}</p>
                  {m.cite && (
                    <p className="t-caption mt-1.5 text-[var(--color-primary)] font-medium">↳ {m.cite}</p>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="px-3 py-2.5 rounded-[var(--radius-lg)] rounded-bl-sm bg-[var(--color-canvas-soft)]">
                  <DotsLoader />
                </div>
              </div>
            )}

            {messages.length === 1 && !typing && (
              <div className="pt-1 space-y-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="block w-full text-left px-3 py-2 rounded-[var(--radius-md)] border border-[var(--color-hairline)] t-caption text-[var(--color-ink-secondary)] hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-[var(--color-hairline)] flex items-center gap-2 shrink-0"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              className="flex-1 h-10 px-3 rounded-full bg-[var(--color-canvas-soft)] border border-transparent focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:ring-2 focus:ring-[var(--color-primary)]/15 t-body-sm outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send"
              className="grid place-items-center h-10 w-10 rounded-full bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-active)] disabled:opacity-40 transition-colors shrink-0"
            >
              <Send className="h-4 w-4" strokeWidth={2} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
