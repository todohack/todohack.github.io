// Propuestas de noticia por Telegram: aviso bonito con botones y aprobación desde el chat.
//   node tools/telegram.mjs --avisar <n.º PR>   → manda la portada + resumen con ✅ Publicar / 🗑 Descartar (lo llama propuesta.yml)
//   node tools/telegram.mjs --esperar <n.º PR>  → escucha los botones hasta que decidas sobre ese PR (lo llama propuesta.yml)
//   node tools/telegram.mjs --recordar          → recordatorio cada 4 h sin decisión y aviso de pausa a las 24 h
//   node tools/telegram.mjs --botones           → lee los botones pulsados y fusiona o cierra el PR (lo llama telegram.yml cada 10 min)
// Variables: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, GH_TOKEN (gh). Solo obedece al chat de TELEGRAM_CHAT_ID.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const { TELEGRAM_BOT_TOKEN: TOK, TELEGRAM_CHAT_ID: CHAT } = process.env;
const SITIO = 'https://todohack.github.io';
if ((!TOK || !CHAT) && process.argv[2] !== '--probar') { console.log('Sin secretos de Telegram: nada que hacer'); process.exit(0); }

const gh = (...a) => execFileSync('gh', a, { encoding: 'utf8' }).trim();
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
async function tg(metodo, datos) {
  const body = datos instanceof FormData ? datos : JSON.stringify(datos);
  let r;
  for (let i = 1; ; i++) { // cortes de red pasajeros del runner ("fetch failed"): 3 intentos
    try { r = await fetch(`https://api.telegram.org/bot${TOK}/${metodo}`, { method: 'POST', body, headers: datos instanceof FormData ? {} : { 'content-type': 'application/json' } }); break; }
    catch (e) { if (i >= 3) throw Object.assign(e, { red: true }); await new Promise(res => setTimeout(res, 5e3 * i)); }
  }
  const j = await r.json();
  if (!j.ok) throw new Error(`Telegram ${metodo}: ${j.description}`); // el token nunca se imprime
  return j.result;
}

// cuerpo del PR (lo arma el motor): ![portada](…) / ## título / descripción / resumen / **Fuentes** - … / ---
export function leerPropuesta(body) {
  const partes = body.replace(/\r/g, '').split('\n---')[0].split(/\n\n+/).map(s => s.trim()).filter(Boolean);
  const i = partes.findIndex(s => s.startsWith('## '));
  const f = partes.findIndex(s => s.startsWith('**Fuentes**'));
  return {
    titulo: partes[i]?.slice(3) || '',
    descripcion: partes[i + 1] || '',
    resumen: partes.slice(i + 2, f < 0 ? undefined : f).join(' '),
    fuentes: f < 0 ? [] : partes[f].split('\n').slice(1).map(l => l.replace(/^-\s*/, '').trim()).filter(Boolean),
  };
}
const dominio = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
const recorta = (t, n) => (t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t);

async function avisar(num) {
  const pr = JSON.parse(gh('pr', 'view', String(num), '--json', 'number,url,body,headRefName'));
  const slug = pr.headRefName.replace(/^noticia\//, '');
  const p = leerPropuesta(pr.body);
  const archivo = fs.readdirSync(path.join(ROOT, 'src/posts')).find(n => n.slice(11, -3) === slug);
  const md = archivo ? fs.readFileSync(path.join(ROOT, 'src/posts', archivo), 'utf8') : '';
  const cuerpo = md.split(/\n---\r?\n/).slice(1).join('\n');
  const minutos = Math.max(1, Math.round(cuerpo.split(/\s+/).filter(Boolean).length / 200));
  const tags = (md.match(/^tags: \[(.*)\]/m)?.[1] || '').split(',').map(s => s.trim()).filter(Boolean);
  const fecha = new Date().toLocaleDateString('es-CR', { day: 'numeric', month: 'short', timeZone: 'America/Costa_Rica' });

  const cabeza = `🗞 <b>NUEVA PROPUESTA</b> · ${esc(fecha)}\n\n<b>${esc(p.titulo)}</b>\n<i>${esc(p.descripcion)}</i>\n\n`;
  const pie = `\n\n⏱ ${minutos} min · 🏷 ${esc(tags.join(', ') || '—')} · 📚 ${p.fuentes.length} fuentes\n📎 ${esc([...new Set(p.fuentes.map(dominio))].join(' · '))}\n\n👇 <b>¿Te gusta el tema y cómo quedó?</b>`;
  const resumen = `💡 <b>El ángulo:</b> ${esc(recorta(p.resumen, Math.max(80, 1000 - cabeza.length - pie.length - 30)))}`;
  const caption = (cabeza + resumen + pie).slice(0, 1024); // límite de Telegram para pies de foto

  const form = new FormData();
  form.append('chat_id', CHAT);
  form.append('caption', caption);
  form.append('parse_mode', 'HTML');
  form.append('reply_markup', JSON.stringify({ inline_keyboard: [
    [{ text: '📖 Leer el post completo', url: `${pr.url.split('/pull/')[0]}/blob/${pr.headRefName}/src/posts/${archivo}` }],
    [{ text: '✅ Publicar', callback_data: `pub:${pr.number}` }, { text: '🗑 Descartar', callback_data: `des:${pr.number}` }],
    [{ text: '🔍 Ver cambios en GitHub', url: `${pr.url}/files` }],
  ] }));
  const img = path.join(ROOT, `src/assets/img/posts/${slug}.jpg`);
  if (fs.existsSync(img)) { form.append('photo', new Blob([fs.readFileSync(img)], { type: 'image/jpeg' }), `${slug}.jpg`); await tg('sendPhoto', form); }
  else { form.set('text', caption); form.delete('caption'); await tg('sendMessage', form); }
  console.log(`Telegram: propuesta #${pr.number} enviada`);
}

const borrarRama = rama => { try { gh('api', '-X', 'DELETE', `repos/{owner}/{repo}/git/refs/heads/${rama}`); } catch {} }; // si ya no existe, da igual

// espera a que el post responda en el sitio (deploy de 1–3 min) y lo confirma en el chat
async function confirmarEnLinea(url, responderA) {
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 20e3));
    const ok = await fetch(url, { method: 'HEAD' }).then(r => r.ok).catch(() => false);
    if (ok) return tg('sendMessage', { chat_id: CHAT, text: `🎉 <b>¡Ya está en línea!</b>
${url}`, parse_mode: 'HTML', reply_to_message_id: responderA });
  }
  await tg('sendMessage', { chat_id: CHAT, text: `⚠️ Se fusionó, pero el post aún no responde tras 10 min. Revisa «Publicar sitio» en Actions.
${url}`, reply_to_message_id: responderA });
}

