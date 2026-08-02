import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import {
  Sparkles,
  Flame,
  X,
  RefreshCw,
  ArrowRight,
  Clock,
  Users,
  Compass,
} from "lucide-react";
import { recipes, type Recipe } from "@/data/recipes";
import { audioEngine } from "@/lib/audioSynthesis";

export function DailySpecialModal() {
  const [open, setOpen] = useState(false);
  const [chosenRecipe, setChosenRecipe] = useState<Recipe>(recipes[0]);
  const [isFlipping, setIsFlipping] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    // Prevent body scrolling while modal is open
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const drawRandom = () => {
    setIsFlipping(true);
    try {
      audioEngine.playSparkle();
    } catch {
      // Audio fallback
    }
    setTimeout(() => {
      const idx = Math.floor(Math.random() * recipes.length);
      setChosenRecipe(recipes[idx]);
      setIsFlipping(false);
    }, 350);
  };

  const handleOpen = () => {
    drawRandom();
    setOpen(true);
  };

  const modalContent = open ? (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      style={{
        background: "rgba(18, 14, 12, 0.78)",
        backdropFilter: "blur(12px)",
      }}
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hearth-special-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg my-auto overflow-hidden rounded-3xl border border-amber-900/20 dark:border-amber-400/20 bg-card text-card-foreground shadow-2xl transition-all animate-fade-up"
        style={{
          boxShadow:
            "0 25px 60px -15px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(212, 175, 55, 0.15)",
        }}
      >
        {/* Decorative Top Amber Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border/80 bg-muted/20">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400 shadow-inner">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="hearth-special-title"
                className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground"
              >
                The Hearth Spirit's Pick
              </h3>
              <p className="font-hand text-sm sm:text-base text-accent">
                whispered from the glowing embers
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close modal"
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body with smooth max-height scroll */}
        <div className="p-6 max-h-[calc(85vh-160px)] overflow-y-auto space-y-4">
          {/* Recipe Card Preview */}
          <div
            className={`transition-all duration-300 ${
              isFlipping
                ? "scale-95 opacity-30 rotate-1"
                : "scale-100 opacity-100 rotate-0"
            }`}
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-md">
              <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                <img
                  src={chosenRecipe.image}
                  alt={chosenRecipe.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md shadow-sm">
                    <Compass className="h-3 w-3 text-amber-400" />
                    {chosenRecipe.movie}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="space-y-1">
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {chosenRecipe.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {chosenRecipe.blurb}
                  </p>
                </div>

                {/* Recipe Meta Badges (Clean Lucide icons, no emojis) */}
                <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted-foreground border-t border-border/80">
                  <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-lg">
                    <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    <span>{chosenRecipe.totalTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-lg">
                    <Users className="h-3.5 w-3.5 text-sage-deep dark:text-sage" />
                    <span>{chosenRecipe.servings}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-muted/50 px-2.5 py-1 rounded-lg">
                    <Flame className="h-3.5 w-3.5 text-terracotta" />
                    <span>{chosenRecipe.mealType}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row gap-3 px-6 py-4 border-t border-border/80 bg-muted/10">
          <button
            type="button"
            onClick={drawRandom}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-background px-4 py-3 text-xs sm:text-sm font-semibold text-foreground transition-all hover:bg-muted hover:border-accent/40 active:scale-[0.98]"
          >
            <RefreshCw
              className={`h-4 w-4 text-accent ${
                isFlipping ? "animate-spin" : ""
              }`}
            />
            <span>Draw Another Dish</span>
          </button>

          <Link
            to="/recipe/$slug"
            params={{ slug: chosenRecipe.slug }}
            onClick={() => setOpen(false)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-xs sm:text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg active:scale-[0.98]"
          >
            <span>Open Recipe</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition-all hover:bg-accent/20 hover:scale-105"
      >
        <Sparkles className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
        <span>Ask the Hearth Spirit</span>
      </button>

      {mounted && typeof document !== "undefined"
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
}
