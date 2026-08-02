import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark" | "system";
export type AlertStyle = "chime" | "bell" | "silent";
export type MotionMode = "system" | "reduced" | "full";

export interface Preferences {
  theme: ThemeMode;
  chimeEnabled: boolean;
  volume: number; // 0 - 1
  alertStyle: AlertStyle;
  motion: MotionMode;
}

const DEFAULTS: Preferences = {
  theme: "light",
  chimeEnabled: true,
  volume: 0.6,
  alertStyle: "chime",
  motion: "system",
};

const STORAGE_KEY = "ghibli-kitchen:preferences";

interface PreferencesState extends Preferences {
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
  resetPreferences: () => void;
  /** Resolved from the theme setting + the OS preference. */
  isDark: boolean;
  /** Resolved from the motion setting + the OS preference. */
  reducedMotion: boolean;
  hydrated: boolean;
}

const PreferencesContext = createContext<PreferencesState | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);
  const [systemDark, setSystemDark] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);

  // Load saved preferences after hydration so SSR markup stays stable.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setPrefs({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Preferences>) });
    } catch {
      /* corrupted storage is not worth crashing the kitchen */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore quota errors */
    }
  }, [prefs, hydrated]);

  // Track OS-level preferences.
  useEffect(() => {
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncDark = () => setSystemDark(dark.matches);
    const syncMotion = () => setSystemReduced(motion.matches);
    syncDark();
    syncMotion();
    dark.addEventListener("change", syncDark);
    motion.addEventListener("change", syncMotion);
    return () => {
      dark.removeEventListener("change", syncDark);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  const isDark = prefs.theme === "system" ? systemDark : prefs.theme === "dark";
  const reducedMotion =
    prefs.motion === "system" ? systemReduced : prefs.motion === "reduced";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);
  }, [reducedMotion]);

  const setPreference = useCallback(
    <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
      setPrefs((prev) => ({ ...prev, [key]: value })),
    [],
  );

  const resetPreferences = useCallback(() => setPrefs(DEFAULTS), []);

  return (
    <PreferencesContext.Provider
      value={{ ...prefs, setPreference, resetPreferences, isDark, reducedMotion, hydrated }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used inside PreferencesProvider");
  return ctx;
}