// procesa los botones pulsados; con espera > 0 hace long-polling (respuesta casi inmediata). Devuelve los PR decididos.
async function botones(espera = 0) {
  let updates;
  try { updates = await tg('getUpdates', { allowed_updates: ['callback_query'], timeout: espera }); }
  catch (e) { if (/Conflict/.test(e.message)) return new Set(); throw e; } // otro proceso ya está escuchando: él se encarga
  const decididos = new Set();
  for (const { callback_query: q } of updates) {
    if (!q?.message) continue;
    const [accion, num] = (q.data || '').split(':');
    const responder = texto => tg('answerCallbackQuery', { callback_query_id: q.id, text: texto }).catch(() => {}); // caduca a los minutos: no importa
    if (String(q.message.chat.id) !== String(CHAT)) { await responder('No autorizado'); continue; }
    if (!['pub', 'des'].includes(accion) || !/^\d+$/.test(num)) continue;
    await responder(accion === 'pub' ? '⏳ Publicando…' : '🗑 Descartando…'); // aviso instantáneo al pulsar

    let texto, botonesNuevos = [], enLinea;
    try {
      const pr = JSON.parse(gh('pr', 'view', num, '--json', 'state,headRefName,labels'));
      const slug = pr.headRefName.replace(/^noticia\//, '');
      if (!pr.labels.some(l => l.name === 'noticia')) texto = `⚠️ El PR #${num} no es una propuesta de noticia.`;
      else if (pr.state !== 'OPEN') (decididos.add(num), texto = `ℹ️ La propuesta #${num} ya estaba ${pr.state === 'MERGED' ? 'publicada' : 'cerrada'}.`);
      else if (accion === 'pub') {
        // por la API: `gh pr merge --delete-branch` intenta cambiar de rama en la copia local y falla en Actions
        gh('api', '-X', 'PUT', `repos/{owner}/{repo}/pulls/${num}/merge`, '-f', 'merge_method=merge');
        borrarRama(pr.headRefName);
        gh('workflow', 'run', 'deploy.yml', '--ref', 'master'); // un merge hecho con el token del workflow no dispara deploy.yml por sí solo
        texto = `✅ <b>Aprobado y fusionado.</b> Publicando el sitio… te aviso aquí cuando esté en línea (1–3 min).`;
        botonesNuevos = [[{ text: '🌐 Ver publicado', url: `${SITIO}/${slug}/` }]];
        decididos.add(num);
        enLinea = `${SITIO}/${slug}/`;
      } else {
        gh('pr', 'close', num);
        borrarRama(pr.headRefName);
        decididos.add(num);
        texto = '🗑 <b>Descartado.</b> El motor propondrá otra noticia en su próxima vuelta (7:00) o cuando lo lances a mano.';
      }
    } catch (e) { // deja los botones para reintentar
      texto = `❌ No pude completar la acción en el PR #${num}: ${esc(String(e.message).slice(0, 300))}`;
      botonesNuevos = q.message.reply_markup?.inline_keyboard || [];
    }

    // quita los botones (la rama ya no existe); si se publicó, deja el enlace al post
    await tg('editMessageReplyMarkup', { chat_id: CHAT, message_id: q.message.message_id, reply_markup: { inline_keyboard: botonesNuevos } }).catch(() => {});
    await tg('sendMessage', { chat_id: CHAT, text: texto, parse_mode: 'HTML', reply_to_message_id: q.message.message_id });
    console.log(`Botón ${accion} en #${num}: ${texto.replace(/<[^>]+>/g, '')}`);
    if (enLinea) await confirmarEnLinea(enLinea, q.message.message_id);
  }
  // confirma lo leído para no procesarlo dos veces
  if (updates.length) await tg('getUpdates', { offset: updates.at(-1).update_id + 1, timeout: 0 });
  return decididos;
}

// ---------- Recordatorios: cada 4 h sin decisión; a las 24 h, último aviso (pausa: el motor no propone otra mientras haya una abierta) ----------
const AVISOS = 6;
export const avisoToca = (horas, enviados) => { const k = Math.min(AVISOS, Math.floor(horas / 4)); return k > enviados ? k : 0; };
async function recordar() {
  const prs = JSON.parse(gh('pr', 'list', '--label', 'noticia', '--state', 'open', '--json', 'number,title,body,createdAt'));
  for (const pr of prs) {
    const enviados = +(pr.body.match(/<!-- avisos:(\d+) -->/)?.[1] || 0); // contador oculto en el cuerpo del PR
    const k = avisoToca((Date.now() - Date.parse(pr.createdAt)) / 3600e3, enviados);
    if (!k) continue;
    // primero se anota (si dos procesos coinciden, solo uno avisa); luego se avisa
    const tmp = path.join(process.env.RUNNER_TEMP || os.tmpdir(), `cuerpo-${pr.number}.md`);
    fs.writeFileSync(tmp, pr.body.replace(/\n?<!-- avisos:\d+ -->/, '') + `\n<!-- avisos:${k} -->`);
    gh('pr', 'edit', String(pr.number), '--body-file', tmp);
    const titulo = esc(pr.title.replace(/^Noticia:\s*/, ''));
    const text = k < AVISOS
      ? `⏰ <b>Sin publicar</b> (${k * 4} h): «${titulo}»`
      : `⏸ <b>Propuestas en pausa.</b> «${titulo}» lleva 24 h sin aprobarse: no llegarán noticias nuevas hasta que la publiques o la descartes.`;
    await tg('sendMessage', { chat_id: CHAT, text, parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: '✅ Publicar', callback_data: `pub:${pr.number}` }, { text: '🗑 Descartar', callback_data: `des:${pr.number}` }]] } });
    console.log(`Recordatorio ${k}/${AVISOS} para #${pr.number}`);
  }
}

