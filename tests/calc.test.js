// เครื่องคิดเลขหลังแยกไฟล์ ต้องคิดเลขได้เหมือนเดิม
const assert = require('assert'), load = require('./load');
const els = { 'pp-calc-display': { textContent: '', classList: { toggle() {} } }, 'pp-calc-hist': { textContent: '' }, 'pp-calc-grid': { innerHTML: '' } };
const api = load(['src/util.js', 'src/calc.js'], { document: { getElementById: id => els[id] } });
const press = keys => keys.split(' ').forEach(k => api.ppCalcOp(k));
api.renderCalcApp();
assert((els['pp-calc-grid'].innerHTML.match(/data-calc=/g) || []).length === 19);
press('AC 1 2 + 3 × 2 =');
assert.strictEqual(els['pp-calc-display'].textContent, '30');
assert.strictEqual(els['pp-calc-hist'].textContent, '15 × 2 = 30');
press('AC 5 ÷ 0 =');
assert.strictEqual(els['pp-calc-display'].textContent, 'Error');
console.log('calc tests passed');
