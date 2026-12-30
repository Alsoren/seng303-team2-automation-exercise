// Scans a Playwright HTML report, with its trace files, for two kinds of passwords. It never prints a password.
// 1. The shared team password. The tests do not use it, so this is a safety net. It needs TEAM2_TEST_PASSWORD
//    in .env. Without it this scan is reported as SKIPPED, not as OK. Finding the password is an error.
// 2. The throwaway passwords of the test accounts, found by their format (see THROWAWAY_PASSWORD in src/config.ts).
//    A trace contains them. This is a note, not an error: the tests delete these accounts and fail if they cannot.
import 'dotenv/config';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { inflateRawSync } from 'node:zlib';

const secret = process.env.TEAM2_TEST_PASSWORD;
const folder = process.argv[2] ?? 'playwright-report';

function stop(message) {
  console.error(message);
  process.exit(1);
}

if (!existsSync(join(folder, 'index.html'))) stop(`No report found in ${folder}. Run the tests first.`);

// The password can appear as plain text or encoded for a URL, a form, JSON or HTML.
const html = (secret ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');
const forms = !secret ? [] : [
  secret,
  encodeURIComponent(secret),
  new URLSearchParams({ p: secret }).toString().slice(2),
  JSON.stringify(secret).slice(1, -1),
  html,
];

const THROWAWAY = /T2-[0-9a-f]{8}-[0-9a-f]{4}/;

const found = [];
const throwaway = [];
let scanned = 0;
let reportData = 0;

function unzip(buf) {
  const end = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  if (end < 0) stop('Cannot read the zip data in the report.');
  const files = [];
  let p = buf.readUInt32LE(end + 16);
  for (let i = 0; i < buf.readUInt16LE(end + 10); i++) {
    const nameLength = buf.readUInt16LE(p + 28);
    const local = buf.readUInt32LE(p + 42);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + buf.readUInt32LE(p + 20));
    const name = buf.toString('utf8', p + 46, p + 46 + nameLength);
    files.push([name, buf.readUInt16LE(p + 10) === 8 ? inflateRawSync(data) : data]);
    p += 46 + nameLength + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return files;
}

function scan(name, buf) {
  scanned += 1;
  if (forms.some((form) => buf.includes(form))) found.push(name);
  if (THROWAWAY.test(buf.toString('latin1'))) throwaway.push(name);
  if (buf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 3, 4]))) {
    for (const [inner, data] of unzip(buf)) scan(`${name} > ${inner}`, data);
  }
  if (name.endsWith('index.html')) {
    // The report keeps its results as a zip file inside index.html.
    for (const match of buf.toString('utf8').matchAll(/data:application\/zip;base64,([A-Za-z0-9+/=]+)/g)) {
      reportData += 1;
      scan(`${name} > report data`, Buffer.from(match[1], 'base64'));
    }
  }
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else scan(path, readFileSync(path));
  }
}

walk(folder);
if (!reportData) stop('The results inside index.html could not be read, so the report was not checked.');
if (found.length) stop(`SHARED PASSWORD FOUND, do not share this report:\n${found.join('\n')}`);

console.log(`${scanned} items scanned in ${folder}`);
console.log(
  secret
    ? 'OK: shared password not found.'
    : 'SKIPPED: shared password not checked, because TEAM2_TEST_PASSWORD is not set on this computer.',
);
console.log(
  throwaway.length
    ? `NOTE: throwaway passwords of test accounts found in ${throwaway.length} items:\n  ${throwaway.join('\n  ')}`
    : 'OK: no throwaway passwords found.',
);
