import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

test('build versions relative URLs using the emitted bytes, including module dependencies', async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'bank-demo-build-'));
  t.after(() => rm(workspace, {recursive:true, force:true}));
  const files = ['index.html','style.css','app.js','content.js','architecture-maps.js','SOURCES.md','ASSUMPTIONS.md','TALK_TRACK.md','favicon.svg','share-preview.png'];
  await Promise.all(files.map(name => cp(new URL(name, import.meta.url), join(workspace,name))));
  const build = siteUrl => execFileSync(process.execPath, [new URL('./build.mjs', import.meta.url).pathname], {
    cwd:workspace, env:{...process.env, SITE_URL:siteUrl || ''},
  });
  const output = (name, encoding) => readFile(join(workspace,'dist',name), encoding);
  const version = async name => createHash('sha256').update(await output(name)).digest('hex').slice(0,12);
  const ref = async name => `./${name}?v=${await version(name)}`;

  build();
  const html = await output('index.html','utf8');
  const app = await output('app.js','utf8');
  for (const name of files.filter(name => !['index.html','content.js','architecture-maps.js'].includes(name))) {
    assert.ok(html.includes(await ref(name)), name);
  }
  for (const name of ['content.js','architecture-maps.js']) assert.ok(app.includes(await ref(name)), name);
  assert.ok(html.includes('href="#architecture"'));
  const [oldApp,oldContent,oldCss,oldMaps] = await Promise.all(['app.js','content.js','style.css','architecture-maps.js'].map(version));

  const contentPath = join(workspace,'content.js');
  await writeFile(contentPath, (await readFile(contentPath,'utf8')) + '\n');
  build('https://example.test/demo/');
  const updated = await output('index.html','utf8');
  assert.notEqual(await version('content.js'),oldContent);
  assert.notEqual(await version('app.js'),oldApp);
  assert.equal(await version('style.css'),oldCss);
  assert.equal(await version('architecture-maps.js'),oldMaps);
  assert.ok(updated.includes(await ref('app.js')));
  assert.ok(updated.includes(`content="https://example.test/demo/share-preview.png?v=${await version('share-preview.png')}"`));
  assert.ok((await output('app.js','utf8')).includes(await ref('content.js')));
});
