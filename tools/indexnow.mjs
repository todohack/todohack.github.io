// IndexNow: avisa a Bing (y a los buscadores que comparten el protocolo) qué URLs cambiaron, para que las rastreen enseguida.
// Uso: node tools/indexnow.mjs <commit-anterior> <commit-nuevo>   (lo llama deploy.yml después de publicar)
// La clave es pública por diseño: el archivo src/static/<clave>.txt demuestra que el sitio es nuestro.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/site.json'), 'utf8'));
const key = fs.readdirSync(path.join(ROOT, 'src/static')).find(f => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
const [antes, ahora] = process.argv.slice(2);

let cambiados = [];
try {
  cambiados = execFileSync('git', ['diff', '--name-only', antes, ahora, '--', 'src/posts'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
} catch { console.log('sin commit anterior comparable (primer push o historial reescrito): se avisa solo el inicio'); }
const slugs = cambiados.filter(f => fs.existsSync(path.join(ROOT, f))).map(f => path.basename(f, '.md').slice(11));
const urls = [...new Set(['/', '/blog/', ...slugs.map(s => `/${s}/`)])].map(u => site.url + u);

if (!key) { console.log('falta la clave de IndexNow en src/static'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site.url).host, key, keyLocation: `${site.url}/${key}.txt`, urlList: urls }),
});
// 200/202 = recibido; un fallo aquí no debe tumbar el deploy, solo se informa
console.log(`IndexNow ${r.status}: ${urls.length} URLs`, urls.join(' '));
if (r.status >= 300) console.log(`::warning::IndexNow respondió ${r.status}: ${await r.text()}`);
