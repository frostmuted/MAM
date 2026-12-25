// โหลดไฟล์ใน src/ เข้า sandbox โดยตัดบรรทัด import/export ออก (ไม่ต้องมี SillyTavern)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
module.exports = function load(files, globals) {
 const sb = Object.assign({}, globals); vm.createContext(sb);
 const code = files.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^(import|export) .*$/gm, '')).join('\n');
 const names = files.flatMap(f => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/^export \{(.*)\};$/gm)].flatMap(m => m[1].split(',').map(s => s.trim())));
 vm.runInContext(code + `\nthis.api = { ${names.join(', ')} };`, sb);
 return sb.api;
};
