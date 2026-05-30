import { Link, useRouterState } from "@tanstack/react-router";

const items = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/planner", label: "Planner", icon: "📋" },
  { to: "/timer", label: "Timer", icon: "⏱️" },
  { to: "/progress", label: "Progress", icon: "📊" },
  { to: "/tips", label: "Tips", icon: "💡" },
] as const;

export function BottomNav() {
  const { location } = useRouterState();
  const path = location.pathname;

  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 mx-auto w-fit max-w-[calc(100%-1.5rem)]">
      <div className="glass flex items-center gap-1 rounded-full px-2 py-2 shadow-2xl">
        {items.map((it) => {
          const active = it.to === "/" ? path === "/" : path.startsWith(it.to);
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`relative flex flex-col items-center justify-center rounded-full px-3 py-1.5 text-[11px] font-medium transition-all sm:px-4 ${
                active
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <span
                  className="absolute inset-0 -z-0 rounded-full"
                  style={{
                    backgroundImage: "var(--gradient-hero)",
                    boxShadow: "0 0 18px oklch(0.7 0.2 280 / 0.55)",
                  }}
                />
              )}
              <span className="relative z-10 text-base leading-none">{it.icon}</span>
              <span className="relative z-10 mt-0.5">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}