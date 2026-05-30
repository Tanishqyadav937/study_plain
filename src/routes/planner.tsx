import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { studyActions, useStudyStore, SUBJECTS, type Subject } from "@/lib/study-store";
import { Scene3D } from "@/components/Scene3D";
import { TiltCard } from "@/components/TiltCard";
import { SUBJECT_COLOR, SUBJECT_EMOJI } from "@/lib/subjects";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Study Planner — StudyFlow" },
      { name: "description", content: "Add, complete, and organise study tasks by subject." },
    ],
  }),
  component: Planner,
});

function Planner() {
  const { tasks } = useStudyStore();
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState<Subject>("Maths");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    studyActions.addTask(title.trim(), subject);
    setTitle("");
  };

  return (
    <div className="page-enter relative min-h-screen overflow-hidden bg-background pb-28">
      <Scene3D />
      <div className="mx-auto max-w-2xl px-6 py-10">
        <PageHeader title="Study Planner" subtitle="Plan your study session task by task." />

        <form
          onSubmit={submit}
          className="glass mb-6 rounded-2xl p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Algebra chapter 3 exercises"
            className="w-full rounded-lg border border-input bg-background/60 px-3 py-2 text-foreground outline-none transition-shadow focus:border-primary focus:shadow-[0_0_0_3px_oklch(0.7_0.2_280_/_0.25)]"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className="rounded-full px-3 py-1 text-xs font-semibold transition-all"
                style={{
                  background: subject === s ? SUBJECT_COLOR[s] : "transparent",
                  color: subject === s ? "oklch(0.15 0.03 270)" : "var(--foreground)",
                  border: `1px solid ${subject === s ? "transparent" : "var(--border)"}`,
                  boxShadow: subject === s ? `0 0 18px color-mix(in oklab, ${SUBJECT_COLOR[s]} 60%, transparent)` : "none",
                }}
              >
                {SUBJECT_EMOJI[s]} {s}
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="mt-3 w-full rounded-lg py-2 font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.01]"
            style={{ backgroundImage: "var(--gradient-hero)", boxShadow: "0 8px 24px -8px oklch(0.7 0.2 280 / 0.6)" }}
          >
            + Add task
          </button>
        </form>

        <ul className="space-y-2">
          {tasks.length === 0 && (
            <li className="glass rounded-xl border-dashed p-6 text-center text-sm text-muted-foreground">
              No tasks yet. Add your first one above.
            </li>
          )}
          {tasks.map((t, i) => (
            <TiltCard
              key={t.id}
              intensity={4}
              className="animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <li className="glass flex items-center gap-3 rounded-xl p-3">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => studyActions.toggleTask(t.id)}
                  className="h-5 w-5 accent-[color:var(--primary)]"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-sm font-medium ${
                      t.done ? "text-muted-foreground line-through" : "text-foreground"
                    }`}
                  >
                    {t.title}
                  </p>
                  <span
                    className="subject-badge mt-1"
                    style={{ ["--subj" as never]: SUBJECT_COLOR[t.subject] }}
                  >
                    {SUBJECT_EMOJI[t.subject]} {t.subject}
                  </span>
                </div>
                <button
                  onClick={() => studyActions.deleteTask(t.id)}
                  className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Delete"
                >
                  ✕
                </button>
              </li>
            </TiltCard>
          ))}
        </ul>
      </div>
    </div>
  );
}