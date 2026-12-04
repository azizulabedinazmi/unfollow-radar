const fs = require('fs');

const indexPath = process.argv[2];
const minifiedCodePath = process.argv[3];

const CODE_BLOCK_START = 'const instagramScript = "';
const CODE_BLOCK_END = '";//__END_OF_SCRIPT__';

const replaceRange = (s, start, end, substitute) => {
  return s.substring(0, start) + substitute + s.substring(end);
};

const indexData = fs.readFileSync(indexPath, { encoding: 'utf8', flag: 'r' });
let minifiedCode = fs.readFileSync(minifiedCodePath, { encoding: 'utf8', flag: 'r' });
const replaceStartIndex = indexData.indexOf(CODE_BLOCK_START) + CODE_BLOCK_START.length;
const replaceEndIndex = indexData.lastIndexOf(CODE_BLOCK_END);

// Fingerprint of the exact code the page will copy (shown on the page too, so you can compare).
const hash = require('crypto').createHash('sha256').update(minifiedCode, 'utf8').digest('hex');
console.log(`
Built script SHA-256: ${hash}
The page shows the same value under the code box.
`);

// Properly escape all special characters
minifiedCode = minifiedCode
  .replace(/\\/g, '\\\\')    // Escape backslashes first
  .replace(/"/g, '\\"')      // Escape quotes
  .replace(/\n/g, '\\n')     // Escape newlines
  .replace(/\r/g, '\\r')     // Escape carriage returns
  .replace(/\t/g, '\\t')     // Escape tabs
  .replace(/\f/g, '\\f');    // Escape form feeds

const parsedReadme = replaceRange(indexData, replaceStartIndex, replaceEndIndex, minifiedCode);
fs.writeFileSync(indexPath, parsedReadme);
// Ready-to-paste copy of the same code, committed with the repo, so running the
// tool never needs Node or npm: open this file, copy all, paste in the console.
const path = require('path');
fs.writeFileSync(
  path.join(path.dirname(indexPath), '..', 'unfollow-radar.console.js'),
  fs.readFileSync(minifiedCodePath, { encoding: 'utf8', flag: 'r' }),
);
