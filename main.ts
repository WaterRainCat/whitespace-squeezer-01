const fs = require('fs');
const names = fs.readdirSync('/input');
let name = '';
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith('.in')) { name = names[i]; break; }
}
const buf = fs.readFileSync('/input/' + name);
// Transform in place: the write index never passes the read index (output
// is never longer than input), so no second buffer is allocated and the
// scan touches one cache footprint instead of two.
const out = buf;
const n = buf.length;
let i = 0;
let j = 0;
// Run-based scan: copy content runs in a tight inner loop with no per-byte
// state checks, skip blank runs in a tight inner loop, and only materialize
// a blank run as one space when content follows it on the same line (so
// leading/trailing runs and all-blank lines are deleted). LF is copied
// verbatim; every other byte (UTF-8, BOM, CR) is ordinary content.
let hasContent = false;
while (i < n) {
  const b = buf[i];
  if (b === 10) {
    out[j++] = 10;
    i++;
    hasContent = false;
  } else if (b === 32 || b === 9) {
    let c;
    do { i++; } while (i < n && ((c = buf[i]) === 32 || c === 9));
    if (hasContent && i < n && buf[i] !== 10) out[j++] = 32;
  } else {
    let c;
    do { out[j++] = buf[i++]; } while (i < n && (c = buf[i]) !== 32 && c !== 9 && c !== 10);
    hasContent = true;
  }
}
const outPath = '/output/' + name.slice(0, -3) + '.out';
try {
  fs.writeFileSync(outPath, out.subarray(0, j));
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
  fs.mkdirSync('/output', { recursive: true });
  fs.writeFileSync(outPath, out.subarray(0, j));
}