// tras avisar, propuesta.yml se queda escuchando (y recordando) hasta que decidas o ~5,75 h; luego sigue telegram.yml cada 10 min
async function esperar(num, horas = 5.75) {
  const fin = Date.now() + horas * 3600e3;
  while (Date.now() < fin) {
    try {
      if ((await botones(50)).has(String(num))) return;
      if (JSON.parse(gh('pr', 'view', String(num), '--json', 'state')).state !== 'OPEN') return; // lo decidió telegram.yml o GitHub
      await recordar();
    }
    catch (e) { console.log('reintento:', e.message); await new Promise(r => setTimeout(r, 15e3)); }
  }
  console.log(`Sin decisión sobre #${num} en ${horas} h: queda para telegram.yml`);
}

const [, , modo, arg] = process.argv;
try { // cualquier fallo queda como anotación en Actions (se ve sin abrir el log)
  if (modo === '--avisar') await avisar(arg);
  else if (modo === '--botones') await botones();
  else if (modo === '--esperar') await esperar(arg);
  else if (modo === '--recordar') await recordar();
} catch (e) {
  // sin red en --botones: los toques esperan en Telegram y la próxima pasada (10 min) los lee; no es un fallo
  if (e?.red && modo === '--botones') { console.log(`::warning::telegram.mjs ${modo}: sin conexión con Telegram, reintenta en la próxima pasada`); process.exit(0); }
  console.log(`::error::telegram.mjs ${modo}: ${String(e?.stderr || e?.message || e).replace(/\s+/g, ' ').slice(0, 900)}`); process.exit(1); }
if (modo === '--probar') { // autoprueba del lector del cuerpo del PR (sin red)
  const p = leerPropuesta('![portada](x.jpg)\n\n## Título\n\nDesc.\n\nResumen uno.\n\n**Fuentes**\n- https://www.a.com/x\n- https://b.org/y\n\n---\nAprobar…');
  console.assert(p.titulo === 'Título' && p.descripcion === 'Desc.' && p.resumen === 'Resumen uno.' && p.fuentes.length === 2, p);
  const t = [[3.9, 0, 0], [4.1, 0, 1], [8.5, 1, 2], [8.5, 2, 0], [13, 0, 3], [30, 3, 6], [30, 6, 0]];
  for (const [h, e, k] of t) console.assert(avisoToca(h, e) === k, `avisoToca(${h}, ${e}) debía ser ${k}`);
  console.log('ok', p);
}
