import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useStudyStore } from "@/lib/study-store";
import { Scene3D, FloatingCube } from "@/components/Scene3D";
import { TiltCard } from "@/components/TiltCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudyFlow — Daily Study Planner" },
      { name: "description", content: "Plan tasks, focus with Pomodoro, track progress, and get AI study tips." },
      { property: "og:title", content: "StudyFlow — Daily Study Planner" },
      { property: "og:description", content: "Plan tasks, focus with Pomodoro, track progress, and get AI study tips." },
    ],
  }),
  component: Index,
});

function Index() {
  const { tasks, sessions } = useStudyStore();
  const completed = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const features = [
    { to: "/planner", title: "Study Planner", desc: "Add and check off tasks", emoji: "📋" },
    { to: "/timer", title: "Focus Timer", desc: "Pomodoro 25/5/15", emoji: "⏱️" },
    { to: "/progress", title: "My Progress", desc: "Track your study stats", emoji: "📊" },
    { to: "/tips", title: "Study Tips", desc: "AI-powered advice", emoji: "💡" },
  ] as const;

  return (
    <div className="page-enter relative min-h-screen overflow-hidden bg-background pb-28">
      <Scene3D />
      <div className="mx-auto max-w-4xl px-6 py-10">
        <header className="mb-8 flex items-start justify-between gap-6">
          <div className="animate-fade-in">
            <p className="text-sm font-medium text-muted-foreground">{today}</p>
            <h1
              className="text-gradient mt-2 text-5xl font-bold tracking-tight sm:text-6xl"
            >
              StudyFlow
            </h1>
            <p className="mt-2 text-muted-foreground">Your calm, focused study companion.</p>
          </div>
          <FloatingCube className="hidden h-32 w-32 shrink-0 animate-float-y sm:grid" />
        </header>

        <section
          className="glass mb-8 rounded-2xl p-6 animate-fade-in"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <Stat label="Tasks" value={tasks.length} />
            <Stat label="Completed" value={completed} />
            <Stat label="Progress" value={`${pct}%`} gradient />
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="bar-glow h-full rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {sessions} focus session{sessions === 1 ? "" : "s"} today
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <TiltCard
              key={f.to}
              className="shimmer animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Link
                to={f.to}
                className="group glass block rounded-2xl p-6"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="text-4xl drop-shadow-[0_4px_12px_rgba(140,120,255,0.4)]">{f.emoji}</div>
                <h2 className="mt-3 text-lg font-semibold text-foreground group-hover:text-gradient">
                  {f.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </Link>
            </TiltCard>
          ))}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, gradient }: { label: string; value: number | string; gradient?: boolean }) {
  return (
    <div>
      <div className={`text-2xl font-bold ${gradient ? "text-gradient" : "text-foreground"}`}>{value}</div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
    </div>
  );
}
