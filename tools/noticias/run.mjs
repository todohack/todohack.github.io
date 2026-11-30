// Motor de noticias de Todohack. Claude trabaja con la suscripción (claude-code-action + token OAuth): sin API de pago.
//   node run.mjs --candidatas         → lista las noticias recientes
//   node run.mjs --preparar           → deja SALIDA/encargo.md (guía + noticias + posts del blog) para que Claude lo lea
//   node run.mjs --revisar <post.json> → revisa el post que escribió Claude (lista de problemas; [] = listo)
//   node run.mjs --escribir           → pasa SALIDA/post.json al sitio: post, portada (auto.json), mensajes del inicio, salida.json
//   node run.mjs --telegram <pr-url>  → manda el resumen + portada a Telegram con botones al PR
// Variables: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, PROPUESTAS (JSON de PRs anteriores), SALIDA (carpeta), FECHA.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SALIDA = process.env.SALIDA || path.join(import.meta.dirname, 'salida');
const HOY = process.env.FECHA || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Costa_Rica' });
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
  ['Help Net Security', 'https://www.helpnetsecurity.com/feed/'],
  ['Malwarebytes', 'https://www.malwarebytes.com/blog/feed/index.xml'],
  ['Troy Hunt', 'https://www.troyhunt.com/rss/'],
  ['INCIBE', 'https://www.incibe.es/incibe-cert/alerta-temprana/avisos/feed'],
  ['Kaspersky', 'https://www.kaspersky.es/blog/feed/'],
];

// ---------- utilidades ----------
const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&#8217;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, ' ').trim();
const tag = (s, t) => (s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || '';

async function leerFeed([fuente, url]) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text();
    return xml.split(/<item[\s>]|<entry[\s>]/).slice(1, 16).map(it => ({
      fuente,
      titulo: decode(tag(it, 'title')),
      link: decode(tag(it, 'link')) || (it.match(/<link[^>]+href="([^"]+)"/) || [])[1] || '',
      fecha: new Date(decode(tag(it, 'pubDate') || tag(it, 'published') || tag(it, 'updated') || tag(it, 'dc:date'))),
      resumen: decode(tag(it, 'description') || tag(it, 'summary')).slice(0, 300),
    })).filter(x => x.titulo && x.link.startsWith('http'));
  } catch (e) { console.warn(`feed ${fuente}: ${e.message}`); return []; }
}

// ventana flexible: 3 días; si hay pocas noticias (fines de semana, feriados) se amplía a 7
async function candidatas() {
  const todas = (await Promise.all(FEEDS.map(leerFeed))).flat().sort((a, b) => b.fecha - a.fecha);
  const en = dias => todas.filter(x => !(x.fecha < Date.now() - dias * 864e5));
  const lista = en(3).length >= 20 ? en(3) : en(7);
  return lista.slice(0, 90);
}

