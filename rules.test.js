import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULTS, matches, toRule } from './rules.js';

test('toRule normalizes what people paste', () => {
  assert.equal(toRule(' https://www.Zoom.us/j/123?pwd=x#success '), 'zoom.us/j/123');
  assert.equal(toRule('zoom.us/'), 'zoom.us');
  assert.equal(toRule('*.zoom.us/j/*'), 'zoom.us/j/');
});

test('toRule rejects input that would match too much or nothing', () => {
  for (const bad of ['', 'com', '*.com', 'www.com', 'chrome://extensions', 'about:blank', 'not a url']) {
    assert.equal(toRule(bad), null, bad);
  }
});

test('defaults match app hand-off pages only', () => {
  const hit = (url) => matches(url, DEFAULTS.rules);
  assert.ok(hit('https://app.notion.com/p/ws/Page-0123?__dm_a=1'));
  assert.ok(hit('https://app.notion.com/native/ws/0123'));
  assert.ok(hit('https://acme.zoom.us/j/123#success'));
  assert.ok(!hit('https://app.notion.com/login'));
  assert.ok(!hit('https://app.notion.com/install-integration?client_id=x'));
  assert.ok(!hit('https://notzoom.us/j/123'));
  assert.ok(!hit('https://evil.test/zoom.us/j/1'));
  assert.ok(!hit(''));
});

test('a bare domain matches every route and subdomain', () => {
  assert.ok(matches('https://us02web.zoom.us/wc/1', ['zoom.us']));
});
