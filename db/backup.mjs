// Weekly copy of the online database: npm run db:backup
//   full/     everything except accounts and logins, kept for 90 days (it holds customer requests)
//   content/  the same without customer requests and history, one per month, kept for 12 months
// A copy is kept only after it has been restored into an empty test database.
//
// Restore: create an empty D1 database, apply db/migrations, unzip a copy, then
//   npx wrangler d1 execute <database name> --remote --file <copy>.sql
// and create an account with `npm run admin:create` in ../energo-sys-admin.
import { spawnSync } from 'node:child_process';
import { appendFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const DATABASE = 'energo-sys';
const DAY = 86_400_000;
/** D1 refuses a longer SQL statement (100 KB). */
const MAX_STATEMENT = 100_000;
const PIECE = 80_000;
const PRIVATE = ['quote_requests', 'audit_log'];
const SKIPPED = ['users', 'sessions', 'd1_migrations'];

const here = fileURLToPath(new URL('.', import.meta.url));
const target = process.env.BACKUP_DIR ?? join(here, '../../energo-sys-backup');
const today = new Date().toISOString().slice(0, 10);

/** An empty database with the tables of this project. */
function emptyDatabase() {
  const db = new DatabaseSync(':memory:', { enableForeignKeyConstraints: false });
  for (const file of readdirSync(join(here, 'migrations')).sort()) db.exec(readFileSync(join(here, 'migrations', file), 'utf8'));
  return db;
}

function exportTables(tables, file) {
  const wrangler = join(here, '../node_modules/wrangler/bin/wrangler.js');
  const options = ['d1', 'export', DATABASE, '--remote', '--skip-confirmation', '--no-schema', '--output', file];
  // Runs in the backup folder, away from the configuration of the local database.
  const run = spawnSync(process.execPath, [wrangler, ...options, ...tables.flatMap((table) => ['--table', table])], {
    cwd: target, encoding: 'utf8', timeout: 5 * 60_000, windowsHide: true, env: { ...process.env, CI: '1' },
  });
  if (run.status !== 0) throw new Error(`Export failed: ${(run.stderr || run.stdout || String(run.error)).trim().slice(-600)}`);
  return splitPhotos(readFileSync(file, 'utf8'));
}

/** Photos are too long for one statement, so a copy adds them piece by piece. */
function splitPhotos(sql) {
  const db = emptyDatabase();
  db.exec(sql);
  const quote = (text) => `'${text.replaceAll("'", "''")}'`;
  const photos = db.prepare('SELECT media_id, name, mime_type, data FROM media_files').all().flatMap(({ media_id, name, mime_type, data }) => {
    const pieces = data.match(new RegExp(`.{1,${PIECE}}`, 'g')) ?? [''];
    return [
      `INSERT INTO media_files (media_id, name, mime_type, data) VALUES (${[media_id, name, mime_type, pieces[0]].map(quote).join(', ')});`,
      ...pieces.slice(1).map((piece) => `UPDATE media_files SET data = data || '${piece}' WHERE media_id = ${quote(media_id)} AND name = ${quote(name)};`),
    ];
  });
  db.close();
  const rest = sql.split('\n').filter((line) => !line.startsWith('INSERT INTO "media_files"'));
  return [...rest, ...photos, ''].join('\n');
}

/** Restores the copy and returns its row counts; throws when anything is missing or damaged. */
function restore(zipped, tables) {
  const db = emptyDatabase();
  try {
    const sql = gunzipSync(zipped).toString('utf8');
    db.exec(sql);
    const longest = Math.max(...sql.split('\n').map((line) => Buffer.byteLength(line)));
    if (longest > MAX_STATEMENT) log(`WARNING a statement of ${longest} bytes is too long for D1; that row must be restored by hand.`);
    const broken = db.prepare('PRAGMA foreign_key_check').all();
    if (broken.length) throw new Error(`The copy has ${broken.length} broken links between tables.`);
    const counts = Object.fromEntries(tables.map((table) => [table, db.prepare(`SELECT count(*) AS n FROM "${table}"`).get().n]));
    for (const table of ['pages', 'services', 'settings', 'media']) if (!counts[table]) throw new Error(`The copy has no ${table}.`);
    return counts;
  } finally {
    db.close();
  }
}

function save(folder, name, tables, temporary) {
  const zipped = gzipSync(exportTables(tables, join(temporary, `${folder}.sql`)));
  const counts = restore(zipped, tables);
  const file = join(target, folder, name);
  writeFileSync(`${file}.part`, zipped);
  renameSync(`${file}.part`, file);
  return `${folder}/${name} ${(zipped.length / 1e6).toFixed(2)} MB ${JSON.stringify(counts)}`;
}

/** Deletes only files this script named, and only after a new copy was saved. */
function removeOld(folder, pattern, days) {
  for (const name of readdirSync(join(target, folder))) {
    const file = join(target, folder, name);
    if (pattern.test(name) && Date.now() - statSync(file).mtimeMs > days * DAY) rmSync(file);
  }
}

function log(text) {
  appendFileSync(join(target, 'backup.log'), `${new Date().toISOString()} ${text}\n`);
}

for (const folder of ['full', 'content']) mkdirSync(join(target, folder), { recursive: true });
const temporary = mkdtempSync(join(tmpdir(), 'energo-sys-backup-'));
try {
  const db = emptyDatabase();
  const all = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all().map((row) => row.name).filter((name) => !SKIPPED.includes(name));
  db.close();
  const saved = [save('full', `energo-sys-${today}.sql.gz`, all, temporary)];
  removeOld('full', /^energo-sys-\d{4}-\d{2}-\d{2}\.sql\.gz$/, 90);
  const month = `energo-sys-content-${today.slice(0, 7)}.sql.gz`;
  if (!readdirSync(join(target, 'content')).includes(month)) {
    saved.push(save('content', month, all.filter((name) => !PRIVATE.includes(name)), temporary));
    removeOld('content', /^energo-sys-content-\d{4}-\d{2}\.sql\.gz$/, 366);
  }
  for (const line of saved) log(`OK ${line}`);
  console.log(saved.join('\n'));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  log(`FAILED ${message.replace(/\s+/g, ' ')}`);
  console.error(message);
  process.exitCode = 1;
  if (process.argv.includes('--notify')) {
    const text = 'Kopja rezerve e databazes Energo Sys deshtoi. Shikoni backup.log ne dosjen energo-sys-backup.';
    spawnSync('powershell.exe', ['-NoProfile', '-Command', `(New-Object -ComObject WScript.Shell).Popup('${text}', 0, 'Energo Sys', 48)`], { windowsHide: true });
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
