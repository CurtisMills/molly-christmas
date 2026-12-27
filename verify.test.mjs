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

import progress from './public/progress.js';
import funding from './public/funding.js';
import {readFile} from 'node:fs/promises';

const vouchers=[{qty:1},{qty:1},{qty:3},{kind:'art-gift'}];
test('Only three balances migrate. Used pool games cannot expose the gift',()=>{
  const store=new Map([
    ['christmas-for-molly-26-v1','[1,0,2,0]'],
    ['molly-gift-reveals-v1','[true,true,true,true]']
  ]);
  globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  try {
    const warnings={hidden:true};
    const counts=progress.counts(vouchers,warnings);
    assert.deepEqual(counts,[1,0,2]);
    assert.deepEqual(progress.flags(vouchers,counts,warnings),[true,true,true,false]);
    assert.equal(progress.summary(vouchers,counts),'3 of 5 coupons left');
    progress.put(progress.flagsKey,[true,true,true,true],warnings);
    assert.equal(progress.flags(vouchers,counts,warnings)[3],true);
    progress.put(progress.flagsKey,[false,false,false,false],warnings);
    assert.deepEqual(progress.flags(vouchers,counts,warnings),[false,false,false,false]);
    assert.deepEqual(progress.counts(vouchers,warnings),counts);
    assert.match(progress.summary(vouchers,[0,0,0]),/Your gift is still here/);
    assert.ok(warnings.hidden);
    store.clear();
    assert.deepEqual(progress.counts(vouchers,warnings),[1,1,3]);
    assert.deepEqual(progress.flags(vouchers,[1,1,3],warnings),[false,false,false,false]);
  }finally{delete globalThis.localStorage}
});
test('Both logos load and the amount appears on the card',async()=>{
  const svg=funding.fundingCard();
  for(const file of ['molly-wild.svg','funky-dragon-labs.svg']){
    assert.ok(svg.includes(file));
    assert.match(await readFile('public/'+file,'utf8'),/<svg/);
  }
  assert.ok(funding.artAmount.startsWith('£'));
  assert.ok(svg.split(funding.artAmount).length>=4);
  assert.doesNotMatch(svg,/redeem|payment|pool game/i);
});
