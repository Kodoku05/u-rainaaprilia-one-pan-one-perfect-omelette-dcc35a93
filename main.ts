import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Miso-Butter Corn & Chilli Omelette | 1 serving | 10 min
20cm nonstick pan; 3 large eggs, 1 tbsp water, 1/8 tsp salt, 1/16 tsp pepper, 15g butter, 1 tsp white miso, 60g drained sweetcorn, 30g grated mozzarella, 1 tsp chilli crisp, 5g sliced spring onion.
1. Off heat: whisk eggs, water, salt and pepper 30 sec to blend.
2. Medium heat: foam butter 45-60 sec until pale gold; stir in miso 10 sec. Add corn; fry 2 min until golden.
3. Medium-low: pour in eggs; stir 20 sec, pulling edges in and tilting raw egg into gaps. Leave 45-60 sec until base sets, top glossy.
4. Low: add cheese to half; cover 30 sec until melted and egg softly set. Off heat: fold, slide onto plate in 10 sec; top with chilli crisp and onion.
Variations: A) Replace corn with 60g sliced mushrooms; fry 3 min on medium. B) Replace miso with 1 tsp tomato paste and corn with 60g roasted pepper.
Tips: 1) Water makes steam for lift. 2) Foaming butter gilds the base. 3) Fold while moist; residual heat finishes eggs gently.`;

try {
  const length = [...recipe].length;
  if (length < 1 || length > 1000 || !recipe.trim()) {
    throw new Error(`Recipe violates text gate: ${length} code points`);
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), recipe, 'utf8');
} catch (error) {
  // Keep filesystem and gate failures concise while preserving a failing exit status.
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write recipe: ${message}`);
  process.exitCode = 1;
}
