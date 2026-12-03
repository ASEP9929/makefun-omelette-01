import { mkdirSync, writeFileSync } from "node:fs";

const entry = `One Pan, One Perfect Omelette

3 eggs, 1 tbsp butter, 1 tbsp milk, pinch salt, pinch black pepper. Filling: 30 g grated cheddar, 2 tbsp diced ham, 1 tbsp chopped chives. Extra: 1 tsp butter for the pan, toast to serve.

1. Whisk eggs, milk, salt and pepper 30 seconds until smooth.
2. Melt butter in a 20 cm pan over medium heat, 1 minute, until foaming.
3. Pour in the eggs; stir gently with a spatula 20 seconds, then leave it alone to set.
4. Scatter cheese and ham; cook 1 minute on medium-low until edges set and centre stays soft.
5. Fold in half, slide onto a warm plate, rest 30 seconds. Sprinkle chives.

Variations: (1) Mushroom & Swiss - swap ham for 3 sliced mushrooms sauteed 2 minutes. (2) Spicy tomato - add 2 tbsp diced tomato and a pinch of chilli flakes.

Tips: (1) Keep heat low so it turns golden, never brown. (2) Pull it off while the centre is still glossy - it sets as it rests. (3) Never over-whisk or overcook; both make rubber.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("---");
console.log("chars:", entry.length);
