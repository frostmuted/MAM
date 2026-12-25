// MAM · ตารางข้อมูลคงที่ (ธีม ฟอนต์ ของในเกม รูปแบบต่าง ๆ)

const PP_VERSION = '2.69.0';
const MODULE_NAME = 'pocket-phone';
// ── พื้นหลัง ──
const WALLPAPERS = {
 aurora: 'radial-gradient(38% 26% at 22% 15%, rgba(94,92,230,.55), transparent 72%), radial-gradient(40% 26% at 84% 22%, rgba(255,159,10,.4), transparent 72%), radial-gradient(46% 32% at 50% 92%, rgba(52,199,89,.34), transparent 72%), radial-gradient(40% 28% at 88% 82%, rgba(191,90,242,.34), transparent 72%), linear-gradient(160deg,#0a0a12,#050506)',
 ocean: 'radial-gradient(50% 40% at 30% 18%, rgba(10,132,255,.5), transparent 70%), radial-gradient(52% 42% at 82% 82%, rgba(48,209,88,.3), transparent 72%), linear-gradient(160deg,#04121f,#010409)',
 sunset: 'radial-gradient(60% 45% at 50% 14%, rgba(255,159,10,.5), transparent 72%), radial-gradient(55% 40% at 18% 90%, rgba(255,55,95,.42), transparent 72%), radial-gradient(50% 40% at 92% 70%, rgba(191,90,242,.35), transparent 72%), linear-gradient(160deg,#1a0a12,#0a0406)',
 forest: 'radial-gradient(55% 45% at 25% 20%, rgba(52,199,89,.45), transparent 72%), radial-gradient(50% 40% at 85% 82%, rgba(10,132,255,.28), transparent 72%), linear-gradient(160deg,#08120a,#040604)',
 blush: 'radial-gradient(50% 38% at 26% 16%, rgba(255,100,130,.45), transparent 72%), radial-gradient(46% 36% at 80% 78%, rgba(255,214,224,.34), transparent 72%), linear-gradient(160deg,#1a0d12,#080406)',
 mono: 'radial-gradient(70% 55% at 50% 0%, #1e1e26, #050506 72%)',
 // ★ 2.21.0 วอลเปเปอร์ชุดใหม่ ไล่สีหลายชั้นซ้อนกันให้มีความลึก ไม่ใช่ไล่สีชั้นเดียว
 nebula: 'radial-gradient(44% 30% at 18% 12%, rgba(191,90,242,.58), transparent 70%), radial-gradient(38% 26% at 78% 8%, rgba(10,132,255,.5), transparent 72%), radial-gradient(52% 36% at 62% 88%, rgba(255,55,95,.38), transparent 74%), radial-gradient(30% 22% at 8% 74%, rgba(94,92,230,.42), transparent 70%), linear-gradient(155deg,#0d0818,#040209)',
 mint: 'radial-gradient(46% 32% at 26% 14%, rgba(48,209,88,.42), transparent 72%), radial-gradient(42% 30% at 82% 26%, rgba(100,210,255,.4), transparent 72%), radial-gradient(50% 34% at 54% 92%, rgba(10,132,255,.3), transparent 74%), linear-gradient(160deg,#04140f,#010806)',
 rose: 'radial-gradient(50% 34% at 30% 10%, rgba(255,105,150,.5), transparent 72%), radial-gradient(44% 30% at 84% 34%, rgba(255,159,180,.36), transparent 72%), radial-gradient(48% 34% at 46% 94%, rgba(191,90,242,.32), transparent 74%), linear-gradient(158deg,#190910,#080306)',
 ember: 'radial-gradient(48% 34% at 50% 8%, rgba(255,120,40,.52), transparent 72%), radial-gradient(42% 30% at 14% 62%, rgba(255,59,48,.4), transparent 72%), radial-gradient(46% 32% at 88% 86%, rgba(255,204,0,.26), transparent 74%), linear-gradient(160deg,#170805,#070202)',
 abyss: 'radial-gradient(56% 40% at 50% 6%, rgba(48,80,200,.44), transparent 74%), radial-gradient(46% 34% at 12% 82%, rgba(10,132,255,.3), transparent 74%), radial-gradient(40% 30% at 92% 60%, rgba(94,92,230,.28), transparent 72%), linear-gradient(165deg,#050a18,#010208)',
 sakura: 'radial-gradient(46% 32% at 22% 12%, rgba(255,183,213,.4), transparent 72%), radial-gradient(44% 30% at 80% 20%, rgba(191,90,242,.34), transparent 72%), radial-gradient(52% 36% at 50% 92%, rgba(255,105,150,.3), transparent 74%), linear-gradient(158deg,#150b14,#060309)',
 pine: 'radial-gradient(48% 34% at 24% 16%, rgba(52,199,89,.36), transparent 72%), radial-gradient(44% 30% at 84% 30%, rgba(20,140,90,.34), transparent 72%), radial-gradient(50% 36% at 50% 94%, rgba(10,90,70,.4), transparent 74%), linear-gradient(160deg,#04120c,#010704)',
 graphite: 'radial-gradient(52% 36% at 30% 12%, rgba(255,255,255,.14), transparent 72%), radial-gradient(44% 32% at 82% 76%, rgba(255,255,255,.09), transparent 74%), linear-gradient(160deg,#141416,#050506)',
 gold: 'radial-gradient(50% 34% at 46% 10%, rgba(255,204,0,.36), transparent 72%), radial-gradient(42% 30% at 12% 70%, rgba(255,159,10,.32), transparent 72%), radial-gradient(46% 32% at 90% 84%, rgba(180,120,20,.3), transparent 74%), linear-gradient(160deg,#141005,#070502)',
 ice: 'radial-gradient(50% 36% at 28% 10%, rgba(100,210,255,.44), transparent 72%), radial-gradient(46% 32% at 84% 28%, rgba(200,235,255,.26), transparent 72%), radial-gradient(52% 36% at 50% 92%, rgba(10,132,255,.28), transparent 74%), linear-gradient(160deg,#050f18,#01060b)',

};
const CHAT_BGS = {
 '': '',
 dusk: 'linear-gradient(180deg,#1a1030,#0a0616)',
 mint: 'linear-gradient(180deg,#0a1f18,#04100c)',
 rose: 'linear-gradient(180deg,#2a0f18,#12060a)',
 steel: 'linear-gradient(180deg,#12161c,#06080b)',
 sand: 'linear-gradient(180deg,#241d12,#100c06)',
 mesh: 'linear-gradient(135deg,#5e5ce6,#0a84ff,#30d158)', // [2.39.0] ไล่เฉดเคลื่อนไหวช้า ๆ (ดูจริงในห้องแชท)
};
const STORY_BGS = [
 'linear-gradient(160deg,#5e5ce6,#bf5af2)', 'linear-gradient(160deg,#ff375f,#ff9f0a)',
 'linear-gradient(160deg,#0a84ff,#30d158)', 'linear-gradient(160deg,#1c1c1e,#3a3a3c)',
 'linear-gradient(160deg,#ff6482,#ffd60a)', 'linear-gradient(160deg,#32ade6,#5e5ce6)',
];
const POST_BGS = STORY_BGS;
const HIST_LIMIT = 30;   // ค่าเดิม ใช้เป็นค่าสำรองเท่านั้น
const HIST_PAGE = 50;
const BOT_WALLET_DEFAULT = 30000;
const LS_MIRROR = 'pp_cfg_mirror';
// ★ 0.9.9 มี STICKER / POLL / LOCATION — ไม่มี REACT
// ★ 1.9.1 ตัวกรองสองชั้น
//   ชั้นแรก ลิสต์ชื่อคำสั่งที่รู้จัก ตัดทั้งบรรทัด
//   ชั้นสอง ตัดทุกบรรทัดที่ขึ้นต้นด้วย [ตัวพิมพ์ใหญ่] ไม่ว่าชื่ออะไร
//   ชั้นสองกันคำสั่งใหม่ที่ยังไม่ได้เติมลิสต์ ไม่ต้องมาไล่แก้ทุกครั้งที่เพิ่มของ
const PP_CMD_RX = /\[(NOTE|VOICE|NOTEREPLY|STICKER|POLL|LOCATION|UNSEND|NICKNAME|CALL_INTENT|CALL_PRE|CALL_OPEN|CALL_DECLINE|CALL_MISSED|PP_CALL|PP_MSG|PP_NEWCHAT|PP_PAY|PP_ASK|PP_EARN|PP_FOLLOW|PP_POST|PP_STORY|PP_STORYREPLY|PP_VOTE|PP_NEWS|PP_REPOST|PP_SHARE|LIKES|CLOUT|GHOST|SOURCE|REPOST)[^\]]*\][^\n]*/gi;
const PP_CMD_LINE_RX = /^[ \t]*\[[A-Z][A-Z0-9_]{1,28}(?::[^\]\n]*)?\][^\n]*$/gm;
// ── เวลา / ตัวเลข ──
const TH_DAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const TH_MONTHS_FULL = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const PP_GX_FX_WORDS = {
 confetti: ['ยินดีด้วย', 'แสดงความยินดี', 'ขอแสดงความยินดี', 'ยินดีกับ', 'เก่งมาก', 'สำเร็จแล้ว'],
 hearts: ['รักเธอ', 'รักนะ', 'รักมากๆ', 'รักมาก ๆ', 'คิดถึงนะ', 'คิดถึงมาก'],
 balloons: ['สุขสันต์วันเกิด', 'สุขสันต์วันเกิดนะ', 'แฮปปี้เบิร์ธเดย์', 'วันเกิดนะ'],
 fireworks: ['พลุ', 'สวัสดีปีใหม่', 'เคาท์ดาวน์', 'ปีใหม่นะ'],
 stars: ['ขอพร', 'ดาวตก', 'อธิษฐาน', 'ขอให้สมหวัง'],
};
const PP_CURRENCIES = ['฿', '₩', '$', '¥', '€', '£', 'G', 'pt'];
// Legacy-only cleanup. New action data is never written into chat messages.
const PP_MARK_RX = /<!--\s*Pocket Phone[\s\S]*?-->/g;
const PP_HIDDEN_RX = /<div\s+data-pp-log[\s\S]*?<\/div>/g;
const PP_GROUP_RX = [
 // ส่งข้อความให้ X: "..."
 { rx: /^(ส่งข้อความให้\s+.+?):\s*(.+)$/, head: 1, body: 2 },
 // ตอบข้อความของ X ใน Y
 { rx: /^(ตอบข้อความของ\s+.+?)\s*[:：]\s*(.+)$/, head: 1, body: 2 },
 // คอมเมนต์โพสต์ของ X ว่า "..."
 { rx: /^(คอมเมนต์โพสต์ของ\s+.+?)\s*ว่า\s*(.+)$/, head: 1, body: 2 },
 // กดถูกใจโพสต์ของ X ("...")
 { rx: /^(กดถูกใจโพสต์ของ\s+.+?)\s*\((.+)\)$/, head: 1, body: 2 },
 // โอนเงิน N ให้ X ...
 { rx: /^(โอนเงิน.+?ให้\s+[^\s]+)(.*)$/, head: 1, body: 2 },
 // ส่งสติกเกอร์ ... ให้ X
 { rx: /^(ส่งสติกเกอร์.*?ให้\s+.+)$/, head: 1, body: 0 },
];
const PERIOD_SYMPTOMS = ['ปวดท้อง', 'ปวดหลัง', 'ปวดหัว', 'เพลีย', 'สิว', 'ท้องอืด', 'อยากของหวาน', 'นอนไม่หลับ', 'คลื่นไส้', 'เจ็บหน้าอก'];
const PERIOD_MOODS = ['ปกติ', 'หงุดหงิด', 'เศร้า', 'อารมณ์ดี', 'ขี้ใจน้อย', 'เฉยชา'];
const PERIOD_FLOWS = ['น้อย', 'กลาง', 'มาก'];
const NOTE_TTL = 24 * 3600000;
const STORY_TTL = 24 * 3600000;
const GHOST_SURNAME = ['ฟ้า', 'มิ้น', 'บีม', 'ปอ', 'ตาล', 'กิ๊ฟ', 'นิว', 'เจ', 'ปลื้ม', 'หมิว', 'ต้น', 'ใบเฟิร์น', 'ข้าวปั้น', 'โฟม', 'เค้ก'];
const GHOST_TAIL = ['_xx', 'jaa', '.zz', '2547', 'ff', '_official', 'nn', '_th', '.mp4', 'zaa'];
const PP_HANDLE_RX = /@([A-Za-z0-9_.\-\u0E00-\u0E7F]{1,40})/g;
const PP_DRAMA_PROMPT_SAMPLE = `ALSO: this account has 1000 followers, so random strangers see this post too. Add 1-3 stranger comments — invent short Thai internet nicknames yourself. Format each on its own line EXACTLY: [GHOST]nickname|N "comment text". Strangers can be nosy, supportive, or start petty drama. Keep them SHORT.
FINALLY, on the very last line, judge how Thai social media receives this post, format EXACTLY: [CLOUT] good|0-3|short reason  (use good / mid / bad ; second number = drama heat 0=none 3=full flame war). Thai netizens are quick to find something to argue about, so do not default to "good".`;
function _ppTheme(id, name, sub, h, sat, mode) {
 const L = (l, a) => `hsl(${h} ${sat}% ${l}%${a != null ? ` / ${a}` : ''})`;
 if (mode === 'dark') return {
  id, name, sub, dark: 1,
  bg: `linear-gradient(178deg,${L(8)},${L(13)} 55%,${L(19)})`,
  ink: L(70), cl: L(88),
  surf: `hsl(${h} ${sat}% 100% / .12)`, soft: `hsl(${h} ${sat}% 100% / .06)`,
  sh: `inset 0 0 0 .5px hsl(${h} ${sat}% 100% / .16)`,
 };
 return {
  id, name, sub, dark: 0,
  bg: `linear-gradient(176deg,${L(97)},${L(93)} 48%,${L(87)})`,
  ink: L(42), cl: L(58),
  surf: 'rgba(255,255,255,.88)', soft: 'rgba(255,255,255,.55)',
  sh: `0 2px 8px ${L(60, .22)}`,
 };
}
// ธีมภาพ: ฉากวาดด้วยโค้ดล้วน + สีคู่ (a,b) ที่ใช้แต่งหน้าในแอพ
const _scene = (body, h = 34) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 200' preserveAspectRatio='none'>${body}</svg>`)}") center bottom / 100% ${h}% no-repeat`;
const _dot = (x, y, r, c) => `radial-gradient(circle at ${x}% ${y}%, ${c} 0 ${r}px, transparent ${r + 1}px)`;
const _stars = c => [[12,8,1.5],[78,6,1],[55,14,1],[90,22,1.5],[25,27,1],[68,34,1],[8,46,1],[94,52,1],[40,4,1]].map(s => _dot(...s, c));
const _art = (id, name, sub, dark, a, b, ink, cl, layers) => ({
 id, name, sub, dark, ink, cl, art: { a, b }, bg: layers.join(','),
 surf: dark ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.85)',
 soft: dark ? 'rgba(10,10,24,.34)' : 'rgba(255,255,255,.55)',
 sh: `0 6px 16px ${a}55`,
});
const PP_ART_THEMES = [
 _art('art-aurora', 'แสงเหนือ', 'ภูเขาใต้ม่านแสง', 1, '#0f9f8f', '#6b4fd8', '#cfeee8', '#eafffb', [
  ..._stars('#fff'),
  _scene("<path d='M0 200V120L70 60l55 55 70-90 80 100 55-50 70 70v55z' fill='#0b2233'/><path d='M0 200v-50l90-40 80 55 100-60 130 70v25z' fill='#061420'/>"),
  'radial-gradient(90% 34% at 20% 20%, rgba(46,230,190,.42), transparent 70%)',
  'radial-gradient(80% 30% at 85% 36%, rgba(140,90,255,.45), transparent 70%)',
  'linear-gradient(180deg,#050a1c,#0c2038 60%,#123349)']),
 _art('art-synth', 'ซินธ์เวฟ', 'พระอาทิตย์ยุค 80', 1, '#e0338f', '#7a3cf0', '#ffd3ee', '#fff0fa', [
  _scene("<path d='M0 40H400M0 62H400M0 92H400M0 132H400M0 184H400M200 40V200M160 40L60 200M240 40l100 160M120 40L-80 200M280 40l200 160' stroke='#ff4fc3' stroke-width='1.5' fill='none' opacity='.7'/>", 30),
  'repeating-linear-gradient(180deg, transparent 0 9px, rgba(32,8,62,.55) 9px 12px) center 62% / 46% 14% no-repeat',
  'radial-gradient(circle at 50% 66%, #ffd36b 0 12%, #ff5fa2 19%, transparent 19.5%)',
  ..._stars('#ffd3ee'),
  'linear-gradient(180deg,#120628,#2c0c52 52%,#6b1d68 70%,#14041f 70.2%)']),
 _art('art-ink', 'จันทร์หมึก', 'จันทร์แดงกับขุนเขา', 1, '#c23b3b', '#8a5a2b', '#ecdcc8', '#fff6e8', [
  _scene("<path d='M0 200v-70q50-10 85-70 30 60 75 75 45-20 70-45 50 70 100 55 40-5 70-35v90z' fill='#2a2630'/><path d='M0 200v-35q90-40 180 0t220-15v50z' fill='#141218'/>", 36),
  'radial-gradient(circle at 76% 17%, #e2574c 0 34px, rgba(226,87,76,.28) 36px, transparent 90px)',
  'linear-gradient(180deg,#17151c,#2b222a 55%,#4a3236)']),
 _art('art-deep', 'ใต้สมุทร', 'ลำแสงและฟองอากาศ', 1, '#0e8fc4', '#0b7a75', '#cdeeff', '#eefaff', [
  _dot(14,70,7,'rgba(255,255,255,.22)'), _dot(84,62,11,'rgba(255,255,255,.14)'), _dot(70,82,5,'rgba(255,255,255,.25)'), _dot(30,44,4,'rgba(255,255,255,.2)'), _dot(92,34,3,'rgba(255,255,255,.3)'),
  _scene("<path d='M0 200v-45q40-30 70 5 20-90 34 0 40-20 80 15 50-35 100-5 25-80 42-5 40-30 74-5v40z' fill='#04202c'/>", 24),
  'repeating-linear-gradient(104deg, transparent 0 44px, rgba(150,230,255,.09) 44px 78px)',
  'linear-gradient(180deg,#0d6f96,#084264 45%,#041a2e)']),
 _art('art-candy', 'ลูกกวาด', 'ฟองหวานสีพาสเทล', 0, '#e0528a', '#8a63d8', '#7a2e55', '#a12f68', [
  _dot(10,12,26,'#ffd1e3'), _dot(92,20,40,'#d9ccff'), _dot(6,58,34,'#c6f0e4'), _dot(88,72,22,'#ffe6a8'), _dot(48,92,58,'#ffc4da'),
  'radial-gradient(rgba(224,82,138,.22) 2px, transparent 3px) 0 0 / 24px 24px',
  'linear-gradient(170deg,#fff5f9,#ffe9f3 50%,#efe8ff)']),
 _art('art-note', 'สมุดบันทึก', 'กระดาษเส้นติดเทป', 0, '#b9642c', '#4f7a5a', '#5a4534', '#3f2d20', [
  'linear-gradient(-8deg, transparent 46%, rgba(240,180,90,.55) 46% 54%, transparent 54%) 100% 3% / 34% 7% no-repeat',
  'linear-gradient(8deg, transparent 46%, rgba(120,170,140,.5) 46% 54%, transparent 54%) 0 96% / 38% 7% no-repeat',
  'linear-gradient(90deg, transparent 26px, rgba(214,90,90,.5) 26px 27.5px, transparent 27.5px)',
  'repeating-linear-gradient(180deg, transparent 0 27px, rgba(80,110,160,.2) 27px 28px)',
  'linear-gradient(180deg,#fbf5e8,#f3e9d4)']),
];
const PP_THEMES = [
 ...PP_ART_THEMES,
 // ── โทนสว่าง ──
 _ppTheme('snow', 'หิมะเช้า', 'ฟ้าอ่อนนวลตา', 210, 62, 'light'),
 _ppTheme('milk', 'นมสตรอว์เบอร์รี', 'ชมพูหวาน', 342, 70, 'light'),
 _ppTheme('matcha', 'มัทฉะ', 'เขียวอ่อนสบายตา', 96, 40, 'light'),
 _ppTheme('lav', 'ลาเวนเดอร์', 'ม่วงอ่อนละมุน', 265, 55, 'light'),
 _ppTheme('peach', 'พีชอ่อน', 'ส้มอมชมพู', 20, 78, 'light'),
 _ppTheme('lemon', 'เลมอนโซดา', 'เหลืองสดใส', 48, 82, 'light'),
 _ppTheme('mint', 'มินต์เย็น', 'เขียวมิ้นต์', 165, 52, 'light'),
 _ppTheme('sky', 'ท้องฟ้าใส', 'ฟ้าสดชื่น', 195, 75, 'light'),
 _ppTheme('rose', 'กุหลาบแห้ง', 'ชมพูอมเทา', 355, 42, 'light'),
 _ppTheme('sand', 'ทรายทะเล', 'เบจอบอุ่น', 35, 45, 'light'),
 _ppTheme('grape', 'องุ่นขาว', 'ม่วงอมชมพู', 300, 48, 'light'),
 _ppTheme('sage', 'เสจ', 'เขียวหม่นสงบ', 120, 22, 'light'),
 _ppTheme('cotton', 'สำลี', 'ฟ้าอมม่วงจาง', 230, 45, 'light'),
 _ppTheme('coral', 'ปะการัง', 'ส้มแดงสด', 8, 72, 'light'),
 _ppTheme('honey', 'น้ำผึ้ง', 'เหลืองทองอุ่น', 38, 68, 'light'),
 _ppTheme('sea', 'ทะเลตื้น', 'ฟ้าเขียว', 180, 55, 'light'),
 _ppTheme('lilac', 'ไลแลค', 'ม่วงอ่อนหวาน', 280, 50, 'light'),
 _ppTheme('cherry', 'ซากุระบาน', 'ชมพูอ่อน', 330, 62, 'light'),
 _ppTheme('olive', 'มะกอก', 'เขียวอมเหลือง', 75, 38, 'light'),
 _ppTheme('denim', 'ยีนส์ฟอก', 'น้ำเงินหม่น', 215, 35, 'light'),
 _ppTheme('apricot', 'แอปริคอต', 'ส้มนวล', 28, 65, 'light'),
 _ppTheme('ice', 'น้ำแข็ง', 'ฟ้าเกือบขาว', 200, 30, 'light'),
 // ── โทนมืด ──
 _ppTheme('night', 'กลางคืน', 'มืดสนิท ถนอมตา', 225, 22, 'dark'),
 _ppTheme('ocean', 'ทะเลลึก', 'น้ำเงินเขียว สงบ', 192, 45, 'dark'),
 _ppTheme('saku', 'ซากุระคืนเดือน', 'ม่วงเข้มตัดชมพู', 320, 35, 'dark'),
 _ppTheme('coal', 'ถ่านกับส้ม', 'มืดตัดส้ม', 25, 30, 'dark'),
 _ppTheme('forest', 'ป่าดึก', 'เขียวเข้ม', 145, 32, 'dark'),
 _ppTheme('wine', 'ไวน์แดง', 'แดงเข้มหรู', 350, 40, 'dark'),
 _ppTheme('galaxy', 'กาแล็กซี', 'ม่วงน้ำเงินลึก', 258, 45, 'dark'),
 _ppTheme('ember', 'ถ่านไฟ', 'ส้มแดงอบอุ่น', 12, 45, 'dark'),
 _ppTheme('teal', 'เขียวมรกต', 'เขียวน้ำทะเลเข้ม', 172, 42, 'dark'),
 _ppTheme('plum', 'ลูกพลัม', 'ม่วงเข้ม', 295, 38, 'dark'),
 _ppTheme('steel', 'เหล็กกล้า', 'เทาน้ำเงิน', 205, 15, 'dark'),
 _ppTheme('moss', 'ตะไคร่', 'เขียวหม่นเข้ม', 100, 25, 'dark'),
 _ppTheme('dusk', 'พลบค่ำ', 'ม่วงอมส้ม', 275, 28, 'dark'),
 _ppTheme('cocoa', 'โกโก้', 'น้ำตาลเข้ม', 22, 28, 'dark'),
 _ppTheme('neon', 'นีออน', 'ชมพูสดตัดดำ', 315, 55, 'dark'),
 _ppTheme('abyss', 'ก้นบึ้ง', 'น้ำเงินเกือบดำ', 235, 40, 'dark'),
 // ── พิเศษ เขียนมือ ──
 { id: 'glass', name: 'กระจกฝ้า', sub: 'โปร่งแสง iGlassOS', dark: 0,
   bg: 'radial-gradient(circle at 22% 18%,rgba(120,180,255,.5),transparent 46%),radial-gradient(circle at 78% 68%,rgba(255,150,200,.42),transparent 48%),linear-gradient(160deg,#e9ecf5,#dfe3ef)',
   ink: '#5e6478', cl: '#4a5168', surf: 'rgba(255,255,255,.45)', soft: 'rgba(255,255,255,.32)', sh: 'inset 0 0 0 .5px rgba(255,255,255,.6)' },
 { id: 'paper', name: 'กระดาษสมุด', sub: 'เส้นบรรทัด', dark: 0,
   bg: 'repeating-linear-gradient(0deg,transparent 0 13px,rgba(120,140,170,.13) 13px 14px),linear-gradient(#fdfbf5,#f6f1e6)',
   ink: '#7a6a55', cl: '#6b5b46', surf: '#fffdf7', soft: 'rgba(255,255,255,.62)', sh: '0 1px 4px rgba(140,120,90,.2)' },
 { id: 'mono', name: 'ขาวมินิมอล', sub: 'เรียบสุด', dark: 0,
   bg: '#fafafa', ink: '#8a8a8f', cl: '#1c1c1e', surf: '#ffffff', soft: '#f0f0f2', sh: 'inset 0 0 0 .5px rgba(0,0,0,.09)' },
 { id: 'inkblack', name: 'หมึกดำ', sub: 'ดำสนิทตัดขาว', dark: 1,
   bg: '#000000', ink: '#8e8e93', cl: '#ffffff', surf: 'rgba(255,255,255,.09)', soft: 'rgba(255,255,255,.05)', sh: 'inset 0 0 0 .5px rgba(255,255,255,.14)' },
];
const PP_LAYOUTS = [
 { id: 'classic', name: 'คลาสสิก', sub: '4 คอลัมน์ ระยะมาตรฐาน', cols: 4, lab: 1 },
 { id: 'big', name: 'ไอคอนใหญ่', sub: '3 คอลัมน์ กดง่าย', cols: 3, lab: 1 },
 { id: 'dense', name: 'แน่นขนัด', sub: '5 คอลัมน์ ไม่มีชื่อ', cols: 5, lab: 0 },
 { id: 'zen', name: 'โล่งสบาย', sub: 'เว้นระยะเยอะ', cols: 4, lab: 1 },
 { id: 'duo', name: 'สองแถว', sub: '2 คอลัมน์ ใหญ่มาก', cols: 2, lab: 1 },
 { id: 'micro', name: 'จิ๋วมาก', sub: '6 คอลัมน์', cols: 6, lab: 0 },
 { id: 'lower', name: 'กองล่าง', sub: 'ดันไอคอนลงครึ่งจอล่าง', cols: 4, lab: 1 },
 { id: 'labside', name: 'ชื่อห่าง', sub: 'ชื่อแยกห่างจากไอคอน', cols: 4, lab: 1 },
];
const PP_SHAPES = [
 { id: 'sq', name: 'มนแบบ iOS', css: '27%' },
 { id: 'ci', name: 'วงกลม', css: '50%' },
 { id: 'rs', name: 'เหลี่ยมมน', css: '14%' },
 { id: 'sharp', name: 'เหลี่ยมคม', css: '2px' },
 { id: 'lf', name: 'ใบไม้', css: '50% 14% 50% 14%' },
 { id: 'lf2', name: 'ใบไม้กลับด้าน', css: '14% 50% 14% 50%' },
 { id: 'pill', name: 'แคปซูลตั้ง', css: '35% / 50%' },
 { id: 'pill2', name: 'แคปซูลนอน', css: '50% / 35%' },
 { id: 'drop', name: 'หยดน้ำ', css: '50% 50% 50% 8%' },
 { id: 'petal', name: 'กลีบดอก', css: '60% 40% 60% 40% / 40% 60% 40% 60%' },
 { id: 'egg', name: 'ไข่', css: '50% 50% 45% 45% / 60% 60% 40% 40%' },
 { id: 'arch', name: 'ประตูโค้ง', css: '50% 50% 12% 12%' },
 { id: 'blob', name: 'ก้อนนุ่ม', css: '42% 58% 38% 62% / 55% 42% 58% 45%' },
 { id: 'bare', name: 'ไม่มีพื้น', css: '0' },
];
const PP_CLOCKS = [
 { id: 'std', name: 'มาตรฐาน', sub: 'ขนาดปกติ' },
 { id: 'huge', name: 'ใหญ่พิเศษ', sub: 'เวลาเด่นเต็มบน' },
 { id: 'giant', name: 'ยักษ์', sub: 'ใหญ่สุดขีด' },
 { id: 'slim', name: 'บางเบา', sub: 'เส้นบาง ตัวกว้าง' },
 { id: 'bold', name: 'หนาหนัก', sub: 'ตัวหนาเต็มที่' },
 { id: 'left', name: 'ชิดซ้าย', sub: 'แบบวิดเจ็ตนาฬิกา' },
 { id: 'right', name: 'ชิดขวา', sub: 'จัดขวาสุด' },
 { id: 'mini', name: 'เล็กจิ๋ว', sub: 'เน้นวอลเปเปอร์' },
 { id: 'stack', name: 'ซ้อนสองบรรทัด', sub: 'เวลาใหญ่ วันเล็ก' },
 { id: 'outline', name: 'ตัวโปร่ง', sub: 'เห็นวอลล์ทะลุตัวเลข' },
 { id: 'glow', name: 'เรืองแสง', sub: 'มีแสงฟุ้งรอบตัว' },
 { id: 'spaced', name: 'ตัวห่าง', sub: 'เว้นระยะตัวอักษร' },
 { id: 'nodate', name: 'ไม่มีวันที่', sub: 'เหลือแต่เวลา' },
 { id: 'hide', name: 'ซ่อนไปเลย', sub: 'ไม่แสดงเวลา' },
];
const PP_WIDGETS = [
 { id: 'card', name: 'การ์ด', sub: 'แบบเดิม' },
 { id: 'flat', name: 'แบนใส', sub: 'ไม่มีพื้นการ์ด' },
 { id: 'pill', name: 'แถบยาว', sub: 'รวมเป็นแถบเดียว' },
 { id: 'round', name: 'มนมาก', sub: 'ขอบโค้งจัด' },
 { id: 'outline', name: 'เส้นขอบ', sub: 'โปร่งมีเส้น' },
 { id: 'compact', name: 'เตี้ย', sub: 'บางลงประหยัดที่' },
 { id: 'tallw', name: 'สูง', sub: 'การ์ดใหญ่ขึ้น' },
 { id: 'shadow', name: 'ลอยมีเงา', sub: 'เงาชัดดูลอย' },
 { id: 'split', name: 'แยกห่าง', sub: 'เว้นระหว่างการ์ด' },
 { id: 'hide', name: 'ซ่อน', sub: 'เอาวิดเจ็ตออก' },
];
const PP_TAILS = [
 { id: 'tail-r', name: 'มีหาง' }, { id: 'tail-p', name: 'แคปซูล' },
 { id: 'tail-s', name: 'เหลี่ยมคม' }, { id: 'tail-lean', name: 'เอียงสวนกัน' },
 { id: 'tail-cut', name: 'ตัดมุม' }, { id: 'tail-line', name: 'โปร่งมีเส้น' },
 { id: 'tail-flat', name: 'ไม่มีพื้นเลย' }, { id: 'tail-note', name: 'กระดาษโน้ต' },
 { id: 'tail-curve', name: 'หางโค้ง' },
];
const PP_ICONSETS = [
 { id: 'default', name: 'ต้นฉบับ', sub: 'สีประจำแอพ' },
 { id: 'cute', name: 'น่ารัก', sub: 'พาสเทลนุ่ม ขอบมนจัด' },
 { id: 'cool', name: 'เท่', sub: 'ขาวดำคมตัดขอบ' },
 { id: 'basic', name: 'เบสิก', sub: 'เรียบสีเดียว' },
 { id: 'outline', name: 'เส้นขอบ', sub: 'โปร่งมีเส้นรอบ' },
 { id: 'neon', name: 'นีออน', sub: 'เรืองแสงในที่มืด' },
 { id: 'pastelbg', name: 'พื้นพาสเทล', sub: 'พื้นสีอ่อนตามแอพ' },
 { id: 'solid', name: 'พื้นทึบสี', sub: 'พื้นสีเข้มไอคอนขาว' },
 { id: 'ghost', name: 'จาง', sub: 'บางเบาไม่รบกวนวอลล์' },
 { id: 'stamp', name: 'ตราปั๊ม', sub: 'ขอบหนาแบบตรายาง' },
];
const PP_DECOSLOTS = [
 { id: 'top', name: 'บนสุด ใต้เวลา' },
 { id: 'mid', name: 'กลางจอ หลังไอคอน' },
 { id: 'bottom', name: 'ล่างจอ เหนือแถบ' },
 { id: 'corner', name: 'มุมขวาบน' },
 { id: 'cornerL', name: 'มุมซ้ายบน' },
 { id: 'footL', name: 'มุมซ้ายล่าง' },
];
const PP_PATTERNS = [
 { id: 'none', name: 'ไม่มีลาย' }, { id: 'dots', name: 'จุดไข่ปลา' },
 { id: 'grid', name: 'ตาราง' }, { id: 'lines', name: 'เส้นบรรทัด' },
 { id: 'diag', name: 'เส้นเฉียง' }, { id: 'cross', name: 'กากบาท' },
 { id: 'wave', name: 'คลื่น' }, { id: 'checker', name: 'หมากรุก' },
 { id: 'snow', name: 'เกล็ดหิมะ' }, { id: 'stars', name: 'ดาวกระจาย' },
 { id: 'bubbles', name: 'ฟองอากาศ' }, { id: 'noise', name: 'เกรนละเอียด' },
];
const PP_LISTSTYLES = [
 { id: 'tight', name: 'แน่น' }, { id: 'comfy', name: 'สบาย' }, { id: 'cards', name: 'การ์ด' },
 { id: 'airy', name: 'โปร่ง' }, { id: 'line', name: 'เส้นคั่น' }, { id: 'bubble', name: 'ฟองมน' },
 { id: 'minimal', name: 'ไม่มีข้อความย่อ' }, { id: 'big', name: 'รูปใหญ่' },
];
const PP_GLYPH_PATHS = {
 heart: 'M12 20s-7-4.3-9-8.5A5 5 0 0 1 12 7a5 5 0 0 1 9 4.5C19 15.7 12 20 12 20z',
 star: 'M12 3.5l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z',
 moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z',
 sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4',
 cloud: 'M6.5 18a4.5 4.5 0 0 1 .3-9 6 6 0 0 1 11.4 2 3.5 3.5 0 0 1-.7 7z',
 drop: 'M12 3s6 6.4 6 10.2A6 6 0 1 1 6 13.2C6 9.4 12 3 12 3z',
 flower: 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM12 3a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3zM12 15a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3zM6 9a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3zM18 9a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3z',
 leaf: 'M4 20s.5-8 6-12 10-4 10-4 0 6-3.5 10S8 20 4 20zM4 20l8-8',
 mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
 chat: 'M4 5h16v10H8l-4 4z',
 phone: 'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
 bell: 'M12 3a5 5 0 0 0-5 5v4l-2 3h14l-2-3V8a5 5 0 0 0-5-5zM10 18a2 2 0 0 0 4 0',
 camera: 'M3 8h4l2-2h6l2 2h4v11H3zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
 music: 'M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
 book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 17H6',
 gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2l1.5 2.6 3-.4.4 3L19.6 9 18 12l1.6 3-2.7 1.8-.4 3-3-.4L12 22l-1.5-2.6-3 .4-.4-3L4.4 15 6 12 4.4 9l2.7-1.8.4-3 3 .4z',
 wallet: 'M3 7h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3zM3 7V5h13M17 13h.01',
 clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
 pin: 'M12 3a6 6 0 0 1 6 6c0 4.5-6 12-6 12S6 13.5 6 9a6 6 0 0 1 6-6zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 gift: 'M3 11h18v9H3zM3 8h18v3H3zM12 8v12M12 8S9 3 6.5 4.5 9 8 12 8zM12 8s3-5 5.5-3.5S15 8 12 8z',
 cup: 'M4 6h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 8h2.5a2.5 2.5 0 0 1 0 5H17M4 21h13',
 plane: 'M3 12l18-7-5 18-4-7z',
 umbrella: 'M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2.5 2.5 0 0 0 5 0',
 crown: 'M4 18h16l1-11-5.5 4L12 5 8.5 11 3 7z',
 diamond: 'M12 3l8 7-8 11-8-11z',
 shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
 key: 'M14.5 4a5.5 5.5 0 1 0-3.9 9.4L4 20v-3h3v-3h3l.6-.6A5.5 5.5 0 0 0 14.5 4zM16 8h.01',
 lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
 eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 bolt: 'M13 2L4 14h6l-1 8 9-12h-6z',
 snow: 'M12 2v20M2 12h20M5 5l14 14M19 5L5 19',
 wave: 'M2 12c2.5-4 5-4 7.5 0s5 4 7.5 0 5-4 5 0M2 18c2.5-4 5-4 7.5 0s5 4 7.5 0 5-4 5 0',
 grid4: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
 circleDot: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 tag: 'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01',
 pen: 'M4 20l1-5L17 3l4 4L9 19z',
 paw: 'M12 13c3 0 5 2 5 4a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 17c0-2 2-4 5-4zM7 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM17 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM14 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
 ribbon: 'M12 12L6 4h12zM12 12l-5 8 5-3 5 3z',
 candle: 'M9 9h6v12H9zM12 3s2.5 2 2.5 3.5a2.5 2.5 0 0 1-5 0C9.5 5 12 3 12 3z',
 house: 'M3 11l9-8 9 8M6 10v10h12V10',
 // ★ 2.14.0 ทรงแบบไอคอนแอพยอดนิยม วาดเองให้ได้อารมณ์เดียวกัน ไม่ได้ลอกโลโก้จริง
 camSquare: 'M5 7h3l1.6-2h4.8L16 7h3v12H5zM12 9.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',   // กล้องทรงคลาสสิก ไม่อิงแบรนด์
 playCircle: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10.2 8.4l5.4 3.6-5.4 3.6z',   // ปุ่มเล่นในวงกลม ทรงสากล
 noteWave: 'M9 17V6.5l9-2V15M9 17a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0zM18 15a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0z',
 soundBars: 'M5 14v-4M9 17V7M13 20V4M17 16v-8M21 13v-2',
 chatRound: 'M12 4c4.4 0 8 2.9 8 6.5S16.4 17 12 17c-.9 0-1.8-.1-2.6-.4L5 18l1.2-2.8A6.9 6.9 0 0 1 4 10.5C4 6.9 7.6 4 12 4z',
 videoCam: 'M3 7h11v10H3zM14 11l6-3v8l-6-3z',
 headphone: 'M4 15v-3a8 8 0 0 1 16 0v3M4 15a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 15a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z',
 cart: 'M3 4h2l2.5 11h10L20 7H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
 compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
 folder: 'M3 6h6l2 2h10v11H3z',
 search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5',
 ghost: 'M12 3a6 6 0 0 1 6 6v6a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9a6 6 0 0 1 6-6zM9.5 10h.01M14.5 10h.01',   // ทรงแคปซูลมีตา ออกแบบเอง
 bird: 'M4 14c3-1 5-3 6-6 1 3 3 5 6 6-3 1-5 3-6 6-1-3-3-5-6-6zM17 5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',   // ประกายสี่แฉก ออกแบบเอง
 cloudUp: 'M6.5 18a4.5 4.5 0 0 1 .3-9 6 6 0 0 1 11.4 2 3.5 3.5 0 0 1-.7 7M12 20v-8M9 15l3-3 3 3',
 calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
 mapPin: 'M12 3a6.5 6.5 0 0 1 6.5 6.5c0 5-6.5 11.5-6.5 11.5S5.5 14.5 5.5 9.5A6.5 6.5 0 0 1 12 3zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 wallet2: 'M3 8a2 2 0 0 1 2-2h12v3M3 8v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5a2 2 0 0 1-2-2zM17 14h.01',
};
const PP_FONTS = [
 { id: '', name: 'ตามระบบ', css: '' },
 { id: 'Sarabun', name: 'สารบรรณ อ่านง่าย', css: 'Sarabun' },
 { id: 'Prompt', name: 'พร้อมท์ โมเดิร์น', css: 'Prompt' },
 { id: 'Kanit', name: 'ขนิษฐ์ หนาชัด', css: 'Kanit' },
 { id: 'Mitr', name: 'มิตร กลม ๆ', css: 'Mitr' },
 { id: 'Bai+Jamjuree', name: 'ใบจามจุรี เรียบ', css: 'Bai Jamjuree' },
 { id: 'IBM+Plex+Sans+Thai', name: 'IBM Plex Thai', css: 'IBM Plex Sans Thai' },
 { id: 'Noto+Sans+Thai', name: 'Noto Sans Thai', css: 'Noto Sans Thai' },
 { id: 'Chakra+Petch', name: 'จักรเพชร เหลี่ยม', css: 'Chakra Petch' },
 { id: 'Charm', name: 'ชาร์ม ลายมือหวาน', css: 'Charm' },
 { id: 'Charmonman', name: 'ชาญมนต์ ลายมือ', css: 'Charmonman' },
 { id: 'Itim', name: 'อิติม น่ารัก', css: 'Itim' },
 { id: 'Pattaya', name: 'พัทยา ป้ายร้าน', css: 'Pattaya' },
 { id: 'Sriracha', name: 'ศรีราชา ลายมือเอียง', css: 'Sriracha' },
 { id: 'Taviraj', name: 'ทวิราช มีหัวเชิง', css: 'Taviraj' },
 { id: 'Trirong', name: 'ไตรรงค์ คลาสสิก', css: 'Trirong' },
 { id: 'Athiti', name: 'อธิติ บาง', css: 'Athiti' },
 { id: 'K2D', name: 'K2D ทันสมัย', css: 'K2D' },
 { id: 'Krub', name: 'ครับ สุภาพ', css: 'Krub' },
 { id: 'Maitree', name: 'ไมตรี อ่านยาว', css: 'Maitree' },
 { id: 'Niramit', name: 'นิรมิต สะอาด', css: 'Niramit' },
 { id: 'Fahkwang', name: 'ฟ้ากว้าง แคบ', css: 'Fahkwang' },
 { id: 'KoHo', name: 'โกโฮ นุ่ม', css: 'KoHo' },
 { id: 'Thasadith', name: 'ธสาทิศ เรียบง่าย', css: 'Thasadith' },
 { id: 'Srisakdi', name: 'ศรีศักดิ์ ลายไทย', css: 'Srisakdi' },
];
const PP_FREE_ELEMS = [
 { key: 'clock', sel: '.pp-home-clock', name: 'นาฬิกา', minW: 20, maxW: 100 },
 { key: 'widgets', sel: '.pp-home-widgets', name: 'วิดเจ็ต', minW: 40, maxW: 100 },
];
const PP_BOARD_ROOMS = [
 { id: 'all', name: 'ทั้งหมด', icon: '' },
 { id: 'ask', name: 'ถามตอบ', sub: 'สงสัยอะไรถามได้' },
 { id: 'vent', name: 'ระบายใจ', sub: 'ที่ปล่อยของหนัก ๆ' },
 { id: 'talk', name: 'ซุบซิบ', sub: 'เรื่องเล่าและข่าวลือ' },
 { id: 'review', name: 'รีวิว', sub: 'ของกิน ของใช้ ที่เที่ยว' },
 { id: 'love', name: 'ความรัก', sub: 'ปรึกษาเรื่องหัวใจ' },
];
const PP_ERR_KEY = 'pp_errlog';
const PP_ERR_MAX = 40;
const PP_CRUMB_MAX = 30;
const PP_NO_LARGETITLE = ['pp-scr-chat', 'pp-scr-call', 'pp-scr-feed', 'pp-home'];
const CATCH_ITEMS = [
 { k: 'it_fish',    name: 'ปลา',    pt: 15, coin: 1, w: 16 },
 { k: 'it_mouse',   name: 'หนู',    pt: 12, coin: 1, w: 16 },
 { k: 'it_bone',    name: 'กระดูก', pt: 10, coin: 1, w: 15 },
 { k: 'it_yarn',    name: 'ไหมพรม', pt: 8,  coin: 0, w: 15 },
 { k: 'it_bird',    name: 'นก',     pt: 20, coin: 2, w: 10 },
 { k: 'it_bell',    name: 'กระดิ่ง',pt: 25, coin: 3, w: 8 },
 { k: 'it_feather', name: 'ขนนก',   pt: 6,  coin: 0, w: 12 },
 { k: 'it_bow',     name: 'โบว์',   pt: 18, coin: 2, w: 10 },
 { k: 'it_trash',   name: 'ขยะ',    pt: -20, coin: -5, w: 14, bad: true },
];
// ★ [2.42.0] รหัสปลดล็อกโหมดนักพัฒนา — เปลี่ยนได้ตรงนี้บรรทัดเดียว
const PP_DEV_CODE = 'PAWDEV041';
const MEMORY_ICONS = ['it_fish', 'it_mouse', 'it_bone', 'it_yarn', 'it_bell', 'it_bird', 'it_feather', 'it_bow'];
const MEMORY_LEVELS = {
 easy:   { pairs: 4, cols: 4, secs: 60 },
 medium: { pairs: 6, cols: 4, secs: 75 },
 hard:   { pairs: 8, cols: 4, secs: 90 },
};
const FISH_LOOT = [
 { k: 'fish_small',  name: 'ปลาเล็ก',  w: 40, pt: 10,  coin: 1,  sz: 46 },
 { k: 'fish_medium', name: 'ปลากลาง',  w: 25, pt: 20,  coin: 2,  sz: 56 },
 { k: 'fish_big',    name: 'ปลาใหญ่',  w: 15, pt: 40,  coin: 4,  sz: 68 },
 { k: 'fish_gold',   name: 'ปลาทอง',   w: 5,  pt: 120, coin: 12, sz: 76, rare: true },
 { k: 'junk_shoe',   name: 'รองเท้าเก่า', w: 10, pt: -5, coin: 0, sz: 52, bad: true },
 { k: 'junk_bottle', name: 'ขวดน้ำ',   w: 5,  pt: 0,   coin: 0,  sz: 48, bad: true },
];
const BUBBLE_KINDS = [
 { k: 'bs', img: 'bub_a',       name: 'ฟองเล็ก', pt: 5,   w: 20, r: 22, v: 1.85, sc: 1,    spin: 0 },
 { k: 'bm', img: 'bub_b',       name: 'ฟองกลาง', pt: 10,  w: 26, r: 30, v: 1.30, sc: 1,    spin: 0 },
 { k: 'bl', img: 'bub_b',       name: 'ฟองใหญ่', pt: 20,  w: 16, r: 44, v: 0.92, sc: 1.62, spin: 0.011 },
 { k: 'br', img: 'bub_rainbow', name: 'ฟองรุ้ง', pt: 50,  w: 5,  r: 34, v: 1.15, sc: 1,    spin: 0.02, rare: true },
 { k: 'bd', img: 'bub_dark',    name: 'ฟองดำ',   pt: -30, w: 12, r: 30, v: 1.45, sc: 1,    spin: -0.014, bad: true },
];
const MOUSE_KINDS = {
 gray: { k: 'gray', img: 'mouse_gray', name: 'หนูธรรมดา', pt: 10, up: 900,  w: 58 },
 gold: { k: 'gold', img: 'mouse_gold', name: 'หนูทอง',    pt: 40, up: 480,  w: 8, rare: true },
 pair: { k: 'pair', img: 'mouse_gray', name: 'หนูคู่',    pt: 12, up: 820,  w: 18 },
 bomb: { k: 'bomb', img: 'bomb',       name: 'ระเบิด',    pt: -40, up: 1000, w: 16, bad: true },
};
const PP_BAVATAR_HUES = [340, 210, 160, 30, 265, 5, 190, 100];
const PP_CROP_RATIOS = [
 { k: 'free', t: 'อิสระ', r: 0 },
 { k: '1', t: '1:1', r: 1 },
 { k: '45', t: '4:5', r: 0.8 },
 { k: '169', t: '16:9', r: 16 / 9 },
 { k: '916', t: '9:16 สตอรี่', r: 9 / 16 },
];
const PP_TZ_CITIES = [
 { name: 'กรุงเทพฯ', off: 7 }, { name: 'โตเกียว', off: 9 }, { name: 'โซล', off: 9 },
 { name: 'ลอนดอน', off: 0 }, { name: 'ปารีส', off: 1 }, { name: 'นิวยอร์ก', off: -5 },
 { name: 'ลอสแอนเจลิส', off: -8 }, { name: 'ซิดนีย์', off: 10 }, { name: 'ดูไบ', off: 4 },
 { name: 'สิงคโปร์', off: 8 }, { name: 'ปักกิ่ง', off: 8 }, { name: 'มอสโก', off: 3 },
];
const PP_WX_CITIES = ['กรุงเทพฯ', 'เชียงใหม่', 'ภูเก็ต', 'ขอนแก่น', 'เชียงราย', 'หาดใหญ่'];
const PET_SHOP = {
 food: [
  { id: 'kibble', name: 'อาหารเม็ด', price: 26, full: 20, icon: 'food1_kibble_pink' },
  { id: 'wet', name: 'อาหารเปียก', price: 52, full: 35, fun: 5, icon: 'food2_wet_blue' },
  { id: 'treat', name: 'ขนม/ทรีต', price: 40, full: 8, fun: 15, icon: 'food3_bones' },
  { id: 'special', name: 'อาหารพิเศษ', price: 90, full: 55, fun: 10, icon: 'food4_can' },
  { id: 'bigset', name: 'เซ็ตอาหารใหญ่', price: 135, full: 80, fun: 0, slow: 'full', icon: 'food5_bag' },
 ],
 bath: [
  { id: 'plain', name: 'อาบน้ำธรรมดา', price: 40, clean: 30, icon: 'bath1_shower' },
  { id: 'bubble', name: 'อาบน้ำฟองนุ่ม', price: 78, clean: 55, fun: 5, icon: 'bath2_tub' },
  { id: 'spa', name: 'สปาขนนุ่ม', price: 118, clean: 80, fun: 15, icon: 'bath3_shampoo' },
  { id: 'deluxe', name: 'Grooming Deluxe', price: 170, clean: 100, fun: 25, slow: 'clean', icon: 'bath5_dryer' },
 ],
 toy: [
  { id: 'ball', name: 'ลูกบอล', price: 26, fun: 15, secs: 30, icon: 'toy1_yarn' },
  { id: 'wand', name: 'ไม้ตกแมว', price: 40, fun: 20, secs: 45, icon: 'toy2_wand' },
  { id: 'rope', name: 'เชือกกัดเล่น', price: 52, fun: 25, secs: 60, icon: 'toy3_rope' },
  { id: 'laser', name: 'เลเซอร์', price: 68, fun: 30, secs: 90, icon: 'toy5_laser' },
  { id: 'playground', name: 'ของเล่นพิเศษ', price: 105, fun: 50, secs: 120, icon: 'toy4_ball' },
 ],
};
const PP_SET_GROUPS = [
 { name: 'การคุย', keys: ['chat', 'style', 'memory', 'bridge'] },
 { name: 'หน้าตาและเสียง', keys: ['deco', 'glass', 'look', 'sound', 'phone'] },
 { name: 'ตัวคุณและขอบเขต', keys: ['me', 'scope', 'drama'] },
 { name: 'เครื่องมือ', keys: ['tools'] },
];
const PP_SYNC_FRAME_START = '[[POCKET_PHONE_SYNC_V2]]';
const PP_SYNC_FRAME_END = '[[/POCKET_PHONE_SYNC_V2]]';
const PP_LEGACY_SYNC_START_RX = /<!--\s*PP_SYNC\b|\[PP_SYNC\]/i;
const PP_LEGACY_SYNC_DONE_G = /<!--\s*PP_SYNC_DONE(?:\s+invalid)?\s*-->/gi;
const PP_ECHO_KILL = [
 /^\s*\[Pocket Phone v\d[^\n]*$/gim,
 /^\s*\[IN-STORY EVENTS[^\n]*$/gim,
 /^\s*After the normal roleplay prose[^\n]*$/gim,
 /^\s*\[\[POCKET_PHONE_SYNC_V2\]\][^\n]*$/gim,
 /^\s*The extension consumes and removes[^\n]*$/gim,
 /^\s*Use valid JSON with double quotes[^\n]*$/gim,
 /^\s*CRITICAL: whatever your prose says[^\n]*$/gim,
 /^\s*NEVER output, repeat, quote, echo[^\n]*$/gim,
 /^\s*Never print this block[^\n]*$/gim,
 /^\s*Messages — pick the type[^\n]*$/gim,
 /^\s{2,}(?:dm|voice|sticker|location|gift|poll|unsend|story_reply|contact|nickname|group|call|missed_call|call_log|group_create|wallet|wallet_request|wallet_set|post|comment|comment_reply|like|unlike|save_post|repost|share_post|poll_vote|story|story_like|news|photo_decline)\s+—[^\n]*$/gim,
 // ★ 1.9.1 บรรทัดคำสั่งที่หลุดออกจอ ตัดทิ้งทั้งบรรทัดไม่ว่าชื่ออะไร
 /^[ \t]*\[(?:PP_[A-Z_]+|CALL_[A-Z]+|NOTE|VOICE|STICKER|LOCATION|UNSEND|NICKNAME|LIKES|CLOUT|GHOST|SOURCE|REPOST)(?::[^\]\n]*)?\][^\n]*$/gim,
 /^\s*YOU ARE A PERSON HOLDING A PHONE[^\n]*$/gim,
 /^\s*HARD RULE — your prose and your commands must match[^\n]*$/gim,
 /^\s*Those are YOUR actions[^\n]*$/gim,
 /^\s*── (?:.+) did this on their phone ──\s*$/gim,
 /^\s*── YOU did this on your own phone ──\s*$/gim,
 /^\s*Groups?\s*&\s*calls?:[^\n]*$/gim,
 /^\s*Feed:\s*post\s*\(author[^\n]*$/gim,
 /^\s*Stories?:\s*story\s*\([^\n]*$/gim,
 /^\s*Money:\s*$/gim,
 /^\s*Social:\s*follow;[^\n]*$/gim,
 /^\s*News:\s*news\s*\(source[^\n]*$/gim,
 /^\s*Contacts(?:\s*\(all|\s+most relevant)[^\n]*$/gim,
 /^\s*Groups=[^\n]*$/gim,
 /^\s*RecentPosts=[^\n]*$/gim,
 /^\s*LiveStories=[^\n]*$/gim,
 /^\s*Sticker labels available[^\n]*$/gim,
 /^\s*Pocket Phone UI state[^\n]*$/gim,
 /^\s*React to this naturally inside your prose[^\n]*$/gim,
 /^\s*Treat every line as something that already happened[^\n]*$/gim,
 /^[^\n]{0,60}just did the following on their phone[^\n]*$/gim,
];
const PP_FIELD_ALIAS = {
 text: ['text', 'message', 'messages', 'msg', 'content', 'body', 'lines', 'value', 'note_text', 'caption'],
 // ★ 2.8.4 ถอน to กับ target ออก เพราะสองคำนี้คือปลายทาง ไม่ใช่คนส่ง
 // เดิมถ้าโมเดลเขียนปลายทางมาถูก ระบบจะดึงปลายทางมาเป็นคนส่งแทน สลับหัวท้ายกันเลย
 from: ['from', 'sender', 'author', 'who', 'contact', 'name', 'by', 'character', 'char'],
 to: ['to', 'target', 'recipient', 'toName', 'to_name', 'receiver', 'addressee', 'audience', 'forWho', 'sentTo', 'sent_to'],
 amount: ['amount', 'value', 'sum', 'money', 'price', 'total'],
 direction: ['direction', 'dir', 'flow', 'way'],
 reason: ['reason', 'note', 'why', 'memo', 'detail', 'description'],
 group: ['group', 'groupName', 'group_name', 'chat', 'room', 'title'],
 place: ['place', 'location', 'where', 'spot'],
 label: ['label', 'sticker', 'name', 'tag'],
 source: ['source', 'outlet', 'publisher', 'channel', 'agency'],
 minutes: ['minutes', 'mins', 'duration', 'length', 'min'],
 count: ['count', 'times', 'n', 'number', 'qty'],
 storyId: ['storyId', 'story_id', 'story'],
 postId: ['postId', 'post_id', 'post'],
 parentId: ['parentId', 'parent_id', 'replyTo', 'reply_to', 'inReplyTo'],
 option: ['option', 'choice', 'index', 'optionIndex'],
 options: ['options', 'choices', 'answers', 'items'],
 question: ['question', 'q', 'prompt', 'poll_question'],
 members: ['members', 'people', 'participants', 'users'],
 transcript: ['transcript', 'lines', 'conversation', 'dialogue', 'log'],
 visibility: ['visibility', 'privacy', 'audience', 'scope'],
 likes: ['likes', 'like', 'likeCount', 'hearts'],
 url: ['url', 'link', 'src', 'image'],
 photo: ['photo', 'photoId', 'photo_id', 'usePhoto', 'useImage', 'handoff', 'imageCode', 'attachment', 'img'],
 mediaUrl: ['mediaUrl', 'media_url', 'imageUrl', 'image_url', 'picture', 'pic'],
 audioUrl: ['audioUrl', 'audio_url', 'audio', 'song', 'music', 'track'],
 live: ['live', 'ringing', 'now', 'incoming'],
 closeOnly: ['closeOnly', 'close_only', 'closeFriends', 'closeFriendsOnly'],
};
const PP_TYPE_ALIAS = {
 dm: ['dm', 'message', 'msg', 'text_message', 'chat', 'sms', 'new_message', 'direct_message'],
 nickname: ['nickname', 'rename_user', 'set_nickname', 'contact_name', 'saved_as', 'rename'],
 group_create: ['group_create', 'create_group', 'new_group', 'make_group', 'add_to_group', 'group_invite'],
 wallet_set: ['wallet_set', 'set_wallet', 'set_balance', 'balance', 'my_balance', 'wallet_balance'],
 group: ['group', 'group_message', 'groupchat', 'group_chat'],
 missed_call: ['missed_call', 'missedcall', 'miss_call', 'unanswered_call'],
 call_log: ['call_log', 'calllog', 'past_call', 'call_history'],
 call: ['call', 'incoming_call', 'ringing'],
 wallet: ['wallet', 'payment', 'money', 'transfer', 'transaction', 'pay'],
 wallet_request: ['wallet_request', 'money_request', 'request_money', 'ask_money', 'borrow'],
 comment: ['comment', 'reply', 'post_comment'],
 comment_reply: ['comment_reply', 'reply_comment', 'nested_comment'],
 like: ['like', 'heart', 'react'],
 note: ['note', 'status', 'status_note', 'bio_note'],
 news: ['news', 'headline', 'news_item', 'article'],
 board_post: ['board_post', 'new_thread', 'forum_post', 'board_thread'],
 board_reply: ['board_reply', 'forum_reply', 'reply_thread'],
 post: ['post', 'feed_post', 'new_post'],
 story: ['story', 'new_story'],
 photo_decline: ['photo_decline', 'decline_photo', 'refuse_photo', 'photo_refuse', 'reject_photo'],
 story_reply: ['story_reply', 'reply_story', 'story_dm'],
 story_like: ['story_like', 'like_story'],
 poll_vote: ['poll_vote', 'vote', 'poll_answer'],
 repost: ['repost', 'reshare', 'retweet', 'quote_post'],
 share_post: ['share_post', 'share', 'send_post', 'share_to_chat', 'sharepost'],
 follow: ['follow', 'followed', 'new_follower'],
 follow_request: ['follow_request', 'request_follow'],
 unfollow: ['unfollow', 'unfollowed'],
 lock_account: ['lock_account', 'lock', 'set_private', 'privatize', 'make_private', 'unlock_account', 'set_public'],
 approve_follow: ['approve_follow', 'accept_follow', 'allow_follow', 'approve_request', 'answer_request', 'deny_follow', 'reject_follow'],
 save_post: ['save_post', 'save', 'bookmark'],
 unlike: ['unlike', 'unheart'],
 contact: ['contact', 'new_contact', 'add_contact'],
 voice: ['voice', 'voice_message', 'audio', 'vn'],
 sticker: ['sticker', 'emote'],
 location: ['location', 'place', 'pin', 'share_location'],
 gift: ['gift', 'present'],
 poll: ['poll', 'survey'],
 unsend: ['unsend', 'recall', 'delete_message', 'retract'],
};
const PP_KEY_RE_ONE = /\[PP_(?:CALL|MSG|NEWCHAT|PAY|EARN|FOLLOW|MISSEDCALL|PASTMSG|PASTCALL|PASTPAY|REPLY):[^\]]*\]/i;
const PP_WRAP_RE_G = /<span class="pp-hk"[^>]*>\s*\[PP_[^\]]*\]\s*<\/span>/gi;
const PP_PX_SPEED = { slow: 0.5, normal: 1, fast: 2 };
const PP_PX_FOCUS = {
 dnd: { label: 'ห้ามรบกวน', icon: 'moon', en: 'Do Not Disturb' },
 sleep: { label: 'นอนหลับ', icon: 'bed', en: 'Sleep' },
 work: { label: 'ทำงาน', icon: 'briefcase', en: 'Work' },
 drive: { label: 'ขับรถ', icon: 'car', en: 'Driving' },
 personal: { label: 'ส่วนตัว', icon: 'person', en: 'Personal' },
};
const PP_PX_INSPECT_RX = [
 /(ขอดู|ค้น|เช็ก|เช็ค|ส่อง|แย่ง|ยึด|เปิดดู|ไล่ดู|แอบดู|หยิบ|คว้า|รื้อ|ปลดล็อก)[^\n]{0,14}(มือถือ|โทรศัพท์|ไอโฟน|หน้าจอมือถือ|แชทใน)/,
 /(มือถือ|โทรศัพท์)[^\n]{0,10}(ขอดู|ให้ดู|มาดู|เอามา|ส่งมา|หน่อยสิ|หน่อย)/,
 /\b(check|go through|look through|look at|snoop through|snoop on|grab|take|unlock|scroll through|search)\s+(your|her|his|my|their|the)\s+phone\b/i,
 /\b(give|hand)\s+me\s+(your|the)\s+phone\b/i,
 /\bphone\s*(password|passcode|pin)\b/i,
];
const PP_PX_SHOP = [
 { cat: 'อาหาร', color: '#ff9f0a', ic: 'bag', items: [['ข้าวกะเพราไก่ไข่ดาว', 65], ['ส้มตำ ไก่ย่าง ข้าวเหนียว', 120], ['ก๋วยเตี๋ยวเรือ', 60], ['ซูชิเซ็ตใหญ่', 290], ['พิซซ่าถาดกลาง', 399], ['ชาบูชุดสองคน', 459], ['ข้าวมันไก่', 55], ['สเต๊กหมู', 159]] },
 { cat: 'เครื่องดื่ม', color: '#bf5af2', ic: 'drop', items: [['ชานมไข่มุก', 55], ['ลาเต้เย็น', 75], ['น้ำส้มคั้น', 45], ['ชาเขียวมัทฉะ', 85], ['เบียร์ 6 กระป๋อง', 280]] },
 { cat: 'ของหวาน', color: '#ff375f', ic: 'heart', items: [['เค้กวันเกิด', 450], ['บิงซู', 159], ['ช็อกโกแลตกล่อง', 180], ['มาการง 6 ชิ้น', 220]] },
 { cat: 'ของขวัญ', color: '#ff2d92', ic: 'gift', items: [['ช่อกุหลาบแดง', 590], ['ตุ๊กตาหมี', 390], ['เทียนหอม', 250], ['การ์ดเขียนมือ', 49]] },
 { cat: 'ของใช้', color: '#30d158', ic: 'bag', items: [['ยาแก้ปวด', 45], ['ผ้าอนามัย', 89], ['ที่ชาร์จแบตพกพา', 590], ['ร่มพับ', 159], ['ผ้าห่มนุ่ม', 490], ['ยาแก้หวัด', 120]] },
];
const PP_PX_FEE = 15;
const PP_PX_SWITCHES = {
 'pp-px-battsim': 'pxBattSim', 'pp-px-battdie': 'pxBattCanDie', 'pp-px-queue': 'pxOfflineQueue', 'pp-px-focusfav': 'pxFocusFav',
 'pp-px-inspect': 'pxInspect', 'pp-px-rpstate': 'pxRpState', 'pp-px-calrp': 'pxCalRP', 'pp-px-presence': 'pxPresence',
 'pp-px-today': 'pxTodayWidget', 'pp-px-lockstack': 'pxLockStack', 'pp-px-onehand': 'pxOneHand', 'pp-px-bigtext': 'pxBigText',
};
const PP_ERA_ALL_APPS = null; // null = แสดงทุกแอพ
const PP_ERAS = [
 { id: 'modern', name: 'ปัจจุบัน', year: '2020s', sub: 'หน้าตาเดิมของเครื่อง ใช้ iGlassOS และชุดสีที่ตั้งไว้',
   pv: { bez: '#1a1a1a', scr: 'linear-gradient(160deg,#1c1c2e,#0a0a12)', bar: 'rgba(255,255,255,.08)', bin: '#3a3a3c', bout: '#0a84ff', ink: '#fff' } },
 { id: 'mono', name: 'ปุ่มกดจอเขียว', year: '1999', sub: 'จอขาวดำพื้นเขียว ตัวหนังสือพิกเซล ส่ง SMS กับโทรได้อย่างเดียว',
   font: 'VT323', fontCss: 'VT323', fx: 'pixel',
   apps: ['messages', 'calllog', 'pxcal', 'pet', 'settings', 'helper'],
   bot: 'a late-1990s keypad mobile phone with a tiny monochrome green screen. It can only send short SMS text messages and make calls — no internet, no photos, no social media, no email. People text in short bursts with abbreviations because every SMS costs money.',
   pv: { bez: '#3a3d42', scr: '#9bbc0f', bar: '#8bac0f', bin: '#8bac0f', bout: '#306230', ink: '#0f380f' } },
 { id: 'flip', name: 'ฝาพับจอสี Y2K', year: '2004', sub: 'เครื่องเงินเงา จอสีฟ้า ไอคอนมันวาว มีกล้องกับเพลง MP3',
   font: 'Itim', fontCss: 'Itim',
   apps: ['messages', 'calllog', 'pxcal', 'pxphotos', 'music', 'pet', 'wallet', 'settings', 'helper'],
   bot: 'a mid-2000s colour flip phone with a small camera and an MP3 player. SMS and picture messages, calls, low-resolution photos, ringtones. No social media apps and no smartphone features.',
   pv: { bez: '#c9ced6', scr: 'linear-gradient(180deg,#1e5bd8,#6ec3ff)', bar: 'linear-gradient(#5aa9ff,#1b5fd6)', bin: '#ffffff', bout: '#ff3ca0', ink: '#fff' } },
 { id: 'qwerty', name: 'คีย์บอร์ด QWERTY', year: '2008', sub: 'ดำเงาขอบโครเมียม แชทแบบ BBM อีเมลติดตัว แผนที่',
   font: 'Sarabun', fontCss: 'Sarabun:wght@400;600;700',
   apps: ['messages', 'calllog', 'pxmail', 'pxcal', 'pxmap', 'pxphotos', 'music', 'board', 'wallet', 'settings', 'helper'],
   bot: 'a late-2000s smartphone with a physical QWERTY keyboard: instant messenger with read receipts, push email, a basic web browser and maps. No big social media feeds yet.',
   pv: { bez: '#0a0a0a', scr: '#11151b', bar: 'linear-gradient(#3b4b61,#1c2533)', bin: '#e9eef5', bout: '#2e7bd6', ink: '#e8eef7' } },
 { id: 'skeuo', name: 'สมาร์ทโฟนยุคแรก', year: '2010', sub: 'แถบฟ้าไล่เฉด พื้นผ้าลินิน ไอคอนมันวาว ฟองแชทนูน',
   font: 'Sarabun', fontCss: 'Sarabun:wght@400;600;700', light: true,
   bot: 'an early-2010s smartphone with a glossy skeuomorphic interface: apps, messaging, photos and the first social media apps.',
   pv: { bez: '#111', scr: 'repeating-linear-gradient(90deg,#c5ccd4 0 5px,#cbd2d8 5px 7px)', bar: 'linear-gradient(#b0bccd,#6d83a1)', bin: '#ffffff', bout: '#1f7ae0', ink: '#000' } },
 { id: 'metro', name: 'ไทล์สี่เหลี่ยม', year: '2012', sub: 'ดำสนิท ไทล์สีเต็มช่อง ตัวหนังสือบาง ไม่มีมุมโค้ง',
   font: 'Kanit', fontCss: 'Kanit:wght@300;400;600',
   bot: 'a 2012-era tile-interface smartphone.',
   pv: { bez: '#111', scr: '#000', bar: '#000', bin: '#333', bout: '#1ba1e2', ink: '#fff' } },
 { id: 'holo', name: 'แอนดรอยด์โฮโล', year: '2012', sub: 'เทาดำ เส้นฟ้าบาง ไอคอนลอยไม่มีพื้น',
   font: 'Sarabun', fontCss: 'Sarabun:wght@300;400;600',
   bot: 'a 2012-era Android smartphone.',
   pv: { bez: '#1a1a1a', scr: '#111', bar: '#222', bin: '#2b2b2b', bout: '#0099cc', ink: '#fff' } },
 { id: 'y2k', name: 'ลูกกวาดโปร่งแสง', year: 'Y2K', sub: 'พลาสติกใสสีบลูเบอร์รี่ ปุ่มอควาเงาวับ ลายเส้นแคนดี้',
   font: 'Mitr', fontCss: 'Mitr:wght@300;400;500', light: true,
   bot: 'a playful translucent candy-coloured Y2K-era gadget.',
   pv: { bez: 'rgba(40,140,255,.7)', scr: 'linear-gradient(180deg,#e9fbff,#bfeaff)', bar: 'linear-gradient(#bfe8ff,#3aa6f0)', bin: '#ffffff', bout: '#ff8a00', ink: '#0a2a3a' } },
 { id: 'cyber', name: 'ไซเบอร์พังก์', year: '2077', sub: 'นีออนชมพูฟ้า เส้นสแกน มุมตัด ตัวเลขกระตุก',
   font: 'Chakra Petch', fontCss: 'Chakra+Petch:wght@400;600;700', fx: 'scan',
   bot: 'a cyberpunk 2077-era neural-linked phone: neon interface, encrypted chats, street slang, corporate surveillance.',
   pv: { bez: '#ff2bd6', scr: '#07060d', bar: 'rgba(10,8,20,.9)', bin: '#0d1a24', bout: '#2a0626', ink: '#e8f7ff' } },
 { id: 'hologram', name: 'โฮโลแกรม', year: 'อนาคต', sub: 'จอลอยกลางอากาศ แสงฟ้าเรือง ภาพสั่นไหวเบา ๆ',
   font: 'Chakra Petch', fontCss: 'Chakra+Petch:wght@400;600;700', fx: 'holo',
   bot: 'a far-future holographic communicator projected in the air above the wrist.',
   pv: { bez: 'rgba(120,255,255,.6)', scr: 'radial-gradient(circle,rgba(0,200,255,.25),rgba(0,20,40,.85))', bar: 'rgba(0,255,255,.1)', bin: 'rgba(0,255,255,.15)', bout: 'rgba(0,180,255,.45)', ink: '#bff7ff' } },
 { id: 'fantasy', name: 'กระจกเวทมนตร์', year: 'แฟนตาซี', sub: 'กรอบทองสลักลาย กระดาษหนัง ตัวอักษรคัดลายมือ ประกายเวท',
   font: 'Noto Serif Thai', fontCss: 'Noto+Serif+Thai:wght@400;600;700', fx: 'sparkle',
   bot: 'an enchanted scrying mirror used to send messages in a fantasy world. Describe texting, calls and payments in in-world magical terms (words sent through the mirror, voices through the crystal, gold coins). Never mention modern technology, phones, apps or the internet in prose.',
   pv: { bez: '#c9a04a', scr: 'radial-gradient(circle,#fbf1d6,#e8d3a4)', bar: 'linear-gradient(#5b3a1a,#3a2410)', bin: '#fff8e6', bout: '#6b1f2a', ink: '#3b2a14' } },
 { id: 'steam', name: 'ทองเหลืองไอน้ำ', year: 'วิกตอเรียน', sub: 'กรอบทองเหลืองหมุดย้ำ กระดาษซีเปีย เฟือง ตัวอักษรคลาสสิก',
   font: 'Noto Serif Thai', fontCss: 'Noto+Serif+Thai:wght@400;600;700', fx: 'sepia',
   bot: 'a Victorian steampunk brass telegraph-telephone. Messages are telegrams, calls go through a brass receiver. Use period-appropriate language and never mention modern technology.',
   pv: { bez: '#a37a2c', scr: 'linear-gradient(#efe0bf,#d9c08e)', bar: 'linear-gradient(#d6b25e,#8c6a2a)', bin: '#fff5dc', bout: '#8a4b1e', ink: '#3a2a18' } },
 { id: 'jade', name: 'หยกโบราณ', year: 'ย้อนยุคตะวันออก', sub: 'หยกเขียวขอบทอง กระดาษสา ภูเขาหมึกจีน ตราประทับแดง',
   font: 'Noto Serif Thai', fontCss: 'Noto+Serif+Thai:wght@400;600;700', fx: 'mist',
   bot: 'an ancient eastern jade talisman that carries written messages and voices between people. Use historical, in-world wording and never mention modern technology.',
   pv: { bez: '#2f7d5b', scr: 'linear-gradient(#f4efe2,#e6dcc4)', bar: 'linear-gradient(#2f7d5b,#1d5a40)', bin: '#fffcf2', bout: '#2f7d5b', ink: '#1f2a22' } },
];
function ppEraRule(id, o) {
 const F = `#pp-frame.pp-era-${id}.pp-era-${id}`;
 const r = [];
 r.push(`${F}{${o.vars || ''}font-family:${o.family} !important;background:${o.screen} !important;box-shadow:${o.bezel} !important;border-radius:${o.radius || '40px'} !important;color:var(--pp-txt);}`);
 r.push(`@media (max-width:440px){${F}{box-shadow:none !important;border-radius:0 !important;}}`);
 r.push(`${F} *{font-family:inherit !important;}`);
 if (o.wp) r.push(`${F} #pp-home-wp{background:${o.wp} !important;background-size:cover !important;filter:none !important;}`);
 if (o.home) r.push(`${F} #pp-home{${o.home}}`);
 if (o.clock) r.push(`${F} .pp-home-clock{${o.clock}}`);
 if (o.homeText) r.push(`${F} #pp-home-date,${F} #pp-home .pp-label{${o.homeText}}`);
 if (o.icon) r.push(`${F} .pp-icon{${o.icon}}`);
 r.push(`${F} .pp-icon::after{${o.iconAfter || 'display:none !important;'}}`);
 if (o.iconSvg) r.push(`${F} .pp-icon > svg{${o.iconSvg}}`);
 if (o.label) r.push(`${F} .pp-label{${o.label}}`);
 if (o.bar) r.push(`${F} .pp-nav,${F} .pp-chat-header,${F} .pp-tabs{${o.bar}}`);
 if (o.barText) r.push(`${F} .pp-nav-title,${F} .pp-chat-hdr-name,${F} .pp-nav .pp-nav-action,${F} .pp-nav .pp-nav-back,${F} .pp-chat-header .pp-nav-action,${F} .pp-chat-header .pp-nav-back{${o.barText}}`);
 if (o.body) r.push(`${F} .pp-screen:not(#pp-home):not(#pp-scr-call):not(#pp-scr-callend){background:${o.body} !important;}`);
 if (o.lt) r.push(`${F} .pp-lt{${o.lt}}`);
 if (o.card) r.push(`${F} .pp-card,${F} .pp-widget,${F} #pp-px-today,${F} .pp-px-item,${F} .pp-kwstat div{${o.card}}`);
 if (o.btn) r.push(`${F} .pp-btn{${o.btn}}`);
 if (o.btnP) r.push(`${F} .pp-btn.primary,${F} .pp-gen,${F} .pp-seg button.on{${o.btnP}}`);
 if (o.input) r.push(`${F} .pp-inputbar{${o.inputbar || ''}} ${F} .pp-input,${F} .pp-input-line,${F} .pp-search{${o.input}}`);
 if (o.bin) r.push(`${F} .pp-brow.in .pp-bubble{${o.bin}}`);
 if (o.bout) r.push(`${F} .pp-brow.out .pp-bubble{${o.bout}}`);
 if (o.dock) r.push(`${F} #pp-dock{${o.dock}}`);
 if (o.island) r.push(`${F} #pp-island{${o.island}}`);
 if (o.extra) r.push(o.extra.replace(/F\b/g, F));
 return r.join('\n');
}
// ── งบโทเคน ──
const PP_BR_DROP_ORDER = ['inv_ui', 'inv_posts', 'inv_stickers', 'news', 'social', 'story', 'board', 'feed', 'life', 'wallet', 'inv_contacts', 'groupcall'];
// ── แนวโรลสำเร็จรูป ──
const PP_GENRES = [
 { id: 'romance', name: 'โรแมนซ์ / ดราม่ารัก', sub: 'อ่านไม่ตอบ พิมพ์แล้วลบ หึงสตอรี่ นัดเดต',
   mods: ['msg', 'groupcall', 'story', 'feed', 'life', 'social'], kw: ['feed', 'life', 'social'], pace: 'normal',
   line: `GENRE romance/drama: phone life is emotional — read-but-no-reply, late-night texts, typing then stopping, jealousy over stories and likes, date plans and anniversaries in the calendar, a photo that says more than words.` },
 { id: 'mystery', name: 'สืบสวน / สยองขวัญ', sub: 'เบอร์แปลก สายเงียบ รูปประหลาด ถูกแฮ็ก',
   mods: ['msg', 'groupcall', 'life', 'news', 'board'], kw: ['news', 'board'], pace: 'normal',
   line: `GENRE mystery/horror: the phone is unsettling — messages and calls from unknown numbers, silent calls, photos nobody remembers taking, shared locations that make no sense, a hacked account, coded messages. Keep every clue consistent across turns.` },
 { id: 'school', name: 'โรงเรียน / มหาลัย', sub: 'กลุ่มห้อง ประกาศ คะแนน ข่าวลือบอร์ด',
   mods: ['msg', 'groupcall', 'feed', 'story', 'board', 'life', 'news'], kw: ['feed', 'story', 'news', 'life'], pace: 'busy',
   line: `GENRE school/university: class group chats, teacher announcements, exam results by email, class schedule and exams in the calendar, rumours on the school board, classmates posting stories.` },
 { id: 'office', name: 'ออฟฟิศ / ทำงาน', sub: 'อีเมลงาน หัวหน้าทักนอกเวลา เงินเดือน ประชุม',
   mods: ['msg', 'groupcall', 'life', 'wallet'], kw: ['wallet'], pace: 'normal',
   line: `GENRE office/work: work emails, the boss texting after hours, payday, meetings in the calendar, a work group chat and a separate gossip group.` },
 { id: 'idol', name: 'คนดัง / ไอดอล', sub: 'ยอดฟอลพุ่ง ไลฟ์ แฟนคลับ แอนตี้ ข่าวฉาว',
   mods: ['msg', 'groupcall', 'feed', 'story', 'social', 'news', 'life'], kw: ['news', 'life'], pace: 'busy',
   line: `GENRE celebrity/idol: follower spikes, fans and antis flooding the comments, a manager controlling what gets posted, scandal rumours in the news, livestreams, paparazzi photos.` },
 { id: 'mafia', name: 'มาเฟีย / อาชญากรรม', sub: 'โค้ดลับ โอนเงินใต้ดิน ถูกติดตาม ดักฟัง',
   mods: ['msg', 'groupcall', 'wallet', 'life'], kw: ['life'], pace: 'quiet',
   line: `GENRE crime/mafia: burner-phone habits, short coded texts, untraceable transfers, location tracking, fear of wiretaps, calls from unknown numbers. Nobody says anything incriminating in plain words.` },
 { id: 'family', name: 'ครอบครัว / ชีวิตประจำวัน', sub: 'กลุ่มบ้าน สติกเกอร์สวัสดีตอนเช้า บิล สั่งกับข้าว',
   mods: ['msg', 'groupcall', 'wallet', 'life', 'feed'], kw: ['feed', 'wallet'], pace: 'normal',
   line: `GENRE family/slice of life: a family group chat, parents sending good-morning stickers, bills and small transfers, food orders, pickups and appointments in the calendar.` },
 { id: 'fantasy', name: 'แฟนตาซี / ย้อนยุค', sub: 'ใช้กับยุคกระจกเวท ทองเหลือง หรือหยกโบราณ',
   mods: ['msg', 'groupcall', 'wallet'], kw: ['wallet'], pace: 'quiet', era: 'fantasy',
   line: `GENRE fantasy/period: the device is part of the world's magic or technology — keep every phone event in-world, never mention modern apps or the internet.` },
 { id: 'scifi', name: 'ไซไฟ / อนาคต', sub: 'ผู้ช่วย AI หุ่นยนต์ สแกนร่างกาย',
   mods: ['msg', 'groupcall', 'life', 'news', 'feed'], kw: ['news', 'feed'], pace: 'normal', era: 'hologram',
   line: `GENRE science fiction: the device has an AI assistant, people chat with robots and AIs, body-scan and health alerts, news from other colonies.` },
];
const PP_CH_TYPES = ['unknown', 'reveal', 'seen', 'typing', 'msg_react', 'edit', 'leak'];
// ── ค้นหาในแชทตามชนิด ──
const PP_CH_FILTERS = [
 ['#รูป', 'รูป'], ['#เสียง', 'เสียง'], ['#ตำแหน่ง', 'ตำแหน่ง'], ['#ลิงก์', 'ลิงก์'], ['#ดาว', 'ติดดาว'], ['#ฉัน', 'ของฉัน'], ['#เขา', 'ของเขา'], ['#แก้', 'แก้ไขแล้ว'],
];
const PP_FD_CROWD = ['มาแล้ววว', 'สวยมาก', 'รอนานแล้ว', 'ทักทายค่า', 'ใครมาจากฟีดบ้าง', 'เสียงเบาไปนิด', 'ไลฟ์ยาว ๆ นะ', 'คิดถึงงง', 'ขอเพลงหน่อย', 'ฮาาา', 'กดใจรัว ๆ', 'แชร์แล้วนะ'];
// ── วิดีโอคอล: สีหน้า ──
const PP_CL_FACE_WORDS = {
 joy: ['ฮ่า', '555', 'ดีใจ', 'สนุก', 'ยิ้ม', 'เย้', 'haha', 'lol', 'yay', 'glad', 'happy'],
 love: ['รัก', 'คิดถึง', 'หอม', 'จุ๊บ', 'ที่รัก', 'love', 'miss you', 'darling'],
 sadness: ['เสียใจ', 'ร้องไห้', 'เศร้า', 'ขอโทษ', 'เหงา', 'sorry', 'sad', 'cry'],
 anger: ['โกรธ', 'บ้า', 'หงุดหงิด', 'เงียบ!', 'หุบปาก', 'angry', 'shut up', 'damn'],
 surprise: ['หา?', 'จริงดิ', 'เฮ้ย', 'อะไรนะ', 'ตกใจ', 'what?', 'really?', 'no way'],
 fear: ['กลัว', 'น่ากลัว', 'ช่วยด้วย', 'scared', 'afraid'],
 embarrassment: ['เขิน', 'อาย', 'แหม', 'embarrass', 'blush'],
};
const PP_CL_FACES = ['neutral', 'joy', 'love', 'sadness', 'anger', 'surprise', 'fear', 'embarrassment'];
// ── สภาพอากาศ ──
const PP_WD_WX = [
 ['storm', /ฟ้าร้อง|ฟ้าผ่า|พายุ|storm|thunder|typhoon|lightning/i, 'พายุฝนฟ้าคะนอง', 'drop'],
 ['snow', /หิมะ|snow|blizzard/i, 'หิมะตก', 'cloud'],
 ['rain', /ฝน|rain|drizzle|shower/i, 'ฝนตก', 'drop'],
 ['fog', /หมอก|fog|mist|haze|ฝุ่น|pm ?2\.5|smog/i, 'หมอก', 'cloud'],
 ['wind', /ลมแรง|wind|gale/i, 'ลมแรง', 'cloud'],
 ['cloud', /เมฆ|ครึ้ม|cloud|overcast|grey|gray/i, 'เมฆมาก', 'cloud'],
 ['hot', /ร้อน|hot|heat|scorch/i, 'ร้อนจัด', 'sun'],
 ['sun', /แดด|ฟ้าใส|sun|clear|bright/i, 'แดดดี', 'sun'],
 ['cold', /หนาว|เย็น|cold|chilly|freez/i, 'อากาศหนาว', 'cloud'],
];
// ── ข่าวลือ ──
const PP_WD_RUMOR_TPL = [
 t => `ได้ยินมาว่า${t} จริงป่ะ`,
 t => `เฮ้ย มีคนเล่าว่า${t} อะ`,
 t => `แกรู้ยัง ${t}`,
 t => `ตอนนี้ใคร ๆ ก็พูดกันว่า${t}`,
];
// ── ชื่อแอพตามยุค ──
const PP_LK_ERA_LABELS = {
 mono: { messages: 'ข้อความ', calllog: 'รายชื่อ', feed: 'WAP', wallet: 'เติมเงิน', music: 'เสียงเรียกเข้า', settings: 'ตั้งค่าเครื่อง', pet: 'เลี้ยงสัตว์', pxcal: 'ออแกไนเซอร์' },
 flip: { messages: 'SMS / MMS', calllog: 'สมุดโทรศัพท์', feed: 'บล็อก', music: 'เครื่องเล่น MP3', pxphotos: 'แกลเลอรี', wallet: 'เติมเงิน', board: 'เว็บบอร์ด', pxmail: 'อีเมล WAP' },
 qwerty: { messages: 'แชทพิน', calllog: 'โทรศัพท์', feed: 'บล็อก', pxmail: 'อีเมลพุช', pxphotos: 'กล้อง', pxcal: 'ปฏิทินงาน', music: 'มีเดีย' },
 skeuo: { messages: 'SMS', feed: 'ฟีดเพื่อน', pxphotos: 'อัลบั้มรูป', wallet: 'สมุดบัญชี', pxcal: 'ปฏิทิน', pxmap: 'แผนที่', board: 'ฟอรัม' },
 metro: { messages: 'messaging', calllog: 'phone', feed: 'me', pxphotos: 'photos', music: 'music+videos', settings: 'settings', pxmail: 'mail', wallet: 'wallet', pxcal: 'calendar', pxmap: 'maps', pxshop: 'store', helper: 'people', board: 'forums', pet: 'games', period: 'health' },
 holo: { messages: 'ข้อความ', calllog: 'โทรออก', pxphotos: 'แกลเลอรี', feed: 'โซเชียล', pxshop: 'ช็อป' },
 y2k: { messages: 'แชท', feed: 'ไดอารี่', music: 'เพลงโปรด', pxphotos: 'สติกเกอร์ภาพ', pet: 'เพื่อนตัวจิ๋ว', board: 'กระทู้' },
 cyber: { messages: 'ช่องสัญญาณ', calllog: 'ลิงก์เสียง', feed: 'เน็ตฟีด', wallet: 'เครดิต', pxmap: 'ระบบนำทาง', pxphotos: 'ความจำภาพ', helper: 'AI', settings: 'เฟิร์มแวร์', pxmail: 'ดาต้าแพ็ก', pxshop: 'โดรนส่งของ', music: 'ซินธ์', period: 'ไบโอมอนิเตอร์', board: 'ดาร์กบอร์ด' },
 hologram: { messages: 'ส่งความคิด', calllog: 'โฮโลคอล', feed: 'สตรีม', pxphotos: 'ความทรงจำ', pxmap: 'พิกัด', settings: 'แกนระบบ', wallet: 'หน่วยพลังงาน', helper: 'ผู้ช่วยจิต', pxshop: 'เทเลพอร์ตของ' },
 fantasy: { messages: 'สาส์นเวท', calllog: 'กระจกสื่อสาร', feed: 'กระดานประกาศ', wallet: 'ถุงเหรียญ', music: 'พิณ', pxmap: 'แผนที่โบราณ', pxcal: 'ปฏิทินจันทรา', pxmail: 'ม้วนสาส์น', pxphotos: 'ภาพเวท', pxshop: 'นกส่งของ', helper: 'ภูตผู้ช่วย', settings: 'ตำรา', pet: 'สัตว์อสูร', board: 'กระดานกิลด์', period: 'รอบจันทร์' },
 steam: { messages: 'โทรเลข', calllog: 'ท่อพูด', feed: 'หนังสือพิมพ์', wallet: 'กระเป๋าเหรียญ', music: 'หีบเพลง', pxmail: 'ไปรษณีย์', pxphotos: 'ภาพถ่ายเงิน', pxcal: 'สมุดนัด', settings: 'เฟือง', helper: 'หุ่นกล', pxshop: 'ส่งพัสดุ', pxmap: 'แผนที่เดินเรือ' },
 jade: { messages: 'สาส์น', calllog: 'ส่งเสียง', feed: 'กระดานข่าว', wallet: 'ถุงเงิน', music: 'ดนตรี', pxmap: 'แผนที่แคว้น', pxcal: 'ปฏิทินจันทรคติ', pxmail: 'ม้วนหนังสือ', pxphotos: 'ภาพวาด', helper: 'ที่ปรึกษา', settings: 'ตำรับ', pet: 'สัตว์วิเศษ', board: 'ป้ายประกาศ', pxshop: 'ม้าเร็วส่งของ' },
};
// ── เสียงข้อความรายคน ──
const PP_LK_TONES = {
 ding: { name: 'ติ๊ง', n: [[880, 0, .12], [1320, .1, .22]] },
 tri: { name: 'สามโน้ต', n: [[784, 0, .09], [988, .09, .09], [1175, .18, .16]] },
 chime: { name: 'กระดิ่งลม', n: [[1047, 0, .3], [1319, .08, .3], [1568, .16, .4]] },
 pop: { name: 'ป๊อป', n: [[520, 0, .06], [780, .05, .05]] },
 bubble: { name: 'ฟองน้ำ', n: [[400, 0, .12, 900]] },
 bell: { name: 'ระฆัง', n: [[660, 0, .7], [990, 0, .5]] },
 knock: { name: 'เคาะ', n: [[190, 0, .05], [190, .14, .05]] },
 retro: { name: 'ปุ่มกด', n: [[1200, 0, .08, 0, 'square'], [1600, .1, .08, 0, 'square']] },
};
// ── หน้าล็อก ──
const PP_LK_FONTS = {
 thin: { name: 'บางเฉียบ', css: 'font-weight:200;' },
 bold: { name: 'หนาหนัก', css: 'font-weight:800;letter-spacing:-2px;' },
 rounded: { name: 'มนกลม', css: "font-family:ui-rounded,'SF Pro Rounded','Varela Round',system-ui,sans-serif;font-weight:600;letter-spacing:-1px;" },
 serif: { name: 'มีเชิง', css: "font-family:'New York',Georgia,'Noto Serif Thai',serif;font-weight:400;letter-spacing:-1px;" },
 mono: { name: 'ดิจิทัล', css: "font-family:ui-monospace,'SF Mono',Menlo,monospace;font-weight:300;letter-spacing:0;" },
 hand: { name: 'ลายมือ', css: "font-family:'Itim',cursive;font-weight:400;letter-spacing:0;", font: 'Itim' },
 outline: { name: 'ตัวโปร่ง', css: 'font-weight:700;color:transparent !important;-webkit-text-stroke:2px var(--pp-lk-ink,#fff);' },
};
const PP_DT_APP = 'ปัดใจ';
// เก็บทุกอย่างของมือถือ (ตั้งค่า ธีม คอนแทกต์ แชท โพสต์ ไฮไลท์ ฯลฯ + รูปจากเครื่องถ้าเลือก) ไว้ที่ data.extensions['pocket-phone-full'] ของการ์ดตัวละคร
// แยกจากช่องโปรไฟล์ 'pocket-phone' เดิม จึงไม่ทับกัน · ไม่เข้า prompt ไม่กินโทเคน · ไม่รวม API Key (อยู่ใน localStorage ไม่อยู่ใน cfg)
const PP_FULL_KEY = 'pocket-phone-full';
// ★ [2.65.0] ธีมและหน้าตาล้วน ๆ ไม่มีแชท คอนแทกต์ หรือข้อมูลส่วนตัว จึงส่งการ์ดต่อได้
const PP_LOOK_KEYS = ['theme', 'accent', 'wallpaper', 'homeBlur'];
const PP_LIFE_PLAN = '00:00 นอนหลับ\n07:00 ตื่นนอนและเตรียมตัว\n09:00 ทำงานหรือเรียน\n12:00 พักกินข้าว\n13:00 ทำงานหรือเรียน\n18:00 เวลาว่าง\n23:00 นอนหลับ';
const PP_MOODS = ['อารมณ์ดี', 'สงบ', 'เหนื่อยนิดหน่อย', 'คึกคัก', 'คิดอะไรเพลินๆ', 'หงุดหงิดง่าย'];
const PP_SB_EVENTS = [
 'มีเบอร์แปลกโทรมาผิดคน', 'ข่าวด่วนเด้งขึ้นมา คนในเมืองพูดถึงกันทั่ว', 'เพื่อนเก่าทักมาหลังหายไปนาน',
 'พัสดุที่ไม่ได้สั่งมาส่งหน้าประตู', 'ฝนตกหนักจนสัญญาณเริ่มไม่เสถียร', 'แบตเตอรี่ใกล้หมดที่สุดตอนที่กำลังสำคัญ',
 'มีคนแอบกดไลก์โพสต์เก่าเมื่อหลายปีก่อน', 'ได้รับอีเมลปริศนาไม่มีชื่อผู้ส่ง',
];

export { PP_VERSION, MODULE_NAME, WALLPAPERS, CHAT_BGS, STORY_BGS, POST_BGS, HIST_LIMIT, HIST_PAGE, BOT_WALLET_DEFAULT, LS_MIRROR, PP_CMD_RX, PP_CMD_LINE_RX, TH_DAYS, TH_MONTHS, TH_MONTHS_FULL, PP_GX_FX_WORDS, PP_CURRENCIES, PP_MARK_RX, PP_HIDDEN_RX, PP_GROUP_RX, PERIOD_SYMPTOMS, PERIOD_MOODS, PERIOD_FLOWS, NOTE_TTL, STORY_TTL, GHOST_SURNAME, GHOST_TAIL, PP_HANDLE_RX, PP_DRAMA_PROMPT_SAMPLE, _ppTheme, PP_THEMES, PP_LAYOUTS, PP_SHAPES, PP_CLOCKS, PP_WIDGETS, PP_TAILS, PP_ICONSETS, PP_DECOSLOTS, PP_PATTERNS, PP_LISTSTYLES, PP_GLYPH_PATHS, PP_FONTS, PP_FREE_ELEMS, PP_BOARD_ROOMS, PP_ERR_KEY, PP_ERR_MAX, PP_CRUMB_MAX, PP_NO_LARGETITLE, CATCH_ITEMS, PP_DEV_CODE, MEMORY_ICONS, MEMORY_LEVELS, FISH_LOOT, BUBBLE_KINDS, MOUSE_KINDS, PP_BAVATAR_HUES, PP_CROP_RATIOS, PP_TZ_CITIES, PP_WX_CITIES, PET_SHOP, PP_SET_GROUPS, PP_SYNC_FRAME_START, PP_SYNC_FRAME_END, PP_LEGACY_SYNC_START_RX, PP_LEGACY_SYNC_DONE_G, PP_ECHO_KILL, PP_FIELD_ALIAS, PP_TYPE_ALIAS, PP_KEY_RE_ONE, PP_WRAP_RE_G, PP_PX_SPEED, PP_PX_FOCUS, PP_PX_INSPECT_RX, PP_PX_SHOP, PP_PX_FEE, PP_PX_SWITCHES, PP_ERA_ALL_APPS, PP_ERAS, ppEraRule, PP_BR_DROP_ORDER, PP_GENRES, PP_CH_TYPES, PP_CH_FILTERS, PP_FD_CROWD, PP_CL_FACE_WORDS, PP_CL_FACES, PP_WD_WX, PP_WD_RUMOR_TPL, PP_LK_ERA_LABELS, PP_LK_TONES, PP_LK_FONTS, PP_DT_APP, PP_FULL_KEY, PP_LOOK_KEYS, PP_LIFE_PLAN, PP_MOODS, PP_SB_EVENTS };
