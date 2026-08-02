import baconEggs from "@/assets/bacon-eggs.jpg";
import redBeanBuns from "@/assets/red-bean-buns.jpg";
import pumpkinPotPie from "@/assets/pumpkin-pot-pie.jpg";
import ponyoRamen from "@/assets/ponyo-ramen.jpg";
import totoroBento from "@/assets/totoro-bento.jpg";
import pazuToast from "@/assets/pazu-toast.jpg";
import kikiCake from "@/assets/kiki-cake.jpg";
import nabeyakiUdon from "@/assets/nabeyaki-udon.jpg";
import siberianCake from "@/assets/siberian-cake.jpg";
import porcoPasta from "@/assets/porco-pasta.jpg";
import arriettyTea from "@/assets/arrietty-tea.jpg";
import poppyBreakfast from "@/assets/poppy-breakfast.jpg";
import hakuOnigiri from "@/assets/haku-onigiri.jpg";
import howlHoneyMilk from "@/assets/howl-honey-milk.jpg";
import giantSpiritBao from "@/assets/giant-spirit-bao.jpg";
import mononokePorridge from "@/assets/mononoke-porridge.jpg";

import recipesData from "./recipes.json";

export type MealType =
  | "Breakfast"
  | "Snack"
  | "Lunch"
  | "Dinner"
  | "Dessert"
  | "Comfort Food"
  | "Drink";

export interface Ingredient {
  /** Stable id so checked-state survives re-renders and future data growth. */
  id: string;
  amount: string;
  item: string;
  note?: string;
}

export interface Step {
  id: string;
  /** Plain text. Time phrases like "5 minutes" are auto-detected as timers. */
  text: string;
}

export interface Recipe {
  slug: string;
  title: string;
  movie: string;
  mealType: MealType;
  tags: string[];
  blurb: string;
  quote?: string;
  servings: string;
  totalTime: string;
  difficulty: "Easy" | "Medium" | "Hearty";
  image: string;
  imageAlt: string;
  ingredients: Ingredient[];
  steps: Step[];
}

const imageMap: Record<string, string> = {
  "bacon-eggs": baconEggs,
  "red-bean-buns": redBeanBuns,
  "pumpkin-pot-pie": pumpkinPotPie,
  "ponyo-ramen": ponyoRamen,
  "totoro-bento": totoroBento,
  "pazu-toast": pazuToast,
  "kiki-cake": kikiCake,
  "nabeyaki-udon": nabeyakiUdon,
  "siberian-cake": siberianCake,
  "porco-pasta": porcoPasta,
  "arrietty-tea": arriettyTea,
  "poppy-breakfast": poppyBreakfast,
  "haku-onigiri": hakuOnigiri,
  "howl-honey-milk": howlHoneyMilk,
  "giant-spirit-bao": giantSpiritBao,
  "mononoke-porridge": mononokePorridge,
};

export const recipes: Recipe[] = (recipesData as Recipe[]).map((raw) => ({
  ...raw,
  image: imageMap[raw.image] || raw.image,
}));

export const mealTypes: MealType[] = [
  "Breakfast",
  "Snack",
  "Lunch",
  "Dinner",
  "Dessert",
  "Comfort Food",
  "Drink",
];

export const getRecipeBySlug = (slug: string) =>
  recipes.find((recipe) => recipe.slug === slug);

export const availableMealTypes = () =>
  mealTypes.filter((type) => recipes.some((r) => r.mealType === type));

export const availableMovies = () =>
  Array.from(new Set(recipes.map((r) => r.movie))).sort();

export const movieJapaneseTitles: Record<string, string> = {
  "Howl's Moving Castle": "ハウルの動く城",
  "Spirited Away": "千と千尋の神隠し",
  "Kiki's Delivery Service": "魔女の宅急便",
  "Ponyo": "崖の上のポニョ",
  "My Neighbor Totoro": "となりのトトロ",
  "Castle in the Sky": "天空の城ラピュタ",
  "The Wind Rises": "風立ちぬ",
  "Porco Rosso": "紅の豚",
  "The Secret World of Arrietty": "借りぐらしのアリエッティ",
  "From Up on Poppy Hill": "コクリコ坂から",
  "Princess Mononoke": "もののけ姫",
};

export const getMovieJapaneseTitle = (movie: string) =>
  movieJapaneseTitles[movie] || "";
