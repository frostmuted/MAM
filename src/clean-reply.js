// MAM · ด่านกรองข้อความจากโมเดล
const _THOUGHT_TAGS = 'think|thinking|thought|thoughts|reason|reasoning|reflection|reflect|analysis|analyze|analyzing|plan|planning|planner|strategy|scratchpad|inner[_ ]?monologue|monologue|cot|meta|system|note[_ ]?to[_ ]?self';

function cleanReply(t) {
 let s = String(t || '');
 s = s.replace(new RegExp(`<(${_THOUGHT_TAGS})[^>]*>[\\s\\S]*?<\\/(?:${_THOUGHT_TAGS})>`, 'gi'), '');
 s = s.replace(new RegExp(`<(${_THOUGHT_TAGS})[^>]*>[\\s\\S]*`, 'gi'), '');
 s = s.replace(new RegExp(`^\\s*(?:${_THOUGHT_TAGS})\\s*[:：].*$`, 'gim'), '');
 s = s.replace(/\(\([\s\S]*?\)\)/g, '');
 s = s.replace(/<!--[\s\S]*?-->/g, ''); // ★ กันบอท echo Action Log กลับมา
 s = s.replace(/\[AWAY\s+[^\]]{1,60}\]/gi, '');   // ★ 2.19.0
 s = s.replace(/\[BACK\]\s*["“]?[^"”\n]*["”]?/gi, '');   // ★ 2.23.0
 s = s.replace(/\[LATER\s+[^\]]{1,12}\]\s*["“]?[^"”\n]*["”]?/gi, '');   // ★ 2.20.0
 s = s.replace(/\[REACT\s*[^\]\s]{1,8}\s*\]/gi, '');
 s = s.replace(/\[\[POCKET_PHONE_SYNC_V2\]\][\s\S]*?\[\[\/POCKET_PHONE_SYNC_V2\]\]/gi, '');
 // ★ 2.9.12 แท็กโดดที่ไม่มีคู่ ต้องลบให้ถูกทิศ ไม่งั้นคำตอบจริงหายไปด้วย
 // แท็กปิดโดด = เนื้อบล็อกอยู่ข้างหน้า ลบตั้งแต่ต้นถึงแท็ก แล้วเก็บที่เหลือไว้
 s = s.replace(/^[\s\S]*?\[\[\/POCKET_PHONE_SYNC_V2\]\]/i, '');
 // แท็กเปิดโดด = เนื้อบล็อกอยู่ข้างหลัง ลบตั้งแต่แท็กจนจบ
 s = s.replace(/\[\[POCKET_PHONE_SYNC_V2\]\][\s\S]*/i, '');
 // บรรทัดสถานะมือถือที่เราฉีดเข้าไปเอง ห้ามให้ย้อนออกมาเป็นบทพูด
 s = s.replace(/^.*(?:phone is idle on the home screen|Pocket Phone UI state|POCKET_PHONE_SYNC).*$/gim, '');
 // รหัสข้อความภายใน เช่น mzcw30q9g4n48:ชื่อ:ข้อความ ที่หลุดมาจากบล็อกสถานะ
 // รหัสจริงคือ m ตามด้วยเวลาเข้ารหัสฐานสามสิบหก ตัวเลขจึงกระจายอย่างน้อยสามตัว
 // และมีตัวเลขอยู่ในหกตัวแรกเสมอ ต่างจากชื่อคนอย่าง mydearfriend หรือ marshmallow123
 const MIDRX = '(?=m[a-z0-9]{10,16}\\s*:)(?=m[a-z]{0,4}\\d)m(?:[a-z]*\\d){3,}[a-z0-9]*';
 s = s.replace(new RegExp(`^\\s*\\/?\\s*${MIDRX}\\s*:.*$`, 'gim'), '');
 s = s.replace(new RegExp(`\\/\\s*${MIDRX}\\s*:[^/\\n]*`, 'gi'), '');
 s = s.replace(/<\/?[a-z][^>]*>/gi, '');
 return s.trim();
}

export { _THOUGHT_TAGS, cleanReply };
