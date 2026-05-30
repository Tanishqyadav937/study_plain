import { useEffect, useState, useSyncExternalStore } from "react";

export type Subject = "Maths" | "Science" | "English" | "History" | "Other";
export const SUBJECTS: Subject[] = ["Maths", "Science", "English", "History", "Other"];

export interface Task {
  id: string;
  title: string;
  subject: Subject;
  done: boolean;
  createdAt: number;
}

interface StudyState {
  tasks: Task[];
  sessions: number;
  tips: string[];
}

const KEY = "studyflow-state-v2";

function load(): StudyState {
  if (typeof window === "undefined") return { tasks: [], sessions: 0, tips: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw);
      return { tasks: v.tasks ?? [], sessions: v.sessions ?? 0, tips: v.tips ?? [] };
    }
  } catch {}
  return { tasks: [], sessions: 0, tips: [] };
}

let state: StudyState = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStudyStore(): StudyState {
  const snap = useSyncExternalStore(
    subscribe,
    () => state,
    () => ({ tasks: [], sessions: 0, tips: [] }),
  );
  // Re-hydrate on mount in case SSR returned empty
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (!hydrated) {
      state = load();
      setHydrated(true);
      listeners.forEach((l) => l());
    }
  }, [hydrated]);
  return snap;
}

export const studyActions = {
  addTask(title: string, subject: Subject) {
    state = {
      ...state,
      tasks: [
        ...state.tasks,
        { id: crypto.randomUUID(), title, subject, done: false, createdAt: Date.now() },
      ],
    };
    persist();
  },
  toggleTask(id: string) {
    state = {
      ...state,
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    };
    persist();
  },
  deleteTask(id: string) {
    state = { ...state, tasks: state.tasks.filter((t) => t.id !== id) };
    persist();
  },
  incSession() {
    state = { ...state, sessions: state.sessions + 1 };
    persist();
  },
  addTip(tip: string) {
    state = { ...state, tips: [tip, ...state.tips].slice(0, 4) };
    persist();
  },
};