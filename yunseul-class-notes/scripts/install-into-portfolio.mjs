import { cp, lstat, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = dirname(dirname(fileURLToPath(import.meta.url)));
const portfolio = dirname(app);
const home = join(portfolio, 'index.html');
const destination = join(portfolio, 'class-notes');
const source = join(app, 'dist');
const appMarker = 'name="application-name" content="Yunseul Class Notes"';
const promoId = 'id="yunseul-notes-promo"';
const cssLink = '  <link rel="stylesheet" href="./class-notes/promo.css">';
const promotion = `
      <aside id="yunseul-notes-promo" class="yunseul-notes-promo" aria-labelledby="yunseul-notes-title">
        <div>
          <p class="notes-promo-label">React 추가 미션</p>
          <h3 id="yunseul-notes-title">윤슬 수업 활동 노트</h3>
          <p class="notes-promo-description">어르신 수업에서 쓴 교구와 놀이를 기록하고, 과목별로 찾아보는 활동 관리 도구입니다.</p>
        </div>
        <a class="button notes-promo-link" href="./class-notes/">활동 노트 열기 <span aria-hidden="true">↗</span></a>
      </aside>
`;

const original = await readFile(home, 'utf8');
const stylesheet = /^([ \t]*<link rel="stylesheet" href="\.\/css\/style\.css">)[ \t]*$/m;
const projects = /^([ \t]*<h2 id="projects-title">웹 개발 프로젝트<\/h2>)[ \t]*$/m;
if (!stylesheet.test(original) || !projects.test(original)) {
  throw new Error('윤슬교육 홈페이지의 index.html을 확인해 주세요. 기존 파일을 변경하지 않았습니다.');
}
const built = await readFile(join(source, 'index.html'), 'utf8');
if (!built.includes(appMarker)) throw new Error('활동 노트 빌드 결과를 확인해 주세요.');
await readFile(join(source, 'promo.css'));

const newline = original.includes('\r\n') ? '\r\n' : '\n';
let updated = original;
if (!updated.includes(cssLink)) updated = updated.replace(stylesheet, '$1' + newline + cssLink);
if (!updated.includes(promoId)) {
  updated = updated.replace(projects, '$1' + newline + promotion.trimEnd().replaceAll('\n', newline));
}

const work = await mkdtemp(join(portfolio, '.yunseul-integration-'));
const next = join(work, 'class-notes');
const previous = join(work, 'previous');
let backedUp = false;
let installed = false;
let completed = false;
try {
  await mkdir(next);
  await cp(source, next, { recursive: true });
  const destinationInfo = await lstat(destination).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (destinationInfo) {
    if (!destinationInfo.isDirectory()) throw new Error('class-notes 경로에 다른 파일이 있습니다.');
    const existing = await readFile(join(destination, 'index.html'), 'utf8');
    if (!existing.includes(appMarker)) throw new Error('class-notes 폴더에 다른 사이트가 들어 있습니다.');
    await rename(destination, previous);
    backedUp = true;
  }
  await rename(next, destination);
  installed = true;
  if (updated !== original) {
    const newHome = join(work, 'index.html');
    await writeFile(newHome, updated);
    await rename(newHome, home);
  }
  completed = true;
} catch (error) {
  if (installed) await rename(destination, next);
  if (backedUp) await rename(previous, destination);
  throw error;
} finally {
  // If a rollback itself fails, keep the backup for manual recovery.
  const unresolvedBackup = backedUp && !completed && await lstat(previous).then(
    () => true,
    (error) => {
      if (error.code !== 'ENOENT') throw error;
      return false;
    },
  );
  if (!unresolvedBackup) await rm(work, { recursive: true, force: true });
}

console.log('반영 완료: 기존 홈페이지에 활동 노트 링크를 추가했습니다.');
console.log('Git에 올릴 항목: index.html, class-notes/, yunseul-class-notes/');
