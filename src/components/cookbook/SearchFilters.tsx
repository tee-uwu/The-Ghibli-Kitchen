import { Search, X } from "lucide-react";
import { useCookbook } from "@/hooks/useCookbook";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DailySpecialModal } from "@/components/cookbook/DailySpecialModal";

export function SearchFilters() {
  const {
    query,
    setQuery,
    mealType,
    setMealType,
    movie,
    setMovie,
    mealTypeOptions,
    movieOptions,
    resetFilters,
    filtered,
  } = useCookbook();

  const isFiltering = query !== "" || mealType !== "All" || movie !== "All";

  return (
    <div className="rounded-3xl border border-border bg-card/80 p-4 shadow-soft backdrop-blur sm:p-5">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="relative min-w-0">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search recipes, ingredients, films…"
            aria-label="Search recipes"
            className="h-12 w-full rounded-2xl border border-input bg-background pl-11 pr-4 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
        </div>

        <Select value={mealType} onValueChange={(v) => setMealType(v as typeof mealType)}>
          <SelectTrigger className="h-12 min-w-40 rounded-2xl border-input bg-background text-sm">
            <SelectValue placeholder="Meal type" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl">
            {mealTypeOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option === "All" ? "All meals" : option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={movie} onValueChange={setMovie}>
          <SelectTrigger className="h-12 min-w-48 rounded-2xl border-input bg-background text-sm">
            <SelectValue placeholder="Film" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl">
            {movieOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option === "All" ? "All films" : option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-hand text-base text-accent">
            {filtered.length} {filtered.length === 1 ? "recipe" : "recipes"} on the shelf
          </span>
          {isFiltering && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 font-semibold transition-colors hover:bg-secondary"
            >
              <X className="h-3 w-3" aria-hidden />
              Clear filters
            </button>
          )}
        </div>

        <DailySpecialModal />
      </div>
    </div>
  );
}
