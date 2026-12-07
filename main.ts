// Fastest Digit Counter — Node 22, zero dependencies.
//
// Contract: read /input/<id>.in (text, up to 64 MiB; largest hidden test
// ~7 MB), write ten lines "0 <count>" ... "9 <count>" to /output/<id>.out,
// LF after the last line, exact bytes. Only ASCII bytes 48-57 count;
// digits of other scripts are not counted.
//
// Speed: whole file read once as a Buffer; one pass with a 256-entry
// lookup table (non-digits fall into a dummy slot), no branches, no
// string work at all; single write.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const inName = readdirSync(inDir)[0];
const id = inName.slice(0, -3); // strip ".in"
const buf = readFileSync(inDir + '/' + inName);
const len = buf.length;

const lut = new Uint8Array(256).fill(10);
for (let d = 0; d < 10; d++) lut[48 + d] = d;
const cnt = new Uint32Array(11);

for (let i = 0; i < len; i++) cnt[lut[buf[i]]]++;

let out = '';
for (let d = 0; d < 10; d++) out += d + ' ' + cnt[d] + '\n';

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + id + '.out', out);
