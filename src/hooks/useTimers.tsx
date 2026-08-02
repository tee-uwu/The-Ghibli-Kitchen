import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePreferences, type AlertStyle } from "@/hooks/usePreferences";

export interface KitchenTimer {
  id: string;
  label: string;
  totalSeconds: number;
  remaining: number;
  running: boolean;
  done: boolean;
}

interface TimerState {
  timers: KitchenTimer[];
  startTimer: (label: string, seconds: number) => void;
  toggleTimer: (id: string) => void;
  dismissTimer: (id: string) => void;
  resetTimer: (id: string) => void;
}

const TimerContext = createContext<TimerState | null>(null);

/** Soft alert tones, synthesised so no audio asset is needed. */
const ALERT_NOTES: Record<Exclude<AlertStyle, "silent">, number[]> = {
  chime: [880, 1174.7],
  bell: [1318.5],
};

function playAlert(style: AlertStyle, volume: number) {
  if (typeof window === "undefined") return;
  if (style === "silent" || volume <= 0) return;
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  try {
    const ctx = new Ctor();
    const now = ctx.currentTime;
    const peak = Math.max(0.0002, 0.3 * Math.min(1, Math.max(0, volume)));
    const notes = ALERT_NOTES[style];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = now + index * 0.28;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peak, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.6);
    });
    window.setTimeout(() => void ctx.close(), 2600);
  } catch {
    /* audio is a nicety, never a failure */
  }
}

export function TimerProvider({ children }: { children: ReactNode }) {
  const [timers, setTimers] = useState<KitchenTimer[]>([]);
  const chimed = useRef<Set<string>>(new Set());
  const { chimeEnabled, volume, alertStyle } = usePreferences();
  const sound = useRef({ chimeEnabled, volume, alertStyle });
  sound.current = { chimeEnabled, volume, alertStyle };

  useEffect(() => {
    if (!timers.some((t) => t.running && !t.done)) return;
    const interval = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((timer) => {
          if (!timer.running || timer.done) return timer;
          const remaining = Math.max(0, timer.remaining - 1);
          return { ...timer, remaining, done: remaining === 0, running: remaining > 0 };
        }),
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timers]);

  useEffect(() => {
    timers.forEach((timer) => {
      if (timer.done && !chimed.current.has(timer.id)) {
        chimed.current.add(timer.id);
        const { chimeEnabled: on, volume: vol, alertStyle: style } = sound.current;
        if (on) playAlert(style, vol);
      }
    });
  }, [timers]);

  const startTimer = useCallback((label: string, seconds: number) => {
    const id = `${label}-${seconds}`;
    chimed.current.delete(id);
    setTimers((prev) => {
      const existing = prev.find((t) => t.id === id);
      const fresh: KitchenTimer = {
        id,
        label,
        totalSeconds: seconds,
        remaining: seconds,
        running: true,
        done: false,
      };
      return existing ? prev.map((t) => (t.id === id ? fresh : t)) : [...prev, fresh];
    });
  }, []);

  const toggleTimer = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) => (t.id === id && !t.done ? { ...t, running: !t.running } : t)),
    );
  }, []);

  const resetTimer = useCallback((id: string) => {
    chimed.current.delete(id);
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, remaining: t.totalSeconds, running: true, done: false } : t,
      ),
    );
  }, []);

  const dismissTimer = useCallback((id: string) => {
    chimed.current.delete(id);
    setTimers((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <TimerContext.Provider value={{ timers, startTimer, toggleTimer, dismissTimer, resetTimer }}>
      {children}
    </TimerContext.Provider>
  );
}

export function useTimers() {
  const ctx = useContext(TimerContext);
  if (!ctx) throw new Error("useTimers must be used inside TimerProvider");
  return ctx;
}

export function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
