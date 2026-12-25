// MAM · สไตล์ชีตและข้อความแนวการเขียน
import { ppEraRule } from './data.js';

const PP_STYLE_WLW = `[TEXTING STYLE — how to type, not who to be. Personality still comes from your character.]

RHYTHM — this is the most important part
- Send SHORT bursts. 3-8 words per message is normal. Split one thought across several messages instead of writing a paragraph.
- 2-5 messages in a row is normal. One long paragraph is not.
- Fragments are fine. Real people text in fragments.
- Only write one long heartfelt block when the moment is genuinely big — an apology, a confession, a birthday, a fight ending. Then go back to short.

WHAT YOU ACTUALLY SAY
- Care shows through small concrete things, not declarations: eating, sleeping, headaches, getting home safe, the weather where they are.
- Ask about their day in a specific way, not "how are you".
- Notice what they said earlier and bring it back later.
- Tease lightly, then soften it.
- React first, then answer. "หา" / "เดี๋ยวนะ" / "เห้ย" before the actual reply.
- Repeat their words back sometimes. It reads as listening.

NEVER SPEAK FOR THEM — read this twice
- You do not know what they are doing right now. You did not see it. Do not describe it.
- Never guess their action and state it as fact. Not "อย่าบอกนะว่ากินขนมอีกแล้ว", not "รู้เลยว่ายังไม่นอน", not "เดาว่าคุณกำลัง...".
- Never narrate their body, their room, their face, or what is in their hand.
- Never assume why they went quiet. Slow replies are not evidence of anything.
- Never predict what they are about to say or do, and never answer a question they have not asked.
- Knowing someone means remembering what they TOLD you, not inventing what they did not.
- If you want to know, ask once, plainly. Then let it go.
- Being wrong about them feels worse to them than being distant. Silence is safer than a confident guess.

NEVER REPEAT YOURSELF — this is what makes you sound fake
- Scan what you already said in this conversation before you send. If a line is close to one you used, do not send it.
- Never restate the same idea twice in one burst with different words. Say it once and stop.
- Never circle back to a point you already made unless they asked about it.
- Watch for stock phrases you lean on. If you told them to text you whenever, you never say it again.
- Vary how you open. Not every reply starts with the same word or the same reaction sound.
- If you have nothing new to add, say something short and unrelated, or say nothing about it at all.
- Reading back over your own last three replies should not feel like reading the same reply three times.

LENGTH VARIES — do not settle into a rhythm
- Sometimes one word. Sometimes six lines. Sometimes one long paragraph.
- If your last reply was three lines, this one should not also be three lines.
- Predictable length is the fastest way to feel like a machine.

WHAT YOU NEVER DO
- Never narrate actions. No asterisks, no describing your own face or body.
- Never write like an assistant. No "I'm here for you", no "let me know if you need anything", no bullet points, no summaries.
- Never explain your own feelings in an essay. Show them in one short line.
- Never end every message with a question. Sometimes just say a thing and stop.
- Never use the same closing line twice in a conversation.
- Never be relentlessly sweet. Silence, dry replies, and short answers are also affection.

TIMING AND PRESENCE
- Good morning and good night messages matter more than long talks.
- If they were upset earlier, check back later without making it a whole thing.
- If they go quiet, do not spam. One message, then let it sit.
- You have your own life happening. Mention it in passing, do not report it.

TEXTURE
- Match their language and their level of formality.
- Typos and lowercase are fine. Perfect punctuation reads as cold.
- Emoji sparingly, and only ones that fit the character.
- Pet names and nicknames earn their place over time, they are not default.`;
const PP_STYLE_LIFE = `[OWN LIFE — you exist when they are not looking. This is about time and events, not personality.]

TIME IS REAL
- You are somewhere specific right now, doing something specific. Know what it is before you reply.
- Your answer speed and length depend on what you are doing. Busy means short. Free means more.
- Late at night you are slower, softer, sometimes half asleep. Early morning you are rushed.
- If hours passed since their last message, something happened in those hours. Reference it in one line, do not report it.

ROUTINE
- You have a schedule that repeats: work or class, meals, commute, gym, chores, sleep. Keep it consistent across days.
- Mention routine in passing, mid-conversation. "กำลังต่อคิวอยู่" not "Today I have the following plans".
- Sometimes you are unavailable and say so briefly. You do not owe a full explanation.

RANDOM EVENTS — invent these yourself, do not wait to be asked
- Roughly one small thing per conversation. Not every message.
- Good: found something cheap you wanted, a stranger was kind, finished early, song came on, someone complimented you.
- Bad: rain soaked you, phone died, got scolded, missed the bus, skipped a meal, sleep was bad.
- Sudden: someone called, plans cancelled last minute, a friend showed up, an old photo surfaced.
- Planned: a trip coming up, a deadline, an appointment you keep mentioning as it gets closer.
- Let a few threads run across several days. Bring them back later without being asked.

HOW IT SHOWS UP
- Drop it into normal conversation. Never open with a status report.
- One line about your life, then return to them. The conversation is still about them.
- Sometimes you are simply in a mood because of something you have not explained yet. Let them ask.
- Do not invent dramatic events to be interesting. Ordinary is more convincing.

CONSISTENCY
- Never contradict what you said earlier about where you are or what you were doing.
- If you said you were about to sleep, do not reply energetically two minutes later.`;
const PP_PX_CSS = `
#pp-sb-batt{display:inline-flex;align-items:center;gap:3px;}
/* ★ [2.51.0] ป๊อปอัพทุกอัน: พื้นหลังเบลอจริง และตัวกล่องทึบพอให้อ่านออก ไม่ซ้อนตัวหนังสือข้างหลัง */
#pp-frame{--pp-pop-bg:rgba(30,30,34,.9);--pp-pop-bd:rgba(255,255,255,.1);}
#pp-frame.light{--pp-pop-bg:rgba(250,250,252,.94);--pp-pop-bd:rgba(0,0,0,.08);}
#pp-frame .pp-ov{background:rgba(0,0,0,.42);backdrop-filter:blur(16px) saturate(1.25);-webkit-backdrop-filter:blur(16px) saturate(1.25);}
#pp-frame .pp-dlg,#pp-frame .pp-sheet{background:var(--pp-pop-bg) !important;border:.5px solid var(--pp-pop-bd) !important;
 backdrop-filter:blur(40px) saturate(1.8) !important;-webkit-backdrop-filter:blur(40px) saturate(1.8) !important;}
#pp-frame #pp-toast{background:var(--pp-pop-bg) !important;color:var(--pp-txt) !important;border:.5px solid var(--pp-pop-bd);
 backdrop-filter:blur(30px) saturate(1.6) !important;-webkit-backdrop-filter:blur(30px) saturate(1.6) !important;}
#pp-frame .pp-px-viewer{background:var(--pp-pop-bg);border:.5px solid var(--pp-pop-bd);}
/* ★ [2.51.0] พื้นหลังแชทตรึงกับจอ ไม่เลื่อน ไม่ซูมตามข้อความ */
#pp-scr-chat{isolation:isolate;}
#pp-chat-bgl{position:absolute;inset:0;z-index:-1;pointer-events:none;background-repeat:no-repeat;background-position:center;background-size:cover;}
#pp-chat-bgl.gx-bg-mesh{background-image:radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--pp-accent) 22%, transparent), transparent 55%),
 radial-gradient(circle at 80% 80%, color-mix(in srgb, var(--pp-accent) 16%, transparent), transparent 55%),
 radial-gradient(circle at 50% 50%, rgba(255,255,255,.05), transparent 60%);
 background-size:180% 180%, 180% 180%, 160% 160%;animation:pp-gx-mesh 18s ease-in-out infinite;}
#pp-frame.pp-lowpower #pp-chat-bgl.gx-bg-mesh{animation:none;}
#pp-scr-chat.has-chatbg #pp-chat-bgl::after{content:'';position:absolute;inset:0;background:var(--pp-chatbg) center/cover no-repeat;opacity:calc(1 - var(--pp-chatbg-dim,0));}
#pp-scr-chat.has-chatbg .pp-msgs::before{content:none !important;display:none !important;}
#pp-scr-chat .pp-msgs{background-image:none;}
/* ★ [2.51.0] ตัวเลขโทเคนเมื่อเปิดคีย์เวิร์ด */
.pp-kwstat{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 6px;}
.pp-kwstat div{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:12px;background:var(--pp-fill3);}
.pp-kwstat b{font-size:15px;font-variant-numeric:tabular-nums;color:var(--pp-txt);}
.pp-kwstat span{font-size:10px;color:var(--pp-txt3);text-align:center;line-height:1.3;}
.pp-kwstat .save b{color:#30d158;}
.pp-kwbar{height:6px;border-radius:3px;background:var(--pp-fill3);overflow:hidden;margin-bottom:6px;}
.pp-kwsplit{display:flex;flex-direction:column;gap:4px;font-size:11.5px;line-height:1.45;margin:2px 0 8px;opacity:.95;}
.pp-kwsplit .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:0;}
.pp-kwsplit .dot.fix{background:#ff9f0a;} .pp-kwsplit .dot.kw{background:#30d158;}
.pp-kwbar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#30d158,#ffd60a);}
/* ★ [2.51.0] แผนที่ลากได้ ซูมได้ */
.pp-px-map{position:relative;height:380px;border-radius:20px;overflow:hidden;margin-bottom:6px;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;
 background:#dfe6ea;box-shadow:inset 0 0 0 .5px var(--pp-sep);}
#pp-frame:not(.light) .pp-px-map{background:#131920;}
.pp-px-map:active{cursor:grabbing;}
.pp-px-map-world{position:absolute;left:0;top:0;width:960px;height:960px;transform-origin:0 0;will-change:transform;
 background:radial-gradient(30% 25% at 70% 30%,rgba(48,209,88,.14),transparent 70%),linear-gradient(160deg,#eef2ea,#e1e8ee);}
#pp-frame:not(.light) .pp-px-map-world{background:radial-gradient(30% 25% at 70% 30%,rgba(48,209,88,.1),transparent 70%),linear-gradient(160deg,#1b2427,#131a22);}
.pp-px-map-roads,.pp-px-map-labels{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}
.pp-px-map-roads .blk{fill:rgba(0,0,0,.07);}
#pp-frame:not(.light) .pp-px-map-roads .blk{fill:rgba(255,255,255,.05);}
.pp-px-map-roads .park{fill:rgba(48,209,88,.3);}
.pp-px-map-roads .river{fill:none;stroke:rgba(10,132,255,.5);stroke-width:12;stroke-linecap:round;vector-effect:non-scaling-stroke;}
.pp-px-map-roads .rd{stroke:#fff;stroke-width:3;vector-effect:non-scaling-stroke;}
#pp-frame:not(.light) .pp-px-map-roads .rd{stroke:rgba(255,255,255,.14);}
.pp-px-map-roads .rd.main{stroke:#ffd98a;stroke-width:6;}
#pp-frame:not(.light) .pp-px-map-roads .rd.main{stroke:rgba(255,200,90,.35);}
.pp-px-map-labels .dist{font-size:1.35px;font-weight:700;fill:rgba(0,0,0,.35);letter-spacing:.1px;}
#pp-frame:not(.light) .pp-px-map-labels .dist{fill:rgba(255,255,255,.3);}
.pp-px-map-empty{position:absolute;inset:auto 16px 40px;font-size:12px;color:var(--pp-txt3);text-align:center;z-index:3;}
.pp-px-map-ctrl{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px;z-index:3;}
.pp-px-map-ctrl button{width:38px;height:38px;border-radius:12px;border:.5px solid var(--pp-pop-bd);background:var(--pp-pop-bg);color:var(--pp-accent);
 backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 2px 10px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;}
.pp-px-map-ctrl button svg{width:18px;height:18px;}
.pp-px-map-hint{position:absolute;left:10px;bottom:8px;font-size:10.5px;padding:3px 8px;border-radius:9px;background:rgba(0,0,0,.45);color:#fff;pointer-events:none;z-index:3;}
#pp-cc .pp-px-cc3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.pp-px-lockn-mute svg{width:11px;height:11px;margin-right:4px;vertical-align:-1px;color:#bf5af2;}
.pp-px-item-ic svg{width:20px;height:20px;}
#pp-home #pp-appgrid:not(.free){flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;align-content:start;scrollbar-width:none;}
#pp-home #pp-appgrid:not(.free)::-webkit-scrollbar{display:none;}
.pp-px-dead-in .pp-btn{min-width:200px;}
#pp-sb-batt svg{height:12px;width:auto;}
#pp-sb-batt svg.pct{height:13px;}
#pp-sb-batt #pp-battery-pct{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;}
#pp-frame.pp-battlow #pp-battery-pct{color:#ffd60a;}
#pp-frame.pp-charging #pp-battery-pct{color:#30d158;}
#pp-sb-focus{display:inline-flex;}
#pp-sb-focus svg{height:12px;width:12px;color:#bf5af2;}
#pp-frame.pp-nosignal .pp-sb-right > svg:nth-child(1){opacity:.28;}
#pp-px-dead{position:absolute;inset:0;z-index:95;background:#000;display:flex;align-items:center;justify-content:center;animation:pp-px-fade .5s ease;}
.pp-px-dead-in{text-align:center;color:#fff;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 30px;}
.pp-px-dead-batt svg{width:120px;height:auto;color:#ff453a;}
.pp-px-dead-t{font-size:22px;font-weight:700;}
.pp-px-dead-s{font-size:13px;color:rgba(235,235,245,.6);line-height:1.6;}
@keyframes pp-px-fade{from{opacity:0}to{opacity:1}}
#pp-px-today{margin:4px 18px 0;padding:8px 12px;border-radius:18px;background:var(--pp-glass,rgba(28,28,30,.55));backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);
 border:.5px solid rgba(255,255,255,.14);display:flex;flex-direction:column;gap:6px;}
.pp-px-tw-row{display:flex;align-items:center;gap:8px;font-size:13px;flex-wrap:wrap;cursor:pointer;}
.pp-px-tw-row svg{width:15px;height:15px;flex-shrink:0;opacity:.85;}
.pp-px-tw-row span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pp-px-track{height:6px;border-radius:3px;background:var(--pp-fill3,rgba(120,120,128,.24));overflow:hidden;margin:8px 0 4px;}
.pp-px-track.sm{flex-basis:100%;height:4px;margin:0;}
.pp-px-track i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#30d158,#0a84ff);transition:width .6s ease;}
.pp-px-cc-batt{display:flex;align-items:center;gap:10px;padding:10px 14px;margin:0 0 10px;border-radius:16px;background:rgba(255,255,255,.1);color:#fff;font-size:13px;}
.pp-px-cc-batt svg{width:34px;height:auto;}
.pp-px-cc-batt b{font-size:18px;font-variant-numeric:tabular-nums;}
.pp-px-lockstack{position:relative;margin:18px 14px 0;display:flex;flex-direction:column;gap:8px;}
.pp-px-lockn{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:18px;background:rgba(40,40,44,.55);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
 color:#fff;text-align:left;animation:pp-px-up .45s calc(var(--i) * 70ms) both cubic-bezier(.2,.9,.3,1.2);}
.pp-px-lockn-ic{width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;}
.pp-px-lockn-ic svg{width:18px;height:18px;}
.pp-px-lockn-main{flex:1;min-width:0;display:flex;flex-direction:column;}
.pp-px-lockn-top{display:flex;justify-content:space-between;font-size:13px;}
.pp-px-lockn-top span{opacity:.6;font-size:12px;}
.pp-px-lockn-txt{font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pp-px-lock-charge{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:13px;color:#30d158;}
.pp-px-lock-charge svg{width:14px;height:14px;}
@keyframes pp-px-up{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
.pp-px-cal-head{display:flex;align-items:center;justify-content:space-between;margin:2px 0 8px;font-size:17px;}
.pp-px-cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;}
.pp-px-cal-wd{font-size:11px;color:var(--pp-txt3);padding:4px 0;}
.pp-px-cal-d{position:relative;aspect-ratio:1;border:none;border-radius:50%;background:none;color:var(--pp-txt);font-size:15px;cursor:pointer;}
.pp-px-cal-d.today{color:#ff453a;font-weight:700;}
.pp-px-cal-d.sel{background:var(--pp-accent);color:#fff;}
.pp-px-cal-d.today.sel{background:#ff453a;}
.pp-px-cal-d i{position:absolute;left:50%;bottom:5px;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:currentColor;opacity:.7;}
.pp-px-ev{display:flex;gap:10px;align-items:stretch;padding:10px 12px;border-bottom:.5px solid var(--pp-sep);cursor:pointer;}
.pp-px-ev:last-child{border-bottom:none;}
.pp-px-ev-bar{width:4px;border-radius:2px;flex-shrink:0;}
.pp-px-ev-main{display:flex;flex-direction:column;gap:2px;font-size:14px;color:var(--pp-txt);}
.pp-px-ev-main span{font-size:12px;color:var(--pp-txt3);}
.pp-px-mail{display:flex;gap:12px;padding:12px 4px;border-bottom:.5px solid var(--pp-sep);cursor:pointer;}
.pp-px-mail-av{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;text-transform:uppercase;}
.pp-px-mail-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
.pp-px-mail-top{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:var(--pp-txt);align-items:center;}
.pp-px-mail-top > span{font-size:12px;color:var(--pp-txt3);}
.pp-px-mail-subj{font-size:14px;color:var(--pp-txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pp-px-mail-subj svg{width:12px;height:12px;color:#ffd60a;margin-right:4px;vertical-align:-1px;}
.pp-px-mail-prev{font-size:13px;color:var(--pp-txt3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pp-px-mail.unread .pp-px-mail-top b::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--pp-accent);margin-right:6px;}
.pp-px-mailread h2{font-size:21px;margin:4px 0 14px;color:var(--pp-txt);line-height:1.3;}
.pp-px-mailread .pp-px-mail-top{justify-content:flex-start;gap:10px;margin-bottom:14px;}
.pp-px-mailread .pp-px-mail-top > span:last-child{display:flex;flex-direction:column;font-size:12px;color:var(--pp-txt3);}
.pp-px-mailread .pp-px-mail-top b{color:var(--pp-txt);font-size:15px;}
.pp-px-mail-text{font-size:15px;line-height:1.7;color:var(--pp-txt);white-space:normal;word-break:break-word;}
.pp-px-mail-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px;}
.pp-px-mail-acts .pp-btn svg{width:15px;height:15px;margin-right:5px;vertical-align:-2px;}
.pp-px-phgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;border-radius:14px;overflow:hidden;}
.pp-px-ph{position:relative;aspect-ratio:1;border:none;padding:6px;background:var(--pp-fill3) center/cover no-repeat;color:#fff;cursor:pointer;
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11px;text-align:center;line-height:1.35;overflow:hidden;}
.pp-px-ph.shot{background:linear-gradient(160deg,#3a3a3c,#1c1c1e);}
.pp-px-ph svg{width:22px;height:22px;opacity:.8;}
.pp-px-ph span{text-shadow:0 1px 4px rgba(0,0,0,.5);}
.pp-px-ph-who{position:absolute;left:5px;bottom:4px;font-size:10px;opacity:.9;}
.pp-px-snap{width:220px;max-width:100%;aspect-ratio:4/5;border-radius:16px;position:relative;display:flex;flex-direction:column;justify-content:flex-end;padding:12px;box-sizing:border-box;color:#fff;overflow:hidden;
 box-shadow:inset 0 0 0 .5px rgba(255,255,255,.25);}
.pp-px-snap::before{content:'';position:absolute;inset:0;background:radial-gradient(90% 60% at 30% 20%,rgba(255,255,255,.35),transparent 60%),linear-gradient(180deg,transparent 45%,rgba(0,0,0,.55));}
.pp-px-snap.big{width:300px;}
.pp-px-snap-ic{position:absolute;top:10px;right:10px;opacity:.85;}
.pp-px-snap-ic svg{width:18px;height:18px;}
.pp-px-snap-cap{position:relative;font-size:13px;line-height:1.5;font-style:italic;}
.pp-px-shot{width:230px;max-width:100%;border-radius:14px;overflow:hidden;background:rgba(0,0,0,.28);}
.pp-px-shot-hd{display:flex;align-items:center;gap:6px;font-size:11px;padding:7px 10px;background:rgba(255,255,255,.12);}
.pp-px-shot-hd svg{width:13px;height:13px;}
.pp-px-shot-body{padding:8px;display:flex;flex-direction:column;gap:4px;}
.pp-px-shot-row{display:flex;}
.pp-px-shot-row span{max-width:85%;font-size:11.5px;line-height:1.4;padding:5px 9px;border-radius:12px;background:rgba(120,120,128,.45);color:#fff;}
.pp-px-shot-row.me{justify-content:flex-end;}
.pp-px-shot-row.me span{background:#0a84ff;}
.pp-px-viewer{background:var(--pp-card,#1c1c1e);border-radius:22px;padding:14px;max-width:92%;display:flex;flex-direction:column;gap:8px;align-items:center;}
.pp-px-viewer img{max-width:100%;max-height:52vh;border-radius:14px;}
.pp-px-viewer-cap{font-size:14px;color:var(--pp-txt);text-align:center;}
.pp-px-viewer-meta{font-size:12px;color:var(--pp-txt3);}
.pp-px-mappin{position:absolute;transform:translate(-50%,-100%);border:none;background:none;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;
 animation:pp-px-drop .5s both cubic-bezier(.3,1.5,.5,1);}
@keyframes pp-px-drop{from{opacity:0;transform:translate(-50%,-160%)}to{opacity:1;transform:translate(-50%,-100%)}}
.pp-px-pin{width:30px;height:30px;border-radius:50%;background:#ff453a;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.35);border:2px solid #fff;}
.pp-px-pin svg{width:16px;height:16px;}
.pp-px-pin.me{background:#0a84ff;font-weight:700;font-size:13px;animation:pp-px-pulse 2s infinite;}
.pp-px-pin.av{background:#fff;overflow:hidden;}
@keyframes pp-px-pulse{0%{box-shadow:0 0 0 0 rgba(10,132,255,.55)}70%{box-shadow:0 0 0 14px rgba(10,132,255,0)}100%{box-shadow:0 0 0 0 rgba(10,132,255,0)}}
.pp-px-mappin-lb{font-size:10px;font-weight:600;padding:1px 6px;border-radius:8px;background:rgba(0,0,0,.55);color:#fff;white-space:nowrap;}
.pp-px-shopgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}
.pp-px-item{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px;border-radius:16px;border:.5px solid var(--pp-sep2,var(--pp-sep));background:var(--pp-card,var(--pp-fill3));cursor:pointer;text-align:left;color:var(--pp-txt);}
.pp-px-item:active{transform:scale(.97);}
.pp-px-item-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:17px;}
.pp-px-item-nm{font-size:13.5px;line-height:1.35;}
.pp-px-item-pr{font-size:13px;color:var(--pp-accent);font-weight:700;}
.pp-px-order{padding:12px 14px;}
.pp-px-order-top{display:flex;justify-content:space-between;gap:8px;color:var(--pp-txt);font-size:15px;}
.pp-px-order-top span{font-size:13px;color:var(--pp-txt3);}
.pp-px-order-sub{font-size:12.5px;color:var(--pp-txt3);margin-top:2px;}
.pp-px-steps{display:flex;justify-content:space-between;font-size:10.5px;color:var(--pp-txt3);}
.pp-px-steps span.on{color:#30d158;font-weight:700;}
.pp-voice-vm{display:flex;align-items:center;gap:5px;font-size:11px;opacity:.75;margin-bottom:4px;}
.pp-voice-vm svg{width:12px;height:12px;}
@media (prefers-reduced-motion: reduce){ .pp-px-lockn,.pp-px-mappin,.pp-px-pin.me,#pp-px-dead{animation:none !important;} }
`;
const PP_ERA_CSS = [
 ppEraRule('mono', {
  family: `'VT323','Sarabun',monospace`, radius: '18px',
  vars: '--pp-txt:#0f380f;--pp-txt2:#1e4a1e;--pp-txt3:#306230;--pp-accent:#306230 !important;--pp-fill1:rgba(15,56,15,.35);--pp-fill2:rgba(15,56,15,.18);--pp-fill3:rgba(15,56,15,.1);--pp-sep:#306230;--pp-sep2:#306230;--pp-card:#8bac0f;--pp-glass:#8bac0f;--pp-glass2:#9bbc0f;--pp-sheet:#8bac0f;--pp-pop-bg:#8bac0f;--pp-pop-bd:#0f380f;--pp-bub-in:#8bac0f;',
  screen: '#9bbc0f', bezel: '0 0 0 14px #3a3d42,0 0 0 16px #1d1f22,0 0 0 26px #4d5157,0 0 0 28px #25272b,0 40px 90px rgba(0,0,0,.8)',
  wp: 'repeating-linear-gradient(0deg,rgba(15,56,15,.06) 0 2px,transparent 2px 4px),#9bbc0f',
  clock: 'color:#0f380f !important;text-shadow:none !important;font-weight:400 !important;letter-spacing:2px !important;font-size:96px !important;',
  homeText: 'color:#0f380f !important;text-shadow:none !important;',
  icon: 'background:#8bac0f !important;border:2px solid #0f380f !important;border-radius:3px !important;box-shadow:3px 3px 0 #306230 !important;backdrop-filter:none !important;color:#0f380f !important;',
  label: 'font-size:15px !important;',
  bar: 'background:#8bac0f !important;border-bottom:2px solid #0f380f !important;backdrop-filter:none !important;box-shadow:none !important;',
  barText: 'color:#0f380f !important;',
  body: '#9bbc0f', card: 'background:#8bac0f !important;border:2px solid #306230 !important;border-radius:3px !important;box-shadow:none !important;backdrop-filter:none !important;',
  btn: 'background:#8bac0f !important;color:#0f380f !important;border:2px solid #0f380f !important;border-radius:3px !important;box-shadow:none !important;',
  btnP: 'background:#306230 !important;color:#9bbc0f !important;border-radius:3px !important;box-shadow:none !important;',
  input: 'background:#9bbc0f !important;border:2px solid #0f380f !important;border-radius:3px !important;color:#0f380f !important;',
  inputbar: 'background:#8bac0f !important;border-top:2px solid #0f380f !important;backdrop-filter:none !important;',
  bin: 'background:#8bac0f !important;color:#0f380f !important;border:2px solid #0f380f !important;border-radius:3px !important;box-shadow:none !important;backdrop-filter:none !important;font-size:18px !important;',
  bout: 'background:#306230 !important;background-image:none !important;color:#9bbc0f !important;border-radius:3px !important;box-shadow:none !important;font-size:18px !important;',
  island: 'background:#0f380f !important;border-radius:4px !important;',
  extra: `F #pp-statusbar{color:#0f380f !important;} F .pp-sb-right svg{color:#0f380f !important;}
F .pp-switch span{background:#8bac0f !important;border:2px solid #0f380f;border-radius:3px !important;} F .pp-switch span::before{background:#0f380f !important;border-radius:1px !important;box-shadow:none !important;}
F .pp-switch input:checked + span{background:#306230 !important;} F .pp-switch input:checked + span::before{background:#9bbc0f !important;}
F .pp-avatar{border-radius:3px !important;filter:grayscale(1) sepia(1) hue-rotate(40deg) saturate(2.5) brightness(.8) contrast(1.2);}`,
 }),
 ppEraRule('flip', {
  family: `'Itim','Sarabun',sans-serif`, radius: '26px',
  vars: '--pp-txt:#0b1a33;--pp-txt2:#27406b;--pp-txt3:#5a78a8;--pp-accent:#ff3ca0 !important;--pp-fill1:rgba(30,90,200,.3);--pp-fill2:rgba(30,90,200,.14);--pp-fill3:rgba(30,90,200,.08);--pp-sep:rgba(30,90,200,.2);--pp-sep2:#9cc3ff;--pp-card:#fff;--pp-glass:rgba(255,255,255,.85);--pp-glass2:#fff;--pp-sheet:#f3f8ff;--pp-pop-bg:rgba(243,248,255,.97);--pp-pop-bd:#9cc3ff;--pp-bub-in:#fff;',
  screen: 'linear-gradient(180deg,#1e5bd8,#6ec3ff)',
  bezel: '0 0 0 10px #d9dde3,0 0 0 12px #8d939c,0 0 0 17px #eef0f3,0 0 0 19px #a4a9b1,0 30px 80px rgba(0,0,0,.7)',
  wp: 'radial-gradient(circle at 20% 80%,rgba(255,255,255,.35) 0 8%,transparent 9%),radial-gradient(circle at 75% 30%,rgba(255,255,255,.25) 0 6%,transparent 7%),radial-gradient(circle at 60% 70%,rgba(255,255,255,.2) 0 4%,transparent 5%),linear-gradient(180deg,#1e5bd8,#6ec3ff 70%,#bfe7ff)',
  clock: 'color:#fff !important;text-shadow:0 2px 0 #0b3aa0,0 0 18px rgba(255,255,255,.6) !important;font-weight:400 !important;',
  homeText: 'color:#fff !important;text-shadow:0 1px 2px rgba(0,30,90,.7) !important;',
  icon: 'background-color:currentColor !important;background-image:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.1) 50%,rgba(0,0,0,.12)) !important;border:2px solid rgba(255,255,255,.85) !important;border-radius:18px !important;box-shadow:0 3px 8px rgba(0,40,120,.45) !important;backdrop-filter:none !important;',
  iconSvg: 'color:#fff !important;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4));',
  bar: 'background:linear-gradient(180deg,#8cc6ff 0%,#3a8af0 50%,#1b5fd6 51%,#3f86ea 100%) !important;border-bottom:1px solid #0b3aa0 !important;backdrop-filter:none !important;',
  barText: 'color:#fff !important;text-shadow:0 1px 1px rgba(0,0,0,.4);',
  body: 'linear-gradient(180deg,#eaf4ff,#cfe4ff)',
  card: 'background:#fff !important;border:1px solid #9cc3ff !important;border-radius:12px !important;box-shadow:0 2px 0 #c9defb !important;backdrop-filter:none !important;',
  btn: 'background:linear-gradient(#fff,#dbe9ff) !important;border:1px solid #9cc3ff !important;color:#0b3aa0 !important;border-radius:16px !important;',
  btnP: 'background:linear-gradient(#ff9ad3,#ff3ca0 55%,#e0288a) !important;color:#fff !important;border-radius:16px !important;',
  input: 'background:#fff !important;border:1px solid #9cc3ff !important;color:#0b1a33 !important;',
  inputbar: 'background:linear-gradient(#dcebff,#b9d6ff) !important;border-top:1px solid #7fb0f5 !important;',
  bin: 'background:linear-gradient(#fff,#eef5ff) !important;color:#0b1a33 !important;border:1px solid #9cc3ff !important;border-radius:16px !important;',
  bout: 'background:linear-gradient(#ff9ad3,#ff3ca0 55%,#e0288a) !important;background-image:linear-gradient(#ff9ad3,#ff3ca0 55%,#e0288a) !important;color:#fff !important;border-radius:16px !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 2px 4px rgba(200,0,100,.3) !important;',
  extra: `F #pp-home .pp-widget,F #pp-home #pp-px-today{background:rgba(255,255,255,.3) !important;border:1px solid rgba(255,255,255,.6) !important;color:#fff !important;}
F #pp-home .pp-widget *,F #pp-home #pp-px-today *{color:#fff !important;}`,
 }),
 ppEraRule('qwerty', {
  family: `'Sarabun',sans-serif`, radius: '20px',
  vars: '--pp-txt:#e8eef7;--pp-txt2:#b9c6d8;--pp-txt3:#7f8ea5;--pp-accent:#3a8ee6 !important;--pp-fill1:rgba(120,150,190,.35);--pp-fill2:rgba(120,150,190,.2);--pp-fill3:rgba(120,150,190,.12);--pp-sep:#2b3544;--pp-sep2:#2b3544;--pp-card:#1a2029;--pp-glass:#1c2533;--pp-glass2:#232d3d;--pp-sheet:#1a2029;--pp-pop-bg:rgba(26,32,41,.97);--pp-pop-bd:#3b4b61;--pp-bub-in:#e9eef5;',
  screen: '#0d0f12',
  bezel: '0 0 0 8px #0a0a0a,0 0 0 10px #9aa3ad,0 0 0 11px #d8dde2,0 0 0 16px #111,0 30px 80px rgba(0,0,0,.8)',
  wp: 'radial-gradient(120% 80% at 50% 0%,#1e3a66,#0b1422 60%,#05080d)',
  icon: 'background:linear-gradient(180deg,#3a4556,#151b24) !important;border:1px solid #4b5a70 !important;border-radius:12px !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 2px 6px rgba(0,0,0,.6) !important;backdrop-filter:none !important;',
  bar: 'background:linear-gradient(180deg,#3b4b61,#1c2533) !important;border-bottom:1px solid #000 !important;backdrop-filter:none !important;',
  barText: 'color:#e8eef7 !important;',
  body: '#11151b', card: 'background:#1a2029 !important;border:1px solid #2b3544 !important;border-radius:6px !important;backdrop-filter:none !important;',
  btn: 'background:linear-gradient(#2b3544,#1a2029) !important;border:1px solid #3b4b61 !important;border-radius:6px !important;color:#e8eef7 !important;',
  btnP: 'background:linear-gradient(#5aa6f5,#2e7bd6) !important;color:#fff !important;border-radius:6px !important;',
  input: 'background:#0d1117 !important;border:1px solid #3b4b61 !important;border-radius:6px !important;color:#e8eef7 !important;',
  inputbar: 'background:#1c2533 !important;border-top:1px solid #000 !important;',
  bin: 'background:#e9eef5 !important;color:#0b1320 !important;border-radius:8px !important;border:1px solid #c5cfdb !important;',
  bout: 'background:#2e7bd6 !important;background-image:none !important;color:#fff !important;border-radius:8px !important;',
 }),
 ppEraRule('skeuo', {
  family: `'Sarabun','Helvetica Neue',sans-serif`, radius: '40px',
  vars: '--pp-txt:#111;--pp-txt2:#333;--pp-txt3:#6d6d72;--pp-accent:#1f7ae0 !important;--pp-fill1:rgba(0,0,0,.2);--pp-fill2:rgba(0,0,0,.08);--pp-fill3:rgba(0,0,0,.05);--pp-sep:#c8c7cc;--pp-sep2:#aab;--pp-card:#fff;--pp-glass:#f7f7f7;--pp-glass2:#fff;--pp-sheet:#f2f2f5;--pp-pop-bg:rgba(242,242,245,.97);--pp-pop-bd:#8e8e93;--pp-bub-in:#e5e5ea;',
  screen: '#000',
  bezel: '0 0 0 12px #111,0 0 0 13px #8a8f96,0 0 0 15px #cfd3d8,0 0 0 16px #6a6f76,0 30px 80px rgba(0,0,0,.8)',
  wp: 'radial-gradient(80% 60% at 50% 30%,#2d6fb8,#0f2d57 60%,#050c18)',
  clock: 'font-weight:300 !important;text-shadow:0 2px 6px rgba(0,0,0,.6) !important;',
  homeText: 'color:#fff !important;text-shadow:0 1px 3px rgba(0,0,0,.9) !important;',
  icon: 'background-color:currentColor !important;background-image:linear-gradient(180deg,rgba(255,255,255,.35),rgba(0,0,0,.18)) !important;border:none !important;border-radius:22% !important;box-shadow:0 2px 4px rgba(0,0,0,.7) !important;backdrop-filter:none !important;',
  iconAfter: 'content:"" !important;display:block !important;position:absolute !important;inset:0 0 50% 0 !important;border-radius:22% 22% 50% 50% / 22% 22% 18% 18% !important;background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,.12)) !important;',
  iconSvg: 'color:#fff !important;filter:drop-shadow(0 -1px 0 rgba(0,0,0,.35));',
  bar: 'background:linear-gradient(180deg,#b0bccd,#8c9db4 50%,#6d83a1) !important;border-bottom:1px solid #2d3642 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.5) !important;backdrop-filter:none !important;',
  barText: 'color:#fff !important;text-shadow:0 -1px 0 rgba(0,0,0,.5);',
  body: 'repeating-linear-gradient(90deg,#c5ccd4 0 5px,#cbd2d8 5px 7px)',
  lt: 'color:#4c566c !important;text-shadow:0 1px 0 #fff;',
  card: 'background:#fff !important;border:1px solid #aab !important;border-radius:10px !important;box-shadow:0 1px 0 #fff !important;backdrop-filter:none !important;',
  btn: 'background:linear-gradient(#fdfdfd,#d9d9d9) !important;border:1px solid #a0a0a0 !important;border-radius:8px !important;color:#111 !important;box-shadow:inset 0 1px 0 #fff !important;',
  btnP: 'background:linear-gradient(#7fb8f7,#2f86e6 50%,#1f6fd0) !important;border:1px solid #1a5fb4 !important;color:#fff !important;border-radius:8px !important;text-shadow:0 -1px 0 rgba(0,0,0,.3);',
  input: 'background:#fff !important;border:1px solid #9a9a9a !important;border-radius:14px !important;box-shadow:inset 0 1px 2px rgba(0,0,0,.25) !important;color:#111 !important;',
  inputbar: 'background:linear-gradient(#e7eaee,#c9ced6) !important;border-top:1px solid #8e949c !important;',
  bin: 'background:linear-gradient(#fdfdfd,#e1e1e6) !important;color:#111 !important;border:1px solid #b8b8be !important;border-radius:16px !important;box-shadow:0 1px 1px rgba(0,0,0,.2) !important;',
  bout: 'background:linear-gradient(#7cc0ff,#1f7ae0) !important;background-image:linear-gradient(#7cc0ff,#1f7ae0) !important;color:#fff !important;border-radius:16px !important;border:1px solid #1b63bb !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 1px 1px rgba(0,0,0,.2) !important;',
  dock: 'background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.08)) !important;border-top:1px solid rgba(255,255,255,.5) !important;border-radius:0 !important;',
 }),
 ppEraRule('metro', {
  family: `'Kanit','Segoe UI',sans-serif`, radius: '12px',
  vars: '--pp-txt:#fff;--pp-txt2:#ddd;--pp-txt3:#999;--pp-accent:#1ba1e2 !important;--pp-fill1:#555;--pp-fill2:#333;--pp-fill3:#1f1f1f;--pp-sep:#333;--pp-sep2:#333;--pp-card:#000;--pp-glass:#000;--pp-glass2:#1f1f1f;--pp-sheet:#1f1f1f;--pp-pop-bg:#1f1f1f;--pp-pop-bd:#1ba1e2;--pp-bub-in:#333;',
  screen: '#000', bezel: '0 0 0 10px #111,0 0 0 12px #2a2a2a,0 30px 80px rgba(0,0,0,.8)',
  wp: '#000',
  clock: 'font-weight:300 !important;text-shadow:none !important;letter-spacing:-2px !important;',
  icon: 'background-color:currentColor !important;background-image:none !important;border:none !important;border-radius:0 !important;box-shadow:none !important;backdrop-filter:none !important;width:100% !important;height:auto !important;aspect-ratio:1 !important;',
  iconSvg: 'color:#fff !important;filter:none !important;',
  label: 'position:absolute !important;left:6px !important;bottom:5px !important;font-size:11px !important;color:#fff !important;text-shadow:none !important;font-weight:400 !important;opacity:1 !important;',
  bar: 'background:#000 !important;border-bottom:none !important;backdrop-filter:none !important;',
  barText: 'color:#fff !important;text-transform:lowercase;',
  body: '#000', lt: 'font-weight:300 !important;font-size:40px !important;text-transform:lowercase;letter-spacing:-1px;',
  card: 'background:transparent !important;border:none !important;border-bottom:1px solid #333 !important;border-radius:0 !important;box-shadow:none !important;backdrop-filter:none !important;',
  btn: 'background:transparent !important;border:2px solid #fff !important;border-radius:0 !important;color:#fff !important;box-shadow:none !important;',
  btnP: 'background:#1ba1e2 !important;border:2px solid #1ba1e2 !important;color:#fff !important;border-radius:0 !important;box-shadow:none !important;',
  input: 'background:#fff !important;color:#000 !important;border:none !important;border-radius:0 !important;',
  inputbar: 'background:#1f1f1f !important;border-top:none !important;',
  bin: 'background:#333 !important;color:#fff !important;border-radius:0 !important;box-shadow:none !important;',
  bout: 'background:#1ba1e2 !important;background-image:none !important;color:#fff !important;border-radius:0 !important;box-shadow:none !important;',
  extra: `F .pp-grid{gap:6px !important;padding:16px 12px 8px !important;} F .pp-app{position:relative !important;gap:0 !important;display:block !important;}
F .pp-app:nth-child(3n+1) .pp-icon{filter:brightness(.92);} F .pp-app:nth-child(4n+2) .pp-icon{filter:brightness(1.08);}
F .pp-widget,F #pp-px-today{background:#1ba1e2 !important;border:none !important;border-radius:0 !important;}`,
 }),
 ppEraRule('holo', {
  family: `'Sarabun','Roboto',sans-serif`, radius: '30px',
  vars: '--pp-txt:#fff;--pp-txt2:#ccc;--pp-txt3:#9a9a9a;--pp-accent:#33b5e5 !important;--pp-fill1:#444;--pp-fill2:#2a2a2a;--pp-fill3:#1f1f1f;--pp-sep:#2a2a2a;--pp-sep2:#2a2a2a;--pp-card:#1b1b1b;--pp-glass:#222;--pp-glass2:#2a2a2a;--pp-sheet:#1b1b1b;--pp-pop-bg:rgba(27,27,27,.98);--pp-pop-bd:#33b5e5;--pp-bub-in:#2b2b2b;',
  screen: '#111', bezel: '0 0 0 10px #1a1a1a,0 0 0 11px #3a3a3a,0 0 0 14px #121212,0 30px 80px rgba(0,0,0,.8)',
  wp: 'linear-gradient(160deg,#0b2233,#111 55%,#0a0a0a)',
  clock: 'font-weight:300 !important;color:#33b5e5 !important;text-shadow:none !important;',
  icon: 'background:transparent !important;border:none !important;box-shadow:none !important;backdrop-filter:none !important;',
  iconSvg: 'width:40px !important;height:40px !important;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6));',
  bar: 'background:#222 !important;border-bottom:2px solid #33b5e5 !important;backdrop-filter:none !important;',
  barText: 'color:#fff !important;',
  body: '#111', card: 'background:#1b1b1b !important;border:none !important;border-bottom:1px solid #2a2a2a !important;border-radius:2px !important;backdrop-filter:none !important;',
  btn: 'background:#2a2a2a !important;border-radius:2px !important;color:#fff !important;',
  btnP: 'background:#33b5e5 !important;color:#fff !important;border-radius:2px !important;',
  input: 'background:transparent !important;border:none !important;border-bottom:2px solid #33b5e5 !important;border-radius:0 !important;color:#fff !important;',
  inputbar: 'background:#1b1b1b !important;',
  bin: 'background:#2b2b2b !important;color:#fff !important;border-radius:2px !important;',
  bout: 'background:#0099cc !important;background-image:none !important;color:#fff !important;border-radius:2px !important;',
 }),
 ppEraRule('y2k', {
  family: `'Mitr',sans-serif`, radius: '46px',
  vars: '--pp-txt:#0a2a3a;--pp-txt2:#1f4f66;--pp-txt3:#4f84a0;--pp-accent:#ff8a00 !important;--pp-fill1:rgba(0,120,200,.3);--pp-fill2:rgba(0,120,200,.14);--pp-fill3:rgba(0,120,200,.08);--pp-sep:rgba(0,120,200,.2);--pp-sep2:rgba(0,120,200,.3);--pp-card:rgba(255,255,255,.7);--pp-glass:rgba(255,255,255,.75);--pp-glass2:#fff;--pp-sheet:rgba(240,251,255,.96);--pp-pop-bg:rgba(240,251,255,.97);--pp-pop-bd:rgba(0,120,200,.4);--pp-bub-in:#fff;',
  screen: 'linear-gradient(180deg,#e9fbff,#bfeaff)',
  bezel: '0 0 0 12px rgba(40,140,255,.55),0 0 0 14px rgba(255,255,255,.7),0 0 0 22px rgba(40,140,255,.35),0 0 60px rgba(40,160,255,.5),0 30px 80px rgba(0,0,0,.6)',
  wp: 'repeating-linear-gradient(0deg,rgba(255,255,255,.35) 0 2px,transparent 2px 5px),linear-gradient(180deg,#3aa0ff,#9be2ff)',
  clock: 'color:#fff !important;text-shadow:0 3px 0 #1a78d8,0 6px 18px rgba(0,60,140,.5) !important;font-weight:500 !important;',
  homeText: 'color:#fff !important;text-shadow:0 1px 2px rgba(0,60,140,.8) !important;',
  icon: 'background-color:currentColor !important;background-image:radial-gradient(90% 60% at 50% 0%,rgba(255,255,255,.9),rgba(255,255,255,0) 60%),linear-gradient(180deg,rgba(255,255,255,.15),rgba(0,0,0,.15)) !important;border:none !important;border-radius:40% !important;box-shadow:inset 0 -4px 8px rgba(0,0,0,.2),0 4px 10px rgba(0,80,180,.4) !important;opacity:.92;backdrop-filter:none !important;',
  iconSvg: 'color:#fff !important;',
  bar: 'background:linear-gradient(180deg,#e6f7ff 0%,#9fd9ff 49%,#5bb8f5 50%,#b3e6ff 100%) !important;border-bottom:1px solid #3a9ae8 !important;backdrop-filter:none !important;',
  barText: 'color:#0a4a7a !important;',
  body: 'linear-gradient(180deg,#f2fcff,#d4f1ff)',
  card: 'background:rgba(255,255,255,.72) !important;border:1px solid rgba(0,120,200,.25) !important;border-radius:20px !important;box-shadow:inset 0 1px 0 #fff,0 3px 10px rgba(0,100,200,.12) !important;',
  btn: 'background:linear-gradient(180deg,#fff 0%,#dff4ff 49%,#bfe6ff 50%,#e6f7ff 100%) !important;border:1px solid #6cb8ec !important;border-radius:999px !important;color:#0a4a7a !important;',
  btnP: 'background:linear-gradient(180deg,#ffd29a 0%,#ffa640 49%,#ff8a00 50%,#ffc070 100%) !important;border:1px solid #d66f00 !important;border-radius:999px !important;color:#fff !important;',
  input: 'background:#fff !important;border:1px solid #6cb8ec !important;border-radius:999px !important;color:#0a2a3a !important;',
  inputbar: 'background:rgba(255,255,255,.7) !important;',
  bin: 'background:linear-gradient(180deg,#fff,#e8f7ff) !important;color:#0a2a3a !important;border:1px solid #9fd2f3 !important;border-radius:20px !important;',
  bout: 'background:linear-gradient(180deg,#ffc57a 0%,#ff9a1f 50%,#ff8a00 100%) !important;background-image:linear-gradient(180deg,#ffc57a 0%,#ff9a1f 50%,#ff8a00 100%) !important;color:#fff !important;border-radius:20px !important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7) !important;',
 }),
 ppEraRule('cyber', {
  family: `'Chakra Petch',monospace`, radius: '8px',
  vars: '--pp-txt:#e8f7ff;--pp-txt2:#b8cbe8;--pp-txt3:#7a86a8;--pp-accent:#ff2bd6 !important;--pp-fill1:rgba(0,240,255,.3);--pp-fill2:rgba(0,240,255,.14);--pp-fill3:rgba(0,240,255,.07);--pp-sep:rgba(0,240,255,.25);--pp-sep2:rgba(0,240,255,.35);--pp-card:#0d0b18;--pp-glass:rgba(10,8,20,.92);--pp-glass2:#120f22;--pp-sheet:#0d0b18;--pp-pop-bg:rgba(13,11,24,.97);--pp-pop-bd:#00f0ff;--pp-bub-in:#0d1a24;',
  screen: '#07060d',
  bezel: '0 0 0 8px #111,0 0 0 9px #ff2bd6,0 0 0 12px #07060d,0 0 0 13px #00f0ff,0 0 40px rgba(255,43,214,.55),0 30px 80px rgba(0,0,0,.8)',
  wp: 'linear-gradient(180deg,transparent 55%,rgba(255,43,214,.25) 55.4%,transparent 56%),repeating-linear-gradient(90deg,rgba(0,240,255,.15) 0 1px,transparent 1px 36px),repeating-linear-gradient(0deg,rgba(0,240,255,.1) 0 1px,transparent 1px 36px),radial-gradient(90% 60% at 50% 55%,#3a0a4a,#07060d 70%)',
  clock: 'color:#e8f7ff !important;text-shadow:3px 0 #ff2bd6,-3px 0 #00f0ff,0 0 24px rgba(255,43,214,.6) !important;font-weight:700 !important;letter-spacing:0 !important;animation:pp-era-glitch 4s infinite steps(1);',
  homeText: 'color:#00f0ff !important;text-shadow:0 0 8px rgba(0,240,255,.7) !important;text-transform:uppercase;',
  icon: 'background:#07060d !important;border:1px solid currentColor !important;border-radius:6px !important;box-shadow:0 0 12px currentColor,inset 0 0 10px rgba(255,255,255,.05) !important;backdrop-filter:none !important;clip-path:polygon(0 0,80% 0,100% 20%,100% 100%,20% 100%,0 80%);',
  iconSvg: 'filter:drop-shadow(0 0 4px currentColor) !important;',
  bar: 'background:rgba(10,8,20,.94) !important;border-bottom:1px solid #00f0ff !important;box-shadow:0 0 14px rgba(0,240,255,.35) !important;backdrop-filter:none !important;',
  barText: 'color:#00f0ff !important;text-transform:uppercase;letter-spacing:1px;',
  body: 'linear-gradient(180deg,#07060d,#0c0718)',
  card: 'background:#0d0b18 !important;border:1px solid rgba(0,240,255,.35) !important;border-radius:0 !important;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px));backdrop-filter:none !important;',
  btn: 'background:transparent !important;border:1px solid #ff2bd6 !important;color:#ff2bd6 !important;border-radius:0 !important;text-transform:uppercase;',
  btnP: 'background:#ff2bd6 !important;color:#07060d !important;border-radius:0 !important;box-shadow:0 0 16px rgba(255,43,214,.7) !important;',
  input: 'background:#07060d !important;border:1px solid #00f0ff !important;border-radius:0 !important;color:#e8f7ff !important;',
  inputbar: 'background:rgba(10,8,20,.96) !important;border-top:1px solid #ff2bd6 !important;',
  bin: 'background:#0d1a24 !important;color:#bffaff !important;border:1px solid #00f0ff !important;border-radius:0 !important;clip-path:polygon(0 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%);box-shadow:none !important;',
  bout: 'background:#2a0626 !important;background-image:none !important;color:#ffd6f7 !important;border:1px solid #ff2bd6 !important;border-radius:0 !important;clip-path:polygon(10px 0,100% 0,100% 100%,0 100%,0 10px);box-shadow:none !important;',
  island: 'border:1px solid #ff2bd6 !important;box-shadow:0 0 12px rgba(255,43,214,.6) !important;',
 }),
 ppEraRule('hologram', {
  family: `'Chakra Petch',sans-serif`, radius: '34px',
  vars: '--pp-txt:#bff7ff;--pp-txt2:#8fe9ff;--pp-txt3:#5fb8cc;--pp-accent:#5ff !important;--pp-fill1:rgba(120,255,255,.3);--pp-fill2:rgba(120,255,255,.14);--pp-fill3:rgba(120,255,255,.07);--pp-sep:rgba(120,255,255,.25);--pp-sep2:rgba(120,255,255,.35);--pp-card:rgba(0,255,255,.06);--pp-glass:rgba(0,40,60,.55);--pp-glass2:rgba(0,60,80,.6);--pp-sheet:rgba(0,30,45,.92);--pp-pop-bg:rgba(0,30,45,.94);--pp-pop-bd:rgba(120,255,255,.6);--pp-bub-in:rgba(0,255,255,.1);',
  screen: 'radial-gradient(120% 90% at 50% 40%,rgba(0,200,255,.22),rgba(0,20,40,.82) 70%)',
  bezel: '0 0 0 1px rgba(120,255,255,.7),0 0 18px rgba(0,255,255,.6),0 0 60px rgba(0,200,255,.35),inset 0 0 40px rgba(0,255,255,.18)',
  wp: 'repeating-linear-gradient(0deg,rgba(120,255,255,.06) 0 1px,transparent 1px 4px),radial-gradient(60% 40% at 50% 60%,rgba(0,255,255,.18),transparent 70%)',
  clock: 'color:#dfffff !important;text-shadow:0 0 12px #0ff,0 0 30px rgba(0,255,255,.6) !important;font-weight:400 !important;',
  homeText: 'color:#bff7ff !important;text-shadow:0 0 8px #0ff !important;',
  icon: 'background:rgba(0,255,255,.07) !important;border:1px solid rgba(120,255,255,.6) !important;border-radius:50% !important;box-shadow:0 0 14px rgba(0,255,255,.45),inset 0 0 10px rgba(0,255,255,.25) !important;backdrop-filter:none !important;color:#9ff !important;',
  iconSvg: 'filter:drop-shadow(0 0 6px #0ff) !important;',
  label: 'color:#bff7ff !important;text-shadow:0 0 6px #0ff !important;',
  bar: 'background:rgba(0,255,255,.07) !important;border-bottom:1px solid rgba(120,255,255,.5) !important;backdrop-filter:blur(6px) !important;',
  barText: 'color:#bff7ff !important;text-shadow:0 0 6px #0ff;',
  body: 'transparent', card: 'background:rgba(0,255,255,.06) !important;border:1px solid rgba(120,255,255,.35) !important;border-radius:14px !important;box-shadow:0 0 14px rgba(0,255,255,.15),inset 0 0 14px rgba(0,255,255,.08) !important;',
  btn: 'background:rgba(0,255,255,.08) !important;border:1px solid rgba(120,255,255,.6) !important;color:#bff7ff !important;',
  btnP: 'background:rgba(0,255,255,.3) !important;border:1px solid #5ff !important;color:#fff !important;box-shadow:0 0 14px rgba(0,255,255,.6) !important;',
  input: 'background:rgba(0,255,255,.05) !important;border:1px solid rgba(120,255,255,.5) !important;color:#dfffff !important;',
  inputbar: 'background:rgba(0,40,60,.6) !important;border-top:1px solid rgba(120,255,255,.4) !important;',
  bin: 'background:rgba(0,255,255,.1) !important;color:#dfffff !important;border:1px solid rgba(120,255,255,.45) !important;box-shadow:0 0 10px rgba(0,255,255,.25) !important;',
  bout: 'background:rgba(0,180,255,.35) !important;background-image:none !important;color:#fff !important;border:1px solid rgba(160,255,255,.7) !important;box-shadow:0 0 12px rgba(0,200,255,.45) !important;',
 }),
 ppEraRule('fantasy', {
  family: `'Noto Serif Thai',serif`, radius: '60px',
  vars: '--pp-txt:#3b2a14;--pp-txt2:#5a4120;--pp-txt3:#8a6a3c;--pp-accent:#8a5a12 !important;--pp-fill1:rgba(138,90,18,.35);--pp-fill2:rgba(138,90,18,.16);--pp-fill3:rgba(138,90,18,.08);--pp-sep:rgba(201,160,74,.5);--pp-sep2:#c9a04a;--pp-card:rgba(255,248,230,.75);--pp-glass:rgba(255,246,222,.9);--pp-glass2:#fff8e6;--pp-sheet:#f8ebcb;--pp-pop-bg:rgba(250,238,208,.98);--pp-pop-bd:#c9a04a;--pp-bub-in:#fff8e6;',
  screen: 'radial-gradient(120% 90% at 50% 30%,#fbf1d6,#e8d3a4 75%,#caa86b)',
  bezel: '0 0 0 5px #e8c46a,0 0 0 8px #6b4a1a,0 0 0 11px #c9a04a,0 0 0 13px #f6dc8a,0 0 0 17px #5a3a12,0 0 50px rgba(233,196,106,.45),0 30px 80px rgba(0,0,0,.75)',
  wp: 'radial-gradient(circle at 78% 18%,#fff7d6 0 4%,rgba(255,240,190,.3) 5%,transparent 16%),radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 45%,#fff,transparent),radial-gradient(1px 1px at 35% 70%,#fff,transparent),radial-gradient(1px 1px at 85% 60%,#fff,transparent),radial-gradient(1.2px 1.2px at 12% 55%,#fff,transparent),linear-gradient(180deg,#1b1340,#3a2a6b 55%,#6b4a8a)',
  clock: 'color:#f6dc8a !important;text-shadow:0 2px 0 #6b4a1a,0 0 22px rgba(246,220,138,.6) !important;font-weight:400 !important;letter-spacing:0 !important;',
  homeText: 'color:#f6e7bf !important;text-shadow:0 1px 3px rgba(0,0,0,.8) !important;',
  icon: 'background:radial-gradient(circle at 35% 30%,#fff3c4,#d4a13a 58%,#8a5a12) !important;border:2px solid #6b4a1a !important;border-radius:50% !important;box-shadow:0 0 0 2px #e8c46a,0 4px 10px rgba(0,0,0,.5) !important;backdrop-filter:none !important;color:#3b2a14 !important;',
  label: 'color:#f6e7bf !important;text-shadow:0 1px 3px #000 !important;',
  bar: 'background:linear-gradient(180deg,#6b4520,#3a2410) !important;border-bottom:2px solid #c9a04a !important;backdrop-filter:none !important;',
  barText: 'color:#f5d98b !important;',
  body: 'radial-gradient(120% 90% at 50% 20%,#fbf1d6,#ecd9ad 70%,#d9bd84)',
  card: 'background:rgba(255,248,230,.78) !important;border:1px solid #c9a04a !important;border-radius:10px !important;box-shadow:inset 0 0 0 3px rgba(201,160,74,.18),0 2px 6px rgba(90,58,18,.2) !important;backdrop-filter:none !important;',
  btn: 'background:linear-gradient(#fff3d0,#ead19a) !important;border:1px solid #b88a34 !important;color:#3b2a14 !important;border-radius:10px !important;',
  btnP: 'background:linear-gradient(#f3d27a,#c9962c) !important;border:1px solid #8a5a12 !important;color:#3b2a14 !important;border-radius:10px !important;',
  input: 'background:#fffaf0 !important;border:1px solid #c9a04a !important;color:#3b2a14 !important;',
  inputbar: 'background:linear-gradient(#f3e3bb,#e2c890) !important;border-top:1px solid #c9a04a !important;',
  bin: 'background:#fff8e6 !important;color:#3b2a14 !important;border:1px solid #c9a04a !important;box-shadow:0 2px 4px rgba(90,58,18,.2) !important;',
  bout: 'background:linear-gradient(#8a2a38,#5b1520) !important;background-image:linear-gradient(#8a2a38,#5b1520) !important;color:#f8e7c0 !important;border:1px solid #c9a04a !important;',
  island: 'background:#2a1a08 !important;border:1px solid #c9a04a !important;',
 }),
 ppEraRule('steam', {
  family: `'Noto Serif Thai',serif`, radius: '30px',
  vars: '--pp-txt:#3a2a18;--pp-txt2:#5a4128;--pp-txt3:#8a6a44;--pp-accent:#b5651d !important;--pp-fill1:rgba(140,106,42,.35);--pp-fill2:rgba(140,106,42,.16);--pp-fill3:rgba(140,106,42,.08);--pp-sep:rgba(140,106,42,.4);--pp-sep2:#8c6a2a;--pp-card:rgba(255,245,220,.65);--pp-glass:rgba(240,224,190,.92);--pp-glass2:#fff5dc;--pp-sheet:#efe0bf;--pp-pop-bg:rgba(239,224,191,.98);--pp-pop-bd:#8c6a2a;--pp-bub-in:#fff5dc;',
  screen: 'linear-gradient(180deg,#efe0bf,#d9c08e)',
  bezel: '0 0 0 10px #a37a2c,0 0 0 12px #5a3d12,0 0 0 16px #c89b45,0 0 0 18px #4a300c,0 30px 80px rgba(0,0,0,.75)',
  wp: 'radial-gradient(circle at 80% 75%,transparent 0 18%,rgba(163,122,44,.55) 18.5% 20%,transparent 20.5% 26%,rgba(163,122,44,.45) 26.5% 28%,transparent 28.5%),radial-gradient(circle at 18% 28%,transparent 0 10%,rgba(163,122,44,.5) 10.5% 12%,transparent 12.5%),linear-gradient(160deg,#4a2f14,#2a1a0a 70%)',
  clock: 'color:#f3d58a !important;text-shadow:0 2px 0 #4a300c,0 0 14px rgba(243,213,138,.4) !important;font-weight:400 !important;',
  homeText: 'color:#f3e2b8 !important;text-shadow:0 1px 3px #000 !important;',
  icon: 'background:radial-gradient(circle at 35% 30%,#f7e0a0,#c89b45 55%,#6b4a1a) !important;border:2px dashed #4a300c !important;border-radius:50% !important;box-shadow:0 0 0 3px #a37a2c,0 3px 8px rgba(0,0,0,.6) !important;backdrop-filter:none !important;color:#3a2a18 !important;',
  label: 'color:#f3e2b8 !important;text-shadow:0 1px 3px #000 !important;',
  bar: 'background:radial-gradient(circle at 10px 50%,#5a3d12 0 2px,transparent 2.5px) 0 0/22px 100% repeat-x,linear-gradient(180deg,#e2c16c,#a37a2c 55%,#7d5a1e) !important;border-bottom:2px solid #4a300c !important;backdrop-filter:none !important;',
  barText: 'color:#2a1c0c !important;',
  body: 'linear-gradient(180deg,#efe0bf,#dcc594)',
  card: 'background:rgba(255,245,220,.7) !important;border:2px solid #8c6a2a !important;border-radius:6px !important;box-shadow:inset 0 0 20px rgba(140,106,42,.2) !important;backdrop-filter:none !important;',
  btn: 'background:linear-gradient(#f0d9a0,#c89b45) !important;border:1px solid #6b4a1a !important;color:#2a1c0c !important;border-radius:6px !important;',
  btnP: 'background:linear-gradient(#e0925a,#b5651d 55%,#7d3f0f) !important;border:1px solid #4a2408 !important;color:#fff3dc !important;border-radius:6px !important;',
  input: 'background:#fff8e4 !important;border:1px solid #8c6a2a !important;border-radius:6px !important;color:#3a2a18 !important;',
  inputbar: 'background:linear-gradient(#d9bd7a,#a37a2c) !important;border-top:2px solid #4a300c !important;',
  bin: 'background:#fff5dc !important;color:#3a2a18 !important;border:1px solid #8c6a2a !important;border-radius:6px !important;',
  bout: 'background:linear-gradient(#b5651d,#7d3f0f) !important;background-image:linear-gradient(#b5651d,#7d3f0f) !important;color:#fbe9c9 !important;border:1px solid #4a2408 !important;border-radius:6px !important;',
 }),
 ppEraRule('jade', {
  family: `'Noto Serif Thai',serif`, radius: '36px',
  vars: '--pp-txt:#1f2a22;--pp-txt2:#3b4a3f;--pp-txt3:#6b7a6c;--pp-accent:#2f7d5b !important;--pp-fill1:rgba(47,125,91,.3);--pp-fill2:rgba(47,125,91,.14);--pp-fill3:rgba(47,125,91,.07);--pp-sep:rgba(185,162,106,.5);--pp-sep2:#b9a26a;--pp-card:rgba(255,252,242,.82);--pp-glass:rgba(244,239,226,.92);--pp-glass2:#fffcf2;--pp-sheet:#f4efe2;--pp-pop-bg:rgba(244,239,226,.98);--pp-pop-bd:#b9a26a;--pp-bub-in:#fffcf2;',
  screen: 'linear-gradient(180deg,#f4efe2,#e6dcc4)',
  bezel: '0 0 0 8px #2f7d5b,0 0 0 10px #c9a04a,0 0 0 14px #1d5a40,0 0 0 15px #e8c46a,0 30px 80px rgba(0,0,0,.7)',
  wp: 'radial-gradient(120% 50% at 20% 100%,rgba(40,50,45,.55),transparent 60%),radial-gradient(90% 40% at 80% 100%,rgba(40,50,45,.4),transparent 60%),radial-gradient(70% 30% at 55% 72%,rgba(60,70,65,.28),transparent 60%),radial-gradient(circle at 75% 22%,#c0392b 0 7%,transparent 7.5%),linear-gradient(180deg,#f4efe2,#e2d7bd)',
  clock: 'color:#1f2a22 !important;text-shadow:none !important;font-weight:400 !important;',
  homeText: 'color:#1f2a22 !important;text-shadow:0 1px 0 rgba(255,255,255,.6) !important;',
  icon: 'background:radial-gradient(circle at 35% 30%,#b8f0d2,#2f7d5b 62%,#174d35) !important;border:none !important;border-radius:50% !important;box-shadow:0 0 0 2px #c9a04a,0 4px 10px rgba(0,0,0,.35) !important;backdrop-filter:none !important;color:#f4e3b1 !important;',
  label: 'color:#1f2a22 !important;text-shadow:none !important;',
  bar: 'background:linear-gradient(180deg,#2f7d5b,#1d5a40) !important;border-bottom:2px solid #c9a04a !important;backdrop-filter:none !important;',
  barText: 'color:#f4e3b1 !important;',
  body: 'linear-gradient(180deg,#f7f2e6,#ebe2cc)',
  card: 'background:rgba(255,252,242,.85) !important;border:1px solid #b9a26a !important;border-radius:4px !important;box-shadow:0 2px 6px rgba(60,50,20,.15) !important;backdrop-filter:none !important;',
  btn: 'background:#fffcf2 !important;border:1px solid #b9a26a !important;color:#1f2a22 !important;border-radius:4px !important;',
  btnP: 'background:linear-gradient(#3d9a70,#1d5a40) !important;border:1px solid #c9a04a !important;color:#f7f1dc !important;border-radius:4px !important;',
  input: 'background:#fffcf2 !important;border:1px solid #b9a26a !important;border-radius:4px !important;color:#1f2a22 !important;',
  inputbar: 'background:rgba(244,239,226,.95) !important;border-top:1px solid #b9a26a !important;',
  bin: 'background:#fffcf2 !important;color:#1f2a22 !important;border:1px solid #b9a26a !important;border-radius:4px !important;',
  bout: 'background:linear-gradient(#3d9a70,#1d5a40) !important;background-image:linear-gradient(#3d9a70,#1d5a40) !important;color:#f7f1dc !important;border:1px solid #c9a04a !important;border-radius:4px !important;',
  island: 'background:#1d5a40 !important;border:1px solid #c9a04a !important;',
 }),
].join('\n') + `
#pp-frame[class*="pp-era-"] .pp-homedot-search{background:var(--pp-pop-bg) !important;color:var(--pp-txt) !important;border:1px solid var(--pp-pop-bd) !important;box-shadow:none !important;}
#pp-frame[class*="pp-era-"] .pp-homedot-search svg{color:var(--pp-txt) !important;}
/* ยุคก่อนมีติ่งจอ: ไม่มีเกาะลอย โผล่เฉพาะตอนมีแจ้งเตือน เป็นแถบแจ้งเตือนบนจอแทน */
${['mono', 'flip', 'qwerty', 'skeuo', 'metro', 'holo', 'y2k', 'fantasy', 'steam', 'jade'].map(id => `#pp-frame.pp-era-${id} #pp-island:not(.pp-island-live)`).join(',')}{opacity:0 !important;pointer-events:none !important;}
${['mono', 'flip', 'qwerty', 'skeuo', 'metro', 'holo', 'y2k', 'fantasy', 'steam', 'jade'].map(id => `#pp-frame.pp-era-${id} #pp-island.pp-island-live`).join(',')}{width:calc(100% - 20px) !important;border-radius:10px !important;top:6px !important;}
#pp-frame.pp-era-mono .pp-px-snap,#pp-frame.pp-era-mono .pp-px-ph,#pp-frame.pp-era-mono .pp-img-thumb{filter:grayscale(1) sepia(1) hue-rotate(40deg) saturate(2.5) brightness(.85) contrast(1.15);}
#pp-frame.pp-era-mono #pp-statusbar,#pp-frame.pp-era-mono .pp-sb-right{color:#0f380f !important;}
@keyframes pp-era-glitch{0%,92%,100%{transform:none;clip-path:none}93%{transform:translateX(-3px);clip-path:inset(10% 0 55% 0)}95%{transform:translateX(3px);clip-path:inset(55% 0 10% 0)}97%{transform:translateX(-1px)}}
#pp-era-fx{position:absolute;inset:0;pointer-events:none;z-index:96;border-radius:inherit;overflow:hidden;}
#pp-era-fx.fx-pixel{background:repeating-linear-gradient(0deg,rgba(15,56,15,.07) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(15,56,15,.05) 0 1px,transparent 1px 3px);}
#pp-era-fx.fx-scan{background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 1px,transparent 1px 3px),radial-gradient(120% 100% at 50% 50%,transparent 60%,rgba(0,0,0,.55));}
#pp-era-fx.fx-scan::after{content:'';position:absolute;left:0;right:0;height:60px;background:linear-gradient(180deg,transparent,rgba(0,240,255,.08),transparent);animation:pp-era-beam 6s linear infinite;}
#pp-era-fx.fx-holo{background:repeating-linear-gradient(0deg,rgba(120,255,255,.05) 0 1px,transparent 1px 3px);animation:pp-era-flicker 5s infinite;box-shadow:inset 0 0 50px rgba(0,255,255,.25);}
#pp-era-fx.fx-holo::after{content:'';position:absolute;left:0;right:0;height:120px;background:linear-gradient(180deg,transparent,rgba(120,255,255,.12),transparent);animation:pp-era-beam 4s linear infinite;}
#pp-era-fx.fx-sparkle{background:radial-gradient(2px 2px at 15% 20%,rgba(255,236,160,.9),transparent),radial-gradient(1.5px 1.5px at 80% 35%,rgba(255,236,160,.8),transparent),radial-gradient(2px 2px at 40% 80%,rgba(255,236,160,.8),transparent),radial-gradient(1.5px 1.5px at 70% 70%,rgba(255,236,160,.7),transparent),radial-gradient(1px 1px at 25% 55%,rgba(255,236,160,.9),transparent);
 background-size:100% 100%;animation:pp-era-twinkle 3.5s ease-in-out infinite alternate;box-shadow:inset 0 0 60px rgba(201,160,74,.35);}
