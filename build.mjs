import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

let html = await readFile('index.html', 'utf8');
if (process.env.SITE_URL) {
  const site = new URL(process.env.SITE_URL);
  if (!['https:', 'http:'].includes(site.protocol) || site.username || site.password || site.search || site.hash) {
    throw new Error('SITE_URL must be an HTTP(S) site root or subpath without credentials, query, or fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
  const image = new URL('share-preview.png', site).href.replaceAll('&', '&amp;');
  html = html.replaceAll('content="./share-preview.png"', `content="${image}"`);
}
await mkdir('dist', { recursive: true });
await Promise.all([
  writeFile('dist/index.html', html),
  ...['style.css', 'app.js', 'content.js', 'architecture-maps.js', 'SOURCES.md', 'ASSUMPTIONS.md', 'TALK_TRACK.md', 'favicon.svg', 'share-preview.png'].map(file => copyFile(file, `dist/${file}`)),
]);
console.log('Built dependency-free static site in dist/');
