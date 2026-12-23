import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const assetNames = ['style.css', 'app.js', 'content.js', 'architecture-maps.js', 'SOURCES.md', 'ASSUMPTIONS.md', 'TALK_TRACK.md', 'favicon.svg', 'share-preview.png'];
const assets = new Map(await Promise.all(assetNames.map(async name => [name, await readFile(name)])));
const built = new Map();
const building = new Set();

function buildAsset(name) {
  if (built.has(name)) return built.get(name);
  if (building.has(name)) throw new Error(`Cannot content-version a circular dependency at ${name}.`);
  building.add(name);
  let contents = assets.get(name);
  if (name.endsWith('.js')) {
    contents = Buffer.from(contents.toString().replace(
      /(\bfrom\s*|^\s*import\s*|\bimport\s*\(\s*)(['"])(\.\/[^'"\r\n]+)\2/gm,
      (_, prefix, quote, path) => `${prefix}${quote}${versioned(path)}${quote}`,
    ));
  }
  const hash = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  const asset = { contents, hash };
  built.set(name, asset);
  building.delete(name);
  return asset;
}

function versioned(path) {
  const name = path.replace(/^\.\//, '');
  return assets.has(name) ? `${path}?v=${buildAsset(name).hash}` : path;
}

let html = (await readFile('index.html', 'utf8')).replace(
  /(\s(?:href|src|content)=)(['"])([^'"\r\n]+)\2/g,
  (_, attribute, quote, path) => `${attribute}${quote}${versioned(path)}${quote}`,
);
if (process.env.SITE_URL) {
  const site = new URL(process.env.SITE_URL);
  if (!['https:', 'http:'].includes(site.protocol) || site.username || site.password || site.search || site.hash) {
    throw new Error('SITE_URL must be an HTTP(S) site root or subpath without credentials, query, or fragment.');
  }
  if (!site.pathname.endsWith('/')) site.pathname += '/';
  const relativeImage = versioned('./share-preview.png');
  const image = new URL(relativeImage, site).href.replaceAll('&', '&amp;');
  html = html.replaceAll(`content="${relativeImage}"`, `content="${image}"`);
}
await mkdir('dist', { recursive: true });
await Promise.all([
  writeFile('dist/index.html', html),
  ...assetNames.map(file => writeFile(`dist/${file}`, buildAsset(file).contents)),
]);
console.log('Built dependency-free static site in dist/');
