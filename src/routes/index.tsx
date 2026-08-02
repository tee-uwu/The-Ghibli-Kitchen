import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Sparkles, UtensilsCrossed } from "lucide-react";
import { RecipeCard } from "@/components/cookbook/RecipeCard";
import { SearchFilters } from "@/components/cookbook/SearchFilters";
import { useCookbook } from "@/hooks/useCookbook";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Ghibli Kitchen — A Cozy Illustrated Grimoire" },
      {
        name: "description",
        content:
          "A hand-illustrated digital cookbook of recipes inspired by Studio Ghibli films: interactive ingredient lists, built-in cooking timers, and a storybook grimoire.",
      },
      { property: "og:title", content: "The Ghibli Kitchen — A Cozy Illustrated Grimoire" },
      {
        property: "og:description",
        content:
          "Cook along with watercolor recipes from your favourite animated films. Tick off ingredients, tap any time to start a timer.",
      },
    ],
  }),
  component: Bookshelf,
});

function Bookshelf() {
  const { filtered, resetFilters } = useCookbook();

  return (
    <main className="min-h-screen">
      {/* Grimoire Cover Hero Header */}
      <header className="paper-grain relative overflow-hidden border-b border-border/80 bg-card/40">
        <div className="animate-drift absolute -right-16 top-6 h-64 w-64 rounded-full bg-sage/20 blur-3xl" />
        <div className="animate-drift absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-accent/15 blur-3xl [animation-delay:2s]" />

        <div className="relative mx-auto max-w-6xl px-5 py-14 text-center sm:px-8 sm:py-20">
          {/* Studio Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-1.5 text-sm font-medium text-foreground shadow-soft backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" aria-hidden />
            <span className="font-hand text-lg text-accent">スタジオジブリの台所</span>
            <span className="text-border">•</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              Culinary Grimoire
            </span>
          </div>

          <h1 className="font-display mx-auto mt-6 max-w-3xl text-balance text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            The Ghibli Kitchen
          </h1>

          <p className="font-hand mx-auto mt-2 text-2xl text-accent/90">
            ~ recipes from the hearth of moving castles & bathhouses ~
          </p>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            Treasured meals borrowed from floating skies, quiet train journeys, and seaside bakeries.
            Copied out by hand, seasoned with nostalgia, and ready for your stove.
          </p>

          {/* Decorative Divider */}
          <div className="mt-8 flex items-center justify-center gap-3 text-muted-foreground/60">
            <span className="h-px w-16 bg-border" />
            <UtensilsCrossed className="h-4 w-4 text-accent/80" />
            <span className="h-px w-16 bg-border" />
          </div>
        </div>
      </header>

      {/* Main Bookshelf Grid */}
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8 sm:py-12">
        <SearchFilters />

        {filtered.length === 0 ? (
          <div className="animate-fade-up rounded-3xl border border-dashed border-border bg-card/60 p-14 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-muted-foreground/60 mb-3" />
            <p className="font-display text-2xl text-foreground">The shelf is empty here</p>
            <p className="font-hand mt-2 text-xl text-muted-foreground">
              try another word, or dust off the whole collection
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <span>Show every recipe</span>
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe, index) => (
              <RecipeCard key={recipe.slug} recipe={recipe} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Storybook Footer */}
      <footer className="border-t border-border/80 py-12 text-center paper-grain bg-card/20">
        <div className="flex items-center justify-center gap-2 text-accent mb-2">
          <span className="text-xs">✦</span>
          <span className="font-hand text-2xl text-foreground/90">
            made with butter, patience and a little magic
          </span>
          <span className="text-xs">✦</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Inspired by the timeless animations of Studio Ghibli. Cook with love.
        </p>
      </footer>
    </main>
  );
}
