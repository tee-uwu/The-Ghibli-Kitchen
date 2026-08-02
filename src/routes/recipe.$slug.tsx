import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Flame, Users, Sparkles, Bookmark } from "lucide-react";
import { getRecipeBySlug, recipes, getMovieJapaneseTitle } from "@/data/recipes";
import { IngredientList } from "@/components/cookbook/IngredientList";
import { InstructionSteps } from "@/components/cookbook/InstructionSteps";
import { CookModeModal } from "@/components/cookbook/CookModeModal";
import { RecipeNotes } from "@/components/cookbook/RecipeNotes";
import { CalciferCompanion } from "@/components/cookbook/CalciferCompanion";
import { useCookbook } from "@/hooks/useCookbook";

export const Route = createFileRoute("/recipe/$slug")({
  loader: ({ params }) => {
    const recipe = getRecipeBySlug(params.slug);
    if (!recipe) throw notFound();
    return { recipe };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Recipe not found — The Ghibli Kitchen" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { recipe } = loaderData;
    const title = `${recipe.title} — The Ghibli Kitchen`;
    return {
      meta: [
        { title },
        { name: "description", content: recipe.blurb },
        { property: "og:title", content: title },
        { property: "og:description", content: recipe.blurb },
      ],
    };
  },
  component: RecipePage,
});

function RecipePage() {
  const { recipe } = Route.useLoaderData();
  const { isChecked } = useCookbook();
  const others = recipes.filter((r) => r.slug !== recipe.slug).slice(0, 3);
  const jaTitle = getMovieJapaneseTitle(recipe.movie);

  const doneCount = recipe.ingredients.filter((i) =>
    isChecked(recipe.slug, i.id)
  ).length;

  return (
    <main className="min-h-screen pb-28">
      {/* Navigation & Actions */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-soft transition-transform hover:-translate-x-0.5"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          <span>Back to Grimoire Shelf</span>
        </Link>

        <CookModeModal recipe={recipe} />
      </div>

      {/* Two-Page Grimoire Spread */}
      <article className="relative mx-auto mt-6 max-w-6xl px-5 sm:px-8">
        {/* Decorative Grimoire Silk Ribbon Bookmark */}
        <div className="absolute -top-3 right-16 z-20 hidden md:block">
          <div className="h-12 w-6 bg-red-700 dark:bg-red-800 shadow-md flex items-end justify-center pb-1 clip-ribbon">
            <Bookmark className="h-3 w-3 text-red-200 opacity-80" />
          </div>
        </div>

        <div className="animate-page-turn overflow-hidden rounded-[2.5rem] border-2 border-border/80 bg-card shadow-lifted">
          <div className="grid lg:grid-cols-2">
            {/* Left page — illustration & ingredients */}
            <div className="paper-grain relative border-b border-border/80 p-6 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="relative space-y-7">
                {/* Film Still Frame */}
                <div className="overflow-hidden rounded-3xl border border-border/80 shadow-soft bg-muted">
                  <img
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    width={900}
                    height={700}
                    className="aspect-4/3 w-full object-cover"
                  />
                </div>

                {/* Recipe Header */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <p className="font-hand text-xl leading-none text-accent">
                      {recipe.movie}
                    </p>
                    {jaTitle && (
                      <span className="text-xs font-serif text-muted-foreground/80 tracking-widest">
                        「{jaTitle}」
                      </span>
                    )}
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-foreground">
                    {recipe.title}
                  </h1>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {recipe.blurb}
                  </p>

                  {recipe.quote && (
                    <div className="relative rounded-2xl border-l-4 border-accent bg-accent/5 p-4 pl-5">
                      <p className="font-hand text-xl leading-snug text-foreground/90 italic">
                        "{recipe.quote}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Meta stats bar */}
                <dl className="grid grid-cols-3 gap-3 rounded-2xl border border-border/80 bg-background/60 p-4 text-center">
                  {[
                    { icon: Clock, label: "Time", value: recipe.totalTime },
                    { icon: Users, label: "Serves", value: recipe.servings },
                    { icon: Flame, label: "Effort", value: recipe.difficulty },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="min-w-0">
                      <Icon
                        className="mx-auto h-4 w-4 text-primary"
                        aria-hidden
                      />
                      <dt className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {label}
                      </dt>
                      <dd className="truncate text-xs font-semibold text-foreground mt-0.5">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Ingredients List */}
                <IngredientList
                  slug={recipe.slug}
                  ingredients={recipe.ingredients}
                />

                {/* Tasting Diary */}
                <RecipeNotes slug={recipe.slug} />
              </div>
            </div>

            {/* Right page — Cooking Method */}
            <div className="book-spine p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border/80 pb-4 mb-6">
                  <span className="font-hand text-2xl text-accent flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-accent" />
                    Kitchen Grimoire Method
                  </span>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                    {recipe.steps.length} Steps
                  </span>
                </div>

                <InstructionSteps steps={recipe.steps} />
              </div>

              <div className="mt-12 border-t border-border/80 pt-6 text-center">
                <p className="font-hand text-2xl text-accent">
                  ~ serve warm, share generously ~
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Taste with gratitude for the cook and hearth spirit.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Grimoire Pages */}
        {others.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl text-foreground flex items-center gap-2">
              <span>Turn the Grimoire Page</span>
              <span className="text-sm font-hand text-accent">
                ~ more recipes ~
              </span>
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to="/recipe/$slug"
                  params={{ slug: other.slug }}
                  className="card-hover flex items-center gap-4 rounded-2xl border border-border/80 bg-card p-3 shadow-soft"
                >
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    loading="lazy"
                    width={900}
                    height={700}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <span className="min-w-0">
                    <span className="font-hand block text-base leading-none text-accent">
                      {other.movie}
                    </span>
                    <span className="font-display block truncate text-sm font-semibold text-foreground mt-1">
                      {other.title}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Calcifer Interactive Companion */}
      <CalciferCompanion
        completedCount={doneCount}
        totalCount={recipe.ingredients.length}
      />
    </main>
  );
}
