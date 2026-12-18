import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../local/citic/', import.meta.url);
const output = new URL('../citic/blog.enc.json', import.meta.url);
const password = readFileSync(0, 'utf8').replace(/\r?\n$/, '');
if (!password) throw new Error('A password is required on standard input.');

const entries = JSON.parse(readFileSync(new URL('posts.json', source), 'utf8'));
const tracker = JSON.parse(readFileSync(new URL('tracker.json', source), 'utf8'));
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

const { period, month, statusWeights, events, tasks, comments, asOf } = tracker;
const monthPrefix = `${month?.year}-${String(month?.month).padStart(2, '0')}-`;
const inMonth = value => isDate(value) && value.startsWith(monthPrefix);
const hasText = value => typeof value === 'string' && value.trim().length > 0;
const validStamp = value => Number.isFinite(value) && Math.abs(value) <= 8.64e15;
const isTask = task => task && /^[a-zA-Z0-9_-]+$/.test(task.uid) &&
  typeof task.uid === 'string' && ['main', 'side'].includes(task.track) &&
  hasText(task.title) && task.title.length <= 60 &&
  inMonth(task.due) && ['red', 'amber', 'green'].includes(task.status) &&
  typeof task.note === 'string' && (task.noteTs === null || validStamp(task.noteTs));
const isComment = comment => comment && hasText(comment.text) && comment.text.length <= 1000 &&
  validStamp(comment.ts) && typeof comment.edited === 'boolean';

if (!isDate(`${monthPrefix}01`) || !inMonth(period?.start) || !inMonth(period?.end) ||
  (asOf !== undefined && !inMonth(asOf)) ||
  period.end <= period.start || statusWeights?.red !== 0 || statusWeights?.amber !== 70 || statusWeights?.green !== 100 ||
  !Array.isArray(tasks) || !tasks.every(isTask) || new Set(tasks.map(task => task.uid)).size !== tasks.length ||
  !Array.isArray(events) || !events.every(event =>
    event && inMonth(event.date) && hasText(event.label) && typeof event.key === 'boolean') ||
  !comments || typeof comments !== 'object' || Array.isArray(comments) ||
  !Object.entries(comments).every(([uid, entries]) =>
    tasks.some(task => task.uid === uid) && Array.isArray(entries) && entries.every(isComment))) {
  throw new Error('Provide a valid tracker snapshot with the period, tasks, milestones, and comments.');
}

const salt = randomBytes(16);
const iv = randomBytes(12);
const key = pbkdf2Sync(password, salt, 600_000, 32, 'sha256');
const cipher = createCipheriv('aes-256-gcm', key, iv);
const ciphertext = Buffer.concat([
  cipher.update(JSON.stringify({ tracker, posts }), 'utf8'), cipher.final(), cipher.getAuthTag(),
]);

writeFileSync(output, `${JSON.stringify({
  salt: salt.toString('base64'), iv: iv.toString('base64'), ciphertext: ciphertext.toString('base64'),
})}\n`);
console.log(`Encrypted the CITIC dashboard and ${posts.length} posts.`);
