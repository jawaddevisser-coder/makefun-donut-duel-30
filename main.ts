import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe (UTF-8 text, 1-1000 chars) to /output/entry.txt.
const recipe = `Donut Duel: 1 kg High-Protein Donuts
25 rings, ~8 g protein each — crisp outside, soft inside.

INGREDIENTS
1000 g high-protein flour, 11 g instant yeast, 90 g sugar, 18 g salt, 3 eggs (~150 g), 380 ml warm milk (38°C), 80 g soft butter, 60 g whey isolate.

METHOD
1. Mix flour, yeast, sugar, salt and whey. Add eggs and milk; knead 10 min until smooth.
2. Add butter; knead 8 min more until it passes the windowpane test (stretches thin, no tearing).
3. Rest 10 min so the strong gluten relaxes.
4. Proof 1: 60 min at 26°C, until doubled.
5. Shape 25 rings; proof 2: 30 min.
6. Fry at 175°C, 60-75 sec per side, until golden; drain on a wire rack.

TOPPINGS
Vanilla glaze: 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla, whisked silky.
Chocolate dip: 120 g dark chocolate + 1 tbsp butter, melted glossy.

TIPS
1. Hold oil at 175°C: cooler = greasy, hotter = raw middles.
2. Never over-proof, or rings deflate in the fryer.
3. Cool 5 min before glazing so it sets, not slides off.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
