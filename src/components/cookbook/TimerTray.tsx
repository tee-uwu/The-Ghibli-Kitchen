import { Pause, Play, RotateCcw, X } from "lucide-react";
import { formatClock, useTimers } from "@/hooks/useTimers";

export function TimerTray() {
  const { timers, toggleTimer, dismissTimer, resetTimer } = useTimers();
  if (timers.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 sm:justify-end sm:px-6">
      <div className="pointer-events-auto flex w-full max-w-sm flex-col gap-2">
        {timers.map((timer) => {
          const progress = timer.totalSeconds
            ? ((timer.totalSeconds - timer.remaining) / timer.totalSeconds) * 100
            : 0;
          return (
            <div
              key={timer.id}
              className={`animate-fade-up overflow-hidden rounded-2xl border bg-card shadow-lifted ${
                timer.done ? "border-accent" : "border-border"
              }`}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {timer.label}
                  </p>
                  <p
                    className={`font-display text-2xl leading-tight ${
                      timer.done ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {timer.done ? "Ready!" : formatClock(timer.remaining)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {timer.done ? (
                    <button
                      onClick={() => resetTimer(timer.id)}
                      aria-label="Restart timer"
                      className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden />
                    </button>
                  ) : (
                    <button
                      onClick={() => toggleTimer(timer.id)}
                      aria-label={timer.running ? "Pause timer" : "Resume timer"}
                      className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
                    >
                      {timer.running ? (
                        <Pause className="h-4 w-4" aria-hidden />
                      ) : (
                        <Play className="h-4 w-4" aria-hidden />
                      )}
                    </button>
                  )}
                  <button
                    onClick={() => dismissTimer(timer.id)}
                    aria-label="Dismiss timer"
                    className="grid h-9 w-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>
              <div className="h-1.5 w-full bg-muted">
                <div
                  className={`h-full transition-[width] duration-1000 ease-linear ${
                    timer.done ? "bg-accent" : "bg-primary"
                  }`}
                  style={{ width: `${timer.done ? 100 : progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
