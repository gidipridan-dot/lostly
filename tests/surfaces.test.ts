import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { activeSurface, surfaces } from '../src/lib/surfaces';

describe('surface switch', () => {
  it('offers exactly the one-pager and the live demo, each with its own address', () => {
    assert.deepEqual(surfaces.map(surface => surface.id), ['onepager', 'demo']);
    assert.deepEqual(surfaces.map(surface => surface.href), ['/showcase', '/festival']);
  });
  it('marks the one-pager current anywhere inside the showcase', () => {
    assert.equal(activeSurface('/showcase'), 'onepager');
    assert.equal(activeSurface('/showcase/'), 'onepager');
  });
  it('marks the live demo current anywhere inside the festival journey', () => {
    assert.equal(activeSurface('/festival'), 'demo');
    assert.equal(activeSurface('/festival/lost'), 'demo');
    assert.equal(activeSurface('/festival/claim'), 'demo');
  });
  it('marks neither surface on the homepage or a legacy demo address', () => {
    assert.equal(activeSurface('/'), null);
    assert.equal(activeSurface('/demo'), null);
    assert.equal(activeSurface('/lost'), null);
  });
});
