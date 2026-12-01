import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { demoInventory, inventorySummary, showcaseIndex, showcaseSections } from '../src/lib/showcase';

describe('showcase data integrity', () => {
  it('identifies the organizer dashboard as proposed, not implemented', () => {
    assert.equal(showcaseSections.find(section => section.id === 'organizer')?.status, 'Proposed capability');
  });
  it('computes recovery insights from the fictional inventory rather than invented metrics', () => {
    assert.deepEqual(inventorySummary(demoInventory), { total: 8, claims: 2, reunited: 3, recoveryRate: 37.5 });
    assert.equal(inventorySummary([]).recoveryRate, 0);
  });
  it('resolves section links and safely handles unknown sections', () => {
    assert.equal(showcaseIndex('verification'), 5);
    assert.equal(showcaseIndex('unknown'), 0);
  });
  it('keeps the product showcase separate from the interactive festival demo', () => {
    assert.equal(showcaseSections.some(section => 'journey' in section), false);
  });
});