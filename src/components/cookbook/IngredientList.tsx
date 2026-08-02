import { useState } from "react";
import { Check, RotateCcw, Users } from "lucide-react";
import type { Ingredient } from "@/data/recipes";
import { useCookbook } from "@/hooks/useCookbook";

function scaleAmount(amount: string, multiplier: number): string {
  if (multiplier === 1) return amount;

  // Handle fractions like 1/2 or 1/4
  let scaled = amount.replace(/(\d+)\/(\d+)/g, (_, num, den) => {
    const val = (Number(num) / Number(den)) * multiplier;
    if (val === 0.5) return "1/2";
    if (val === 0.25) return "1/4";
    if (val === 0.75) return "3/4";
    if (val === 1) return "1";
    if (val === 1.5) return "1 1/2";
    if (val === 2) return "2";
    return val % 1 === 0 ? val.toString() : val.toFixed(1).replace(/\.0$/, "");
  });

  // Handle leading integers or decimals if not already fraction-scaled
  if (scaled === amount) {
    scaled = amount.replace(/^(\d+(\.\d+)?)/g, (match) => {
      const val = Number(match) * multiplier;
      return val % 1 === 0 ? val.toString() : val.toFixed(1).replace(/\.0$/, "");
    });
  }

  return scaled;
}

export function IngredientList({
  slug,
  ingredients,
}: {
  slug: string;
  ingredients: Ingredient[];
}) {
  const { isChecked, toggleIngredient, clearChecked } = useCookbook();
  const [multiplier, setMultiplier] = useState<number>(1);
  const doneCount = ingredients.filter((i) => isChecked(slug, i.id)).length;

  return (
    <section aria-labelledby="ingredients-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-2.5">
        <div>
          <h2 id="ingredients-heading" className="font-display text-2xl text-foreground">
            Ingredients
          </h2>
          <span className="font-hand text-base text-accent">
            {doneCount}/{ingredients.length} gathered in pantry
          </span>
        </div>

        {/* Portion multiplier pills */}
        <div className="flex items-center gap-1 rounded-full border border-border bg-background p-1 text-xs">
          <Users className="ml-1.5 mr-0.5 h-3 w-3 text-muted-foreground" />
          {[1, 2, 3].map((scale) => (
            <button
              key={scale}
              type="button"
              onClick={() => setMultiplier(scale)}
              className={`rounded-full px-2.5 py-1 font-semibold transition-all ${
                multiplier === scale
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {scale}x
            </button>
          ))}
        </div>
      </div>

      <ul className="space-y-1">
        {ingredients.map((ingredient) => {
          const checked = isChecked(slug, ingredient.id);
          const displayAmount = scaleAmount(ingredient.amount, multiplier);

          return (
            <li key={ingredient.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleIngredient(slug, ingredient.id)}
                className="group flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-300 hover:bg-secondary/60"
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-all duration-300 ${
                    checked
                      ? "border-primary bg-primary scale-95"
                      : "border-border bg-background group-hover:border-primary"
                  }`}
                >
                  <Check
                    className={`h-3.5 w-3.5 text-primary-foreground transition-all duration-300 ${
                      checked ? "scale-100 opacity-100" : "scale-50 opacity-0"
                    }`}
                    aria-hidden
                  />
                </span>
                <span
                  className={`min-w-0 text-sm leading-relaxed transition-all duration-300 ${
                    checked ? "text-muted-foreground/60 line-through" : "text-foreground"
                  }`}
                >
                  <span className="font-semibold">{displayAmount}</span> {ingredient.item}
                  {ingredient.note && (
                    <span className="font-hand block text-base text-muted-foreground">
                      {ingredient.note}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {doneCount > 0 && (
        <button
          onClick={() => clearChecked(slug)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary"
        >
          <RotateCcw className="h-3 w-3" aria-hidden />
          Reset the pantry list
        </button>
      )}
    </section>
  );
}
