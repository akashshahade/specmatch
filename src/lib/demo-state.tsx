"use client";

import * as React from "react";

export type SpecStatus = "idle" | "processing" | "ready" | "locked";
export type OfferStatus = "idle" | "processing" | "ready";
export type VendorId = "apex" | "shakti";

export interface Profile {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  avatarSeed: string;
}

export interface DemoState {
  signedIn: boolean;
  projectCreated: boolean;
  projectTitle: string;
  projectSubject: string;
  specStatus: SpecStatus;
  offers: Record<VendorId, OfferStatus>;
  compared: boolean;
  profile: Profile;
}

interface DemoContextValue extends DemoState {
  signIn: () => void;
  signOut: () => void;
  createProject: (title: string, subject: string) => void;
  deleteProject: () => void;
  setSpecStatus: (s: SpecStatus) => void;
  lockSpec: () => void;
  setOfferStatus: (v: VendorId, s: OfferStatus) => void;
  setCompared: (v: boolean) => void;
  updateProfile: (patch: Partial<Profile>) => void;
}

const DEFAULT_PROFILE: Profile = {
  name: "John Doe",
  jobTitle: "Bid Engineer",
  email: "john.doe@vertexpumps.in",
  phone: "+91 98450 12345",
  company: "Vertex Pumps & Systems",
  role: "Owner",
  avatarSeed: "John Doe",
};

const INITIAL: DemoState = {
  signedIn: false,
  projectCreated: false,
  projectTitle: "BARC Triplex Pump — Motor Package",
  projectSubject: "motor",
  specStatus: "idle",
  offers: { apex: "idle", shakti: "idle" },
  compared: false,
  profile: DEFAULT_PROFILE,
};

const DemoContext = React.createContext<DemoContextValue | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<DemoState>(INITIAL);

  const value: DemoContextValue = {
    ...state,
    signIn: () => setState((s) => ({ ...s, signedIn: true })),
    signOut: () => setState({ ...INITIAL, profile: state.profile }),
    createProject: (title, subject) =>
      setState((s) => ({
        ...s,
        projectCreated: true,
        projectTitle: title,
        projectSubject: subject,
      })),
    deleteProject: () =>
      setState((s) => ({
        ...s,
        projectCreated: false,
        specStatus: "idle",
        offers: { apex: "idle", shakti: "idle" },
        compared: false,
      })),
    setSpecStatus: (specStatus) => setState((s) => ({ ...s, specStatus })),
    lockSpec: () => setState((s) => ({ ...s, specStatus: "locked" })),
    setOfferStatus: (v, status) =>
      setState((s) => ({ ...s, offers: { ...s.offers, [v]: status } })),
    setCompared: (compared) => setState((s) => ({ ...s, compared })),
    updateProfile: (patch) => setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = React.useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoStateProvider");
  return ctx;
}
