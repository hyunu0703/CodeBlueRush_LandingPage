import { readFile, writeFile } from 'node:fs/promises';

const htmlPath = new URL('../index.html', import.meta.url);
const css = (await readFile(new URL('../styles.css', import.meta.url), 'utf8'))
  .replace(/^@charset "UTF-8";\s*/, '').trim();
const html = await readFile(htmlPath, 'utf8');
const marker = /<!-- embedded-styles:start -->[\s\S]*?<!-- embedded-styles:end -->|<link rel="stylesheet" href="styles\.css">/;
if (!marker.test(html)) throw new Error('Stylesheet insertion point is missing.');
if (/<\/style/i.test(css)) throw new Error('CSS cannot contain a closing style tag.');
const embedded = `<!-- embedded-styles:start -->\n<style id="site-styles">\n${css}\n</style>\n<!-- embedded-styles:end -->`;
const updated = html.replace(marker, () => embedded);
if (process.argv.includes('--check')) {
  if (updated !== html) throw new Error('Embedded CSS is out of date. Run npm run build.');
  console.log('Embedded CSS matches styles.css.');
} else {
  await writeFile(htmlPath, updated, 'utf8');
  console.log('Embedded CSS updated in index.html.');
}
