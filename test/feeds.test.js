// Integration tests for the PHP JSON feeds and static assets.
// Run with: npm test   (starts MySQL on 3307 and a PHP server if they aren't running)
// Requires schema.sql loaded and genDB.php run at least once.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const PORT = 8123;
const BASE = `http://127.0.0.1:${PORT}`;
let php;
let startedDb = false;

const get = async (p) => {
  const res = await fetch(BASE + p);
  return { res, text: await res.text() };
};
const getJson = async (p) => {
  const { res, text } = await get(p);
  assert.equal(res.status, 200, `${p} returned ${res.status}`);
  assert.doesNotMatch(text, /Fatal error|Warning|Notice|Deprecated/, `${p} emitted PHP errors:\n${text}`);
  return JSON.parse(text);
};

before(async () => {
  const db = path.join(ROOT, 'scripts/db.sh');
  if (spawnSync(db, ['status']).stdout.toString().includes('not running')) {
    const r = spawnSync(db, ['start']);
    assert.equal(r.status, 0, 'could not start MySQL: ' + r.stderr);
    startedDb = true;
  }
  php = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', ROOT], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try { await fetch(BASE + '/index.html'); return; } catch { await new Promise(r => setTimeout(r, 100)); }
  }
  throw new Error('PHP server did not start');
});

after(() => {
  if (php) php.kill();
  if (startedDb) spawnSync(path.join(ROOT, 'scripts/db.sh'), ['stop']);
});

test('chart_plans.php returns the plans with matching array lengths', async () => {
  const d = await getJson('/chart_plans.php');
  assert.ok(d.names.length >= 1);
  assert.equal(d.ids.length, d.names.length);
  assert.equal(d.expecteds.length, d.names.length);
  assert.ok(d.names.includes('personal'));
});

test('monthly_plans_feed.php totals are consistent', async () => {
  const d = await getJson('/monthly_plans_feed.php');
  const n = d.names.length;
  assert.ok(n >= 1);
  for (const k of ['salesCounts', 'prices', 'totalRevenues']) assert.equal(d[k].length, n, k);
  d.salesCounts.forEach((c, i) => {
    assert.ok(c > 0, `${d.names[i]} has no sales; run genDB.php`);
    assert.ok(Math.abs(d.totalRevenues[i] - c * d.prices[i]) < 0.01, `revenue mismatch for ${d.names[i]}`);
  });
  const sum = d.totalRevenues.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(d.sumTotal - sum) < 0.01);
});

test('chart1_feed.php?plan=personal returns a daily revenue series', async () => {
  const d = await getJson('/chart1_feed.php?plan=personal');
  assert.ok(d.series.length > 0);
  assert.equal(d.series.length, d.dates.length);
  assert.equal(d.maxRevenue, Math.max(...d.series));
  assert.deepEqual([...d.dates].sort((a, b) => a - b), d.dates, 'dates should be ascending');
});

test('chart1_feed.php defaults to the personal plan when no plan is given', async () => {
  const [def, personal] = await Promise.all([getJson('/chart1_feed.php'), getJson('/chart1_feed.php?plan=personal')]);
  assert.deepEqual(def, personal);
});

test('chart1_feed.php?plan=all returns aligned series and dates', async () => {
  const d = await getJson('/chart1_feed.php?plan=all');
  assert.ok(d.series.length > 0);
  assert.equal(d.series.length, d.dates.length);
  assert.equal(d.maxRevenue, Math.max(...d.series));
});

test('index.html references only local images that exist', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const srcs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]);
  assert.ok(srcs.some(s => s.endsWith('zingchart_logo.png')));
  for (const s of srcs.filter(s => !/^https?:/.test(s))) {
    assert.ok(fs.existsSync(path.join(ROOT, s)), `missing image ${s}`);
  }
});

test('chart1_feed.php?plan=all has unique dates and sums to total revenue', async () => {
  const all = await getJson('/chart1_feed.php?plan=all');
  assert.equal(new Set(all.dates).size, all.dates.length, 'dates should be unique');
  const monthly = await getJson('/monthly_plans_feed.php');
  const sum = all.series.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - monthly.sumTotal) < 0.01, `series sums to ${sum}, expected ${monthly.sumTotal}`);
});

test('chart1_feed.php is not vulnerable to SQL injection via plan', async () => {
  for (const payload of ["x' OR '1'='1", "personal' --", "x' UNION SELECT 1,2,3 -- "]) {
    const { res, text } = await get('/chart1_feed.php?plan=' + encodeURIComponent(payload));
    assert.doesNotMatch(text, /Fatal error|SQL syntax/, 'error leaked for ' + payload);
    const d = JSON.parse(text);
    assert.equal(d.series.length, 0, 'payload returned rows: ' + payload);
  }
});