function postsExistentes() {
  const dir = path.join(ROOT, 'src/posts');
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().reverse().map(f => {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    const v = k => ((s.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1] || '').replace(/^["']|["']$/g, '');
    return { slug: f.slice(11, -3), fecha: f.slice(0, 10), titulo: v('title'), descripcion: v('description') };
  });
}

const TAGS = Object.keys(Function(`return ${fs.readFileSync(path.join(ROOT, 'build.js'), 'utf8').match(/TAG_TEMA = (\{[\s\S]*?\});/)[1]}`)());
const MOTIVOS = ['candado', 'nube', 'escudo', 'correo', 'bug', 'servidor', 'alerta', 'llave', 'red'];
const TINTAS = ['pink', 'blue', 'yellow', 'teal', 'red', 'green', 'orange', 'purple', 'federal', 'burgundy', 'mint', 'violet'];
const KINDS = ['consejo', 'dato', 'mito', 'reto', 'cifra'];

// ---------- encargo para Claude ----------
async function preparar() {
  const previas = process.env.PROPUESTAS ? JSON.parse(process.env.PROPUESTAS) : [];
  // filtro duro: fuera las noticias cuyos enlaces ya salieron en un PR anterior (Claude solo ve las que quedan)
  const usados = new Set(previas.flatMap(x => (x.body || '').match(/https?:\/\/[^\s)>\]]+/g) || []).map(u => u.replace(/[/.,]+$/, '')));
  const lista = (await candidatas()).filter(x => !usados.has(x.link.replace(/[/.,]+$/, ''))); // sin feeds queda el plan B
  const temas = fs.readFileSync(path.join(import.meta.dirname, 'temas.md'), 'utf8');
  const propuestas = previas.map(x => x.title);
  const post = path.join(SALIDA, 'post.json');
  const md = `${fs.readFileSync(path.join(import.meta.dirname, 'guia.md'), 'utf8')}

# Encargo de hoy (${HOY})

1. De las noticias de abajo, elige UNA que: deje un aprendizaje útil para cualquiera, tenga una historia interesante, no repita el tema NI el patrón/lección de un post existente ni de una propuesta anterior, y venga de una fuente primaria o un medio serio. Prefiere hechos confirmados.
2. Lee con WebFetch la nota elegida y 1 a 3 notas de otros medios sobre el mismo hecho (búscalas en la lista). Esas lecturas son tu única base de hechos.
3. Escribe el archivo \`${post}\` con este JSON (sin nada más):

\`\`\`
{
  "slug": "minusculas-con-guiones-sin-tildes (3 a 8 palabras)",
  "title": "≤60 caracteres", "description": "120 a 155 caracteres",
  "gancho": "≤70 caracteres", "gancho_texto": "≤140 caracteres",
  "tags": ["1 a 3 de: ${TAGS.join(', ')}"],
  "cuerpo": "Markdown del post según la guía",
  "portada": { "tag": "tema corto en minúsculas", "lines": ["1 o 2 palabras o cifras de ≤8 caracteres, van enormes"],
               "sub": ["subtítulo ≤40 car.", "Quién · fecha corta ≤40 car."], "motivo": "uno de: ${MOTIVOS.join(', ')}",
               "tintas": ["3 distintas de: ${TINTAS.join(', ')} (forma, detalle, fondo; el fondo suele ser yellow o mint)"] },
  "inicio": [{ "h": "≤70 car.", "p": "≤140 car.", "k": "uno de: ${KINDS.join(', ')}" }],
  "resumen": "3 a 5 líneas para el editor: qué pasó, qué ángulo le das y por qué interesa",
  "fuentes": ["URLs que leíste"],
  "relacionados": ["1 a 3 slugs de posts del blog que de verdad continúan la historia (mismo tema, patrón o lección), el más cercano primero"]
}
\`\`\`
   **Plan B (nunca te quedes sin post):** si ninguna noticia cumple, o no hay noticias, elige el primer tema de la lista «Temas atemporales» que no esté ya en el blog ni en las propuestas anteriores. Busca y lee con WebFetch al menos 2 fuentes serias sobre él (informes oficiales, medios reconocidos, Wikipedia solo como apoyo) y escribe el post igual. En «resumen» empieza con «Plan B:».
   Solo si es imposible conseguir fuentes, escribe \`{"nada": "motivo en una frase"}\`.
   **Encadenar (para que quien llega siga leyendo):** enlaza dentro del cuerpo, de forma natural, al menos uno de los «relacionados» con su ruta \`/slug/\` (el primero que enlaces aparece en el inicio como «Y después»). El motor además pondrá este post de primero en el «Sigue leyendo» de esos posts viejos: elige solo relaciones reales.
4. Revisa con \`node tools/noticias/run.mjs --revisar ${post}\` y corrige hasta que imprima \`[]\`.

# Noticias recientes${lista.length ? '' : ' (hoy no respondió ningún feed: usa el plan B)'}
${lista.map(x => `- ${x.fuente} · ${x.fecha.toISOString().slice(0, 10)} · ${x.titulo}\n  ${x.link}\n  ${x.resumen.slice(0, 200)}`).join('\n')}

# Posts que ya tiene el blog (enlaza uno con /slug/ si se relaciona de verdad)
${postsExistentes().slice(0, 60).map(x => `- /${x.slug}/ (${x.fecha}) ${x.titulo} — ${x.descripcion}`).join('\n')}

# Temas atemporales (plan B)
${temas}

# Propuestas anteriores (no repetir el MISMO HECHO aunque otro medio lo cuente con otro título)
${propuestas.map(t => '- ' + t).join('\n') || '(ninguna)'}
`;
  fs.mkdirSync(SALIDA, { recursive: true });
  fs.writeFileSync(path.join(SALIDA, 'encargo.md'), md);
  console.log('encargo listo:', lista.length, 'noticias');
}

