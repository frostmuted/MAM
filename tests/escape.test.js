// ตัวกรองข้อความก่อนแสดงบนจอ ต้องแปลงอักขระอันตรายจริง
const fs = require('fs'), path = require('path'), assert = require('assert'), load = require('./load');
const { esc } = load(['src/util.js']);
const amp = '&' + 'amp;', lt = '&' + 'lt;', gt = '&' + 'gt;', quot = '&' + 'quot;';
assert.strictEqual(esc('<img src=x onerror="a()">&'), `${lt}img src=x onerror=${quot}a()${quot}${gt}${amp}`);
assert.strictEqual(esc(null), ''); assert.strictEqual(esc(0), '0'); assert.strictEqual(esc('ไทย ปกติ'), 'ไทย ปกติ');
// ต้องมีตัวกรองตัวเดียวในโปรเจกต์ ไม่มีสำเนาที่อาจเพี้ยน
assert(!/^const esc\s*=/m.test(fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8')), 'esc ซ้ำใน index.js');
console.log('escape tests passed');
