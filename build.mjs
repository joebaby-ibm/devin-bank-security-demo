import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist', { recursive: true });
await Promise.all(['index.html', 'style.css', 'app.js', 'content.js', 'SOURCES.md', 'ASSUMPTIONS.md', 'TALK_TRACK.md'].map(file => copyFile(file, `dist/${file}`)));
console.log('Built dependency-free static site in dist/');
