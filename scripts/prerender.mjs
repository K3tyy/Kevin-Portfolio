// Turns the built app into real HTML pages (/ in Slovenian, /en/ in English), so search engines and
// AI assistants can read the text without running JavaScript. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');
const site = await import(new URL('../dist-ssr/entry-server.js', import.meta.url).href);

const fill = (html, marker, value) => {
  if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
  return html.replace(marker, () => value);
};

// The stylesheet is about 8 KB compressed, so it goes straight into the page: the browser can draw it
// without waiting for a second request.
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!stylesheet) throw new Error('index.html is missing the stylesheet link');
template = fill(template, stylesheet[0], `<style>${fs.readFileSync(path.join(dist, stylesheet[1]), 'utf8').trim()}</style>`);
fs.rmSync(path.join(dist, stylesheet[1]));

for (const language of site.LANGUAGES) {
  let html = fill(template, '<html lang="sl"', `<html lang="${language}"`);
  html = fill(html, '<!--app-head-->', site.renderHead(language));
  // Slovenian text needs č, š and ž, which are in the second font file.
  if (language === 'sl') {
    html = fill(html, '<link rel="preload" href="/fonts/inter-latin.woff2"', '<link rel="preload" href="/fonts/inter-latin-ext.woff2" as="font" type="font/woff2" crossorigin />\n    <link rel="preload" href="/fonts/inter-latin.woff2"');
  }
  html = fill(html, '<!--app-html-->', site.renderApp(language));
  const dir = path.join(dist, site.LANGUAGE_PATH[language]);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), site.renderSitemap(new Date().toISOString().slice(0, 10)));
fs.writeFileSync(path.join(dist, 'robots.txt'), site.renderRobots());
console.log(`Prerendered: ${site.LANGUAGES.map((l) => site.LANGUAGE_PATH[l]).join(', ')}`);
