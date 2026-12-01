import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Pack, One Seriously Upgraded Bowl — Smoky Miso-Butter Ramen.
// Writes the complete recipe to /output/entry.txt (gate: 1-1000 UTF-8 chars).
const recipe = `SMOKY MISO-BUTTER RAMEN (one pack).
Broth: 1 tsp miso, 1 tsp soy, 1/2 tsp sesame oil, 1 tsp chilli crisp, 1/2 tsp sugar, 1 tsp rice vinegar, 1 garlic clove, 1 tsp butter.
Protein: 2 rashers bacon, sliced. Veg: 60g mushrooms, 1 spring onion, sliced. Egg: 1 large. Toppings: 1 tsp sesame seeds.
1. Boil 500ml water, medium-high. Egg in 6.5 min, jammy yolk; ice water, peel, halve.
2. Same pan, high heat: fry bacon 2 min till crisp; add mushrooms, 2 min more.
3. Stir in all broth boosters; 30 sec till glossy.
4. Add noodle block + sachet; 2.5 min on medium, loosening with chopsticks. Pull a minute early.
5. Bowl: noodles, broth, then bacon, mushrooms, egg, spring onion, sesame.
Variations: (1) Bacon -> 80g tofu, fried golden, + lime. (2) Miso -> 1 tbsp peanut butter; spinach in last 30 sec.
Tips: (1) Season the water, not the noodles. (2) Undercook the noodles; they finish in the broth. (3) Acid last - it lifts richness without thinning.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
console.log(`wrote ${outPath}: ${recipe.length} chars`);
