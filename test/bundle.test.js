'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('extension/manifest.json is valid MV3 (v7.1.54) and all referenced files exist', () => {
  const extDir = path.join(ROOT, 'extension');
  const manifest = JSON.parse(fs.readFileSync(path.join(extDir, 'manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.version, '7.1.54');
  assert.ok(fs.existsSync(path.join(extDir, manifest.background.service_worker)));
  assert.ok(fs.existsSync(path.join(extDir, manifest.side_panel.default_path)));
  for (const cs of manifest.content_scripts || []) {
    for (const jsFile of cs.js || []) {
      assert.ok(fs.existsSync(path.join(extDir, jsFile)), `Missing content script: ${jsFile}`);
    }
  }
  for (const [, iconRel] of Object.entries(manifest.icons || {})) {
    assert.ok(fs.existsSync(path.join(extDir, iconRel)), `Missing icon: ${iconRel}`);
  }
});

test('scraper/package.json and scraper/server.js exist and are valid', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'scraper', 'package.json'), 'utf8'));
  assert.ok(pkg.dependencies && pkg.dependencies.playwright);
  assert.ok(fs.existsSync(path.join(ROOT, 'scraper', 'server.js')));
  assert.ok(fs.existsSync(path.join(ROOT, 'START-HERE.bat')));
});
