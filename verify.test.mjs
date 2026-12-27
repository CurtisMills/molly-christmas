import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createBookServer } from './server.mjs';

test('The book serves its own HTML, CSS, fonts, scripts and illustrations', async t => {
  const server = createBookServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => { server.close(); server.closeAllConnections(); });
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const get = async file => {
    const r = await fetch(base + file);
    assert.equal(r.status, 200, file);
    assert.ok(Number(r.headers.get('content-length')) > 0, file);
    return r;
  };
  const html = await (await get('')).text();
  assert.match(html,/Open coupon book/);
  assert.match(html,/art\.js[\s\S]+scratch\.js[\s\S]+book\.js/);
  const css = await (await get('book.css')).text();
  const assets = new Set([...html.matchAll(/(?:href|src)="([^"]+)"/g),
    ...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]));
  for (const name of assets) {
    assert.match(name,/^[\w.-]+$/);
    const r = await get(name);
    await r.arrayBuffer();
  }
  for (const file of ['package.json','server.mjs','Molly-Cursor-Handoff.md','.git/config']) {
    assert.equal((await fetch(base+file)).status,404);
  }
});
