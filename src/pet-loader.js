// MAM · โหลด pet-assets.js ตอนต้องใช้ครั้งแรก
// pet-assets.js ประกาศตัวแปรด้วย var จึงผูกกับ window เมื่อ <script> โหลดเสร็จ
import { ppSoft } from './util.js';

function ppCreatePetLoader(url, win, doc) {
 const waiters = new Map();   // ok -> fail (คำขอซ้ำของฟังก์ชันเดิมนับครั้งเดียว)
 let loading = false;
 const ready = () => !!win.PET_G2;
 function finish(script) {
  loading = false;
  const ok = ready();
  if (!ok) { script.remove(); console.error('[pocket-phone] โหลด pet-assets.js ไม่สำเร็จ: ' + url); }
  const list = [...waiters];
  waiters.clear();
  list.forEach(([done, fail]) => {
   try { if (ok) done(); else if (fail) fail(); } catch (e) { ppSoft(e, 'ppCreatePetLoader:waiter'); }
  });
 }
 function need(done, fail) {
  if (ready()) { done(); return; }
  waiters.set(done, fail);
  if (loading) return;
  loading = true;
  const s = doc.createElement('script');
  s.src = url;
  s.onload = s.onerror = () => finish(s);
  doc.head.appendChild(s);
 }
 return { ready, need };
}

export { ppCreatePetLoader };
