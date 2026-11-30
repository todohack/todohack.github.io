// Motor de noticias de Todohack.
//   node run.mjs --candidatas        → solo lista las noticias recientes (sin llamar a Claude)
//   node run.mjs                     → elige una, la redacta y deja: post, portada (auto.json), mensajes del inicio y salida.json
//   node run.mjs --telegram <pr-url> → manda el resumen + portada a Telegram con botones al PR
// Variables: ANTHROPIC_API_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, PROPUESTAS (JSON de PRs anteriores), SALIDA (carpeta), FECHA.
import fs from 'node:fs';
import path from 'node:path';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SALIDA = process.env.SALIDA || path.join(import.meta.dirname, 'salida');
const HOY = process.env.FECHA || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Costa_Rica' });
const MODEL = 'claude-opus-5-5';
const UA = 'Mozilla/5.0 (compatible; TodohackNoticias/1.0)';

const FEEDS = [
  ['BleepingComputer', 'https://www.bleepingcomputer.com/feed/'],
  ['The Hacker News', 'https://feeds.feedburner.com/TheHackersNews'],
  ['SecurityWeek', 'https://www.securityweek.com/feed/'],
  ['The Record', 'https://therecord.media/feed'],
  ['Krebs on Security', 'https://krebsonsecurity.com/feed/'],
  ['CISA', 'https://www.cisa.gov/cybersecurity-advisories/all.xml'],
  ['WeLiveSecurity', 'https://www.welivesecurity.com/es/rss/feed/'],
  ['Una al día', 'https://unaaldia.hispasec.com/feed'],
  ['Dark Reading', 'https://www.darkreading.com/rss.xml'],
  ['The Register', 'https://www.theregister.com/security/headlines.atom'],
];

// ---------- utilidades ----------
const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&#8217;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, ' ').trim();
const tag = (s, t) => (s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || '';
const get = (url, ms = 20000) => fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(ms) });

async function leerFeed([fuente, url]) {
  try {
    const r = await get(url);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text();
    return xml.split(/<item[\s>]|<entry[\s>]/).slice(1, 16).map(it => ({
      fuente,
      titulo: decode(tag(it, 'title')),
      link: decode(tag(it, 'link')) || (it.match(/<link[^>]+href="([^"]+)"/) || [])[1] || '',
      fecha: new Date(decode(tag(it, 'pubDate') || tag(it, 'published') || tag(it, 'updated') || tag(it, 'dc:date'))),
      resumen: decode(tag(it, 'description') || tag(it, 'summary')).slice(0, 400),
    })).filter(x => x.titulo && x.link.startsWith('http'));
  } catch (e) { console.warn(`feed ${fuente}: ${e.message}`); return []; }
}

async function candidatas() {
  const desde = Date.now() - 72 * 3600e3;
  const todas = (await Promise.all(FEEDS.map(leerFeed))).flat().filter(x => !(x.fecha < desde));
  return todas.sort((a, b) => b.fecha - a.fecha).slice(0, 80);
}

