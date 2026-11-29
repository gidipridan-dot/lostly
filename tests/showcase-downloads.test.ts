import { it } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { showcaseSections } from '../src/lib/showcase';

it('provides a same-origin 1920×1080 PNG asset for each of the nine sections', () => {
  assert.equal(showcaseSections.length, 9);
  showcaseSections.forEach((section, index) => {
    const filename = `Lostly-${String(index + 1).padStart(2, '0')}-${section.id}-1920x1080.png`;
    const asset = JSON.parse(readFileSync(`src/assets/showcase/exports/${filename}.asset.json`, 'utf8'));
    assert.equal(asset.original_filename, filename);
    assert.equal(asset.content_type, 'image/png');
    assert.ok(asset.url.startsWith('/__l5e/assets-v1/'));
    assert.ok(asset.size > 0);
  });
});

it('provides one downloadable ZIP archive for all visuals', () => {
  const asset = JSON.parse(readFileSync('src/assets/showcase/exports/Lostly-Showcase-1920x1080.zip.asset.json', 'utf8'));
  assert.equal(asset.original_filename, 'Lostly-Showcase-1920x1080.zip');
  assert.ok(asset.url.startsWith('/__l5e/assets-v1/'));
  assert.ok(asset.size > 0);
});