import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The headline: crypto dies at 17, and the family's only request is that
// mourners stop refreshing the chart — an obituary written as a plea.
// One line, 90 characters, newspaper headline voice.
const ENTRY = `CRYPTO DEAD AT 17; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU PLEASE STOP CHECKING THE CHART`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY.trim(), 'utf8');
