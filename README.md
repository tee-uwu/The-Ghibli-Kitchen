# Ghibli Grub Book

Build a cozy, interactive web app cookbook inspired by the magical, nostalgic aesthetic of Studio Ghibli films. The app must function as a digital recipe book with interactive features, designed to eventually hold 50+ recipes inspired by animated films. 

Please act as an expert UX/UI designer and React/Tailwind developer to implement the following:

1. VISUAL AESTHETIC & THEME:

- Color Palette: Earthy, watercolor-inspired tones (warm sage greens, soft pastel yellows, rustic terracotta, and creamy off-whites for the background).

- Typography: Whimsical, slightly handwritten or elegant serif fonts for headings (like a classic storybook) and highly legible, clean sans-serif for the recipe text.

- UI Elements: Rounded corners, soft shadows, and subtle animations (like a gentle fade or page-turn effect). The app should feel like you are opening a magical, well-loved grimoire or diary.

2. CORE LAYOUT & NAVIGATION:

- Homepage: A "Bookshelf" or "Gallery" view displaying recipe cards. Each card should have a placeholder for a Ghibli-style food illustration, the recipe title, and a tag (e.g., "Breakfast", "Dessert", "Comfort Food").

- Search & Filter: A cozy search bar at the top with dropdown tags to filter by meal type or movie inspiration.

- Recipe Detail Page: A split-screen or "two-page spread" layout resembling an open book. The left side should feature the illustration and detailed ingredients; the right side should feature the step-by-step instructions.

3. INTERACTIVE FEATURES:

- Interactive Ingredients: The ingredients list must feature custom checkboxes. When clicked, the ingredient text should get a strikethrough and fade slightly, accompanied by a satisfying, soft UI transition.

- Smart Timers: In the instructions panel, any mention of time (e.g., "5 minutes", "10 mins") should be highlighted as a clickable button. When clicked, it should trigger a floating or inline countdown timer with a soft, cozy chime sound or visual alert when it reaches zero.

4. MOCK DATA (SEEDING):

- Since I will add 50+ recipes later, please build a robust data structure/state management system.

- Seed the app with 3 fully fleshed-out mock recipes to demonstrate the features:

  1. "Calcifer's Classic Bacon & Eggs" (Breakfast) - 5 min timer included.

  2. "Spirited Away Red Bean Steamed Buns" (Snack) - 15 min timer included.

  3. "Kiki's Herring and Pumpkin Pot Pie" (Dinner) - 45 min timer included.

Make the app fully responsive so it looks like a beautiful, readable book on desktop, and stacks gracefully into a scrolling feed on mobile devices. Focus heavily on a polished, cozy frontend experience.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f3b4b9d3-2c06-40cd-8e4d-1fd73ce085a3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
