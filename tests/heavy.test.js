// ทดสอบตรรกะ ppHeavy* โดยดึงบล็อกออกจาก index.js แล้วรันกับ mock
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const src = fs.readFileSync(process.argv[2] || require('path').join(__dirname, '..', 'index.js'), 'utf8');
const a = src.indexOf('const ppHeavy ='), b = src.indexOf('function getCfg()');
assert(a > 0 && b > a, 'block not found');
const block = src.slice(a, b);

function run({ legacy, stored, failWrite }) {
  const idb = Object.assign({}, stored || {});
  const lf = { createInstance: () => ({
    keys: async () => Object.keys(idb), getItem: async k => idb[k] ?? null,
    setItem: async (k, v) => { if (failWrite) throw new Error('quota'); idb[k] = JSON.parse(JSON.stringify(v)); },
    removeItem: async k => { delete idb[k]; } }) };
  const ext = { 'pocket-phone': { threads: legacy, other: 1 } };
  let saved = 0;
  const cx = { extensionSettings: ext, saveSettingsDebounced: () => saved++ };
  const sandbox = { window: { addEventListener() {} , SillyTavern: { libs: { localforage: lf } } }, document: { addEventListener() {} },
    console, ppSoft: () => {}, setTimeout, clearTimeout, SillyTavern: { libs: { localforage: lf } },
    ctx: () => cx, __ext: ext, __cx: cx };
  vm.createContext(sandbox);
  vm.runInContext(block + "\nfunction getCfg(){const c=__ext['pocket-phone'];ppHeavyAttach(c);return c;}\nfunction saveCfg(){ppHeavySchedule();__cx.saveSettingsDebounced();}\nthis.H=ppHeavy;this.init=ppHeavyInit;this.flush=ppHeavyFlush;this.getCfg=getCfg;", sandbox);
  return { sandbox, idb, ext, cx, saved: () => saved };
}
(async () => {
  // 1) migrate legacy → idb, settings.json no longer contains threads
  let t = run({ legacy: { a: [{ ts: 1, text: 'hi' }, { ts: 2, text: 'yo' }] } });
  await t.sandbox.init();
  assert(t.sandbox.H.enabled);
  assert.deepStrictEqual(Object.keys(t.idb), ['a']);
  const json = JSON.parse(JSON.stringify(t.ext));
  assert(!('threads' in json['pocket-phone']), 'threads leaked into settings');
  assert.strictEqual(json['pocket-phone'].other, 1);
  const cfg = t.sandbox.getCfg();
  assert.strictEqual(cfg.threads.a.length, 2);
  // 2) mutation + flush persists only changed room
  cfg.threads.a.push({ ts: 3, text: 'new' }); cfg.threads.b = [{ ts: 5, text: 'x' }];
  await t.sandbox.flush(false);
  assert.strictEqual(t.idb.a.length, 3); assert.strictEqual(t.idb.b.length, 1);
  // 3) delete room removes from idb
  delete cfg.threads.b; await t.sandbox.flush(false); assert(!('b' in t.idb));
  // 4) assignment through setter keeps non-enumerable
  cfg.threads = { z: [{ ts: 9, text: 'z' }] };
  assert(!('threads' in JSON.parse(JSON.stringify(t.ext))['pocket-phone']));
  await t.sandbox.flush(true); assert.deepStrictEqual(Object.keys(t.idb), ['z']);
  // 5) store newer than legacy wins; legacy newer wins
  t = run({ legacy: { a: [{ ts: 1, text: 'old' }] }, stored: { a: [{ ts: 7, text: 'newer' }], c: [{ ts: 1, text: 'c' }] } });
  await t.sandbox.init(); const c5 = t.sandbox.getCfg();
  assert.strictEqual(c5.threads.a[0].text, 'newer'); assert(c5.threads.c);
  // 6) write failure → falls back, data stays in settings.json
  t = run({ legacy: { a: [{ ts: 1, text: 'keep' }] }, failWrite: true });
  await t.sandbox.init();
  assert(!t.sandbox.H.enabled);
  const j6 = JSON.parse(JSON.stringify(t.ext))['pocket-phone'];
  assert.strictEqual(j6.threads.a[0].text, 'keep', 'data lost on failure!');
  console.log('heavy-store tests: 6/6 passed');
})().catch(e => { console.error('FAIL', e); process.exit(1); });
