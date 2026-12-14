// 공유 미리보기 이미지(1200×630)를 만듭니다.
// 1) npm run build 로 dist/og/<slug>/index.html 을 만든 뒤
// 2) 이 스크립트가 dist 를 로컬에서 띄우고 Chrome 으로 찍어 public/og/<slug>.png 로 저장합니다.
// 3) 다시 빌드하면 PNG 가 사이트에 포함됩니다.  →  npm run og  가 1~3 을 한 번에 합니다.
//
// 한글 폰트(Pretendard)가 필요한 작업이라 GitHub Actions 가 아니라 이 컴퓨터에서 실행합니다.
// Chrome 경로가 다르면 CHROME 환경 변수로 지정하세요.

import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';

// Chrome 이 이 프로세스의 로컬 서버에 접속하므로, 서버가 응답할 수 있게 비동기로 실행해야 합니다.
const run = promisify(execFile);

const root = resolve('dist');
const outDir = resolve('public/og');
const chrome =
  process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

if (!existsSync(join(root, 'og'))) {
  console.error('dist/og 가 없습니다. 먼저 npm run build 를 실행하세요.');
  process.exit(1);
}
if (!existsSync(chrome)) {
  console.error(`Chrome 을 찾을 수 없습니다: ${chrome}\nCHROME 환경 변수로 경로를 지정하세요.`);
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = resolve(join(root, path));
    if (!file.startsWith(root)) throw new Error('outside root');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const { port } = server.address();
await mkdir(outDir, { recursive: true });

const slugs = (await readdir(join(root, 'og'), { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const slug of slugs) {
  const out = join(outDir, `${slug}.png`);
  await run(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    `--user-data-dir=${join(tmpdir(), 'og-chrome-profile')}`,
    '--force-device-scale-factor=1', '--window-size=1200,630',
    '--virtual-time-budget=3000', `--screenshot=${out}`,
    `http://127.0.0.1:${port}/og/${slug}/`,
  ], { timeout: 60_000 });
  console.log(`saved public/og/${slug}.png`);
}

server.close();
