import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { projects } from '../content/projects.mjs';

test('HTTP delivery serves both languages and enforces static-file boundaries', { timeout: 15000 }, async (t) => {
  const server = spawn(process.execPath, ['scripts/serve.mjs'], {
    cwd: new URL('../', import.meta.url),
    env: { ...process.env, PORT: '4174' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(async () => {
    if (server.exitCode === null) {
      server.kill('SIGTERM');
      await once(server, 'exit');
    }
  });
  await new Promise((resolve, reject) => {
    server.stdout.on('data', (chunk) => { if (chunk.toString().includes('Local:')) resolve(); });
    server.once('error', reject);
    server.once('exit', (code) => reject(new Error(`Preview server exited before ready: ${code}`)));
  });
  const get = (path, options) => fetch(`http://127.0.0.1:4174${path}`, options);
  for (const locale of ['en', 'ko']) {
    const prefix = locale === 'ko' ? '/ko/' : '/';
    for (const route of ['', 'contact/', 'projects/', ...projects.map(({ slug }) => `projects/${slug}/`)]) {
      const path = prefix + route;
      const response = await get(path);
      assert.equal(response.status, 200, path);
      assert.match(response.headers.get('content-type'), /^text\/html/);
      assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
      assert.ok((await response.text()).includes(`<html lang="${locale}">`));
    }
  }
  const redirect = await get('/ko/projects?source=test', { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/ko/projects/?source=test');
  for (const path of ['/studio/', '/ko/studio/', '/studio.css', '/assets/profile-train.jpeg', '/.git/config', '/.openai/hosting.json', '/%2e%2e%2fpackage.json', '/content/projects.mjs', '/missing/deep/path']) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    assert.ok(!(await response.text()).includes('appgprj_'));
  }
  const missingKo = await get('/ko/missing/deep/page');
  const missingHtml = await missingKo.text();
  assert.ok(missingHtml.includes('<html lang="ko">'));
  assert.ok(missingHtml.includes('href="/ko/projects/index.html"'));
  const bad = await get('/%E0%A4%A');
  assert.equal(bad.status, 400);
  const post = await get('/', { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('allow'), 'GET, HEAD');
  const head = await get('/style.css', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  const script = await get('/script.js');
  assert.match(script.headers.get('content-type'), /^text\/javascript/);
  const mimic = await get('/assets/windowsill-mimic.png');
  assert.equal(mimic.status, 200);
  assert.equal(mimic.headers.get('content-type'), 'image/png');
  const png = Buffer.from(await mimic.arrayBuffer());
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [96, 96]);
  assert.equal(png[25], 6, 'The windowsill sprite must be RGBA.');
  for (const [path, type] of [
    ['/assets/screens/placia-atlas.webp', 'image/webp'], ['/assets/screens/placia-capsules.webp', 'image/webp'],
    ['/assets/screens/whiskory-collection.png', 'image/png'], ['/assets/screens/forma-queue.png', 'image/png'],
    ['/assets/screens/forma-photo.png', 'image/png'], ['/assets/screens/forma-slides.png', 'image/png'],
    ['/assets/screens/forma-write.png', 'image/png'], ['/assets/forma-sprite.png', 'image/png'],
    ['/assets/forma-photo.png', 'image/png'], ['/assets/forma-slides.png', 'image/png'], ['/assets/forma-write.png', 'image/png'],
    ['/assets/screens/folder-preview.png', 'image/png'], ['/assets/pack-job-g5-header.png', 'image/png'],
    ['/assets/pixel-desk.webp', 'image/webp'], ['/assets/formelt.png', 'image/png'], ['/assets/screens/formelt.png', 'image/png'],
    ['/assets/placia.png', 'image/png'], ['/assets/pack-job-g5-main.png', 'image/png'], ['/assets/folder-preview.png', 'image/png'],
  ]) {
    const image = await get(path);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), type);
    assert.ok((await image.arrayBuffer()).byteLength > 1000);
  }
  for (const [name, lines] of [['mp4', 37], ['performance', 41]]) {
    const log = await get('/assets/formelt-1.3.2-' + name + '.csv');
    assert.equal(log.status, 200);
    assert.match(log.headers.get('content-type'), /^text\/csv/);
    assert.equal((await log.text()).trim().split(/\r?\n/).length, lines);
  }
  const clip = '/assets/pack-job-play.mp4';
  const video = await get(clip, { method: 'HEAD' });
  assert.equal(video.status, 200);
  assert.equal(video.headers.get('content-type'), 'video/mp4');
  assert.equal(video.headers.get('accept-ranges'), 'bytes');
  const size = Number(video.headers.get('content-length'));
  assert.ok(size > 0 && size < 8 * 1024 * 1024);
  for (const [range, first, last] of [['0-15', 0, 15], ['-16', size - 16, size - 1], [`${size - 3}-`, size - 3, size - 1], [`${size - 5}-${size + 1}`, size - 5, size - 1]]) {
    const response = await get(clip, { headers: { Range: 'bytes=' + range } });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('content-range'), `bytes ${first}-${last}/${size}`);
    const data = Buffer.from(await response.arrayBuffer());
    assert.equal(data.length, last - first + 1);
    if (first === 0) assert.equal(data.subarray(4, 8).toString(), 'ftyp');
  }
  for (const range of ['-', '-0', '7-4', 'word', '0-3,7-9', size + '-']) {
    const response = await get(clip, { headers: { Range: 'bytes=' + range } });
    assert.equal(response.status, 416);
    assert.equal(response.headers.get('content-range'), `bytes */${size}`);
  }
});
