// MAM · ฟังก์ชันพื้นฐานที่ใช้ร่วมกัน (ไม่พึ่งส่วนอื่น)
const esc = s => String(s == null ? '' : s)
 .replace(/&/g, '&' + 'amp;').replace(/</g, '&' + 'lt;').replace(/>/g, '&' + 'gt;').replace(/"/g, '&' + 'quot;');

function stripEmoji(t) {
 return String(t || '')
 .replace(/[\u{1F000}-\u{1FAFF}]/gu, '').replace(/[\u{2600}-\u{27BF}]/gu, '')
 .replace(/[\u{2B00}-\u{2BFF}]/gu, '').replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '')
 .replace(/[\u{2190}-\u{21FF}]/gu, '').replace(/[\uFE0F\u200D\u20E3]/gu, '')
 .replace(/[ \t]{2,}/g, ' ').trim();
}

// ★ [2.66.0] ข้อผิดพลาดที่โค้ดตั้งใจข้าม: นับไว้แนบรายงาน ไม่พ่นลงคอนโซล
const PP_SOFT = new Map();
function ppSoft(e, where) {
 const key = where + ' · ' + String(e?.message || e).slice(0, 120);
 if (PP_SOFT.has(key) || PP_SOFT.size < 60) PP_SOFT.set(key, (PP_SOFT.get(key) || 0) + 1);
}
const ppSoftReport = () => [...PP_SOFT].map(([k, n]) => `${n}x ${k}`).join('\n');

export { esc, stripEmoji, ppSoft, ppSoftReport };
