import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Golden Kitchen Bloom — inspired-by J'adore, not Dior's formula. One 10 ml bottle.
Base: 2 drops vanilla oil, 2 drops cedarwood oil, 1 drop musk fragrance oil, 1 drop blackberry fragrance oil.
Heart: 3 drops jasmine oil, 2 drops rose oil, 1 drop each lily-of-the-valley, tuberose, freesia, orchid, plum and violet fragrance oils.
Top: 3 drops bergamot oil, 2 drops mandarin oil, 1 drop each pear, melon, magnolia and peach fragrance oils.
Carrier: 8 g perfumer's alcohol (or 8 g fractionated coconut oil for a roll-on).
Mix base oils into the alcohol first and swirl 30 seconds. Add heart oils and swirl again, then add top oils last and cap tightly. Rest in a dark cupboard 7 days, shaking gently daily; smell on paper, add 1 drop bergamot if dull, then rest 3 more days.
Patch-test one drop on your inner elbow, wait 24 hours, and stop if it itches or reddens.`;

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}
console.log(entry);
console.log(`\n[${entry.length} characters]`);
