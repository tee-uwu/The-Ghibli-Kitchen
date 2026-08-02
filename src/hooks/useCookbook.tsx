import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { recipes, type MealType, type Recipe } from "@/data/recipes";

const CHECKED_STORAGE_KEY = "ghibli-kitchen:checked-ingredients";

/**
 * Central cookbook store. Kept intentionally generic so the recipe array can
 * grow to 50+ entries without touching any component.
 */
interface CookbookState {
  recipes: Recipe[];
  filtered: Recipe[];
  query: string;
  setQuery: (value: string) => void;
  mealType: MealType | "All";
  setMealType: (value: MealType | "All") => void;
  movie: string;
  setMovie: (value: string) => void;
  resetFilters: () => void;
  mealTypeOptions: (MealType | "All")[];
  movieOptions: string[];
  checkedIngredients: Record<string, boolean>;
  toggleIngredient: (recipeSlug: string, ingredientId: string) => void;
  clearChecked: (recipeSlug: string) => void;
  isChecked: (recipeSlug: string, ingredientId: string) => boolean;
}

const CookbookContext = createContext<CookbookState | null>(null);

export function CookbookProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [mealType, setMealType] = useState<MealType | "All">("All");
  const [movie, setMovie] = useState("All");
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const loaded = useRef(false);

  // Restore ticked-off ingredients after hydration, then keep them saved.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        setCheckedIngredients(
          Object.fromEntries(Object.entries(parsed).filter(([, v]) => v === true)),
        );
      }
    } catch {
      /* a corrupted list should never break the page */
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(CHECKED_STORAGE_KEY, JSON.stringify(checkedIngredients));
    } catch {
      /* ignore quota errors */
    }
  }, [checkedIngredients]);



  const toggleIngredient = useCallback((recipeSlug: string, ingredientId: string) => {
    setCheckedIngredients((prev) => {
      const key = `${recipeSlug}:${ingredientId}`;
      return { ...prev, [key]: !prev[key] };
    });
  }, []);

  const clearChecked = useCallback((recipeSlug: string) => {
    setCheckedIngredients((prev) =>
      Object.fromEntries(Object.entries(prev).filter(([key]) => !key.startsWith(`${recipeSlug}:`))),
    );
  }, []);

  const isChecked = useCallback(
    (recipeSlug: string, ingredientId: string) =>
      Boolean(checkedIngredients[`${recipeSlug}:${ingredientId}`]),
    [checkedIngredients],
  );

  const mealTypeOptions = useMemo<(MealType | "All")[]>(
    () => ["All", ...Array.from(new Set(recipes.map((r) => r.mealType)))],
    [],
  );

  const movieOptions = useMemo(
    () => ["All", ...Array.from(new Set(recipes.map((r) => r.movie))).sort()],
    [],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      const matchesMeal = mealType === "All" || recipe.mealType === mealType;
      const matchesMovie = movie === "All" || recipe.movie === movie;
      const matchesQuery =
        needle.length === 0 ||
        [recipe.title, recipe.movie, recipe.blurb, ...recipe.tags]
          .join(" ")
          .toLowerCase()
          .includes(needle) ||
        recipe.ingredients.some((i) => i.item.toLowerCase().includes(needle));
      return matchesMeal && matchesMovie && matchesQuery;
    });
  }, [query, mealType, movie]);

  const resetFilters = useCallback(() => {
    setQuery("");
    setMealType("All");
    setMovie("All");
  }, []);

  const value: CookbookState = {
    recipes,
    filtered,
    query,
    setQuery,
    mealType,
    setMealType,
    movie,
    setMovie,
    resetFilters,
    mealTypeOptions,
    movieOptions,
    checkedIngredients,
    toggleIngredient,
    clearChecked,
    isChecked,
  };

  return <CookbookContext.Provider value={value}>{children}</CookbookContext.Provider>;
}

export function useCookbook() {
  const ctx = useContext(CookbookContext);
  if (!ctx) throw new Error("useCookbook must be used inside CookbookProvider");
  return ctx;
}
