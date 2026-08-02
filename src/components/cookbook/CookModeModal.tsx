import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Timer as TimerIcon,
  X,
} from "lucide-react";
import type { Recipe } from "@/data/recipes";
import { useTimers } from "@/hooks/useTimers";

const TIME_PATTERN = /(\d+)\s*(minutes?|mins?|seconds?|secs?|hours?|hrs?)/gi;

function parseSeconds(phrase: string): number {
  const match = phrase.match(/(\d+)\s*(m|s|h)/i);
  if (!match) return 60;
  const num = Number(match[1]);
  const unit = match[2].toLowerCase();
  if (unit === "s") return num;
  if (unit === "h") return num * 3600;
  return num * 60;
}

export function CookModeModal({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { startTimer } = useTimers();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight" && currentStep < recipe.steps.length - 1)
        setCurrentStep((s) => s + 1);
      if (e.key === "ArrowLeft" && currentStep > 0)
        setCurrentStep((s) => s - 1);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, currentStep, recipe.steps.length]);

  const step = recipe.steps[currentStep];
  const timerMatches = step
    ? Array.from(step.text.matchAll(TIME_PATTERN))
    : [];

  const modalContent = open ? (
    <div
      className="fixed inset-0 z-[1000] flex flex-col bg-background/95 p-5 backdrop-blur-md sm:p-10"
      role="dialog"
      aria-modal="true"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between border-b border-border pb-4">
        <div>
          <p className="font-hand text-lg text-accent">{recipe.movie}</p>
          <h2 className="font-display text-xl sm:text-2xl text-foreground">
            {recipe.title}
          </h2>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          aria-label="Exit cooking mode"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Center Cooking Canvas */}
      <div className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center justify-center text-center">
        {/* Progress pills */}
        <div className="mb-8 flex gap-1.5">
          {recipe.steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentStep(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === currentStep
                  ? "w-8 bg-primary"
                  : i < currentStep
                  ? "w-3 bg-primary/40"
                  : "w-3 bg-muted"
              }`}
              aria-label={`Jump to step ${i + 1}`}
            />
          ))}
        </div>

        <span className="font-hand text-2xl text-accent">
          Step {currentStep + 1} of {recipe.steps.length}
        </span>

        <p className="font-sans mt-4 max-w-2xl text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
          {step.text}
        </p>

        {/* Quick Timer Triggers */}
        {timerMatches.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {timerMatches.map((m, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  startTimer(
                    `${recipe.title} (Step ${currentStep + 1})`,
                    parseSeconds(m[0])
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-honey/60 bg-honey/20 px-4 py-2 text-sm font-semibold text-foreground transition-transform hover:scale-105 shadow-soft"
              >
                <TimerIcon className="h-4 w-4 text-accent" />
                <span>Start Timer: {m[0]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between border-t border-border pt-4">
        <button
          disabled={currentStep === 0}
          onClick={() => setCurrentStep((s) => s - 1)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-muted disabled:opacity-30 disabled:pointer-events-none"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        {currentStep === recipe.steps.length - 1 ? (
          <button
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lifted transition-transform hover:scale-105"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Done Cooking!</span>
          </button>
        ) : (
          <button
            onClick={() => setCurrentStep((s) => s + 1)}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lifted transition-transform hover:scale-105"
          >
            <span>Next Step</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setCurrentStep(0);
          setOpen(true);
        }}
        className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition-all hover:bg-primary/20 hover:scale-105"
      >
        <ChefHat className="h-4 w-4" />
        <span>Chef Cooking Mode</span>
      </button>

      {mounted && typeof document !== "undefined"
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
}
