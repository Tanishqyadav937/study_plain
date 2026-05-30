import { useEffect, useRef } from "react";

/**
 * Lightweight pure-CSS 3D scene:
 * - Animated gradient blobs
 * - Subtle dot/line grid
 * - Parallax that follows pointer
 * No external 3D libraries needed.
 */
export function Scene3D() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--px", `${x * 20}px`);
      el.style.setProperty("--py", `${y * 20}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ ["--px" as never]: "0px", ["--py" as never]: "0px" }}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div
        className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl animate-blob"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.2 255), transparent 60%)",
          transform: "translate(var(--px), var(--py))",
        }}
      />
      <div
        className="absolute top-40 -right-24 h-[380px] w-[380px] rounded-full opacity-40 blur-3xl animate-blob"
        style={{
          background: "radial-gradient(circle, oklch(0.78 0.18 60), transparent 60%)",
          animationDelay: "-6s",
          transform: "translate(calc(var(--px) * -1), calc(var(--py) * -1))",
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full opacity-30 blur-3xl animate-blob"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.2 320), transparent 60%)",
          animationDelay: "-12s",
        }}
      />
    </div>
  );
}

/**
 * Rotating 3D cube built with CSS transforms — adds tactile depth
 * without pulling in three.js.
 */
export function FloatingCube({ className = "" }: { className?: string }) {
  return (
    <div className={`relative grid place-items-center ${className}`} aria-hidden>
      <div className="absolute inset-0 rounded-full ring-conic blur-2xl opacity-40 animate-spin-slow" />
      <div
        className="relative h-28 w-28 animate-spin-slow"
        style={{ transformStyle: "preserve-3d", perspective: "600px" }}
      >
        {[
          { t: "translateZ(56px)", c: "oklch(0.65 0.2 255 / 0.85)" },
          { t: "rotateY(180deg) translateZ(56px)", c: "oklch(0.7 0.18 200 / 0.85)" },
          { t: "rotateY(90deg) translateZ(56px)", c: "oklch(0.78 0.18 60 / 0.85)" },
          { t: "rotateY(-90deg) translateZ(56px)", c: "oklch(0.7 0.18 320 / 0.85)" },
          { t: "rotateX(90deg) translateZ(56px)", c: "oklch(0.78 0.16 150 / 0.85)" },
          { t: "rotateX(-90deg) translateZ(56px)", c: "oklch(0.65 0.2 285 / 0.85)" },
        ].map((f, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-xl border border-white/30"
            style={{
              transform: f.t,
              background: f.c,
              boxShadow: "inset 0 0 30px rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>
    </div>
  );
}