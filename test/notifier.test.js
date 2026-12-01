'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const Notifier = require('../index.js').Notifier;

function makeNotifier() {
  return new Notifier({
    notification: { id: 'console_default', config: { id: 'console_default', type: '@runnerty-notifier-console' } },
    checkNotifierParams: async () => {},
    runtime: { config: {} },
    logger: { log: () => {} }
  });
}

describe('notifier', () => {
  it('init gives each instance a unique id', async () => {
    const first = await makeNotifier().init();
    const second = await makeNotifier().init();
    assert.match(first.uId, /^console_default_[0-9a-f]{32}$/);
    assert.notEqual(first.uId, second.uId);
  });
});
