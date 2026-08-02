import { Link } from "@tanstack/react-router";
import { Clock, Users, Flame } from "lucide-react";
import type { Recipe } from "@/data/recipes";
import { getMovieJapaneseTitle } from "@/data/recipes";

export function RecipeCard({
  recipe,
  index,
}: {
  recipe: Recipe;
  index: number;
}) {
  const jaTitle = getMovieJapaneseTitle(recipe.movie);

  return (
    <Link
      to="/recipe/$slug"
      params={{ slug: recipe.slug }}
      className="card-hover group animate-fade-up block overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-soft transition-all duration-500 hover:shadow-lifted hover:border-accent/40"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {/* Film Still Image Container with Postcard Frame */}
      <div className="relative aspect-4/3 overflow-hidden bg-muted p-2 pb-0">
        <div className="relative h-full w-full overflow-hidden rounded-[1.4rem]">
          <img
            src={recipe.image}
            alt={recipe.imageAlt}
            loading="lazy"
            width={900}
            height={700}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Film Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>{recipe.mealType}</span>
          </div>

          {/* Japanese Film Ribbon on Bottom Image */}
          {jaTitle && (
            <div className="absolute bottom-2 right-3 font-serif text-[11px] tracking-wider text-white/90 bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-sm shadow-sm pointer-events-none">
              {jaTitle}
            </div>
          )}
        </div>
      </div>

      {/* Card Details */}
      <div className="space-y-3 p-5 sm:p-6">
        <div>
          <p className="font-hand text-lg leading-none text-accent">
            {recipe.movie}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug text-foreground mt-1.5 group-hover:text-primary transition-colors">
            {recipe.title}
          </h3>
        </div>

        <p className="line-clamp-2 text-xs sm:text-sm leading-relaxed text-muted-foreground">
          {recipe.blurb}
        </p>

        {/* Recipe Tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {recipe.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/80 bg-muted/40 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer Meta */}
        <div className="flex items-center justify-between border-t border-border/80 pt-3.5 text-xs font-medium text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" />
            <span>{recipe.totalTime}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-sage-deep dark:text-sage" />
            <span>{recipe.servings}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-terracotta" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