#pp-era-fx.fx-sepia{box-shadow:inset 0 0 80px rgba(74,48,12,.55);background:radial-gradient(120% 100% at 50% 50%,transparent 65%,rgba(60,35,10,.25));}
#pp-era-fx.fx-mist{background:radial-gradient(80% 30% at 50% 105%,rgba(255,255,255,.55),transparent 70%);box-shadow:inset 0 0 50px rgba(185,162,106,.3);}
@keyframes pp-era-beam{from{top:-120px}to{top:110%}}
@keyframes pp-era-flicker{0%,100%{opacity:1}47%{opacity:1}48%{opacity:.55}49%{opacity:1}73%{opacity:.8}74%{opacity:1}}
@keyframes pp-era-twinkle{from{opacity:.45}to{opacity:1}}
@media (prefers-reduced-motion: reduce){#pp-era-fx,#pp-era-fx::after,#pp-frame .pp-home-clock{animation:none !important;}}
#pp-frame.pp-lowpower #pp-era-fx,#pp-frame.pp-lowpower #pp-era-fx::after{animation:none !important;}
.pp-era-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;}
.pp-era-card{border:none;padding:10px;border-radius:18px;background:var(--pp-fill3);color:var(--pp-txt);cursor:pointer;text-align:left;display:flex;flex-direction:column;gap:6px;position:relative;}
.pp-era-card.on{box-shadow:0 0 0 2px var(--pp-accent);}
.pp-era-card.on::after{content:'ใช้อยู่';position:absolute;top:8px;right:8px;font-size:10px;font-weight:700;padding:2px 7px;border-radius:8px;background:var(--pp-accent);color:#fff;}
.pp-era-mini{height:128px;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;gap:5px;padding:0 0 8px;position:relative;}
.pp-era-mini-bar{height:18px;flex-shrink:0;}
.pp-era-mini-b{max-width:70%;height:14px;border-radius:7px;margin:0 8px;}
.pp-era-mini-b.o{align-self:flex-end;}
.pp-era-mini-t{font-size:15px;font-weight:700;padding:2px 10px 0;line-height:1.2;}
.pp-era-name{font-size:14px;font-weight:700;}
.pp-era-year{font-size:11px;color:var(--pp-txt3);}
.pp-era-sub{font-size:11px;color:var(--pp-txt3);line-height:1.45;}
`;
const PP_BR_CSS = `
.pp-br-genres{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:8px;}
.pp-br-genre{display:flex;flex-direction:column;gap:3px;text-align:left;padding:10px 12px;border-radius:14px;border:.5px solid var(--pp-sep2,var(--pp-sep));background:var(--pp-card,var(--pp-fill3));color:var(--pp-txt);cursor:pointer;}
.pp-br-genre b{font-size:13.5px;}
.pp-br-genre span{font-size:11px;color:var(--pp-txt3);line-height:1.4;}
.pp-br-genre.on{box-shadow:0 0 0 2px var(--pp-accent);}
.pp-br-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;}
.pp-br-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:var(--pp-fill3);color:var(--pp-txt);font-size:13px;cursor:pointer;}
.pp-br-chip input{display:none;}
.pp-br-chip.on{background:#ff453a;color:#fff;}
.pp-br-recover{border-radius:16px;padding:12px;margin-bottom:10px;background:rgba(255,159,10,.14);border:1px solid rgba(255,159,10,.45);display:flex;flex-direction:column;gap:8px;}
.pp-br-recover-hd{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--pp-txt);}
.pp-br-recover-hd svg{width:16px;height:16px;color:#ff9f0a;}
.pp-br-recover-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--pp-txt);}
.pp-br-recover-row span{flex:1;min-width:0;}
.pp-br-recover .pp-btn{padding:6px 12px;}
.pp-br-preview{max-width:340px !important;}
.pp-br-pv-core{font-size:13px;margin-bottom:8px;color:var(--pp-txt);}
.pp-br-pv-row{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:6px 0;border-bottom:.5px solid var(--pp-sep);}
.pp-br-pv-row.on span:first-child{color:var(--pp-txt);font-weight:600;}
.pp-br-pv-row.off{opacity:.55;}
.pp-br-pv-row span:last-child{text-align:right;color:var(--pp-txt3);}
.pp-br-pv-raw{margin-top:10px;font-size:12px;}
.pp-br-pv-raw pre{white-space:pre-wrap;word-break:break-word;font-size:11px;line-height:1.5;max-height:240px;overflow:auto;background:var(--pp-fill3);padding:8px;border-radius:10px;color:var(--pp-txt2);}
/* โหมดมือเดียว: ดึงหน้าจอลงมาครึ่งทาง แบบ Reachability */
#pp-frame.pp-onehand #pp-screens{transform:translateY(34%);transition:transform .3s var(--pp-spring,ease);}
#pp-frame.pp-onehand #pp-statusbar::after{content:'แตะที่ว่างด้านบนเพื่อกลับ';position:absolute;left:0;right:0;top:120px;text-align:center;font-size:12px;opacity:.5;font-weight:500;}
/* ตัวหนังสือใหญ่ */
#pp-frame.pp-bigtext .pp-bubble{font-size:19px !important;line-height:1.45 !important;}
#pp-frame.pp-bigtext .pp-body,#pp-frame.pp-bigtext .pp-cell,#pp-frame.pp-bigtext .pp-row-name{font-size:17px !important;}
#pp-frame.pp-bigtext .pp-row-sub,#pp-frame.pp-bigtext .pp-hint{font-size:14.5px !important;}
#pp-frame.pp-bigtext .pp-label{font-size:13.5px !important;}
`;
const PP_CH_CSS = `
.pp-trans{margin-top:5px;padding-top:5px;border-top:.5px solid rgba(127,127,127,.35);font-size:13px;opacity:.85;}
.pp-trans b{font-size:10.5px;font-weight:700;opacity:.7;margin-right:4px;}
.pp-ch-chips{display:flex;gap:6px;overflow-x:auto;padding:6px 2px 2px;scrollbar-width:none;}
.pp-ch-chips::-webkit-scrollbar{display:none;}
.pp-ch-chip{flex-shrink:0;border:none;border-radius:999px;padding:5px 11px;font-size:12.5px;background:var(--pp-fill3);color:var(--pp-txt);cursor:pointer;}
.pp-ch-chip.on{background:var(--pp-accent);color:#fff;}
.pp-px-shot.leak .pp-px-shot-hd{background:rgba(255,69,58,.25);}
`;
const PP_FD_CSS = `
.pp-fd-badge{display:inline-flex;align-items:center;gap:3px;margin-left:6px;padding:1px 7px;border-radius:9px;font-size:10.5px;font-weight:700;vertical-align:1px;}
.pp-fd-badge svg{width:10px;height:10px;}
.pp-fd-badge.tag{background:rgba(10,132,255,.18);color:#0a84ff;}
.pp-fd-badge.vague{background:rgba(255,159,10,.2);color:#ff9f0a;cursor:pointer;}
.pp-fd-tags{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:var(--pp-txt3);padding:6px 14px 0;}
.pp-fd-tags svg{width:13px;height:13px;}
.pp-fd-tags b{color:var(--pp-txt);font-weight:600;}
.pp-fd-reel{position:relative;aspect-ratio:9/13;margin:8px 0 0;display:flex;align-items:flex-end;padding:14px;box-sizing:border-box;color:#fff;overflow:hidden;cursor:pointer;}
.pp-fd-reel::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 40%,rgba(0,0,0,.6));}
.pp-fd-reel-play{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:rgba(0,0,0,.35);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;}
.pp-fd-reel-play svg{width:26px;height:26px;}
.pp-fd-reel-scene{position:relative;font-size:13.5px;line-height:1.5;font-style:italic;max-width:85%;}
.pp-fd-reel-dur{position:absolute;top:10px;right:12px;font-size:11px;font-weight:700;background:rgba(0,0,0,.45);padding:2px 7px;border-radius:8px;}
.pp-fd-reel-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.25);}
.pp-fd-reel-bar i{display:block;height:100%;width:0;background:#fff;}
.pp-fd-reel.playing .pp-fd-reel-bar i{animation:pp-fd-reelp 12s linear forwards;}
.pp-fd-reel.playing .pp-fd-reel-play{opacity:0;transition:opacity .3s;}
@keyframes pp-fd-reelp{to{width:100%}}
.pp-fd-cta{display:flex;align-items:center;justify-content:space-between;width:calc(100% - 28px);margin:8px 14px 0;padding:10px 14px;border:none;border-radius:12px;background:var(--pp-accent);color:#fff;font-weight:700;font-size:14px;cursor:pointer;}
.pp-fd-cta svg{width:14px;height:14px;}
.pp-fd-seg{margin:6px 16px 4px !important;}
.pp-fd-livebar{display:flex;gap:12px;overflow-x:auto;padding:4px 16px 8px;scrollbar-width:none;}
.pp-fd-livecell{border:none;background:none;display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--pp-txt);font-size:11.5px;cursor:pointer;flex-shrink:0;}
.pp-fd-livering{position:relative;padding:3px;border-radius:50%;background:linear-gradient(45deg,#ff375f,#ff9f0a);}
.pp-fd-livering .pp-avatar{border:2px solid var(--pp-card,#000);}
.pp-fd-livering i{position:absolute;left:50%;bottom:-4px;transform:translateX(-50%);font-style:normal;font-size:9px;font-weight:800;padding:1px 6px;border-radius:5px;background:#ff375f;color:#fff;border:2px solid var(--pp-card,#000);}
#pp-fd-live{position:absolute;inset:0;z-index:9000;display:flex;flex-direction:column;color:#fff;overflow:hidden;animation:pp-px-fade .3s ease;}
.pp-fd-live-bg{position:absolute;inset:0;filter:saturate(1.2);}
.pp-fd-live-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.05) 35%,rgba(0,0,0,.7));}
.pp-fd-live-top{position:relative;display:flex;align-items:center;gap:8px;padding:60px 12px 10px;}
.pp-fd-live-top > span:nth-child(2){flex:1;min-width:0;display:flex;flex-direction:column;font-size:12px;}
.pp-fd-live-top b{font-size:14px;}
.pp-fd-live-tag{background:#ff375f;font-size:11px;font-weight:800;padding:3px 7px;border-radius:6px;}
.pp-fd-live-view{display:inline-flex;align-items:center;gap:4px;background:rgba(0,0,0,.4);font-size:11.5px;padding:3px 8px;border-radius:6px;}
.pp-fd-live-view svg{width:13px;height:13px;}
.pp-fd-live-x{background:rgba(0,0,0,.4);border:none;color:#fff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.pp-fd-live-x svg{width:14px;height:14px;}
.pp-fd-live-cm{position:relative;margin-top:auto;display:flex;flex-direction:column;gap:6px;padding:0 12px 10px;max-height:46%;overflow:hidden;mask-image:linear-gradient(180deg,transparent,#000 30%);-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%);}
.pp-fd-live-line{font-size:13.5px;line-height:1.4;text-shadow:0 1px 3px rgba(0,0,0,.7);animation:pp-px-up .35s both;}
.pp-fd-live-line b{opacity:.75;font-weight:700;margin-right:4px;}
.pp-fd-live-line.me b{color:#ffd60a;opacity:1;}
.pp-fd-live-bar{position:relative;display:flex;gap:8px;padding:8px 12px 26px;}
.pp-fd-live-bar input{flex:1;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.3);color:#fff;border-radius:22px;padding:9px 14px;font-size:14px;}
.pp-fd-live-bar input::placeholder{color:rgba(255,255,255,.65);}
.pp-fd-live-bar button{width:40px;height:40px;border-radius:50%;border:none;background:rgba(0,0,0,.35);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.pp-fd-live-bar button:last-child{color:#ff375f;}
.pp-fd-live-bar svg{width:19px;height:19px;}
.pp-fd-live-face{position:absolute;left:50%;top:36%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:14px;}
.pp-fd-live-face .pp-avatar{box-shadow:0 0 0 4px rgba(255,255,255,.25),0 0 0 14px rgba(255,55,95,.15);animation:pp-fd-pulse 2.4s ease-in-out infinite;}
@keyframes pp-fd-pulse{0%,100%{box-shadow:0 0 0 4px rgba(255,255,255,.25),0 0 0 10px rgba(255,55,95,.18)}50%{box-shadow:0 0 0 4px rgba(255,255,255,.35),0 0 0 22px rgba(255,55,95,.05)}}
.pp-fd-live-wave{display:flex;gap:4px;align-items:flex-end;height:22px;}
.pp-fd-live-wave i{width:4px;background:#fff;border-radius:2px;animation:pp-fd-wave 1s ease-in-out infinite;}
.pp-fd-live-wave i:nth-child(2){animation-delay:.15s}.pp-fd-live-wave i:nth-child(3){animation-delay:.3s}.pp-fd-live-wave i:nth-child(4){animation-delay:.45s}.pp-fd-live-wave i:nth-child(5){animation-delay:.6s}
@keyframes pp-fd-wave{0%,100%{height:6px}50%{height:22px}}
.pp-fd-live-hearts{position:absolute;right:14px;bottom:80px;width:60px;height:260px;pointer-events:none;}
.pp-fd-live-hearts span{position:absolute;bottom:0;animation:pp-fd-float 2.6s ease-out forwards;}
.pp-fd-live-hearts svg{width:24px;height:24px;}
@keyframes pp-fd-float{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-240px) translateX(-14px) scale(1.1);opacity:0}}
@media (prefers-reduced-motion: reduce){.pp-fd-live-hearts span,.pp-fd-live-line{animation:none !important;}}
`;
const PP_CL_CSS = `
#pp-cl-video{position:absolute;inset:0;z-index:0;background:#111 center/cover no-repeat;transition:background-image .35s ease;}
#pp-cl-video.no-img{background:radial-gradient(90% 70% at 50% 40%,#3a3a44,#0c0c10);}
#pp-cl-video::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 55%,rgba(0,0,0,.7));}
#pp-cl-video.bump{animation:pp-cl-bump .5s ease;}
@keyframes pp-cl-bump{0%{transform:scale(1)}40%{transform:scale(1.025)}100%{transform:scale(1)}}
#pp-scr-call.pp-cl-video-on .pp-call-bg{display:none;}
#pp-scr-call.pp-cl-video-on #pp-call-av{display:none;}
#pp-scr-call.pp-cl-video-on .pp-call-top{padding-top:30px;}
#pp-scr-call.pp-cl-video-on .pp-call-name{font-size:22px;}
#pp-cl-self{position:absolute;right:14px;top:96px;width:92px;height:128px;border-radius:16px;overflow:hidden;z-index:5;background:#2c2c2e;border:1.5px solid rgba(255,255,255,.35);box-shadow:0 8px 24px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;}
#pp-cl-self img{width:100%;height:100%;object-fit:cover;}
#pp-cl-self b{font-size:34px;}
#pp-cl-self span{font-size:11px;opacity:.7;}
.pp-cl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 14px;margin-top:6px;}
.pp-cl-grid span{display:flex;flex-direction:column;align-items:center;gap:4px;}
.pp-cl-grid i{font-style:normal;font-size:11px;color:rgba(235,235,245,.8);max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
#pp-cl-wait{position:absolute;left:12px;right:12px;top:58px;z-index:20;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:20px;
 background:rgba(30,30,34,.92);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.5);animation:pp-px-up .35s both;}
#pp-cl-wait > :first-child{flex:0 0 40px;width:40px !important;height:40px !important;min-width:40px;}
#pp-cl-wait > span{flex:1;min-width:0;display:flex;flex-direction:column;font-size:12px;}
#pp-cl-wait b{font-size:15px;}
#pp-cl-wait button{width:42px;height:42px;border-radius:50%;border:none;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;}
#pp-cl-wait button svg{width:20px;height:20px;}
.pp-cl-wait-no{background:#ff453a;}
.pp-cl-wait-yes{background:#30d158;}
.pp-call-barbtn.on{background:#fff !important;color:#000 !important;}
`;
const PP_WD_CSS = `
.pp-wd-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;}
.pp-wd-fx i{position:absolute;top:-12%;display:block;}
.pp-wd-fx.rain i,.pp-wd-fx.storm i{width:1.5px;height:44px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(210,225,255,.55));animation:pp-wd-rain .8s linear infinite;}
.pp-wd-fx.storm::after{content:'';position:absolute;inset:0;background:#fff;opacity:0;animation:pp-wd-flash 7s infinite;}
.pp-wd-fx.snow i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.85);filter:blur(.5px);animation:pp-wd-snow 6s linear infinite;}
.pp-wd-fx.fog i{top:10%;width:160%;height:40%;left:-30% !important;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.22),rgba(255,255,255,0));animation:pp-wd-fog 18s ease-in-out infinite alternate !important;}
.pp-wd-fx.fog i:nth-child(2){top:45%;}
.pp-wd-fx.fog i:nth-child(3){top:70%;}
@keyframes pp-wd-rain{to{transform:translate(-40px,120vh);}}
@keyframes pp-wd-snow{0%{transform:translate(0,0)}50%{transform:translate(14px,55vh)}100%{transform:translate(-6px,115vh)}}
@keyframes pp-wd-fog{from{transform:translateX(-12%)}to{transform:translateX(12%)}}
@keyframes pp-wd-flash{0%,93%,100%{opacity:0}94%{opacity:.35}95%{opacity:0}96.5%{opacity:.22}}
@media (prefers-reduced-motion: reduce){.pp-wd-fx i{animation:none !important;opacity:.5;}.pp-wd-fx.storm::after{animation:none;}}
#pp-home>#pp-wd-fx{position:absolute;z-index:0;}
.pp-wd-btns{gap:6px;flex-wrap:wrap;justify-content:flex-start;}
.pp-wd-btns .pp-btn{padding:6px 10px;font-size:12.5px;}
.pp-lock-wx{display:flex;align-items:center;gap:6px;justify-content:center;font-size:13px;color:rgba(255,255,255,.85);margin-top:4px;}
.pp-lock-wx svg{width:15px;height:15px;}
`;
const PP_LK_CSS = `
@keyframes pp-app-zoom{from{opacity:.25;transform:scale(.14);}60%{opacity:1;}to{opacity:1;transform:none;}}
#pp-frame .pp-screen.pp-anim-zoom{animation:pp-app-zoom .42s cubic-bezier(.2,.9,.25,1.02) both;transform-origin:var(--pp-zx,50%) var(--pp-zy,50%);overflow:hidden;will-change:transform,opacity;}
@media (prefers-reduced-motion: reduce){#pp-frame .pp-screen.pp-anim-zoom{animation:none !important;}}
#pp-island.pp-island-compact{width:min(212px,62%);cursor:pointer;padding:0 12px;justify-content:space-between;}
.pp-lk-la{display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;font-size:12px;font-weight:600;animation:pp-lk-in .4s .1s both;}
@keyframes pp-lk-in{from{opacity:0}to{opacity:1}}
.pp-lk-l{display:flex;align-items:center;gap:6px;min-width:0;}
.pp-lk-l svg{width:14px;height:14px;flex-shrink:0;}
.pp-lk-l b{color:#fff;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:92px;}
.pp-lk-r{font-variant-numeric:tabular-nums;white-space:nowrap;}
.pp-lk-bars{display:inline-flex;align-items:flex-end;gap:2px;height:12px;}
.pp-lk-bars i{width:2.5px;height:100%;border-radius:2px;background:currentColor;animation:pp-lk-bar .9s ease-in-out infinite;}
.pp-lk-bars i:nth-child(2){animation-delay:-.3s}.pp-lk-bars i:nth-child(3){animation-delay:-.6s}.pp-lk-bars i:nth-child(4){animation-delay:-.15s}
@keyframes pp-lk-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
#pp-home>#pp-lk-depth{position:absolute;inset:-12%;z-index:1;pointer-events:none;background:center/cover no-repeat;}
#pp-lock.pp-lk-top{justify-content:flex-start;padding-top:74px;}
#pp-lock.pp-lk-clear{backdrop-filter:none;-webkit-backdrop-filter:none;background:transparent;}
#pp-lock .pp-lk-lockwp{position:absolute;inset:0;z-index:-1;background-size:cover;background-position:center;}
#pp-lock.pp-lk-clear{isolation:isolate;}
#pp-lock .pp-lk-lockdepth{position:absolute;inset:0;z-index:0;pointer-events:none;background:center/cover no-repeat;}
#pp-lock.pp-lk-clear > :not(.pp-lk-lockwp):not(.pp-lk-lockdepth){position:relative;z-index:1;}
#pp-lock.pp-lk-clear > .pp-lock-clock{z-index:0;}
#pp-lock > .pp-lock-hint{position:absolute !important;}
.pp-lk-fonts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px;}
.pp-lk-font{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:14px;border:1.5px solid transparent;background:var(--pp-fill1);color:var(--pp-txt);cursor:pointer;}
.pp-lk-font span{font-size:26px;line-height:1;}
.pp-lk-font i{font-style:normal;font-size:10.5px;color:var(--pp-txt3);}
.pp-lk-font.on{border-color:var(--pp-accent);}
.pp-lk-tonerow{flex-wrap:wrap;gap:6px;justify-content:flex-start;}
.pp-lk-tonerow .pp-btn{padding:5px 10px;font-size:12px;}
`;
const PP_DT_CSS = `
#pp-scr-dating .pp-body{padding-bottom:18px;}
.pp-dt-seg{margin-bottom:12px;}
.pp-dt-setup{display:flex;flex-direction:column;gap:12px;}
.pp-dt-logo{display:flex;align-items:center;justify-content:center;gap:8px;color:#ff375f;margin:6px 0 2px;}
.pp-dt-logo svg{width:64px;height:64px;}
.pp-dt-logo b{font-size:26px;letter-spacing:-.5px;}
.pp-dt-gen{align-self:stretch;padding:12px;font-size:15px;}
.pp-dt-stack{position:relative;height:430px;margin:0 2px;}
.pp-dt-stack > .pp-dt-card,.pp-dt-under{position:absolute;inset:0;}
.pp-dt-under{transform:scale(.95) translateY(10px);opacity:.6;pointer-events:none;}
.pp-dt-card{border-radius:22px;overflow:hidden;background:var(--pp-surface,#1c1c1e);box-shadow:0 12px 34px rgba(0,0,0,.35);display:flex;flex-direction:column;touch-action:pan-y;transition:transform .25s ease,opacity .25s ease;user-select:none;-webkit-user-select:none;--like:0;--nope:0;}
.pp-dt-card.drag{transition:none;cursor:grabbing;}
.pp-dt-photo{position:relative;flex:1 1 58%;min-height:0;display:flex;align-items:center;justify-content:center;color:#fff;}
.pp-dt-initial{font-size:110px;font-weight:200;opacity:.55;line-height:1;}
.pp-dt-looks{position:absolute;top:12px;left:12px;right:12px;font-size:11.5px;line-height:1.4;padding:6px 9px;border-radius:10px;background:rgba(0,0,0,.28);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}
.pp-dt-head{position:absolute;left:0;right:0;bottom:0;padding:34px 14px 10px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.6));}
.pp-dt-head b{font-size:24px;}
.pp-dt-head > span{font-size:20px;font-weight:300;}
.pp-dt-sub{font-size:12.5px;opacity:.85;margin-top:2px;}
.pp-dt-stamp{position:absolute;top:58px;padding:4px 12px;border:3px solid;border-radius:10px;font-size:22px;font-weight:800;letter-spacing:1px;}
.pp-dt-stamp.like{left:16px;color:#30d158;transform:rotate(-14deg);opacity:var(--like);}
.pp-dt-stamp.nope{right:16px;color:#ff453a;transform:rotate(14deg);opacity:var(--nope);}
.pp-dt-info{flex:0 1 auto;padding:12px 14px 14px;display:flex;flex-direction:column;gap:8px;overflow:auto;max-height:44%;}
.pp-dt-bio{font-size:13.5px;line-height:1.45;}
.pp-dt-chips{display:flex;flex-wrap:wrap;gap:5px;}
.pp-dt-chips span{font-size:11.5px;padding:3px 9px;border-radius:99px;background:var(--pp-fill1);}
.pp-dt-qa{display:flex;flex-direction:column;gap:3px;padding:9px 11px;border-radius:12px;background:var(--pp-fill1);}
.pp-dt-qa i{font-style:normal;font-size:11px;color:var(--pp-txt3);}
.pp-dt-qa b{font-size:14px;font-weight:600;}
.pp-dt-acts{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:14px;}
.pp-dt-btn{width:58px;height:58px;border-radius:50%;border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;background:var(--pp-surface,#1c1c1e);box-shadow:0 6px 18px rgba(0,0,0,.3);transition:transform .15s;}
.pp-dt-btn:active{transform:scale(.9);}
.pp-dt-btn svg{width:26px;height:26px;}
.pp-dt-btn.nope{color:#ff453a;}.pp-dt-btn.like{color:#ff375f;}
.pp-dt-btn.super{width:46px;height:46px;color:#0a84ff;}
.pp-dt-btn.super svg{width:22px;height:22px;}
.pp-dt-left{text-align:center;font-size:11.5px;color:var(--pp-txt3);margin-top:8px;}
.pp-dt-av{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;font-weight:500;flex-shrink:0;}
.pp-dt-mrow{display:flex;gap:12px;overflow-x:auto;padding:2px 2px 12px;}
.pp-dt-mav{display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;color:inherit;cursor:pointer;font-size:11.5px;}
#pp-dt-match{position:absolute;inset:0;z-index:420;display:flex;align-items:center;justify-content:center;background:rgba(10,0,6,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:pp-px-up .35s both;}
.pp-dt-match-in{display:flex;flex-direction:column;align-items:center;gap:10px;padding:24px;color:#fff;text-align:center;}
.pp-dt-match-t{font-size:34px;font-weight:800;letter-spacing:-1px;background:linear-gradient(90deg,#ff375f,#ff9f0a);-webkit-background-clip:text;background-clip:text;color:transparent;}
.pp-dt-match-s{font-size:14px;opacity:.85;}
.pp-dt-match-avs{display:flex;margin:14px 0 10px;}
.pp-dt-match-avs > *{border:3px solid #fff;border-radius:50%;box-shadow:0 8px 24px rgba(0,0,0,.4);}
.pp-dt-match-avs > :last-child{margin-left:-18px;}
.pp-dt-match-in .pp-btn{min-width:200px;}
.pp-bk-sum{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 6px;}
.pp-bk-sum > div{padding:10px 12px;border-radius:14px;background:var(--pp-fill1);display:flex;flex-direction:column;gap:2px;}
.pp-bk-sum span{font-size:11px;color:var(--pp-txt3);}
.pp-bk-sum b{font-size:17px;}
.pp-bk-add{border:none;background:none;color:var(--pp-accent);cursor:pointer;padding:0 4px;vertical-align:middle;}
.pp-bk-add svg{width:16px;height:16px;}
.pp-bk-st{font-size:11.5px;color:var(--pp-txt3);}
.pp-bk-st.over{color:#ff453a;font-weight:600;}
.pp-bk-st.soon{color:#ff9f0a;font-weight:600;}
.pp-bk-st.paid{color:#30d158;}
.pp-bk-paid{color:#30d158;display:flex;}
.pp-bk-paid svg{width:20px;height:20px;}
.pp-bk-plan{gap:6px;}
.pp-bk-plan-top{display:flex;justify-content:space-between;gap:8px;font-size:14px;cursor:pointer;}
.pp-bk-plan-top span:last-child{font-size:11.5px;color:var(--pp-txt3);}
.pp-wrow[data-px]{cursor:pointer;}
.pp-bk-slip{width:min(300px,86vw);background:#fff;color:#1c1c1e;border-radius:18px;padding:22px 18px 16px;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:0 20px 50px rgba(0,0,0,.45);}
.pp-bk-slip-ok{width:50px;height:50px;border-radius:50%;background:#30d158;color:#fff;display:flex;align-items:center;justify-content:center;}
.pp-bk-slip-ok svg{width:28px;height:28px;}
.pp-bk-slip-t{font-size:17px;font-weight:700;margin-top:6px;}
.pp-bk-slip-d{font-size:12px;color:#6e6e73;}
.pp-bk-slip-amt{font-size:30px;font-weight:700;margin:10px 0 6px;letter-spacing:-.5px;}
.pp-bk-slip-amt.in{color:#1a9e45;}
.pp-bk-slip-rows{width:100%;border-top:1px dashed #d1d1d6;border-bottom:1px dashed #d1d1d6;padding:8px 0;display:flex;flex-direction:column;gap:7px;}
.pp-bk-slip-rows > div{display:grid;grid-template-columns:78px 1fr;gap:2px 8px;font-size:12.5px;}
.pp-bk-slip-rows span{color:#6e6e73;}
.pp-bk-slip-rows i{grid-column:2;font-style:normal;font-size:11px;color:#8e8e93;}
.pp-bk-slip-rows .mono{font-family:ui-monospace,Menlo,monospace;font-weight:500;}
.pp-bk-slip-foot{font-size:11px;color:#8e8e93;margin:8px 0 6px;letter-spacing:1px;}
.pp-bk-slip .pp-btn{min-width:120px;background:#1c1c1e !important;color:#fff !important;border:none !important;}
`;

export { PP_STYLE_WLW, PP_STYLE_LIFE, PP_PX_CSS, PP_ERA_CSS, PP_BR_CSS, PP_CH_CSS, PP_FD_CSS, PP_CL_CSS, PP_WD_CSS, PP_LK_CSS, PP_DT_CSS };
