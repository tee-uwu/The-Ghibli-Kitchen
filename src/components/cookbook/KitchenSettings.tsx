import { useEffect, useState } from "react";
import { Bell, BellOff, BookOpen, Moon, Settings, Sparkles, Volume2, X } from "lucide-react";
import {
  usePreferences,
  type AlertStyle,
  type MotionMode,
  type ThemeMode,
} from "@/hooks/usePreferences";

const THEMES: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Daylight" },
  { value: "dark", label: "Lantern" },
  { value: "system", label: "Auto" },
];

const ALERTS: { value: AlertStyle; label: string }[] = [
  { value: "chime", label: "Two-note chime" },
  { value: "bell", label: "Single bell" },
  { value: "silent", label: "Silent" },
];

const MOTIONS: { value: MotionMode; label: string }[] = [
  { value: "full", label: "Full" },
  { value: "reduced", label: "Calm" },
  { value: "system", label: "Auto" },
];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-full bg-muted p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={value === option.value}
            onClick={() => onChange(option.value)}
            className={`flex-1 rounded-full px-2 py-1.5 text-xs font-semibold transition-colors ${
              value === option.value
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function KitchenSettings() {
  const [open, setOpen] = useState(false);
  const {
    theme,
    chimeEnabled,
    volume,
    alertStyle,
    motion,
    isDark,
    setPreference,
    resetPreferences,
  } = usePreferences();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Kitchen settings"
        className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition-transform hover:-translate-y-0.5"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden />
        ) : isDark ? (
          <Moon className="h-4 w-4" aria-hidden />
        ) : (
          <Settings className="h-4 w-4" aria-hidden />
        )}
      </button>

      {open && (
        <div className="animate-fade-up absolute right-0 mt-3 w-[min(20rem,calc(100vw-2rem))] space-y-5 rounded-3xl border border-border bg-card p-5 shadow-lifted">
          <div>
            <h2 className="font-display text-xl text-foreground">Kitchen settings</h2>
            <p className="font-hand text-lg text-muted-foreground">
              set the mood, then get cooking
            </p>
          </div>

          <Segmented
            label="Lighting"
            value={theme}
            options={THEMES}
            onChange={(v) => setPreference("theme", v)}
          />

          <div className="space-y-3 rounded-2xl border border-border bg-background/60 p-3">
            <button
              type="button"
              role="switch"
              aria-checked={chimeEnabled}
              onClick={() => setPreference("chimeEnabled", !chimeEnabled)}
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                {chimeEnabled ? (
                  <Bell className="h-4 w-4 text-primary" aria-hidden />
                ) : (
                  <BellOff className="h-4 w-4 text-muted-foreground" aria-hidden />
                )}
                Timer chime
              </span>
              <span
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                  chimeEnabled ? "bg-primary" : "bg-muted"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow-soft transition-all ${
                    chimeEnabled ? "left-[1.375rem]" : "left-0.5"
                  }`}
                />
              </span>
            </button>

            <Segmented
              label="Alert style"
              value={alertStyle}
              options={ALERTS}
              onChange={(v) => setPreference("alertStyle", v)}
            />

            <label className="block space-y-2">
              <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5" aria-hidden />
                  Volume
                </span>
                <span className="text-foreground">{Math.round(volume * 100)}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(volume * 100)}
                onChange={(e) => setPreference("volume", Number(e.target.value) / 100)}
                disabled={!chimeEnabled || alertStyle === "silent"}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary disabled:cursor-not-allowed disabled:opacity-50"
              />
            </label>
          </div>

          <Segmented
            label="Motion"
            value={motion}
            options={MOTIONS}
            onChange={(v) => setPreference("motion", v)}
          />

          <div className="flex flex-col gap-2 pt-1 border-t border-border">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new CustomEvent("replay-grimoire-intro"));
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-accent transition-colors hover:text-foreground"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden />
              Replay Grimoire Opening
            </button>

            <button
              type="button"
              onClick={resetPreferences}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Back to defaults
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
