'use strict';

// output_order / output_filter (lodash orderBy, uniqWith, isEqual and interpreter-core for the values).
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const Executor = require('../index.js').Executor;

const executor = new Executor({
  logger: { log: () => {} },
  checkExecutorParams: () => {},
  runtime: {},
  process: { id: 'P', name: 'P', exec: { id: 'fake_default' }, values: () => ({}) }
});

const rows = [
  { name: 'b', size: 2, kind: 'x' },
  { name: 'a', size: 2, kind: 'y' },
  { name: 'c', size: 1, kind: 'x' }
];

describe('output order and filter', () => {
  it('orders by several fields and directions', () => {
    const ordered = executor.applyOutputOrder(['size desc', 'name'], rows);
    assert.deepEqual(
      ordered.map(r => r.name),
      ['a', 'b', 'c']
    );
    assert.deepEqual(executor.applyOutputOrder([], rows), rows);
  });

  it('$or joins the matches without duplicates', async () => {
    const res = await executor.applyOuputFilter({ $or: [{ kind: 'x' }, { size: { $gt: 1 } }] }, rows);
    assert.deepEqual(
      res.map(r => r.name),
      ['b', 'c', 'a']
    );
  });

  it('$or compares rows by value: equal rows are returned once', async () => {
    const duplicated = [
      { name: 'a', tags: ['x', 'y'] },
      { name: 'a', tags: ['x', 'y'] },
      { name: 'b', tags: ['x'] }
    ];
    const res = await executor.applyOuputFilter({ $or: [{ name: 'a' }, { name: 'b' }] }, duplicated);
    assert.deepEqual(res, [
      { name: 'a', tags: ['x', 'y'] },
      { name: 'b', tags: ['x'] }
    ]);
  });

  it('$and applies every condition and values are interpreted', async () => {
    const res = await executor.applyOuputFilter({ $and: [{ kind: 'x' }, { size: { $lt: '@ROUND(1.6)' } }] }, rows);
    assert.deepEqual(
      res.map(r => r.name),
      ['c']
    );
  });
});
