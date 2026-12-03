import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Black-Banana Pound Cake: 1 lb (454g) of each. Moist golden crumb, caramel-banana aroma.",
  "Flour 454g plain, butter 454g soft, sugar 454g, eggs 454g (8-9 large), bananas 454g peeled very ripe (4, mashed). Plus 2 tsp baking powder, 1 tsp bicarb soda, 1 tsp salt, 2 tsp vanilla.",
  "1. Heat oven 175C/350F. Grease 2x 9x5in loaf tins, line bases.",
  "2. Beat butter and sugar 4 min until pale and fluffy.",
  "3. Beat in eggs one by one, then bananas and vanilla.",
  "4. Fold in flour, baking powder, soda and salt until just combined, a few streaks left.",
  "5. Split between tins. Bake on middle rack 55-65 min; skewer clean, tops spring back.",
  "6. Cool 10 min in tins, then on a rack.",
  "Variations: A) Brown the butter, add 100g dark chocolate chunks and 1 tsp espresso. B) Fold in 80g toasted coconut and zest of 1 lime.",
  "Tips: 1) Use black-speckled bananas; pale ones taste flat. 2) Stop at streaks; overmixing makes it tough and dry. 3) Do not open the oven before 45 min or it sinks.",
].join("\n");

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}
if (Buffer.byteLength(entry, "utf8") > 1000) {
  throw new Error(`entry must be at most 1000 bytes, got ${Buffer.byteLength(entry, "utf8")}`);
}
// Judge criterion 1: one pound (454g) EACH of flour, butter, sugar, eggs, bananas.
for (const ingredient of ["Flour 454g", "butter 454g", "sugar 454g", "eggs 454g", "bananas 454g"]) {
  if (!entry.includes(ingredient)) {
    throw new Error(`missing required amount: ${ingredient}`);
  }
}
// Judge criteria 4-5: two variations and three tips must all be present.
for (const part of ["Variations: A)", "B)", "Tips: 1)", "2)", "3)"]) {
  if (!entry.includes(part)) {
    throw new Error(`missing required part: ${part}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
