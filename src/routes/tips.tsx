import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { studyActions, useStudyStore } from "@/lib/study-store";
import { getStudyTip } from "@/lib/tips.functions";
import { Scene3D } from "@/components/Scene3D";
import { TiltCard } from "@/components/TiltCard";

export const Route = createFileRoute("/tips")({
  head: () => ({
    meta: [
      { title: "Study Tips — StudyFlow" },
      { name: "description", content: "Get personalised AI-powered study advice." },
    ],
  }),
  component: Tips,
});

function Tips() {
  const { tasks, tips } = useStudyStore();
  const fetchTip = useServerFn(getStudyTip);
  const [tip, setTip] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async () => {
    setLoading(true);
    setError(null);
    try {
      const subjects = Array.from(new Set(tasks.map((t) => t.subject)));
      const res = await fetchTip({
        data: {
          subjects,
          completed: tasks.filter((t) => t.done).length,
          total: tasks.length,
        },
      });
      setTip(res.tip);
      studyActions.addTip(res.tip);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not fetch tip");
    } finally {
      setLoading(false);
    }
  };

  const history = (tip ? tips.filter((t) => t !== tip) : tips).slice(0, 3);

  return (
    <div className="page-enter relative min-h-screen overflow-hidden bg-background pb-28">
      <Scene3D />
      <div className="mx-auto max-w-xl px-6 py-10">
        <PageHeader title="Study Tips" subtitle="Personalised advice powered by AI." />

        <TiltCard intensity={5}>
          <div className="glass rounded-2xl p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="text-5xl drop-shadow-[0_4px_16px_rgba(255,200,80,0.4)]">💡</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Tap below for a personalised tip based on what you're studying today.
            </p>
            <button
              onClick={ask}
              disabled={loading}
              className="shimmer mt-4 w-full overflow-hidden rounded-lg py-3 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-[1.01] disabled:opacity-60"
              style={{ backgroundImage: "var(--gradient-hero)", boxShadow: "0 8px 28px -8px oklch(0.7 0.2 280 / 0.7)" }}
            >
              {loading ? "Thinking…" : "Get a study tip"}
            </button>

            {tip && (
              <div className="animate-fade-in mt-5 rounded-xl border border-primary/40 bg-background/40 p-4 text-sm leading-relaxed text-foreground" style={{ boxShadow: "0 0 24px oklch(0.7 0.2 280 / 0.25)" }}>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-gradient">Latest tip</p>
                {tip}
              </div>
            )}
            {error && (
              <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
            )}
          </div>
        </TiltCard>

        {history.length > 0 && (
          <div className="mt-6">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Recent tips</h2>
            <ul className="space-y-3">
              {history.map((h, i) => (
                <li
                  key={i}
                  className="glass animate-fade-in rounded-xl p-4 text-sm text-muted-foreground"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}