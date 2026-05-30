import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useStudyStore, SUBJECTS } from "@/lib/study-store";
import { Scene3D } from "@/components/Scene3D";
import { TiltCard } from "@/components/TiltCard";
import { SUBJECT_COLOR, SUBJECT_EMOJI } from "@/lib/subjects";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "My Progress — StudyFlow" },
      { name: "description", content: "See your live study progress and per-subject breakdown." },
    ],
  }),
  component: Progress,
});

function Progress() {
  const { tasks, sessions } = useStudyStore();
  const completed = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const [animPct, setAnimPct] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimPct(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);
  const R = 80;
  const C = 2 * Math.PI * R;

  return (
    <div className="page-enter relative min-h-screen overflow-hidden bg-background pb-28">
      <Scene3D />
      <div className="mx-auto max-w-2xl px-6 py-10">
        <PageHeader title="My Progress" subtitle="Your study session at a glance." />

        <div className="glass mb-6 grid grid-cols-1 items-center gap-6 rounded-2xl p-6 sm:grid-cols-[auto_1fr]" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="relative mx-auto h-52 w-52">
            <div className="absolute inset-0 rounded-full ring-conic opacity-30 blur-2xl animate-spin-slow" />
            <svg className="glow-ring h-full w-full -rotate-90" viewBox="0 0 200 200">
              <defs>
                <linearGradient id="prog-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.2 280)" />
                  <stop offset="100%" stopColor="oklch(0.82 0.18 60)" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r={R} fill="none" stroke="var(--muted)" strokeWidth="10" opacity="0.4" />
              <circle
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke="url(#prog-grad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - animPct / 100)}
                style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-gradient text-5xl font-bold">{pct}%</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">complete</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Overall completion</p>
            <p className="mt-1 text-3xl font-bold text-foreground">{completed} / {tasks.length}</p>
            <p className="mt-1 text-sm text-muted-foreground">tasks done today</p>
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="bar-glow h-full rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4">
          <Card label="Total tasks" value={tasks.length} />
          <Card label="Completed" value={completed} />
          <Card label="Remaining" value={tasks.length - completed} />
          <Card label="Focus sessions" value={sessions} />
        </div>

        <div className="glass rounded-2xl p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-foreground">By subject</h2>
          <ul className="space-y-4">
            {SUBJECTS.map((s) => {
              const list = tasks.filter((t) => t.subject === s);
              const done = list.filter((t) => t.done).length;
              const p = list.length ? Math.round((done / list.length) * 100) : 0;
              return (
                <li key={s}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span
                      className="subject-badge"
                      style={{ ["--subj" as never]: SUBJECT_COLOR[s] }}
                    >
                      {SUBJECT_EMOJI[s]} {s}
                    </span>
                    <span className="text-muted-foreground">{done}/{list.length}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${p}%`,
                        background: SUBJECT_COLOR[s],
                        boxShadow: `0 0 12px color-mix(in oklab, ${SUBJECT_COLOR[s]} 60%, transparent)`,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <TiltCard intensity={6}>
      <div className="glass rounded-xl p-4" style={{ boxShadow: "var(--shadow-card)" }}>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-gradient mt-1 text-2xl font-bold">{value}</p>
      </div>
    </TiltCard>
  );
}