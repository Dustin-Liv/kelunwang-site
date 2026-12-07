import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../local/citic/', import.meta.url);
const output = new URL('../citic/blog.enc.json', import.meta.url);
const password = readFileSync(0, 'utf8').replace(/\r?\n$/, '');
if (!password) throw new Error('A password is required on standard input.');

const entries = JSON.parse(readFileSync(new URL('posts.json', source), 'utf8'));
const plan = JSON.parse(readFileSync(new URL('plan.json', source), 'utf8'));
if (!Array.isArray(entries) || !entries.every((entry) =>
  entry && isDate(entry.date) &&
  typeof entry.title === 'string' && entry.title.trim() &&
  typeof entry.body === 'string' && entry.body.trim()
)) {
  throw new Error('Provide a JSON array of posts with date (YYYY-MM-DD), title, and body.');
}

const posts = entries.map(({ date, title, body }) => ({ date, title, body }));
posts.sort((a, b) => b.date.localeCompare(a.date));

function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const isPercent = value => Number.isInteger(value) && value >= 0 && value <= 100;
const isEvent = entry => entry && isDate(entry.date) && entry.date.startsWith(`${plan.month}-`) &&
  typeof entry.title === 'string' && entry.title.trim() && typeof entry.detail === 'string' && entry.detail.trim();
const isTrack = track => Array.isArray(track) && track.length > 0 &&
  track.every(entry => isEvent(entry) && isPercent(entry.progress));

if (!plan || !isDate(`${plan.month}-01`) || !isDate(plan.asOf) || !isDate(plan.wrapUp) ||
  !isPercent(plan.timeElapsed) || !isTrack(plan.main) || !isTrack(plan.side) ||
  !Array.isArray(plan.milestones) || !plan.milestones.every(isEvent)) {
  throw new Error('Provide a valid monthly plan with milestone dates, task details, and progress percentages.');
}

const salt = randomBytes(16);
const iv = randomBytes(12);
const key = pbkdf2Sync(password, salt, 600_000, 32, 'sha256');
const cipher = createCipheriv('aes-256-gcm', key, iv);
const ciphertext = Buffer.concat([
  cipher.update(JSON.stringify({ plan, posts }), 'utf8'), cipher.final(), cipher.getAuthTag(),
]);

writeFileSync(output, `${JSON.stringify({
  salt: salt.toString('base64'), iv: iv.toString('base64'), ciphertext: ciphertext.toString('base64'),
})}\n`);
console.log(`Encrypted the CITIC dashboard and ${posts.length} posts.`);
