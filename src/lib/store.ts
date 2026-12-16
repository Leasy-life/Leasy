import { useSyncExternalStore } from "react";
import type { InquiryState } from "@/lib/inquiry";
import { LISTINGS } from "@/lib/listings";

export type GroupMember = {
  id: string;
  name: string;
  email: string;
  status: "joined" | "invited";
};

export type ChatMessage = {
  id: string;
  from: "me" | "poster" | "landlord";
  author: string;
  lang: string;
  text: string;
  /** Machine translation shown when the reader turns translation on. */
  translated?: string;
  at: string;
};

export type TourSlotDraft = { id: string; label: string };

export type Applicant = {
  id: string;
  name: string;
  program: string;
  groupSize: number;
  verified: boolean;
  stage: "New inquiry" | "Tour booked" | "Toured" | "Landlord review" | "Passed";
  slot?: string;
  hoursLeft: number;
  activeThreads: number;
};

type AppState = {
  threads: Record<string, InquiryState>;
  chats: Record<string, ChatMessage[]>;
  group: { name: string; members: GroupMember[] };
  shortlist: string[];
  posterSlots: TourSlotDraft[];
  applicants: Applicant[];
};

const seedChats: Record<string, ChatMessage[]> = {
  l1: [
    {
      id: "c1",
      from: "poster",
      author: "Maya Okonjo",
      lang: "English",
      text: "Hi! The room is still open for June through August. Happy to show it this week.",
      at: "Mon 9:12 AM",
    },
  ],
  l3: [
    {
      id: "c2",
      from: "poster",
      author: "Sophie Lin",
      lang: "Mandarin",
      text: "这间studio九月一号可以入住，押金一个月。",
      translated: "The studio is available from September 1st, deposit is one month's rent.",
      at: "Tue 6:40 PM",
    },
  ],
};

let state: AppState = {
  threads: {},
  chats: seedChats,
  group: {
    name: "Riverside 4",
    members: [
      { id: "m1", name: "You", email: "you@ucr.edu", status: "joined" },
      { id: "m2", name: "Priya S.", email: "priya@ucr.edu", status: "joined" },
      { id: "m3", name: "Marcus T.", email: "marcus@ucr.edu", status: "invited" },
    ],
  },
  shortlist: ["l1", "l5"],
  posterSlots: [
    { id: "s1", label: "Fri 10:00 AM" },
    { id: "s2", label: "Sat 11:00 AM" },
    { id: "s3", label: "Sun 1:00 PM" },
  ],
  applicants: [
    {
      id: "a1",
      name: "Jordan Wu",
      program: "MechE '26",
      groupSize: 2,
      verified: true,
      stage: "Landlord review",
      slot: "Fri 10:00 AM",
      hoursLeft: 96,
      activeThreads: 2,
    },
    {
      id: "a2",
      name: "Elena Marek",
      program: "Econ '25",
      groupSize: 1,
      verified: true,
      stage: "Tour booked",
      slot: "Sat 11:00 AM",
      hoursLeft: 18,
      activeThreads: 4,
    },
    {
      id: "a3",
      name: "Sam Rivera",
      program: "Art Practice '27",
      groupSize: 3,
      verified: false,
      stage: "New inquiry",
      hoursLeft: 41,
      activeThreads: 7,
    },
    {
      id: "a4",
      name: "Nadia Farouk",
      program: "Public Policy MPP",
      groupSize: 1,
      verified: true,
      stage: "Toured",
      slot: "Sun 1:00 PM",
      hoursLeft: 33,
      activeThreads: 1,
    },
  ],
};

const listeners = new Set<() => void>();
function set(next: Partial<AppState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

export function useAppState<T>(select: (s: AppState) => T): T {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => select(state),
    () => select(state),
  );
}

export const actions = {
  setThread(listingId: string, next: InquiryState) {
    set({ threads: { ...state.threads, [listingId]: next } });
  },
  sendMessage(listingId: string, text: string) {
    const msg: ChatMessage = {
      id: `${listingId}-${Date.now()}`,
      from: "me",
      author: "You",
      lang: "English",
      text,
      at: "Just now",
    };
    set({ chats: { ...state.chats, [listingId]: [...(state.chats[listingId] ?? []), msg] } });
  },
  toggleShortlist(listingId: string) {
    const has = state.shortlist.includes(listingId);
    set({
      shortlist: has
        ? state.shortlist.filter((id) => id !== listingId)
        : [...state.shortlist, listingId],
    });
  },
  inviteMember(email: string) {
    const name = email.split("@")[0] ?? "Friend";
    set({
      group: {
        ...state.group,
        members: [
          ...state.group.members,
          { id: `m${Date.now()}`, name, email, status: "invited" },
        ],
      },
    });
  },
  removeMember(id: string) {
    set({ group: { ...state.group, members: state.group.members.filter((m) => m.id !== id) } });
  },
  renameGroup(name: string) {
    set({ group: { ...state.group, name } });
  },
  addSlot(label: string) {
    set({ posterSlots: [...state.posterSlots, { id: `s${Date.now()}`, label }] });
  },
  removeSlot(id: string) {
    set({ posterSlots: state.posterSlots.filter((s) => s.id !== id) });
  },
  advanceApplicant(id: string, stage: Applicant["stage"]) {
    set({
      applicants: state.applicants.map((a) => (a.id === id ? { ...a, stage } : a)),
    });
  },
};

export function listingById(id: string) {
  return LISTINGS.find((l) => l.id === id) ?? null;
}
