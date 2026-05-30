import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { studyActions, useStudyStore } from "@/lib/study-store";
import { Scene3D } from "@/components/Scene3D";

export const Route = createFileRoute("/timer")({
  head: () => ({
    meta: [
      { title: "Focus Timer — StudyFlow" },
      { name: "description", content: "Pomodoro focus timer with 25/5/15 minute modes." },
    ],
  }),
  component: Timer,
});

type Mode = "focus" | "short" | "long";
const DURATIONS: Record<Mode, number> = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
const LABELS: Record<Mode, string> = { focus: "Focus", short: "Short Break", long: "Long Break" };

function Timer() {
  const { sessions } = useStudyStore();
  const [mode, setMode] = useState<Mode>("focus");
  const [seconds, setSeconds] = useState(DURATIONS.focus);
  const [running, setRunning] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    setSeconds(DURATIONS[mode]);
    setRunning(false);
    completedRef.current = false;
  }, [mode]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          if (!completedRef.current) {
            completedRef.current = true;
            if (mode === "focus") studyActions.incSession();
          }
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const pct = 1 - seconds / DURATIONS[mode];

  const reset = () => {
    setSeconds(DURATIONS[mode]);
    setRunning(false);
    completedRef.current = false;
  };

  return (
    <div className="page-enter relative min-h-screen overflow-hidden bg-background pb-28">
      <Scene3D />
      <div className="mx-auto max-w-md px-6 py-10">
        <PageHeader title="Focus Timer" subtitle="Stay in the zone with Pomodoro." />

        <div className="glass mb-6 flex gap-2 rounded-full p-1">
          {(Object.keys(DURATIONS) as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 rounded-full py-2 text-sm font-medium transition-all ${
                mode === m
                  ? "text-primary-foreground shadow-[0_0_18px_oklch(0.7_0.2_280_/_0.55)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={mode === m ? { backgroundImage: "var(--gradient-hero)" } : undefined}
            >
              {LABELS[m]}
            </button>
          ))}
        </div>

        <div
          className="glass rounded-3xl p-8 text-center"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div className="relative mx-auto h-64 w-64" style={{ perspective: "900px" }}>
            <div className="float-3d absolute inset-0 grid place-items-center">
              <div className="absolute inset-2 rounded-full ring-conic opacity-30 blur-2xl animate-spin-slow" />
              <svg className="glow-ring h-full w-full -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="timer-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.2 280)" />
                    <stop offset="50%" stopColor="oklch(0.78 0.18 200)" />
                    <stop offset="100%" stopColor="oklch(0.82 0.18 60)" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--muted)" strokeWidth="5" opacity="0.4" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#timer-grad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={2 * Math.PI * 45 * (1 - pct)}
                  style={{ transition: "stroke-dashoffset 1s linear" }}
                />
              </svg>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-gradient text-6xl font-bold tabular-nums">
                {mm}:{ss}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {LABELS[mode]}
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setRunning((r) => !r)}
              className="flex-1 rounded-lg py-3 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02]"
              style={{ backgroundImage: "var(--gradient-hero)", boxShadow: "0 8px 28px -8px oklch(0.7 0.2 280 / 0.7)" }}
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={reset}
              className="glass rounded-lg px-4 font-medium text-foreground hover:border-primary"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="glass mt-6 rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-foreground">Today's tomatoes</p>
            <p className="text-xs text-muted-foreground">
              <span className="text-gradient font-bold">{sessions}</span> completed
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: Math.max(8, sessions) }).map((_, i) => {
              const filled = i < sessions;
              return (
                <div
                  key={i}
                  className={filled ? "pop-in" : ""}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: filled
                      ? "radial-gradient(circle at 30% 30%, oklch(0.85 0.22 25), oklch(0.55 0.25 25))"
                      : "color-mix(in oklab, var(--muted) 80%, transparent)",
                    boxShadow: filled
                      ? "0 0 14px oklch(0.7 0.25 25 / 0.6), inset -3px -4px 8px rgba(0,0,0,0.3)"
                      : "inset 0 0 6px rgba(0,0,0,0.3)",
                    position: "relative",
                  }}
                >
                  {filled && (
                    <span
                      style={{
                        position: "absolute",
                        top: -4,
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontSize: 10,
                      }}
                    >
                      🌿
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}