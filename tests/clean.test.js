// ทดสอบ cleanReply — ดึงฟังก์ชันออกจาก index.js (ไม่ต้องมี SillyTavern)
const assert = require('assert'), load = require('./load');
const c = load(['src/util.js', 'src/clean-reply.js']).cleanReply;
assert.strictEqual(c('<think>ลับ</think>สวัสดี').trim(), 'สวัสดี');
assert.strictEqual(c('ก่อน <!-- log --> หลัง').replace(/\s+/g, ' ').trim(), 'ก่อน หลัง');
assert(!/AWAY/.test(c('[AWAY 30m] ไปก่อนนะ')));
assert.strictEqual(c(''), ''); assert.strictEqual(c(null), '');
console.log('cleanReply tests passed');
