// MAM · วาดหน้าไดอารี่ 6 สไตล์ และสไตล์ชีตของหน้า
import { esc, stripEmoji, ppSoft } from './util.js';

// ══ DIARY V2 BEGIN ═══════════════════════════════════════════
// ★ [2.62.0] ไดอารี่ 6 สไตล์: กระจกฝ้า(เดิม) · โอนิกซ์ · บันทึกเสียง · รถไฟฟ้า · จันทร์คืนนี้ · ไดอารี่.exe — เลือกที่ปุ่ม "สไตล์"
// ★ [2.61.0] ไดอารี่ดิจิทัล — หน้าบันทึกในมือถือ · การ์ดกระจกฝ้า · ธีม 5 แบบ · เขียนสั้น 3-4 ย่อหน้า (ไม่มีอิโมจิ)
// สมุดพลิกหน้า + ปฏิทิน · ของแนบ: ตั๋ว ใบเสร็จ รูปภาพ · หน้าผนึกแตะเพื่อปลดล็อก
// เขียนทับ ppDiaryHTML / ppSecretPrompt('diary') / ppSecretRender('diary') ของเดิม (ประวัติการค้นหายังใช้ของเดิม)
// ══════════════════════════════════════════════════════════════
const PP_DV_PAPERS = ['กลางคืน', 'ม่วงหมอก', 'น้ำเงินลึก', 'ขาวสะอาด', 'เขียวป่า'];
const PP_DV_FONTS = [['Prompt', 'Prompt:wght@300;400;500']];
function ppDvHash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function ppDvRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function ppDvFont(cid) { return PP_DV_FONTS[ppDvHash(cid || '') % PP_DV_FONTS.length]; }
function ppDvLoadFont(f) {
 try {
  const id = 'pp-dv-font-' + f[0].replace(/\s/g, '');
  if (document.getElementById(id)) return;
  const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet';
  l.href = `https://fonts.googleapis.com/css2?family=${f[1]}&display=swap&subset=thai,latin`;
  document.head.append(l);
 } catch (e) { ppSoft(e, 'diary:1'); }
}
const ppDvNoEmoji = t => {
 let s = String(t == null ? '' : t);
 try { s = s.replace(/[\p{Extended_Pictographic}‍️⃣]/gu, ''); } catch (e) { ppSoft(e, 'diary:2'); }
 try { if (typeof stripEmoji === 'function') s = stripEmoji(s); } catch (e) { ppSoft(e, 'diary:3'); }
 return s;
};

