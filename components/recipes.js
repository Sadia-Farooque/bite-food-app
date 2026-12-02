const PI = Math.PI;

export const recipes = {
  Burgers: [
    { name: "Toasted bottom bun", type: "cyl", args: [1.2, 1.1, 0.35, 48], color: "#d9893b", gloss: true, pos: [0, -0.8, 0] },
    { name: "Fresh lettuce", type: "cyl", args: [1.4, 1.35, 0.08, 48], color: "#6ab04c", pos: [0, -0.58, 0] },
    { name: "Juicy beef patty", type: "cyl", args: [1.3, 1.3, 0.3, 48], color: "#4a2414", rough: 0.9, pos: [0, -0.39, 0] },
    { name: "Melted cheddar", type: "box", args: [2.0, 0.06, 2.0], color: "#ffc93c", gloss: true, pos: [0, -0.21, 0], rot: [0, PI / 4, 0] },
    { name: "Tomato slices", type: "cyl", args: [1.1, 1.1, 0.1, 48], color: "#e63946", gloss: true, pos: [0, -0.13, 0] },
    { name: "Onion rings", type: "torus", args: [0.75, 0.07, 16, 48], color: "#f4e4c1", pos: [0, -0.05, 0], rot: [PI / 2, 0, 0] },
    { name: "Glossy top bun", type: "dome", radius: 1.2, color: "#e09440", gloss: true, pos: [0, 0, 0] },
    { name: "Sesame seeds", type: "bits", count: 18, spread: 0.85, size: 0.05, shape: "seed", dome: 1.2, color: "#fff6dc", pos: [0, 0, 0] },
  ],
  Pizza: [
    { name: "Hand-stretched dough", type: "cyl", args: [1.6, 1.6, 0.12, 64], color: "#e8c07d", pos: [0, -0.3, 0] },
    { name: "Golden crust", type: "torus", args: [1.55, 0.12, 16, 64], color: "#c98a3d", gloss: true, pos: [0, -0.24, 0], rot: [PI / 2, 0, 0] },
    { name: "Tomato sauce", type: "cyl", args: [1.45, 1.45, 0.03, 64], color: "#c1121f", gloss: true, pos: [0, -0.225, 0] },
    { name: "Melted mozzarella", type: "cyl", args: [1.38, 1.38, 0.03, 64], color: "#fff3c4", gloss: true, pos: [0, -0.195, 0] },
    { name: "Pepperoni", type: "bits", count: 9, spread: 1.1, size: 0.18, shape: "disc", color: "#a4161a", gloss: true, pos: [0, -0.17, 0] },
    { name: "Fresh basil", type: "bits", count: 7, spread: 0.95, size: 0.1, shape: "disc", color: "#2d6a4f", pos: [0, -0.15, 0], offset: 1.3 },
  ],
  Wraps: [
    { name: "Soft tortilla", type: "cyl", args: [1.5, 1.5, 0.04, 48], color: "#f1d7a3", pos: [0, -0.6, 0] },
    { name: "Crispy chicken", type: "cyl", args: [0.28, 0.28, 2.2, 24], color: "#c77d32", rough: 0.9, pos: [0, -0.35, 0], rot: [0, 0, PI / 2] },
    { name: "Purple cabbage", type: "cyl", args: [0.2, 0.2, 2.2, 24], color: "#7b2cbf", pos: [0, -0.35, 0.35], rot: [0, 0, PI / 2] },
    { name: "Garlic mayo", type: "cyl", args: [0.12, 0.12, 2.3, 16], color: "#fffdf0", gloss: true, pos: [0, -0.15, 0.15], rot: [0, 0, PI / 2] },
    { name: "Roll it up!", type: "cyl", args: [0.62, 0.62, 2.0, 48, 1, true], color: "#e9c46a", pos: [0, -0.3, 0.15], rot: [0, 0, PI / 2], double: true },
  ],
  Sides: [
    { name: "Paper tray", type: "box", args: [1.6, 0.9, 1.1], color: "#d62828", gloss: true, pos: [0, -0.7, 0] },
    { name: "Crispy fries", type: "sticks", count: 15, color: "#f6c445", pos: [0, -0.3, 0] },
    { name: "Cheese drizzle", type: "bits", count: 12, spread: 0.55, size: 0.11, shape: "sphere", color: "#ffb703", gloss: true, pos: [0, 0.75, 0] },
    { name: "Jalapeños", type: "bits", count: 6, spread: 0.45, size: 0.09, shape: "disc", color: "#40916c", gloss: true, pos: [0, 0.95, 0], offset: 0.8 },
  ],
  Drinks: [
    { name: "Chilled glass", type: "cyl", args: [0.75, 0.6, 2.2, 48], color: "#ffffff", glass: true, pos: [0, 0, 0] },
    { name: "Chocolate shake", type: "cyl", args: [0.7, 0.56, 1.7, 48], color: "#5c3317", gloss: true, grow: true, pos: [0, -1.05, 0] },
    { name: "Whipped cream", type: "swirl", color: "#fff8f0", pos: [0, 0.75, 0] },
    { name: "Cherry on top", type: "sphere", radius: 0.15, color: "#c1121f", gloss: true, pos: [0, 1.4, 0] },
    { name: "Striped straw", type: "cyl", args: [0.05, 0.05, 2.4, 16], color: "#ff6b6b", gloss: true, pos: [0.3, 0.9, 0], rot: [0, 0, -0.3] },
  ],
  default: [
    { name: "Serving plate", type: "cyl", args: [1.6, 1.3, 0.12, 48], color: "#f8f9fa", gloss: true, pos: [0, -0.5, 0] },
    { name: "Chef's special", type: "dome", radius: 1.0, color: "#e76f51", gloss: true, pos: [0, -0.44, 0] },
    { name: "Fresh garnish", type: "bits", count: 8, spread: 0.6, size: 0.08, shape: "sphere", dome: 1.0, color: "#2d6a4f", pos: [0, -0.44, 0] },
  ],
};

export function getRecipe(category) {
  return recipes[category] || recipes.default;
}