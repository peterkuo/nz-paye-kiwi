import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="NZ"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msNetAnnualVal"/);
  assert.match(html, /id="msNetPerPayVal"/);
  assert.match(html, /id="msTaxAccVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: 2026-27 ACC 1.75% ($156,641 cap / $2,741.22 max) & 3.5% default KiwiSaver', () => {
  assert.equal(BASE_DEFAULTS.kiwisaverRatePct, '3.5', 'Default KiwiSaver rate must be 3.5% from 1 April 2026');

  const atOldCap = calc.computeNzPayeKiwi({ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '152790.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(atOldCap.ok, true);
  assert.equal(atOldCap.accCapped, false, 'NZ$152,790 must NOT be capped in 2026-27');
  assert.equal(atOldCap.accLevyNzd, 267383, 'ACC at NZ$152,790 must be 1.75% = NZ$2,673.83 (not 2025-26 NZ$2,551.59)');

  const atNewCap = calc.computeNzPayeKiwi({ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '156641.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(atNewCap.ok, true);
  assert.equal(atNewCap.accLevyNzd, 274122, 'ACC at NZ$156,641 cap must be NZ$2,741.22');
  assert.equal(atNewCap.accCapped, false);

  const aboveNewCap = calc.computeNzPayeKiwi({ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '200000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(aboveNewCap.ok, true);
  assert.equal(aboveNewCap.accLevyNzd, 274122, 'ACC above NZ$156,641 must remain capped at NZ$2,741.22');
  assert.equal(aboveNewCap.accCapped, true);
  assert.equal(aboveNewCap.kiwisaverEmployeeNzd, 700000, 'Default 3.5% KiwiSaver on NZ$200k must be NZ$7,000.00');
  assert.equal(aboveNewCap.kiwisaverEmployerNzd, 700000, 'Compulsory 3.5% employer KiwiSaver match on NZ$200k must be NZ$7,000.00');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNzPayeKiwi AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNzPayeKiwi(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, negative/grouped/3-decimal NZD, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '5000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '78,100.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossAnnualSalaryNzd: '78100.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverRatePct: '2' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, kiwisaverRatePct: '5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, payFrequency: 'daily' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2026-03-31'],
    [{ ...BASE_DEFAULTS }, '2027-04-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNzPayeKiwi(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nz-paye-kiwi', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nz-paye-kiwi/');
  assert.equal(shell.getCleanShareUrl('nz-paye-kiwi', { protocol: 'https:', origin: 'https://example.test', pathname: '/nz-paye-kiwi/' }), 'https://example.test/nz-paye-kiwi/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, kiwisaverRatePct: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
});