// ── ของวาดมือ: ทุกชิ้นเป็นเส้น SVG ผ่านฟิลเตอร์เส้นสั่น (#dv-wob) ──
const PP_DV_STICKERS = {
 star: { c: '#e8a928', d: 'M50 9C54 22 58 31 62 38C73 39 85 40 93 41C84 49 75 55 68 61C71 71 74 82 78 92C68 86 59 80 50 74C41 80 31 86 22 92C26 82 29 71 32 61C24 55 14 48 7 40C17 39 29 38 38 38C43 28 47 18 50 9Z', fill: 1 },
 heart: { c: '#d9455f', d: 'M50 86C20 62 10 42 22 27C33 15 47 22 50 34C54 21 68 14 79 26C91 42 78 63 50 86Z', fill: 1, extra: '<path d="M27 33C30 28 36 27 40 30" />' },
 arrow: { c: '#3b6fb5', d: 'M10 64C30 42 55 38 84 44M68 27C74 33 80 38 85 44C79 50 72 55 66 60', fill: 0 },
 flower: { c: '#d9708a', d: '', fill: 0, raw: '<g>' + [0, 1, 2, 3, 4].map(i => `<path transform="rotate(${i * 72} 50 50)" d="M50 41C40 22 47 10 50 12C55 10 61 24 50 41Z"/>`).join('') + '<circle cx="50" cy="50" r="7" fill="#f2c14e" stroke="#c98a12"/></g>' },
 sparkle: { c: '#8a63c9', d: 'M50 8C52 34 60 44 92 50C60 56 52 66 50 92C48 66 40 56 8 50C40 44 48 34 50 8Z', fill: 1 },
 cloud: { c: '#5f95b8', d: 'M24 68C9 68 7 47 24 45C24 28 47 22 55 37C67 27 87 37 79 53C93 55 91 69 77 69Z', fill: 1 },
 moon: { c: '#c79a2b', d: 'M62 12C38 17 25 40 33 62C41 83 66 90 85 79C60 75 49 52 62 12Z', fill: 1 },
 leaf: { c: '#4f9a5b', d: 'M15 85C14 48 40 18 86 14C88 58 58 86 15 85ZM15 85C35 62 52 44 70 30', fill: 1 },
};
function ppDvSticker(name, rnd) {
 const s = PP_DV_STICKERS[name] || PP_DV_STICKERS.star;
 const rot = Math.round((rnd() - 0.5) * 24), size = 62 + Math.round(rnd() * 26), al = ['l', 'c', 'r'][Math.floor(rnd() * 3)];
 const body = s.raw || `<path d="${esc(s.d)}" ${s.fill ? `fill="${esc(s.c)}" fill-opacity=".22"` : 'fill="none"'}/>${s.extra || ''}`;
 return `<div class="dv-obj dv-st dv-al-${al}"><svg viewBox="0 0 100 100" width="${size}" height="${size}" style="transform:rotate(${rot}deg);color:${esc(s.c)}" fill="none" stroke="${esc(s.c)}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#dv-wob)" aria-hidden="true">${body}</svg></div>`;
}
const PP_DV_SQUIGGLE = '<svg class="dv-squig" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" filter="url(#dv-wob)" aria-hidden="true"><path d="M3 7C14 1 22 11 34 6C46 1 54 11 66 6C78 1 86 11 98 6C110 1 118 11 130 6C142 1 150 11 162 6C174 1 184 10 197 5"/></svg>';
function ppDvTape() { return ''; } // ไดอารี่ดิจิทัลไม่มีเทป
// รูปวาดมือสำหรับโพลารอยด์ที่ไม่มีรูปจริง
function ppDvSketch(kind) {
 const k = kind % 3;
 const sc = {
  0: '<circle cx="62" cy="26" r="11"/><path d="M62 8V12M62 40V44M44 26H48M76 26H80M49 13L52 16M72 36L75 39M75 13L72 16M52 36L49 39"/><path d="M6 78C24 52 40 58 56 70C70 56 84 54 100 70V92H6Z" fill="currentColor" fill-opacity=".1"/>',
  1: '<path d="M26 44H70L66 82H30Z" fill="currentColor" fill-opacity=".1"/><path d="M70 52C84 50 86 70 68 72"/><path d="M38 36C34 28 42 28 38 20M52 36C48 28 56 28 52 20"/><path d="M14 86H82"/>',
  2: '<path d="M52 88V52"/><path d="M52 56C30 56 22 34 36 24C42 10 64 10 68 24C82 28 76 52 52 56Z" fill="currentColor" fill-opacity=".1"/><path d="M12 88H92"/>',
 }[k];
 return `<svg viewBox="0 0 104 96" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#dv-wob)" aria-hidden="true">${sc}</svg>`;
}
// รอยบนกระดาษ
function ppDvEffect(kind, rnd) {
 const x = 10 + Math.round(rnd() * 58), y = 8 + Math.round(rnd() * 70), r = Math.round(rnd() * 360);
 const pos = `left:${x}%;top:${y}%;transform:rotate(${r}deg)`;
 if (kind === 'tear') return `<svg class="dv-fx dv-tear" style="${pos}" viewBox="0 0 80 80" width="74" height="74" filter="url(#dv-wob)" aria-hidden="true"><path d="M40 8C58 26 66 40 62 54C58 68 42 72 32 66C20 60 16 44 24 32C30 22 36 14 40 8Z" fill="#7a8fa6" fill-opacity=".16" stroke="#6d84a0" stroke-opacity=".5" stroke-width="2"/><path d="M33 40C34 34 38 30 42 28" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
 if (kind === 'coffee') return `<svg class="dv-fx dv-coffee" style="${pos}" viewBox="0 0 110 110" width="104" height="104" filter="url(#dv-wob)" aria-hidden="true"><path d="M55 12C80 10 98 30 96 56C94 82 74 100 50 97C26 94 11 74 14 50C17 28 34 13 55 12Z" fill="#8b5a2b" fill-opacity=".07" stroke="#7a4a1f" stroke-opacity=".42" stroke-width="5"/><path d="M52 21C74 20 88 36 86 56C84 76 68 90 50 88" fill="none" stroke="#6b3d14" stroke-opacity=".3" stroke-width="2"/><circle cx="96" cy="98" r="3.5" fill="#7a4a1f" fill-opacity=".35"/></svg>`;
 if (kind === 'ink') return `<svg class="dv-fx dv-ink" style="${pos}" viewBox="0 0 100 100" width="92" height="92" filter="url(#dv-wob)" aria-hidden="true"><path d="M48 18C62 14 78 26 80 42C84 54 74 70 58 74C44 80 24 72 20 56C14 42 28 24 48 18Z" fill="#1d2c5e" fill-opacity=".2"/><circle cx="74" cy="22" r="5" fill="#1d2c5e" fill-opacity=".32"/><circle cx="84" cy="34" r="2.6" fill="#1d2c5e" fill-opacity=".3"/><circle cx="20" cy="78" r="3.4" fill="#1d2c5e" fill-opacity=".25"/></svg>`;
 return '';
}
const PP_DV_MOOD_FX = [[/ร้องไห้|น้ำตา|เสียใจ|เศร้า|คิดถึง|เหงา|ใจสลาย/, 'tear'], [/กาแฟ|ง่วง|ดึก|เหนื่อย|นอนไม่หลับ|อดนอน/, 'coffee'], [/โกรธ|โมโห|หงุดหงิด|เครียด|รำคาญ|ฉุนเฉียว/, 'ink']];

function ppDvInk(raw) {
 return [['==', 'hl'], ['\\+\\+', 'pk'], ['~~', 'st'], ['__', 'ul'], ['\\^\\^', 'wv'], ['\\*\\*', 'big'], [',,', 'tiny'], ['\\|\\|', 'blk'], ['@@', 'circ']]
  .reduce((t, [m, c]) => t.replace(new RegExp(m + '(.+?)' + m, 'g'), `<span class="d-${c}">$1</span>`), esc(ppDvNoEmoji(raw)));
}
/** แปลงข้อความไดอารี่เป็น HTML ของหน้ากระดาษ — ctx: { seed, photos:[{key,url}] } */
function ppDvBody(text, ctx) {
 ctx = ctx || {};
 const rnd = ppDvRng(ctx.seed || 1);
 const fx = new Set();
 let sealed = false, objN = 0, polN = 0, mood = '', dur = 0;
 const kinds = { '##': 'title', '%%': 'stamp', '>>': 'margin', '!!': 'sticky', '--': 'ps', '[]': 'todo', '[x]': 'todo done', '**!': 'shout' };
 const photoPick = () => { const ph = ctx.photos || []; return ph.length ? ph[(ppDvHash(String(ctx.seed) + ':' + polN) + polN) % ph.length] : null; };
 const polaroid = cap => {
  const ph = photoPick(); polN++;
  const rot = Math.round((rnd() - 0.5) * 10);
  const img = ph ? `<div class="dv-pol-img" ${ph.key ? `data-media="${esc(ph.key)}"` : ''} style="${ph.url ? `background-image:url('${esc(ph.url)}')` : ''}"></div>` : `<div class="dv-pol-img dv-pol-sk">${ppDvSketch(ppDvHash(cap + polN))}</div>`;
  return `<figure class="dv-obj dv-pol dv-al-${esc(['l', 'r', 'c'][polN % 3])}" style="transform:rotate(${rot}deg)">${ppDvTape(rnd)}${img}<figcaption>${ppDvInk(cap)}</figcaption></figure>`;
 };
 const rec = line => {
  const secs = Math.max(3, Math.round(Array.from(line).length / 9)); dur += secs;
  const bars = Array.from({ length: 34 }, (_, i) => `<s style="--h:${Math.round(16 + (0.35 + 0.65 * rnd()) * (0.4 + 0.6 * Math.sin(i / 33 * Math.PI)) * 84)}%;--i:${i}"></s>`).join('');
  return `<div class="dv-rec" role="button" tabindex="0" aria-label="เล่นบันทึกเสียง"><span class="dv-play"><i></i></span><div class="dv-wv">${bars}</div><time>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</time></div>`;
 };
 const html = String(ppDvNoEmoji(text)).split('\n').map(line => {
  const l = line.trim();
  if (!l) return '';
  if (l === '~lock~' && !sealed) { sealed = true; return '<button class="d-seal dv-seal">หน้าที่ผนึกไว้ แตะเพื่อแกะ</button><div class="d-hidden">'; }
  const dm = l.match(/^\[\[\s*([a-z]+)\s*(.*?)\s*\]\]$/i);
  if (dm) {
   const k = dm[1].toLowerCase(), a = dm[2].split('|').map(v => v.trim());
   if (['tear', 'coffee', 'ink', 'fold'].includes(k)) { fx.add(k); return ''; }
   if (k === 'redo') return `<p class="dv-redo"><s>${ppDvInk(a[0] || '')}</s><em>${ppDvInk(a[1] || '')}</em></p>`;
   if (k === 'sticker') return ''; // ดิจิทัล: ไม่ใช้สติกเกอร์วาดมือ (รับคำสั่งเดิมได้แต่ไม่แสดง)
   if (objN >= 3) return '';
   objN++;
   if (k === 'photo') return polaroid(a[0] || '');
   if (k === 'ticket') {
    const rot = Math.round((rnd() - 0.5) * 8);
    return `<div class="dv-obj dv-ticket dv-al-${esc(['r', 'l', 'c'][objN % 3])}" style="transform:rotate(${rot}deg)">${ppDvTape(rnd)}<b>${ppDvInk(a[0] || 'ตั๋ว')}</b><span>${ppDvInk(a[1] || '')}</span><i>${ppDvInk(a[2] || '')}</i></div>`;
   }
   if (k === 'receipt') {
    const rot = Math.round((rnd() - 0.5) * 7);
    const rows = String(a[1] || '').split(/;|；/).map(r => r.trim()).filter(Boolean).slice(0, 7).map(r => { const [n, p] = r.split('='); return `<div><span>${ppDvInk(n)}</span><span>${ppDvInk(p || '')}</span></div>`; }).join('');
    return `<div class="dv-obj dv-receipt dv-al-${esc(['l', 'r', 'c'][objN % 3])}" style="transform:rotate(${rot}deg)">${ppDvTape(rnd)}<h6>${ppDvInk(a[0] || 'ใบเสร็จ')}</h6>${rows}</div>`;
   }
   return '';
  }
  if (l.startsWith('<> ')) { if (objN >= 3) return ''; objN++; return polaroid(l.slice(3)); }
  const mark = Object.keys(kinds).find(k => l.startsWith(k + ' '));
  if (mark) {
   const val = l.slice(mark.length + 1);
   if (kinds[mark] === 'stamp') { PP_DV_MOOD_FX.forEach(([re, f]) => { if (re.test(val)) fx.add(f); }); if (!mood) mood = val; }
   if (kinds[mark] === 'title') return `<h3 class="d-title dv-title">${ppDvInk(val)}</h3>`;
   const rot = ((rnd() - 0.5) * 1.2).toFixed(2);
   return `<p class="d-${kinds[mark]}" style="--r:${rot}deg">${ppDvInk(val)}</p>`;
  }
  const rot = ((rnd() - 0.5) * 0.7).toFixed(2), dy = ((rnd() - 0.5) * 2).toFixed(1);
  return (ctx.style === 2 ? rec(l) : '') + `<p class="dv-p" style="--r:${rot}deg;--dy:${dy}px">${ppDvInk(l)}</p>`;
 }).join('') + (sealed ? '</div>' : '');
 return { html, fx: [...fx], mood, dur };
}
const PP_DV_STYLES = [
 ['กระจกฝ้า (เดิม)', 'linear-gradient(160deg,#2d2150,#0e0d20)'],
 ['โอนิกซ์', 'linear-gradient(115deg,#0a0b0c,#2b261c 50%,#0a0b0c)'],
 ['บันทึกเสียง', 'linear-gradient(180deg,#eceff3 55%,#ff3b30 55% 63%,#eceff3 63%)'],
 ['รถไฟฟ้า', 'linear-gradient(90deg,#fff 38%,#f0a63c 38% 54%,#fff 54%)'],
 ['จันทร์คืนนี้', 'radial-gradient(circle at 50% 34%,#f3e7b8 0 13%,transparent 14%),linear-gradient(#141a4d,#080b22)'],
 ['ไดอารี่.exe', 'linear-gradient(#0a58d6 24%,#ece9d8 24% 82%,#62b83f 82%)'],
];
const PP_DV_SFONTS = { 1: [['Chonburi', 'Chonburi'], ['Taviraj', 'Taviraj:wght@300;400;500']], 2: [['IBM Plex Sans Thai', 'IBM+Plex+Sans+Thai:wght@200;400;600']], 3: [['Mitr', 'Mitr:wght@400;500'], ['Sarabun', 'Sarabun:wght@300;400;600']], 4: [['Pridi', 'Pridi:wght@200;300;400']], 5: [['Sarabun', 'Sarabun:wght@300;400;700']] };
const PP_DV_MOODS = [[/ร้องไห้|น้ำตา|เสียใจ|เศร้า|คิดถึง|เหงา|ใจสลาย|ท้อ/, 'sad', '#5b82d0'], [/โกรธ|โมโห|หงุดหงิด|เครียด|รำคาญ|ฉุนเฉียว/, 'mad', '#d8534c'], [/ง่วง|เหนื่อย|ดึก|อดนอน|นอนไม่หลับ|เพลีย/, 'zzz', '#8277d0'], [/สุข|ดีใจ|ใจเต้น|รัก|ยิ้ม|ตื่นเต้น|อบอุ่น|เขิน|หัวใจ/, 'happy', '#e8912d']];
function ppDvMood(t) { for (const [re, k, c] of PP_DV_MOODS) if (re.test(t)) return { k, c }; return { k: 'calm', c: '#2fa58a' }; }
// ดวงจันทร์จริงตามวันที่ (อายุจันทร์จากข้างขึ้นวันที่ 6 ม.ค. 2000)
function ppDvMoon(d) { const syn = 29.530588853, age = (((d.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % syn + syn) % syn, p = age / syn; return { p, ill: (1 - Math.cos(2 * Math.PI * p)) / 2 }; }
function ppDvMoonName(m) { return m.ill < 0.04 ? 'เดือนมืด' : m.ill > 0.96 ? 'วันเพ็ญ' : m.ill < 0.4 ? 'จันทร์เสี้ยว' : m.ill < 0.6 ? 'จันทร์ครึ่งดวง' : 'จันทร์ค่อนดวง'; }
function ppDvMoonSVG(p) {
 const r = 48, c = 50, waxing = p < 0.5, q = waxing ? p : 1 - p, rx = Math.abs(Math.cos(2 * Math.PI * q)) * r;
 const lit = `M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${rx.toFixed(2)} ${r} 0 0 ${q < 0.25 ? 0 : 1} ${c} ${c - r}Z`;
 const id = 'dvm' + Math.round(p * 10000);
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}"><path d="${lit}"/></clipPath></defs><circle cx="50" cy="50" r="48" fill="#1b2360" stroke="#f3e7b8" stroke-opacity=".22" stroke-width="1"/><g${waxing ? '' : ' transform="translate(100 0) scale(-1 1)"'}><path d="${lit}" fill="#f3e7b8"/><g clip-path="url(#${id})"><circle cx="62" cy="38" r="7" fill="#b8aa78" opacity=".5"/><circle cx="58" cy="64" r="10" fill="#b8aa78" opacity=".4"/><circle cx="74" cy="56" r="4" fill="#b8aa78" opacity=".45"/></g></g></svg>`;
}
function ppDvSky(rnd) {
 let o = ''; for (let i = 0; i < 46; i++) o += `<circle cx="${(rnd() * 400).toFixed(1)}" cy="${(rnd() * 320).toFixed(1)}" r="${(0.5 + rnd() * 1.1).toFixed(2)}" opacity="${(0.25 + rnd() * 0.6).toFixed(2)}"${i % 9 === 0 ? ` class="tw" style="animation-delay:${(rnd() * 4).toFixed(1)}s"` : ''}/>`;
 return `<svg class="dv-sky" viewBox="0 0 400 320" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${o}</svg>`;
}
function ppDvVeins(rnd) {
 let o = ''; for (let i = 0; i < 4; i++) { const c = () => (rnd() * 400).toFixed(0); o += `<path vector-effect="non-scaling-stroke" d="M${c()} -10C${c()} 180 ${c()} 330 ${c()} 720" fill="none" stroke="${i ? '#d9b36c' : '#fff'}" stroke-opacity="${i ? '.3' : '.07'}" stroke-width="${i ? (0.5 + rnd() * 0.7).toFixed(2) : 7}"/>`; }
 return `<svg class="dv-vein" viewBox="0 0 400 700" preserveAspectRatio="none" aria-hidden="true">${o}</svg>`;
}
function ppDvPageHTML(page, ctx) {
 ctx = ctx || {};
 const seed = page.seed || (page.seed = (ppDvHash(String(page.ts)) || 1));
 const paper = Math.max(0, Math.min(PP_DV_PAPERS.length - 1, page.paper || 0));
 const style = Math.max(0, Math.min(PP_DV_STYLES.length - 1, ctx.style | 0));
 const body = ppDvBody(page.text, { seed, photos: ctx.photos, style });
 const d = new Date(page.ts), day = d.getDate();
 const wd = d.toLocaleDateString('th-TH', { weekday: 'long' });
 const full = d.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
 const tm = d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
 const monL = d.toLocaleDateString('th-TH', { month: 'long' }), yr = d.toLocaleDateString('th-TH', { year: 'numeric' });
 const nm = String(ctx.name || '').trim() || 'ไดอารี่';
 const mo = ppDvMood(body.mood || ''), moodTxt = String(body.mood || '').replace(/([=+~_^*,|@])\1/g, '').trim() || 'สงบ';
 const plain = body.html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
 let wc = 0; try { wc = [...new Intl.Segmenter('th', { granularity: 'word' }).segment(plain)].filter(x => x.isWordLike).length; } catch (e) { ppSoft(e, 'diary:4'); }
 if (!wc) wc = Math.round(plain.replace(/\s/g, '').length / 4);
 const meta = `<div class="dv-meta">${ctx.number ? `<span>บันทึกที่ ${esc(ctx.number)}</span>` : ''}<span>${wc} คำ</span><span>อ่าน ${Math.max(1, Math.round(wc / 150))} นาที</span><span class="dv-mchip">${esc(moodTxt)}</span></div>`;
 const rnd = ppDvRng(seed + 7), fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
 const open = `<article class="dv-page ${style ? 'dv-s' + style : 'dv-s0 dv-paper' + paper}" data-i="${ctx.index == null ? '' : esc(ctx.index)}" style="--dv-font:'${esc(ctx.font) || 'Prompt'}', 'Prompt', 'Sarabun', sans-serif;--mc:${esc(mo.c)}">`;
 const content = `<div class="dv-content">${body.html}</div>`;
 if (style === 1) return `${open}${ppDvVeins(rnd)}<header class="dv-head"><b class="dv-foil">${day}</b><div class="dv-onr"><span>${esc(wd)}</span><b>${esc(monL)} ${esc(yr)}</b></div><span class="dv-plate">${esc(moodTxt)}</span></header>${content}${meta}</article>`;
 if (style === 2) return `${open}<header class="dv-head"><div class="dv-vm-top"><i class="dv-recdot"></i><span>${esc(nm)} · บันทึกเสียง</span><time>${esc(tm)}</time></div><div class="dv-vm-clock"><b>${fmt(body.dur)}</b><small>${esc(full)} · ${esc(moodTxt)}</small></div></header>${content}${meta}</article>`;
 if (style === 3) return `${open}<header class="dv-head"><div class="dv-mt-badge"><b>${day}</b></div><div class="dv-mt-info"><div class="dv-led"><span>ปลายทาง</span><b>${esc(moodTxt)}</b></div><small>${esc(wd)} ${esc(full)} · ออกเดินทาง ${esc(tm)}</small></div></header>${content}${meta}</article>`;
 if (style === 4) { const mn = ppDvMoon(d); return `${open}${ppDvSky(rnd)}<header class="dv-head"><div class="dv-moon">${ppDvMoonSVG(mn.p)}</div><b class="dv-phase">${ppDvMoonName(mn)}</b><small>${mn.p < 0.5 ? 'ข้างขึ้น' : 'ข้างแรม'} · สว่าง ${Math.round(mn.ill * 100)}%</small><small>${esc(wd)} ${esc(full)} · ${esc(tm)}</small></header>${content}${meta}</article>`; }
 if (style === 5) return `${open}<div class="dv-win"><div class="dv-tb"><i class="dv-ic"></i><span>${esc(nm)} - ${esc(full)}.txt - ไดอารี่</span><em><u></u><u></u><u class="x">×</u></em></div><div class="dv-menu"><span>ไฟล์</span><span>แก้ไข</span><span>รูปแบบ</span><span>มุมมอง</span><span>ช่วยเหลือ</span></div>${content}${meta}</div></article>`;
 return `${open}
  <header class="dv-head"><div class="dv-dt"><small>${esc(wd)}</small><b>${esc(full)}</b></div><span class="dv-time">${esc(tm)}</span></header>
  ${content}
  <footer class="dv-foot"><span>บันทึกส่วนตัว</span><span>${ctx.number ? `หน้า ${ctx.number}` : ''}</span></footer>
 </article>`;
}
function ppDvCalendarHTML(pages, ym, curIdx) {
 const [Y, M] = ym; const first = new Date(Y, M, 1), days = new Date(Y, M + 1, 0).getDate();
 const has = {};
 pages.forEach((p, i) => { const d = new Date(p.ts); if (d.getFullYear() === Y && d.getMonth() === M && has[d.getDate()] == null) has[d.getDate()] = i; });
 const cells = []; for (let i = 0; i < first.getDay(); i++) cells.push('<span></span>');
 for (let n = 1; n <= days; n++) cells.push(has[n] != null ? `<button class="dv-cal-d on${has[n] === curIdx ? ' cur' : ''}" data-go="${esc(has[n])}">${n}</button>` : `<span class="dv-cal-d">${n}</span>`);
 const title = first.toLocaleDateString('th-TH', { month: 'long', year: 'numeric' });
 return `<div class="dv-cal"><div class="dv-cal-top"><button data-ym="-1" aria-label="เดือนก่อน">‹</button><b>${esc(title)}</b><button data-ym="1" aria-label="เดือนถัดไป">›</button></div>
  <div class="dv-cal-w">${['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(x => `<span>${x}</span>`).join('')}</div><div class="dv-cal-g">${cells.join('')}</div></div>`;
}
const PP_DV_FILTER = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="dv-wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></svg>';
const PP_DV_CSS = `
.dv-bar{display:flex;gap:8px;padding:10px 14px;align-items:center}.dv-bar select{flex:1;min-width:0}
.dv-tools{display:flex;gap:6px;padding:0 14px 8px;flex-wrap:wrap}.dv-tools button{border:0;border-radius:14px;padding:6px 12px;background:var(--pp-surf,#0001);color:inherit;font:inherit;font-size:12.5px;cursor:pointer;min-height:32px}
.dv-tools button.on{background:#8a63c9;color:#fff}.dv-papers{display:flex;gap:10px;padding:0 14px 10px;overflow-x:auto}
.dv-sw{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:2px solid #ffffff44;cursor:pointer;padding:0;box-shadow:3px 3px 6px #0005,-2px -2px 5px #ffffff10,inset 0 1px 0 #ffffff33}.dv-sw.on{border-color:#c9bfff;box-shadow:0 0 0 2px #8a63c9,0 0 12px #8a63c9aa}
.dv-sw.dv-paper0{background:linear-gradient(135deg,#2a2552,#0e0d20)}.dv-sw.dv-paper1{background:linear-gradient(135deg,#4a3a82,#221a3d)}.dv-sw.dv-paper2{background:linear-gradient(135deg,#2a5a9a,#0d1a2e)}.dv-sw.dv-paper3{background:linear-gradient(135deg,#ffffff,#d9d6f0)}.dv-sw.dv-paper4{background:linear-gradient(135deg,#2a6a55,#0f1f1a)}
.dv-stage{flex:1;overflow-y:auto;padding:4px 12px 14px}
.dv-nav{display:flex;align-items:center;justify-content:center;gap:16px;padding:6px 14px 12px;font-size:13px}.dv-nav button{border:0;border-radius:50%;width:44px;height:44px;background:var(--pp-surf,#0001);color:inherit;font-size:19px;cursor:pointer;box-shadow:4px 4px 8px #0005,-3px -3px 6px #ffffff10,inset 0 1px 0 #ffffff26}.dv-nav button:active{box-shadow:inset 3px 3px 6px #0006,inset -2px -2px 5px #ffffff10}.dv-nav button:disabled{opacity:.3;cursor:default}
.dv-page{--fg:#e8e6f5;--mut:#a29ec9;--line:#ffffff1f;--acc:#a99cff;--card:#ffffff0f;--bg:linear-gradient(160deg,#1a1636,#0e0d20);position:relative;font-family:var(--dv-font);font-weight:300;color:var(--fg);background:var(--bg);border:1px solid #ffffff1c;border-radius:22px;padding:18px 18px 16px;margin:0 auto 16px;max-width:440px;box-shadow:0 12px 28px #0006,inset 0 1px 0 #ffffff26;overflow:hidden;overflow-wrap:anywhere;font-size:15.5px;animation:dv-in .4s ease both}
@keyframes dv-in{from{opacity:0;transform:translateY(10px)}}
.dv-page:before{content:'';position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 35%,transparent),transparent 70%);pointer-events:none}
.dv-paper1{--acc:#cfb2ff;--bg:linear-gradient(160deg,#2d2150,#1d1538)}
.dv-paper2{--acc:#86b8ff;--bg:linear-gradient(160deg,#122a48,#0b1628)}
.dv-paper3{--fg:#1d1b2e;--mut:#6a6788;--line:#1d1b2e1a;--acc:#6a4cff;--card:#1d1b2e08;--bg:linear-gradient(160deg,#ffffff,#eeecfa);border-color:#1d1b2e1a;box-shadow:0 10px 24px #0003,inset 0 1px 0 #fff}
.dv-paper4{--acc:#80dcb4;--bg:linear-gradient(160deg,#143128,#0c1b16)}
.dv-head{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid var(--line)}
.dv-dt small{display:block;font-size:12.5px;letter-spacing:1.5px;color:var(--mut)}.dv-dt b{display:block;font-size:19px;font-weight:500;line-height:1.35}
.dv-time{flex:0 0 auto;padding:4px 12px;border-radius:20px;border:1px solid var(--line);background:var(--card);font-size:13px;color:var(--mut);letter-spacing:.5px}
.dv-content{position:relative;z-index:1}
.dv-p,.d-ps,.d-todo,.d-shout,.d-margin,.d-sticky,.d-stamp,.dv-redo{margin:0 0 14px;line-height:1.85}
.dv-title{margin:0 0 12px;font-size:22px;line-height:1.4;font-weight:500}
.dv-page .d-stamp{display:inline-flex;align-items:center;gap:8px;padding:3px 14px 3px 10px;border-radius:30px;border:1px solid color-mix(in srgb,var(--acc) 60%,transparent);color:var(--acc);font-size:13.5px;line-height:1.6;margin-bottom:14px;background:color-mix(in srgb,var(--acc) 10%,transparent)}
.dv-page .d-stamp:before{content:'';width:7px;height:7px;border-radius:50%;background:var(--acc);box-shadow:0 0 8px var(--acc)}
.dv-page .d-margin{margin-left:14px;padding:6px 12px;font-size:13px;line-height:1.6;color:var(--mut);border-left:2px solid var(--acc);background:var(--card);border-radius:0 12px 12px 0}
.dv-page .d-sticky{padding:12px 14px;border-radius:14px;background:var(--card);border:1px dashed color-mix(in srgb,var(--acc) 60%,transparent);filter:blur(5px);transition:.35s;cursor:pointer;line-height:1.7}.dv-page .d-sticky.open{filter:none}
.dv-page .d-todo:before{content:'';display:inline-block;width:17px;height:17px;border:1.5px solid var(--acc);border-radius:50%;margin-right:10px;vertical-align:-3px;box-sizing:border-box}
.dv-page .done{color:var(--mut);text-decoration:line-through 1px}.dv-page .done:before{background:var(--acc);box-shadow:0 0 8px var(--acc)}
.dv-page .d-ps{border-top:1px solid var(--line);padding-top:10px;font-size:13.5px;color:var(--mut)}
.dv-page .d-shout{font-size:22px;line-height:1.5;font-weight:500;color:var(--acc);text-align:center;padding:6px 0}
.dv-redo s{color:var(--mut);margin-right:10px;text-decoration:line-through 1px}.dv-redo em{font-style:normal;color:var(--acc)}
.dv-page .d-hl{background:linear-gradient(transparent 60%,color-mix(in srgb,var(--acc) 45%,transparent) 60% 92%,transparent 92%)}
.dv-page .d-pk{background:linear-gradient(transparent 60%,#ff8ec777 60% 92%,transparent 92%)}
.dv-page .d-st{text-decoration:line-through 1px;color:var(--mut)}.dv-page .d-ul{text-decoration:underline 1px;text-underline-offset:4px;text-decoration-color:var(--acc)}.dv-page .d-wv{text-decoration:underline wavy var(--acc);text-underline-offset:4px}
.dv-page .d-circ{display:inline-block;padding:0 9px;line-height:1.5;border:1px solid var(--acc);border-radius:50%;box-shadow:0 0 8px color-mix(in srgb,var(--acc) 40%,transparent)}.dv-page .d-big{font-size:19px;font-weight:500}.dv-page .d-tiny{font-size:11.5px;color:var(--mut)}
.dv-page .d-blk{background:var(--fg);color:transparent;cursor:pointer;transition:.35s;border-radius:4px;padding:0 3px}.dv-page .d-blk.open{background:var(--card);color:inherit}
.dv-seal{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:12px 16px;border:1px solid color-mix(in srgb,var(--acc) 55%,transparent);border-radius:16px;background:color-mix(in srgb,var(--acc) 12%,transparent);color:var(--fg);font-family:inherit;font-weight:300;font-size:14.5px;cursor:pointer;margin:0 0 14px;text-align:left;box-shadow:0 0 16px color-mix(in srgb,var(--acc) 25%,transparent),inset 0 1px 0 #ffffff26}
.dv-seal:before{content:'';flex:0 0 auto;width:18px;height:18px;border-radius:50%;border:2px solid var(--acc);box-shadow:0 0 8px var(--acc)}.dv-seal.open{opacity:.5}
.d-hidden{display:none}.dv-seal.open+.d-hidden{display:block;animation:dv-in .4s ease both}
.dv-obj{position:relative;display:block;margin:4px 0 16px;transform:none!important}
.dv-pol{width:74%;margin:4px auto 16px;padding:8px 8px 6px;border-radius:18px;background:var(--card);border:1px solid var(--line);box-shadow:0 8px 18px #0004}
.dv-pol-img{aspect-ratio:1/1;border-radius:12px;background:linear-gradient(160deg,color-mix(in srgb,var(--acc) 30%,#14122a),#14122a) center/cover no-repeat;overflow:hidden}.dv-paper3 .dv-pol-img{background:linear-gradient(160deg,#e4defc,#cfc6f5)}.dv-pol-sk{color:var(--fg);display:flex;align-items:center;justify-content:center;padding:8px}
.dv-pol figcaption{text-align:center;font-size:13px;line-height:1.6;color:var(--mut);padding:7px 4px 3px}
.dv-ticket{padding:12px 16px;border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 22%,transparent),var(--card));border:1px solid var(--line);box-shadow:inset 0 1px 0 #ffffff22}
.dv-ticket b{display:block;font-size:16.5px;font-weight:500;line-height:1.4;border-bottom:1px dashed var(--line);padding-bottom:6px;margin-bottom:6px}.dv-ticket span{display:block;font-size:14px;line-height:1.6;color:var(--mut)}.dv-ticket i{display:block;font-style:normal;font-size:12.5px;color:var(--acc);text-align:right;margin-top:2px}
.dv-receipt{padding:12px 16px;border-radius:16px;background:var(--card);border:1px solid var(--line);font-size:14px;line-height:1.7}
.dv-receipt h6{margin:0 0 6px;font-size:14px;font-weight:500;text-align:center;border-bottom:1px dotted var(--line);padding-bottom:6px;letter-spacing:.5px}.dv-receipt div{display:flex;justify-content:space-between;gap:8px;border-bottom:1px dotted var(--line)}.dv-receipt div:last-child{border:0}
.dv-foot{display:flex;justify-content:space-between;margin-top:6px;padding-top:10px;border-top:1px solid var(--line);font-size:12px;letter-spacing:1px;color:var(--mut)}
.dv-cal{background:var(--pp-surf,#fff2);border-radius:16px;padding:12px;margin:0 14px 10px}.dv-cal-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.dv-cal-top button{border:0;background:none;color:inherit;font-size:20px;cursor:pointer;padding:0 8px;min-height:36px}
.dv-cal-w,.dv-cal-g{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:3px;font-size:12px}.dv-cal-w{opacity:.55;margin-bottom:4px}
.dv-cal-d{padding:6px 0;border-radius:50%;opacity:.4;border:0;background:none;color:inherit;font:inherit}.dv-cal-d.on{opacity:1;background:#8a63c966;cursor:pointer}.dv-cal-d.cur{background:#8a63c9;color:#fff}
.dv-page:not(.dv-s0):before,.dv-page:not(.dv-s0) .d-stamp{display:none}
.dv-meta{display:none;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--mut)}
.dv-styles{display:flex;gap:10px;padding:0 14px 10px;overflow-x:auto}
.dv-chip{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:5px;width:72px;padding:0;border:0;background:none;color:inherit;font:inherit;font-size:11.5px;line-height:1.3;text-align:center;cursor:pointer}
.dv-chip i{display:block;width:58px;height:78px;border-radius:14px;border:2px solid #ffffff33;background:var(--c)}.dv-chip.on i{border-color:#c9bfff;box-shadow:0 0 0 2px #8a63c9,0 0 12px #8a63c9aa}.dv-chip.on{font-weight:500}
.dv-page.dv-s1{--fg:#e9e2d0;--mut:#a39a84;--line:#d9b36c30;--acc:#d9b36c;--card:#ffffff08;font-family:'Taviraj','Pridi','Prompt',serif;font-weight:300;font-size:16px;border:0;border-radius:5px;padding:30px 26px 22px;background:radial-gradient(120% 55% at 85% -8%,#ffffff17,transparent 55%),linear-gradient(115deg,#0a0b0c 0%,#17191c 36%,#0a0b0c 50%,#14161a 76%,#0a0b0c 100%);box-shadow:0 0 0 1px #000,0 0 0 3px #d9b36c26,0 20px 44px #000b}
.dv-s1:after{content:'';position:absolute;inset:8px;border:1px solid #d9b36c44;border-radius:3px;pointer-events:none}.dv-vein{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dv-s1 .dv-head{position:relative;display:grid;grid-template-columns:auto 1fr;column-gap:18px;border:0;padding:0;margin:0 0 20px}
.dv-s1 .dv-head:after{content:'';grid-column:1/-1;height:1px;margin-top:18px;background:linear-gradient(90deg,var(--acc),#d9b36c00)}
.dv-foil,.dv-s1 .dv-title{background:linear-gradient(115deg,#8a6a2f 0%,#f7e6a8 28%,#b98a35 50%,#fff2c4 72%,#8a6a2f 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.dv-foil{grid-row:1/3;align-self:center;font-family:'Chonburi','Taviraj',serif;font-size:92px;line-height:1.05;font-weight:400}
.dv-onr{align-self:end}.dv-onr span{display:block;font-size:14px;color:var(--mut);letter-spacing:.12em}.dv-onr b{display:block;font-size:20px;font-weight:400;margin-top:2px}
.dv-plate{grid-column:2;align-self:start;justify-self:start;margin-top:10px;padding:3px 16px;font-size:13px;color:var(--acc);border:1px solid var(--acc);box-shadow:inset 0 0 0 3px #0a0b0c,inset 0 0 0 4px #d9b36c66}
.dv-s1 .dv-content,.dv-s1 .dv-meta{position:relative;z-index:1}.dv-s1 .dv-p{line-height:2.05;margin-bottom:16px}
.dv-s1 .dv-p+.dv-p:before{content:'';display:block;width:5px;height:5px;margin:0 0 15px 2px;background:var(--acc);transform:rotate(45deg)}
.dv-s1 .dv-title{font-family:'Chonburi','Taviraj',serif;font-weight:400;font-size:21px;line-height:1.5;margin-bottom:16px}.dv-s1 .d-margin{border-left-color:var(--acc);border-radius:0;background:none;font-style:italic}
.dv-s1 .dv-meta{display:flex;margin-top:10px;padding-top:14px;border-top:1px solid var(--line);letter-spacing:.06em}.dv-s1 .dv-mchip{display:none}.dv-s1 .dv-meta span+span:before{content:'';display:inline-block;width:4px;height:4px;margin:0 10px 2px 0;background:var(--acc);transform:rotate(45deg)}
.dv-page.dv-s2{--fg:#16181d;--mut:#6d7480;--line:#16181d16;--acc:#ff3b30;--card:#16181d08;--bg:#eceff3;font-family:'IBM Plex Sans Thai','Prompt',sans-serif;font-weight:400;font-size:15px;border:0;border-radius:24px;padding:20px 20px 16px;box-shadow:0 12px 28px #0005}
.dv-s2 .dv-head{display:block;border:0;padding:0 0 6px;margin:0}.dv-vm-top{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mut)}.dv-vm-top time{margin-left:auto}
.dv-recdot{width:9px;height:9px;border-radius:50%;background:var(--acc);animation:dv-rec 1.6s steps(1) infinite}@keyframes dv-rec{50%{opacity:.2}}
.dv-vm-clock b{display:block;margin-top:14px;font-size:68px;font-weight:200;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.dv-vm-clock small{display:block;margin-top:6px;font-size:13px;color:var(--mut)}
.dv-s2 .dv-title{font-size:19px;font-weight:600;margin:16px 0 4px}.dv-rec{display:flex;align-items:center;gap:12px;margin:14px 0 8px;padding-top:14px;border-top:1px solid var(--line);cursor:pointer}
.dv-play{flex:0 0 auto;position:relative;width:34px;height:34px;border-radius:50%;background:var(--acc)}.dv-play i{position:absolute;left:13px;top:10px;border-left:12px solid #fff;border-top:7px solid transparent;border-bottom:7px solid transparent}
.dv-rec.playing .dv-play i{left:11px;top:11px;width:12px;height:12px;border:0;background:linear-gradient(90deg,#fff 0 36%,transparent 36% 64%,#fff 64%)}
.dv-wv{flex:1;min-width:0;display:flex;align-items:center;gap:2px;height:36px}.dv-wv s{flex:1;max-width:5px;height:var(--h);border-radius:3px;background:#c3c9d3}
.dv-rec.playing .dv-wv s{background:var(--acc);animation:dv-bar .9s ease-in-out infinite;animation-delay:calc(var(--i)*35ms)}@keyframes dv-bar{50%{transform:scaleY(.3)}}
.dv-rec time{flex:0 0 auto;font-size:12px;color:var(--mut);font-variant-numeric:tabular-nums}.dv-s2 .dv-p{margin:0 0 6px;line-height:1.8}.dv-s2 .dv-meta{display:flex;margin-top:12px}
.dv-page.dv-s3{--fg:#1c2230;--mut:#6b7385;--line:#1c223018;--acc:var(--mc);--card:#1c223008;--bg:#fff;font-family:'Sarabun','Prompt',sans-serif;font-weight:400;font-size:15.5px;border:0;border-radius:22px;padding:18px 18px 16px;box-shadow:0 12px 28px #0005}
.dv-s3 .dv-head{display:flex;gap:12px;border:0;padding:0 0 14px;margin:0 0 6px}.dv-mt-badge{flex:0 0 auto;width:62px;height:62px;border-radius:16px;background:var(--mc);color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Mitr',sans-serif}.dv-mt-badge b{font-size:32px;font-weight:500}
.dv-mt-info{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between}.dv-mt-info small{font-size:12px;color:var(--mut)}
.dv-led{display:flex;align-items:baseline;gap:10px;padding:7px 12px;border-radius:8px;background:#15171c;color:#ffb21a;font-family:'Mitr',sans-serif;text-shadow:0 0 8px #ffb21a88}.dv-led span{font-size:11.5px;opacity:.75}.dv-led b{font-size:17px;font-weight:400}
.dv-s3 .dv-content{position:relative;padding:0 0 22px 38px}.dv-s3 .dv-content:before{content:'';position:absolute;left:12px;top:14px;bottom:8px;width:8px;border-radius:4px;background:var(--mc)}
.dv-s3 .dv-content:after{content:'';position:absolute;left:6px;bottom:0;width:20px;height:20px;border-radius:6px;background:var(--mc)}
.dv-s3 .dv-p,.dv-s3 .dv-title{position:relative}.dv-s3 .dv-p:before,.dv-s3 .dv-title:before{content:'';position:absolute;left:-33px;top:.3em;box-sizing:border-box;width:22px;height:22px;border-radius:50%;background:#fff;border:5px solid var(--mc)}
.dv-s3 .dv-title{font-family:'Mitr',sans-serif;font-weight:400;font-size:21px;margin-bottom:20px}.dv-s3 .dv-meta{display:flex;margin-top:6px;padding-top:12px;border-top:2px dashed var(--line)}.dv-s3 .dv-mchip{color:var(--mc);font-weight:600}
.dv-page.dv-s4{--fg:#ece7d6;--mut:#9ca6dc;--line:#ffffff1c;--acc:#f3e7b8;--card:#ffffff0c;font-family:'Pridi','Prompt',serif;font-weight:300;font-size:16px;border:0;border-radius:28px;padding:26px 22px 20px;background:radial-gradient(90% 38% at 50% 0%,#2b3578 0%,#00000000 72%),linear-gradient(180deg,#141a4d 0%,#0c1032 55%,#080b22 100%);box-shadow:0 14px 34px #000a}
.dv-sky{position:absolute;left:0;top:0;width:100%;height:330px;pointer-events:none}.dv-sky circle{fill:#fff}.dv-sky .tw{animation:dv-tw 4s ease-in-out infinite}@keyframes dv-tw{50%{opacity:.15}}
.dv-s4 .dv-head{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;border:0;padding:0 0 18px;margin:0 0 8px}.dv-moon{width:124px;height:124px;filter:drop-shadow(0 0 22px #f3e7b855)}.dv-moon svg{width:100%;height:100%}
.dv-phase{margin-top:14px;font-size:22px;font-weight:300}.dv-s4 .dv-head small{font-size:12.5px;color:var(--mut);margin-top:3px}.dv-s4 .dv-content,.dv-s4 .dv-meta{position:relative;z-index:1}.dv-s4 .dv-p{line-height:2.1;margin-bottom:16px}
.dv-s4 .dv-p+.dv-p:before{content:'';display:block;width:9px;height:9px;margin:0 auto 16px;background:var(--acc);opacity:.7;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}
.dv-s4 .dv-title{text-align:center;font-weight:300;font-size:21px;line-height:1.5;margin-bottom:18px}.dv-s4 .dv-meta{display:flex;justify-content:center;margin-top:6px}.dv-s4 .dv-mchip{color:var(--acc)}
.dv-page.dv-s5{--fg:#111;--mut:#555;--line:#00000026;--acc:#0a58d6;--card:#0000000a;--bg:linear-gradient(#3a86ee 0,#a8d2ff 60%,#62b83f 60%,#3a8f28 100%);font-family:'Sarabun','Tahoma','Prompt',sans-serif;font-weight:400;font-size:15px;border:0;border-radius:16px;padding:16px 12px 18px;box-shadow:0 12px 28px #0005}
.dv-win{position:relative;z-index:1;border:3px solid #0a4fc8;border-top:0;border-radius:10px 10px 4px 4px;background:#ece9d8;box-shadow:0 10px 22px #0008;overflow:hidden}
.dv-tb{display:flex;align-items:center;gap:8px;height:34px;padding:0 5px 0 9px;color:#fff;font-weight:700;font-size:13.5px;text-shadow:1px 1px #0a2a7a;background:linear-gradient(#3d95ff 0,#0a5ad8 9%,#0a54cf 50%,#0845b8 92%,#063aa0 100%)}
.dv-tb span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dv-ic{flex:0 0 auto;width:16px;height:18px;border:1px solid #6a8fd8;border-radius:2px;background-color:#fff;background-image:repeating-linear-gradient(#fff 0 3px,#4a7bd0 3px 4px)}
.dv-tb em{display:flex;gap:3px;font-style:normal}.dv-tb u{position:relative;width:24px;height:24px;border:1px solid #fff;border-radius:4px;text-decoration:none;background:linear-gradient(135deg,#5b9bff,#1a5fe0)}
.dv-tb u:before{content:'';position:absolute;left:6px;bottom:5px;width:9px;height:3px;background:#fff}.dv-tb u+u:before{left:5px;top:5px;bottom:auto;width:11px;height:10px;background:none;border:2px solid #fff;border-top-width:3px}
.dv-tb u.x{background:linear-gradient(135deg,#f08a6a,#c8381a);display:flex;align-items:center;justify-content:center;font-size:17px;line-height:1}.dv-tb u.x:before{display:none}
.dv-menu{display:flex;gap:2px;padding:3px 4px;font-size:12.5px;color:#111;border-bottom:1px solid #aca899}.dv-menu span{padding:1px 7px}
.dv-s5 .dv-content{margin:6px 4px;padding:14px 16px 8px;background:#fff;border:1px solid #7f9db9;min-height:200px}.dv-s5 .dv-p{line-height:1.8;margin-bottom:12px}.dv-s5 .dv-title{font-weight:700;font-size:17px;margin-bottom:10px}
.dv-s5 .dv-meta{display:flex;gap:0;padding:3px 4px;background:#ece9d8;color:#111;font-size:12px}.dv-s5 .dv-meta span{padding:2px 10px;border-left:1px solid #aca899;box-shadow:inset 1px 0 #fff}.dv-s5 .dv-meta span:first-child{border-left:0;box-shadow:none}.dv-s5 .dv-mchip:before{content:'อารมณ์: '}
@media (prefers-reduced-motion:reduce){.dv-recdot,.dv-sky .tw,.dv-rec.playing .dv-wv s{animation:none!important}}
@media (prefers-reduced-motion:reduce){.dv-page,.d-hidden{animation:none!important}}
`;

export { PP_DV_CSS, PP_DV_FILTER, ppDvFont, ppDvLoadFont, PP_DV_STYLES, PP_DV_SFONTS, ppDvPageHTML, PP_DV_PAPERS, ppDvCalendarHTML, ppDvNoEmoji, ppDvBody };
