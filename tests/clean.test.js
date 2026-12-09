// ทดสอบ cleanReply — ดึงฟังก์ชันออกจาก index.js (ไม่ต้องมี SillyTavern)
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const src = fs.readFileSync(process.argv[2], 'utf8');
const a = src.indexOf('const _THOUGHT_TAGS'), b = src.indexOf('\nfunction ', src.indexOf('function cleanReply') + 10);
const sb = { stripEmoji: s => s }; vm.createContext(sb);
vm.runInContext(src.slice(a, b) + '\nthis.cleanReply=cleanReply;', sb);
const c = sb.cleanReply;
assert.strictEqual(c('<think>ลับ</think>สวัสดี').trim(), 'สวัสดี');
assert.strictEqual(c('ก่อน <!-- log --> หลัง').replace(/\s+/g, ' ').trim(), 'ก่อน หลัง');
assert(!/AWAY/.test(c('[AWAY 30m] ไปก่อนนะ')));
assert.strictEqual(c(''), ''); assert.strictEqual(c(null), '');
console.log('cleanReply tests passed');
