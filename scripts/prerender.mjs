// Turns the built app into real HTML pages (/ in Slovenian, /en/ in English), so search engines and
// AI assistants can read the text without running JavaScript. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
const site = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const fill = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
  return html.replace(marker, () => value);
};

for (const language of site.LANGUAGES) {
  let html = fill(template, '<html lang="sl"', `<html lang="${language}"`);
  html = fill(html, '<!--app-head-->', site.renderHead(language));
  html = fill(html, '<!--app-html-->', site.renderApp(language));
  const dir = path.join(dist, site.LANGUAGE_PATH[language]);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), site.renderSitemap(new Date().toISOString().slice(0, 10)));
fs.writeFileSync(path.join(dist, 'robots.txt'), site.renderRobots());
console.log(`Prerendered: ${site.LANGUAGES.map((l) => site.LANGUAGE_PATH[l]).join(', ')}`);
