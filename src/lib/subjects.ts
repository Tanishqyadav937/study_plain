import type { Subject } from "./study-store";

export const SUBJECT_COLOR: Record<Subject, string> = {
  Maths: "var(--subj-maths)",
  Science: "var(--subj-science)",
  English: "var(--subj-english)",
  History: "var(--subj-history)",
  Other: "var(--subj-other)",
};

export const SUBJECT_EMOJI: Record<Subject, string> = {
  Maths: "➗",
  Science: "🧪",
  English: "📖",
  History: "🏛️",
  Other: "✨",
};