// ---------- revisión (la usa Claude para corregirse y el workflow antes de publicar) ----------
function revisar(p, existentes) {
  if (p.nada) return [];
  const e = [];
  const str = k => typeof p[k] === 'string' ? p[k] : (e.push(`falta ${k}`), '');
  const len = (k, max, min = 0) => { const v = str(k); if (v.length > max || v.length < min) e.push(`${k} mide ${v.length} (debe ser ${min}-${max})`); };
  if (!/^[a-z0-9]+(-[a-z0-9]+){2,7}$/.test(str('slug'))) e.push('slug inválido');
  if (existentes.some(x => x.slug === p.slug)) e.push('ese slug ya existe');
  len('title', 60, 20); len('description', 155, 120); len('gancho', 70, 15); len('gancho_texto', 140, 30); len('resumen', 900, 40);
  if (!Array.isArray(p.tags) || !p.tags.length || p.tags.length > 3 || p.tags.some(t => !TAGS.includes(t))) e.push('tags: 1 a 3 de la lista');
  if (!Array.isArray(p.fuentes) || !p.fuentes.length || p.fuentes.some(u => !/^https?:\/\//.test(u))) e.push('fuentes: lista de URLs');
  if (!Array.isArray(p.relacionados) || !p.relacionados.length || p.relacionados.length > 3) e.push('relacionados: 1 a 3 slugs');
  else {
    const malos = p.relacionados.filter(s => !existentes.some(x => x.slug === s));
    if (malos.length) e.push('relacionados que no existen en el blog: ' + malos.join(', '));
    if (!p.relacionados.some(s => (p.cuerpo || '').includes(`/${s}/`))) e.push('enlaza dentro del cuerpo al menos uno de los relacionados con /slug/');
  }
  const b = str('cuerpo');
  if (!/^::: leccion\n[\s\S]+?\n:::$/m.test(b)) e.push('falta el bloque ::: leccion … :::');
  if (!/^::: fuentes Fuentes\n[\s\S]+?\n:::$/m.test(b)) e.push('falta el bloque ::: fuentes Fuentes … :::');
  if (/^\s*\|.*\|\s*$/m.test(b)) e.push('hay una tabla Markdown: escríbela en HTML');
  if ((b.match(/<table>/g) || []).length !== 1) e.push('debe haber exactamente una tabla HTML');
  if (/\bT1\d{3}\b/.test(b)) e.push('quita los códigos MITRE');
  if (/^# /m.test(b)) e.push('no uses título # en el cuerpo');
  if (/[\r\n]/.test([p.title, p.description, p.gancho, p.gancho_texto].join(''))) e.push('los campos de encabezado van en una sola línea');
  const palabras = b.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (palabras < 300 || palabras > 650) e.push(`el cuerpo tiene ${palabras} palabras (350-480)`);
  const q = p.portada || {};
  if (typeof q.tag !== 'string' || !q.tag) e.push('portada.tag');
  if (!Array.isArray(q.lines) || !q.lines.length || q.lines.length > 2 || q.lines.some(l => !l || l.length > 8)) e.push('portada.lines: 1-2 entradas de ≤8 caracteres');
  if (!Array.isArray(q.sub) || q.sub.length !== 2 || q.sub.some(s => s.length > 44)) e.push('portada.sub: exactamente 2 textos de ≤40 caracteres');
  if (!MOTIVOS.includes(q.motivo)) e.push('portada.motivo no válido');
  if (!Array.isArray(q.tintas) || q.tintas.length !== 3 || new Set(q.tintas).size !== 3 || q.tintas.some(t => !TINTAS.includes(t))) e.push('portada.tintas: 3 distintas de la lista');
  if (!Array.isArray(p.inicio) || !p.inicio.length || p.inicio.length > 2 || p.inicio.some(m => !m.h || !m.p || m.h.length > 70 || m.p.length > 140 || !KINDS.includes(m.k))) e.push('inicio: 1-2 mensajes, h ≤70, p ≤140, k válido');
  return e;
}

function escribir() {
  const p = JSON.parse(fs.readFileSync(path.join(SALIDA, 'post.json'), 'utf8'));
  if (p.nada) { console.log('Hoy no hay noticia que valga un post:', p.nada); return ''; }
  const errores = revisar(p, postsExistentes());
  if (errores.length) throw new Error('el post no pasó la revisión: ' + errores.join('; '));
  const q = s => `"${s.replace(/"/g, '«').trim()}"`;
  const archivo = `src/posts/${HOY}-${p.slug}.md`;
  fs.writeFileSync(path.join(ROOT, archivo), `---\ntitle: ${q(p.title)}\ndescription: ${q(p.description)}\ngancho: ${q(p.gancho)}\ngancho_texto: ${q(p.gancho_texto)}\ntags: [${p.tags.join(', ')}]\nrelacionados: [${p.relacionados.join(', ')}]\n---\n\n${p.cuerpo.trim()}\n`);

  // retroenlaces: el post nuevo entra de primero en el «Sigue leyendo» de cada relacionado (máx. 3 por post)
  for (const s of p.relacionados) {
    const f = fs.readdirSync(path.join(ROOT, 'src/posts')).find(n => n.slice(11, -3) === s);
    const fp = path.join(ROOT, 'src/posts', f), src = fs.readFileSync(fp, 'utf8');
    const fin = src.indexOf('\n---', 4); // cierre del encabezado
    const head = src.slice(0, fin), m = head.match(/^relacionados:\s*\[(.*)\]\s*$/m);
    const lista = [p.slug, ...(m ? m[1].split(',').map(x => x.trim()).filter(x => x && x !== p.slug) : [])].slice(0, 3);
    const linea = `relacionados: [${lista.join(', ')}]`;
    fs.writeFileSync(fp, (m ? head.replace(m[0], linea) : head + '\n' + linea) + src.slice(fin));
  }

  const autoP = path.join(ROOT, 'tools/portadas/auto.json');
  const auto = fs.existsSync(autoP) ? JSON.parse(fs.readFileSync(autoP, 'utf8')) : {};
  auto[p.slug] = p.portada;
  fs.writeFileSync(autoP, JSON.stringify(auto, null, 2) + '\n');

  const siteP = path.join(ROOT, 'src/site.json');
  const site = JSON.parse(fs.readFileSync(siteP, 'utf8'));
  site.welcome.push(...p.inicio.map(m => ({ h: m.h, p: m.p, href: `/${p.slug}/`, k: m.k })));
  fs.writeFileSync(siteP, JSON.stringify(site, null, 2) + '\n');

  fs.writeFileSync(path.join(SALIDA, 'salida.json'), JSON.stringify({ slug: p.slug, archivo, titulo: p.title, descripcion: p.description, resumen: p.resumen, fuentes: p.fuentes }, null, 2));
  console.log('listo:', archivo);
  return p.slug;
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
else if (modo === '--preparar') await preparar();
else if (modo === '--revisar') console.log(revisar(JSON.parse(fs.readFileSync(arg, 'utf8')), postsExistentes()));
else if (modo === '--escribir') { const slug = escribir(); if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `slug=${slug}\n`); }
else if (modo === '--telegram') await telegram(arg);
else { console.error('uso: --candidatas | --preparar | --revisar <post.json> | --escribir | --telegram <pr-url>'); process.exit(1); }
