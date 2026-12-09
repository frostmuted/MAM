// ทดสอบโมดูลไดอารี่ v2 (ดึงบล็อกออกจาก index.js)
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const src = fs.readFileSync(process.argv[2], 'utf8');
const blk = src.slice(src.indexOf('// ══ DIARY V2 BEGIN'), src.indexOf('// ══ DIARY V2 END'));
const sb = { esc: s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), document: {}, console };
vm.createContext(sb); vm.runInContext(blk + '\nthis.B=ppDvBody;this.P=ppDvPageHTML;this.C=ppDvCalendarHTML;this.N=ppDvNoEmoji;', sb);
assert.strictEqual(sb.N('สุข😀ใจ❤️'), 'สุขใจ');                               // ตัดอิโมจิ
let r = sb.B('วันนี้ 😀 ดี\n[[sticker heart]]\n[[tear]]\n%% คิดถึงมาก', { seed: 5 });
assert(!/😀/.test(r.html)); assert(!r.html.includes('dv-st')); assert(r.fx.includes('tear'));  // ดิจิทัลไม่แสดงสติกเกอร์ · ยังอ่านรอยอารมณ์ได้
r = sb.B('%% ง่วงมาก ร้องไห้', { seed: 5 }); assert(r.fx.includes('coffee') && r.fx.includes('tear')); // รอยตามอารมณ์
const many = Array.from({ length: 9 }, () => '[[ticket ก | ข | ค]]').join('\n');
assert.strictEqual((sb.B(many, { seed: 1 }).html.match(/dv-ticket/g) || []).length, 3);            // เพดาน 3 ชิ้น
assert(sb.B('[[redo ก | ข]]', { seed: 1 }).html.includes('dv-redo'));
assert(sb.B('<script>x</script>', { seed: 1 }).html.includes('&lt;script'));                // escape
assert(sb.B('[[receipt ร้าน | a=1; b=2]]', { seed: 1 }).html.includes('dv-receipt'));
const page = sb.P({ ts: 1765000000000, text: '## หัว\nข้อความ', paper: 9 }, { font: 'Mali', number: 1 });
assert(page.includes('dv-paper4'));                                                          // paper เกินช่วงถูกบีบ
for (let k = 0; k < 6; k++) { const h = sb.P({ ts: 1765000000000, text: '## หัว\n%% คิดถึง\nข้อความ' }, { style: k, name: 'ฟ้า', number: 3 }); assert(h.includes('dv-s' + k)); if (k) assert(h.includes('dv-meta') && h.includes('คิดถึง')); }  // 6 สไตล์ + มู้ด
assert(sb.P({ ts: 1765000000000, text: 'ก\nข' }, { style: 2 }).split('dv-rec"').length === 3);   // บันทึกเสียงต่อย่อหน้า
assert(/<path d="M50 2A48 48 0 0 1 50 98A/.test(sb.P({ ts: 1765000000000, text: 'ก' }, { style: 4 })));      // ดวงจันทร์วาดจริง
assert(sb.P({ ts: 1765000000000, text: 'ก' }, { style: 99 }).includes('dv-s5'));            // style เกินช่วงถูกบีบ
assert(sb.C([{ ts: 1765000000000 }], [2025, 11], 0).includes('data-go="0"'));
console.log('diary tests passed');
