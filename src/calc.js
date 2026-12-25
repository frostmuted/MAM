// MAM · แอพเครื่องคิดเลข (แยกจาก index.js ในรุ่น 2.69.0)
import { esc } from './util.js';

/* ══════════════════════════════════════════════════════════
 * [2.39.0] แอพเครื่องคิดเลข
 * ══════════════════════════════════════════════════════════ */
let ppCalc = { cur: '0', prev: null, op: null, reset: false, hist: [] };
function renderCalcApp() {
 const grid = document.getElementById('pp-calc-grid');
 if (!grid) return;
 const keys = [['AC', '±', '%', '÷'], ['7', '8', '9', '×'], ['4', '5', '6', '−'], ['1', '2', '3', '+'], ['0', '.', '=']];
 grid.innerHTML = keys.map(row => `<div class="pp-calc-row">${row.map(k => {
  const wide = k === '0';
  const isOp = ['÷', '×', '−', '+', '='].includes(k);
  const isFn = ['AC', '±', '%'].includes(k);
  return `<button class="pp-calc-key${isOp ? ' op' : ''}${isFn ? ' fn' : ''}${wide ? ' wide' : ''}" data-calc="${esc(k)}">${esc(k)}</button>`;
 }).join('')}</div>`).join('');
 ppCalcRenderDisplay();
}
function ppCalcRenderDisplay() {
 const d = document.getElementById('pp-calc-display');
 if (d) { d.textContent = ppCalc.cur; d.classList.toggle('shrink', ppCalc.cur.replace('-', '').length > 8); }
 const h = document.getElementById('pp-calc-hist');
 if (h) h.textContent = ppCalc.hist.length ? ppCalc.hist[ppCalc.hist.length - 1] : '';
}
function fmtCalcNum(n) { return Number.isFinite(n) ? (Math.abs(n) >= 1e12 ? n.toExponential(4) : String(n)) : '0'; }
function ppCalcOp(k, btn) {
 const c = ppCalc;
 if (btn) { btn.classList.add('press'); setTimeout(() => btn.classList.remove('press'), 150); }
 if (k === 'AC') { c.cur = '0'; c.prev = null; c.op = null; c.reset = false; }
 else if (k === '±') { c.cur = String(parseFloat(c.cur || '0') * -1); }
 else if (k === '%') { c.cur = String(parseFloat(c.cur || '0') / 100); }
 else if (['÷', '×', '−', '+'].includes(k)) {
  if (c.op && !c.reset) ppCalcEquals();
  c.prev = parseFloat(c.cur); c.op = k; c.reset = true;
 } else if (k === '=') { ppCalcEquals(); }
 else if (k === '.') { if (c.reset) { c.cur = '0.'; c.reset = false; } else if (!c.cur.includes('.')) c.cur += '.'; }
 else { if (c.reset || c.cur === '0') { c.cur = k; c.reset = false; } else if (c.cur.replace('-', '').replace('.', '').length < 12) c.cur += k; }
 ppCalcRenderDisplay();
}
function ppCalcEquals() {
 const c = ppCalc;
 if (c.op == null || c.prev == null) return;
 const b = parseFloat(c.cur);
 let r = c.prev;
 if (c.op === '+') r = c.prev + b; else if (c.op === '−') r = c.prev - b;
 else if (c.op === '×') r = c.prev * b; else if (c.op === '÷') r = b === 0 ? NaN : c.prev / b;
 r = Math.round(r * 1e9) / 1e9;
 c.hist.push(`${fmtCalcNum(c.prev)} ${c.op} ${fmtCalcNum(b)} = ${fmtCalcNum(r)}`);
 if (c.hist.length > 20) c.hist.shift();
 c.cur = isNaN(r) ? 'Error' : String(r);
 c.op = null; c.prev = null; c.reset = true;
}

export { renderCalcApp, ppCalcOp };
