import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { checkLayout } from '../layout.mjs';
const read = name => readFileSync(new URL('../' + name, import.meta.url));

test('head limits and overlapping stock', () => {
  assert.equal(checkLayout(2, 58, 48).imageDots, 384);
  assert.equal(checkLayout(2, 58, 48).accepted, true);
  assert.equal(checkLayout(4, 118, 108).imageDots, 864);
  assert.equal(checkLayout(4, 118, 108).accepted, true);
  assert.equal(checkLayout(2, 54, 52).accepted, false);
  assert.equal(checkLayout(4, 54, 52).accepted, true);
});
test('invalid stock and raster rounding cannot silently pass', () => {
  for (const args of [[2, 29, 20],[4, 119, 80],[4, 50, 50.001],[2, 58, 48.01],[8, 50, 12],[2, Infinity, 0],[4, 50, NaN]])
    assert.equal(checkLayout(...args).accepted, false);
});
test('four independent public artwork hashes', () => {
  const assets = JSON.parse(read('assets.json'));
  assert.equal(Object.keys(assets).length, 4);
  for (const [name, asset] of Object.entries(assets)) {
    const data = read('assets/' + name);
    assert.equal(createHash('sha256').update(data).digest('hex'), asset.sha256);
    assert.equal(data.length, asset.bytes);
    assert.equal(new URL(asset.url).hostname, 'www.aidcgo.com');
  }
});
test('all physical gates start unrun and identify evidence', () => {
  const rows = read('checklist.csv').toString().trimEnd().split(/\r?\n/).slice(1).map(row => row.split(','));
  assert.deepEqual(rows.map(row => row[0]), ['MEDIA','SENSOR','ZPL','CPCL','TSPL','EPC','AMBIGUOUS','SWAP','ROAM','REPRINT']);
  assert.ok(rows.every(row => row.length === 6 && row[3] && row[4] === 'unrun' && row[5] === ''));
});
