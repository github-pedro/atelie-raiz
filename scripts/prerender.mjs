// Pré-renderização: injeta o HTML do React no dist/index.html gerado pelo Vite,
// para que o conteúdo apareça sem JavaScript (SEO). Também gera robots.txt e sitemap.xml
// com o endereço de VITE_SITE_URL (.env). Roda no fim do `npm run build`.
import {readFile, writeFile, rm} from 'node:fs/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';
import {loadEnv} from 'vite';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const htmlPath = path.join(dist, 'index.html');
const ssrDir = path.join(raiz, 'dist-ssr');

const siteUrl = loadEnv('production', raiz, 'VITE_').VITE_SITE_URL?.replace(/\/+$/, '');
if (!siteUrl) throw new Error('VITE_SITE_URL não definido no .env');

const {render} = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const html = await readFile(htmlPath, 'utf8');
const marcador = '<div id="root"></div>';

if (!html.includes(marcador)) {
  throw new Error(`Marcador ${marcador} não encontrado em dist/index.html`);
}

await writeFile(htmlPath, html.replace(marcador, `<div id="root">${render()}</div>`));
await rm(ssrDir, {recursive: true, force: true});

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
const hoje = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${hoje}</lastmod></url>\n</urlset>\n`,
);

console.log(`Pré-renderização concluída: dist/index.html, robots.txt e sitemap.xml (${siteUrl})`);
