import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Dior Sauvage at Home — DIY Eau de Parfum (30 ml, ~14%)

Materials: 25.5 ml perfumer's alcohol (96%), 4.2 ml fragrance concentrate, 0.3 ml distilled water. Concentrate, by drops (1 drop ≈ 0.05 ml): bergamot 28, lavender 16, Sichuan pepper 8, star anise 6, ambroxan 12, vanilla absolute 14.

Method: 1) Dissolve ambroxan and vanilla absolute in a clean amber glass bottle. 2) Add bergamot, lavender, Sichuan pepper and star anise; swirl 30 seconds. 3) Pour in the alcohol, cap tightly and shake gently. 4) Macerate in a cool, dark place for 4 weeks, shaking once a week. 5) Add the distilled water, chill 48 hours, filter through a coffee filter and bottle.

Safety: patch-test on your inner arm, wait 24 hours; never spray on broken skin. Keep alcohol away from flame and heat, and work with ventilation. Store upright, cool and dark; use within 12 months.

Wear: 2–3 sprays on pulse points. The pepper sparkle fades first, leaving lavender, ambroxan and vanilla for 6–8 hours.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
