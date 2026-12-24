import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { infoRateBps, spreadStats } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const st = spreadStats(data.langs);
fs.writeFileSync(path.join(root, 'results/results.csv'), ['lang,syll_per_s,bits_per_syll,bits_per_s', ...data.langs.map(l=>`${l.id},${l.rate},${l.bits_syl},${infoRateBps(l.rate,l.bits_syl).toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Human Speech 39 Bits/s Ceiling', '',
  `Across **7 languages**, syllable speed swings **${(data.langs[6].rate/data.langs[1].rate).toFixed(2)}×** (Mandarin 5.2 vs. Japanese 7.8 syll/s, CV=${(st.cvRate*100).toFixed(1)}%), yet effective information rate locks tightly at **${st.meanBps.toFixed(1)} bits/second** (CV=${(st.cvBps*100).toFixed(1)}%).`, '',
  '## What This Calculation Cannot Say',
  '- Individual speakers vary widely; the ~39 bits/s constant is a cross-language cognitive-bandwidth average.',
  '- Written scripts and redundancy (e.g., tonal vs. non-tonal) shift optimal decoding speeds.', ''
].join('\n'));
console.log('Wrote speech 39 bits/s results');