function postsExistentes() {
  const dir = path.join(ROOT, 'src/posts');
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().reverse().map(f => {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    const v = k => ((s.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1] || '').replace(/^["']|["']$/g, '');
    return { slug: f.slice(11, -3), fecha: f.slice(0, 10), titulo: v('title'), descripcion: v('description'), tags: v('tags') };
  });
}

// texto legible de un artículo: los <p> del <article> (o de la página). Si el sitio bloquea, queda el resumen del feed.
async function textoArticulo(url) {
  try {
    const r = await get(url, 25000);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const html = await r.text();
    const zona = tag(html, 'article') || html;
    return [...zona.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(m => decode(m[1])).filter(p => p.length > 40).join('\n').slice(0, 12000);
  } catch (e) { console.warn(`artículo ${url}: ${e.message}`); return ''; }
}

// ---------- Claude ----------
const client = () => new Anthropic();
async function pedir(schema, system, messages, effort) {
  const r = await client().messages.parse({
    model: MODEL, max_tokens: 16000, system, messages,
    output_config: { effort, format: zodOutputFormat(schema) },
  });
  if (r.stop_reason === 'refusal') throw new Error('Claude rechazó la petición');
  if (r.stop_reason === 'max_tokens' || !r.parsed_output) throw new Error('respuesta incompleta: ' + r.stop_reason);
  return r.parsed_output;
}

const TAGS = Object.keys(Function(`return ${fs.readFileSync(path.join(ROOT, 'build.js'), 'utf8').match(/TAG_TEMA = (\{[\s\S]*?\});/)[1]}`)());
const MOTIVOS = ['candado', 'nube', 'escudo', 'correo', 'bug', 'servidor', 'alerta', 'llave', 'red'];
const TINTAS = ['pink', 'blue', 'yellow', 'teal', 'red', 'green', 'orange', 'purple', 'federal', 'burgundy', 'mint', 'violet'];

const Eleccion = z.object({
  hay_buena: z.boolean().describe('false si ninguna noticia vale un post (repetidas, menores, solo prensa secundaria)'),
  elegida: z.number().int().describe('índice de la noticia elegida'),
  relacionadas: z.array(z.number().int()).describe('índices de otras notas sobre el MISMO hecho (0 a 3), para contrastar'),
  motivo: z.string().describe('por qué esta noticia, en una frase'),
});

const Post = z.object({
  slug: z.string().describe('minúsculas, guiones, sin tildes, 3-7 palabras'),
  title: z.string().describe('≤60 caracteres'),
  description: z.string().describe('120-155 caracteres'),
  gancho: z.string().describe('titular corto con dato o giro, ≤70 caracteres'),
  gancho_texto: z.string().describe('≤140 caracteres'),
  tags: z.array(z.enum(TAGS)).describe('2 o 3 etiquetas existentes'),
  cuerpo: z.string().describe('Markdown del post según la guía'),
  portada: z.object({
    tag: z.string().describe('tema corto en minúsculas para la portada, p. ej. «nube», «identidad», «ransomware»'),
    lines: z.array(z.string()).describe('1 o 2 palabras o cifras muy cortas (≤8 caracteres cada una) que van enormes'),
    sub: z.array(z.string()).describe('exactamente 2: subtítulo (≤40 car.) y «Quién · fecha corta» (≤40 car.)'),
    motivo: z.enum(MOTIVOS),
    tintas: z.array(z.enum(TINTAS)).describe('3 tintas distintas: forma principal, detalle, fondo (la última suele ser yellow o mint)'),
  }),
  inicio: z.array(z.object({
    h: z.string().describe('≤70 caracteres'),
    p: z.string().describe('≤140 caracteres'),
    k: z.enum(['consejo', 'dato', 'mito', 'reto', 'cifra']),
  })).describe('1 o 2 mensajes educativos para el inicio que lleven a este post'),
  resumen: z.string().describe('3 a 5 líneas para el editor: qué pasó, qué ángulo le das y por qué interesa'),
});

function revisar(p, existentes) {
  const e = [];
  const len = (k, v, max, min = 0) => { if (v.length > max || v.length < min) e.push(`${k} mide ${v.length} (debe ser ${min}-${max})`); };
  if (!/^[a-z0-9]+(-[a-z0-9]+){2,7}$/.test(p.slug)) e.push('slug inválido');
  if (existentes.some(x => x.slug === p.slug)) e.push('ese slug ya existe');
  len('title', p.title, 60, 20); len('description', p.description, 155, 120); len('gancho', p.gancho, 70, 15); len('gancho_texto', p.gancho_texto, 140, 30);
  if (p.tags.length < 1 || p.tags.length > 3) e.push('usa 1 a 3 tags');
  const b = p.cuerpo;
  if (!/^::: leccion\n[\s\S]+?\n:::$/m.test(b)) e.push('falta el bloque ::: leccion … :::');
  if (!/^::: fuentes Fuentes\n[\s\S]+?\n:::$/m.test(b)) e.push('falta el bloque ::: fuentes Fuentes … :::');
  if (/^\s*\|.*\|\s*$/m.test(b)) e.push('hay una tabla Markdown: escríbela en HTML');
  if ((b.match(/<table>/g) || []).length !== 1) e.push('debe haber exactamente una tabla HTML');
  if (/\bT1\d{3}\b/.test(b)) e.push('quita los códigos MITRE');
  if (/^# /m.test(b)) e.push('no uses título # en el cuerpo');
  if (/[\r\n]/.test(p.title + p.description + p.gancho + p.gancho_texto)) e.push('los campos de encabezado van en una sola línea');
  const palabras = b.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (palabras < 300 || palabras > 650) e.push(`el cuerpo tiene ${palabras} palabras (350-480)`);
  const q = p.portada;
  if (!q.lines.length || q.lines.length > 2 || q.lines.some(l => !l || l.length > 8)) e.push('portada.lines: 1-2 entradas de ≤8 caracteres');
  if (q.sub.length !== 2 || q.sub.some(s => s.length > 44)) e.push('portada.sub: exactamente 2 textos de ≤40 caracteres');
  if (q.tintas.length !== 3 || new Set(q.tintas).size !== 3) e.push('portada.tintas: 3 distintas');
  if (!p.inicio.length || p.inicio.length > 2 || p.inicio.some(m => m.h.length > 70 || m.p.length > 140)) e.push('inicio: 1-2 mensajes, h ≤70 y p ≤140');
  return e;
}

// ---------- flujo principal ----------
async function redactar() {
  const lista = await candidatas();
  if (!lista.length) throw new Error('ningún feed devolvió noticias');
  const existentes = postsExistentes();
  const propuestas = process.env.PROPUESTAS ? JSON.parse(process.env.PROPUESTAS).map(x => x.title) : [];
  const enumeradas = lista.map((x, i) => `[${i}] ${x.fuente} · ${x.fecha.toISOString().slice(0, 10)} · ${x.titulo}\n    ${x.resumen.slice(0, 220)}`).join('\n');
  const blog = existentes.slice(0, 60).map(x => `/${x.slug}/ (${x.fecha}) ${x.titulo} — ${x.descripcion}`).join('\n');

  const el = await pedir(Eleccion,
    'Eres el editor de Todohack, blog de ciberseguridad para público general en español. Eliges la noticia del día.',
    [{ role: 'user', content: `Fecha: ${HOY}\n\nNoticias de los últimos 3 días:\n${enumeradas}\n\nPosts que ya tiene el blog:\n${blog}\n\nYa propuestas en días anteriores (no repetir):\n${propuestas.join('\n') || '(ninguna)'}\n\nElige UNA noticia que: (1) deje un aprendizaje útil para cualquiera, (2) tenga una historia interesante, (3) no repita el tema NI el patrón/lección de un post existente (p. ej. «falla web + parche → ataque al día siguiente» ya está), (4) venga de una fuente primaria o de un medio serio, no de un refrito. Prefiere hechos confirmados a rumores. Marca relacionadas las notas de OTROS medios sobre el mismo hecho.` }],
    'medium');
  if (!el.hay_buena || !lista[el.elegida]) { console.log('Hoy no hay noticia que valga un post:', el.motivo); return null; }

  const fuentes = [el.elegida, ...el.relacionadas.filter(i => lista[i] && i !== el.elegida).slice(0, 3)].map(i => lista[i]);
  for (const f of fuentes) f.texto = await textoArticulo(f.link);
  const material = fuentes.map(f => `## ${f.fuente}: ${f.titulo}\nURL: ${f.link}\nFecha: ${f.fecha.toISOString().slice(0, 10)}\n${f.texto || f.resumen}`).join('\n\n');
  const system = fs.readFileSync(path.join(import.meta.dirname, 'guia.md'), 'utf8');
  const pedido = `Fecha de hoy: ${HOY}\n\nPor qué se eligió: ${el.motivo}\n\nMaterial (única base de hechos):\n\n${material}\n\nPosts existentes (para enlazar uno si se relaciona de verdad):\n${blog}\n\nEscribe el post y sus datos.`;
  const messages = [{ role: 'user', content: pedido }];
  let post = await pedir(Post, system, messages, 'high');
  for (let intento = 0; intento < 2; intento++) {
    const errores = revisar(post, existentes);
    if (!errores.length) break;
    if (intento === 1) throw new Error('el post no pasó la revisión: ' + errores.join('; '));
    console.warn('corrigiendo:', errores.join('; '));
    messages.push({ role: 'assistant', content: JSON.stringify(post) }, { role: 'user', content: 'Corrige estos problemas y devuelve el post completo:\n- ' + errores.join('\n- ') });
    post = await pedir(Post, system, messages, 'high');
  }
  escribir(post, fuentes);
  return post;
}

function escribir(p, fuentes) {
  const q = s => `"${s.replace(/"/g, '«').trim()}"`;
  const archivo = `src/posts/${HOY}-${p.slug}.md`;
  fs.writeFileSync(path.join(ROOT, archivo), `---\ntitle: ${q(p.title)}\ndescription: ${q(p.description)}\ngancho: ${q(p.gancho)}\ngancho_texto: ${q(p.gancho_texto)}\ntags: [${p.tags.join(', ')}]\n---\n\n${p.cuerpo.trim()}\n`);

  const autoP = path.join(ROOT, 'tools/portadas/auto.json');
  const auto = fs.existsSync(autoP) ? JSON.parse(fs.readFileSync(autoP, 'utf8')) : {};
  auto[p.slug] = p.portada;
  fs.writeFileSync(autoP, JSON.stringify(auto, null, 2) + '\n');

  const siteP = path.join(ROOT, 'src/site.json');
  const site = JSON.parse(fs.readFileSync(siteP, 'utf8'));
  site.welcome.push(...p.inicio.map(m => ({ h: m.h, p: m.p, href: `/${p.slug}/`, k: m.k })));
  fs.writeFileSync(siteP, JSON.stringify(site, null, 2) + '\n');

  fs.mkdirSync(SALIDA, { recursive: true });
  fs.writeFileSync(path.join(SALIDA, 'salida.json'), JSON.stringify({ slug: p.slug, archivo, titulo: p.title, descripcion: p.description, resumen: p.resumen, fuentes: fuentes.map(f => f.link) }, null, 2));
  console.log('listo:', archivo);
}

// ---------- Telegram: solo avisa; publicar = aprobar el PR (no lee mensajes, así no choca con otros bots del mismo token) ----------
async function telegram(prUrl) {
  const { TELEGRAM_BOT_TOKEN: tok, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!tok || !chat) throw new Error('faltan TELEGRAM_BOT_TOKEN o TELEGRAM_CHAT_ID');
  const s = JSON.parse(fs.readFileSync(path.join(SALIDA, 'salida.json'), 'utf8'));
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let caption = `<b>📰 Todohack · propuesta del ${HOY}</b>\n\n<b>${esc(s.titulo)}</b>\n<i>${esc(s.descripcion)}</i>\n\n${esc(s.resumen)}\n\nFuentes: ${s.fuentes.length}`;
  if (caption.length > 1024) caption = caption.slice(0, 1020) + '…'; // límite de Telegram para pies de foto
  const form = new FormData();
  form.append('chat_id', chat);
  form.append('caption', caption);
  form.append('parse_mode', 'HTML');
  form.append('reply_markup', JSON.stringify({ inline_keyboard: [[{ text: '✅ Revisar y publicar', url: prUrl }], [{ text: '📄 Leer el borrador', url: `${prUrl}/files` }]] }));
  const img = path.join(ROOT, `src/assets/img/posts/${s.slug}.jpg`);
  form.append('photo', new Blob([fs.readFileSync(img)], { type: 'image/jpeg' }), `${s.slug}.jpg`);
  const r = await fetch(`https://api.telegram.org/bot${tok}/sendPhoto`, { method: 'POST', body: form });
  const j = await r.json();
  if (!j.ok) throw new Error('Telegram: ' + j.description); // el token nunca se imprime
  console.log('Telegram: enviado');
}

const [, , modo, arg] = process.argv;
if (modo === '--candidatas') for (const x of await candidatas()) console.log(x.fecha.toISOString().slice(0, 16), '|', x.fuente, '|', x.titulo);
else if (modo === '--telegram') await telegram(arg);
else if (modo === '--revisar') console.log(revisar(JSON.parse(fs.readFileSync(arg, 'utf8')), postsExistentes())); // autoprueba de la revisión
else { const p = await redactar(); if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `slug=${p ? p.slug : ''}\n`); }
