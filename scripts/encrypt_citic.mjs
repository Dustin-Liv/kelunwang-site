import { createCipheriv, pbkdf2Sync, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const source = new URL('../local/citic/posts.json', import.meta.url);
const output = new URL('../citic/blog.enc.json', import.meta.url);
const password = readFileSync(0, 'utf8').replace(/\r?\n$/, '');
if (!password) throw new Error('A password is required on standard input.');

const entries = JSON.parse(readFileSync(source, 'utf8'));
if (!Array.isArray(entries) || !entries.every((entry) =>
  entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
  typeof entry.title === 'string' && entry.title.trim() &&
  typeof entry.body === 'string' && entry.body.trim()
)) {
  throw new Error('Provide a JSON array of posts with date (YYYY-MM-DD), title, and body.');
}

const posts = entries.map(({ date, title, body }) => ({ date, title, body }));
posts.sort((a, b) => b.date.localeCompare(a.date));

const salt = randomBytes(16);
const iv = randomBytes(12);
const key = pbkdf2Sync(password, salt, 600_000, 32, 'sha256');
const cipher = createCipheriv('aes-256-gcm', key, iv);
const ciphertext = Buffer.concat([
  cipher.update(JSON.stringify(posts), 'utf8'), cipher.final(), cipher.getAuthTag(),
]);

writeFileSync(output, `${JSON.stringify({
  salt: salt.toString('base64'), iv: iv.toString('base64'), ciphertext: ciphertext.toString('base64'),
})}\n`);
console.log(`Encrypted ${posts.length} CITIC posts.`);
