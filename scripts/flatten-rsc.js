/**
 * 정적 내보내기에서 페이지 미리 불러오기 파일이 폴더로 나뉘어 저장되는데,
 * 브라우저는 점으로 이은 파일 이름으로 요청한다. 같은 내용을 그 이름으로도 복사해
 * 링크에 마우스를 올릴 때 생기던 404를 없앤다.
 * 예: portfolio/__next.portfolio/__PAGE__.txt → portfolio/__next.portfolio.__PAGE__.txt
 */
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(process.cwd(), "out");
let copied = 0;

function collect(dir, prefix, parentDir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      collect(full, name, parentDir);
    } else {
      const target = path.join(parentDir, name);
      if (!fs.existsSync(target)) {
        fs.copyFileSync(full, target);
        copied += 1;
      }
    }
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      collect(full, entry.name, dir);
    } else {
      walk(full);
    }
  }
}

if (fs.existsSync(OUT_DIR)) {
  walk(OUT_DIR);
  console.log(`미리 불러오기 파일 ${copied}개 정리 완료`);
}
