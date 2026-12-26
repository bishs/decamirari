const T = {
en: { name:'Decamirari', loc:'en-US', today:'Today', saved:'Saved', earlier:'Earlier', profile:'My profile', other:'ES', otherLabel:'Cambiar a español',
  themes:{auto:'Theme: same as device', light:'Theme: light', dark:'Theme: dark'},
  sub:(n,r)=> r ? `${r} of ${n} rated` : `${n} discoveries for today. Rate them and tomorrow's will fit you better.`,
  like:'How much did you like it?', stars:n=>`${n} ${n===1?'star':'stars'}`, clear:'Tap again to clear',
  hard:'Difficulty', of:d=>`${d} of 10`, you:'your level', felt:'How hard was it for you?', feltOpts:['Easy','Fairly easy','Just right','Hard','Very hard'],
  deeper:'Go deeper', odd:'Outside your usual', orig:'original source', photo:'Image', read:'Read it at',
  endT:"That's all for today", end:'New stories arrive tomorrow. Ten is the limit, on purpose.',
  noneT:'Nothing new to show yet', none:'You have seen every story in the subjects you have on. New ones arrive each day, and you can turn on more subjects in My profile.',
  offline:"Can't load the stories. Check your connection and try again.", retry:'Try again',
  noDays:'Stories from past days will be listed here.', notRated:'Not rated',
  save:'Save this story', unsave:'Remove from saved', savedMsg:'Saved for later', unsavedMsg:'Removed from saved', noSavedT:'Nothing saved yet', noSaved:'Tap the bookmark on any story to keep it here for later.',
  askT:'Do you still want to keep this?', ask:n=>`You saved it ${n} days ago.`, keep:'Keep it', drop:'Remove it', dropped:'Removed from saved.', undo:'Undo',
  lvT:'Your level', lv:'Tell the app how hard each story felt. It then picks stories one step above your level.', youAt:'You', next:'Next picks', easy:'Easy', hardest:'Hard',
  likesT:'What you like', likes:'Sorted from most liked to least. Open a subject to see its parts, and switch off anything you do not want. Stars count most. Opening or saving a story counts a little too.', d:'Dislikes', l:'Likes',
  desc:(l,d,n,o,k)=> n || o || k ? `likes ${l}, dislikes ${d}, from ${n} rated, ${o} opened and ${k} saved` : 'nothing yet', show:n=>`Show ${n} in my daily stories`,
  meT:'Search with my own Claude', me:'The shared stories suit many people. With your own Claude, a search is made just for you, using your likes and your level. Three of your ten still come from outside your usual subjects.',
  meKey:'Claude API key', meGet:'Get a key from the Claude Console', meNote:'You pay Anthropic for each search. API use is billed separately from a Claude subscription. The key stays in this browser and is sent only to Anthropic. Use a key with a low spending limit, and do not save one on a shared device.',
  meModel:'Model', models:{'claude-opus-5-6':'most capable, costs most','claude-sonnet-5-6':'half the price','claude-haiku-5-5':'cheapest'}, meSave:'Save key', meDrop:'Remove key', meSaved:'Key saved', meDropped:'Key removed', meBad:'A Claude API key starts with sk-ant-',
  meAuto:'Search by itself the first time I open the app each day', meOffer:'Want stories searched just for you?', meSet:'Set up my own Claude', meGo:'Find stories for me', meStop:'Stop', meHint:'Replaces the stories below that you have not rated, opened or saved.', meRun:'Your Claude is searching. This can take a few minutes, so keep the app open.', meStep:(s,f)=>`${s} searches, ${f} pages read`,
  meDone:(n,c)=>`${n} stories found for you. This search cost about ${c}.`, meSpent:c=>`It cost about ${c}.`, mine:'Found for you',
  meErr:{key:'Anthropic did not accept that key. Check it in My profile.', busy:'Your Claude account has hit its rate limit. Try again in a few minutes.', net:'The connection dropped before the search finished. Try again.', credit:'Your Claude Console account is out of credit.', stopped:'Search stopped. Anthropic may still charge for the part that ran.', empty:'The search finished without usable stories. Try again.', other:'Anthropic reported a problem:'},
  dataT:'Your data', data:'Your ratings stay on this device. To move them to another one, copy a backup here and paste it there.', copy:'Copy backup', restore:'Restore backup', paste:'Paste a backup here', copied:'Backup copied', restored:'Backup restored', bad:'That is not a valid backup', copyFail:'Copy it from the box' },
es: { name:'Decamirari', loc:'es-MX', today:'Hoy', saved:'Guardadas', earlier:'Anteriores', profile:'Mi perfil', other:'EN', otherLabel:'Switch to English',
  themes:{auto:'Tema: igual que el dispositivo', light:'Tema: claro', dark:'Tema: oscuro'},
  sub:(n,r)=> r ? `${r} de ${n} calificados` : `${n} descubrimientos para hoy. Califícalos y los de mañana serán más de tu gusto.`,
  like:'¿Cuánto te gustó?', stars:n=>`${n} ${n===1?'estrella':'estrellas'}`, clear:'Toca otra vez para borrar',
  hard:'Dificultad', of:d=>`${d} de 10`, you:'tu nivel', felt:'¿Qué tan difícil te resultó?', feltOpts:['Fácil','Algo fácil','Justo','Difícil','Muy difícil'],
  deeper:'Para profundizar', odd:'Fuera de lo habitual', orig:'fuente original', photo:'Imagen', read:'Léelo en',
  endT:'Eso es todo por hoy', end:'Mañana llegan más historias. El límite es diez, a propósito.',
  noneT:'Aún no hay nada nuevo', none:'Ya viste todas las historias de los temas activos. Cada día llegan nuevas, y puedes activar más temas en Mi perfil.',
  offline:'No se pueden cargar las historias. Revisa tu conexión e inténtalo de nuevo.', retry:'Reintentar',
  noDays:'Aquí aparecerán las historias de días pasados.', notRated:'Sin calificar',
  save:'Guardar esta historia', unsave:'Quitar de guardadas', savedMsg:'Guardada para después', unsavedMsg:'Quitada de guardadas', noSavedT:'Aún no hay nada guardado', noSaved:'Toca el marcador de cualquier historia para tenerla aquí después.',
  askT:'¿Todavía quieres conservarla?', ask:n=>`La guardaste hace ${n} días.`, keep:'Conservar', drop:'Quitar', dropped:'Quitada de guardadas.', undo:'Deshacer',
  lvT:'Tu nivel', lv:'Dile a la app qué tan difícil te resultó cada historia. Así elige historias un paso por encima de tu nivel.', youAt:'Tú', next:'Próximas', easy:'Fácil', hardest:'Difícil',
  likesT:'Lo que te gusta', likes:'Ordenado de lo que más te gusta a lo que menos. Abre un tema para ver sus partes y apaga lo que no quieras. Las estrellas son lo que más cuenta. Abrir o guardar una historia también cuenta un poco.', d:'No me gusta', l:'Me gusta',
  desc:(l,d,n,o,k)=> n || o || k ? `me gusta ${l}, no me gusta ${d}, de ${n} calificadas, ${o} abiertas y ${k} guardadas` : 'nada todavía', show:n=>`Mostrar ${n} en mis historias diarias`,
  meT:'Buscar con mi propio Claude', me:'Las historias compartidas sirven para muchas personas. Con tu propio Claude, la búsqueda se hace solo para ti, según tus gustos y tu nivel. Tres de tus diez historias seguirán siendo de fuera de tus temas habituales.',
  meKey:'Clave de API de Claude', meGet:'Obtén una clave en Claude Console', meNote:'Le pagas a Anthropic por cada búsqueda. El uso de la API se cobra aparte de la suscripción a Claude. La clave se queda en este navegador y solo se envía a Anthropic. Usa una clave con un límite de gasto bajo y no la guardes en un dispositivo compartido.',
  meModel:'Modelo', models:{'claude-opus-5-6':'el más capaz y el más caro','claude-sonnet-5-6':'a mitad de precio','claude-haiku-5-5':'el más barato'}, meSave:'Guardar clave', meDrop:'Quitar clave', meSaved:'Clave guardada', meDropped:'Clave eliminada', meBad:'Las claves de API de Claude empiezan con sk-ant-',
  meAuto:'Buscar automáticamente la primera vez que abra la app cada día', meOffer:'¿Quieres historias buscadas solo para ti?', meSet:'Configurar mi propio Claude', meGo:'Buscar historias para mí', meStop:'Detener', meHint:'Reemplaza las historias de abajo que no has calificado, abierto ni guardado.', meRun:'Tu Claude está buscando. Puede tardar unos minutos, así que deja la app abierta.', meStep:(s,f)=>`${s} búsquedas, ${f} páginas leídas`,
  meDone:(n,c)=>`${n} historias encontradas para ti. Esta búsqueda costó cerca de ${c}.`, meSpent:c=>`Costó cerca de ${c}.`, mine:'Encontrada para ti',
  meErr:{key:'Anthropic no aceptó esa clave. Revísala en Mi perfil.', busy:'Tu cuenta de Claude llegó a su límite de uso. Inténtalo en unos minutos.', net:'La conexión se cortó antes de terminar la búsqueda. Inténtalo de nuevo.', credit:'Tu cuenta de Claude Console no tiene saldo.', stopped:'Búsqueda detenida. Es posible que Anthropic cobre la parte que ya se hizo.', empty:'La búsqueda terminó sin historias útiles. Inténtalo de nuevo.', other:'Anthropic informó un problema:'},
  dataT:'Tus datos', data:'Tus calificaciones se quedan en este dispositivo. Para pasarlas a otro, copia un respaldo aquí y pégalo allá.', copy:'Copiar respaldo', restore:'Restaurar respaldo', paste:'Pega aquí un respaldo', copied:'Respaldo copiado', restored:'Respaldo restaurado', bad:'Ese respaldo no es válido', copyFail:'Cópialo del cuadro' } };

const KEY = 'decamirari.v1', $ = s => document.querySelector(s), blank = { r:{}, off:{}, days:{}, lang:'', theme:'', saved:{}, mine:[], model:'claude-opus-5-6', auto:false, ran:null };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const web = u => /^https:\/\//.test(u) ? esc(u) : '#';
let st = load(), topics, feed, byId = {}, open = new Set();
function load() { try { return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...blank }; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} }
const lang = () => st.lang || (navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en');
const t = () => T[lang()];
const L = o => esc(o?.[lang()] || o?.en || o?.es);
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const day = (s, o) => { const x = new Intl.DateTimeFormat(t().loc, o).format(new Date(s + 'T12:00')); return x[0].toUpperCase() + x.slice(1); };
const subName = k => { const [b, s] = k.split('/'); return topics[b].subs[s][lang() === 'es' ? 1 : 0]; };
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
const MARK = '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5z"/></svg>';
const ICON = { saved:'<path d="M6 3h12v18l-6-5-6 5z"/>', today:'<path d="M4 7h16v13H4zM8 3v5M16 3v5M4 11h16"/>', earlier:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>', profile:'<path d="M12 4v16M12 6H5v4h7M12 14h8v4h-8"/>' };
const THEME = { auto:'<path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/><circle cx="12" cy="12" r="9"/>', light:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>', dark:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>' };

function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200); }

const pool = () => [...st.mine, ...feed.items];
const index = () => { byId = Object.fromEntries([...Object.values(st.saved).map(s => s.item), ...pool()].map(i => [i.id, i])); };
const copy = ({ id, explore }) => { const i = byId[id]; return { id, explore, topic: i.topic, title: i.title, url: i.url, source: i.source }; };

/* today's stories: chosen once per day, then fixed unless a personal search refills them */
function edition() {
  const d = today();
  if (!st.days[d]?.length) {
    const p = Learn.pick(pool(), st, d);
    if (p.length) {
      // A short copy lets "Earlier" outlive the feed, which drops old stories.
      st.days[d] = p.map(copy);
      save();
    }
  }
  return (st.days[d] || []).filter(x => byId[x.id] && (st.r[x.id]?.s || !Learn.isOff(st.off, x.topic)));
}

function controls(i) {
  const r = st.r[i.id] || {}, lv = Learn.level(st.r);
  return `<div><div class="lab"><span>${t().like}</span></div><div class="stars">${[1,2,3,4,5].map(n => `<button data-star="${n}" class="${n <= (r.s || 0) ? 'on' : ''}" aria-pressed="${n === r.s}" aria-label="${t().stars(n)}"${n === r.s ? ` title="${t().clear}"` : ''}>${STAR}</button>`).join('')}</div></div>
  <div><div class="lab"><span>${t().hard}: ${t().of(i.difficulty)}</span><span>▲ ${t().you}</span></div><div class="meter" aria-hidden="true">${Array.from({ length: 10 }, (_, k) => `<i class="${k < i.difficulty ? 'on' : ''}"></i>`).join('')}<b style="left:${(lv - .5) * 10}%"></b></div></div>
  <div><div class="lab"><span>${t().felt}</span></div><div class="felt">${t().feltOpts.map((o, k) => `<button data-felt="${k + 1}" class="${r.p === k + 1 ? 'on' : ''}" aria-pressed="${r.p === k + 1}">${o}</button>`).join('')}</div></div>`;
}
const markBtn = id => `<button class="mark" data-save="${esc(id)}" aria-pressed="${!!st.saved[id]}" aria-label="${st.saved[id] ? t().unsave : t().save}">${MARK}</button>`;
function card(x, k, n) {
  const i = byId[x.id], b = Learn.broad(i.topic), im = i.image, rated = Object.values(st.r).filter(r => r.s).length;
  return `<article class="card ${k === 0 ? 'wide' : k === n - 1 && n % 2 === 0 ? 'wide last' : ''}" data-id="${esc(i.id)}" style="--c:var(--${b})">
  <div class="pic">${Art(i.topic, i.id)}${im ? `<img src="${web(im.url)}" alt="${L(im.alt)}" referrerpolicy="no-referrer" loading="${k < 2 ? 'eager' : 'lazy'}">` : ''}<span class="chip">${L(topics[b])}: ${esc(subName(i.topic))}</span>${markBtn(i.id)}</div>
  <div class="txt">${i.mine ? `<p class="odd"><svg viewBox="0 0 24 24"><path d="M12 21C3 14 2 10 2 7.5a5 5 0 0 1 10-1.5a5 5 0 0 1 10 1.5C22 10 21 14 12 21z"/></svg>${t().mine}</p>` : x.explore && rated >= 5 ? `<p class="odd"><svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg>${t().odd}</p>` : ''}
  <h2><a data-out="${esc(i.id)}" href="${web(i.url)}" target="_blank" rel="noopener noreferrer">${L(i.title)}</a></h2><p>${L(i.summary)}</p>
  <details class="deep"><summary>${t().deeper}</summary><p>${L(i.deeper)}</p></details>
  <p class="meta">${t().read} <a data-out="${esc(i.id)}" href="${web(i.url)}" target="_blank" rel="noopener noreferrer">${esc(i.source)}</a>${i.original ? ` (${t().orig})` : ''}, ${esc(new Intl.DateTimeFormat(t().loc, { day:'numeric', month:'long' }).format(new Date(i.published + 'T12:00')))}.${im ? ` <span class="cred">${t().photo}: ${esc(im.credit)}.</span>` : ''}</p>
  <div class="foot">${controls(i)}</div></div></article>`;
}
function headline(list) {
  const r = list.filter(x => st.r[x.id]?.s).length;
  return `<div class="dots" aria-hidden="true">${list.map(x => `<i class="${st.r[x.id]?.s ? 'on' : ''}" style="--c:var(--${Learn.broad(x.topic)})"></i>`).join('')}</div>${t().sub(list.length, r)}`;
}
function viewToday() {
  const list = edition();
  $('#main').innerHTML = `<div class="head"><h1>${day(today(), { weekday:'long', month:'long', day:'numeric' })}</h1>${list.length ? `<div id="count">${headline(list)}</div>` : ''}</div>` +
    `<div id="ask"></div><div id="me"></div>` + (list.length ? `<div class="grid">${list.map((x, k) => card(x, k, list.length)).join('')}</div><div class="end"><h2>${t().endT}</h2><p>${t().end}</p>${Mine.key() ? '' : `<p class="offer">${t().meOffer} <a href="#profile" data-me>${t().meSet}</a></p>`}</div>`
      : `<div class="empty"><h2>${t().noneT}</h2><p>${t().none}</p></div>`);
  strip(); review(); photos();
}
function photos() {
  for (const im of document.querySelectorAll('.pic img')) {
    const ok = () => im.naturalWidth > 1 ? im.classList.add('in') : bad(), bad = () => { im.closest('.card').querySelector('.cred')?.remove(); im.remove(); };
    if (im.complete && im.naturalWidth) ok(); else { im.onload = ok; im.onerror = bad; }
  }
}
/* personal search, run on the reader's own Claude key */
let run = null, note = '';
const money = c => new Intl.NumberFormat(t().loc, { style:'currency', currency:'USD', minimumFractionDigits: 2 }).format(Math.max(.01, c));
function strip() {
  const e = $('#me'); if (!e) return;
  const done = st.ran?.day === today() && st.ran.done; // one good search a day keeps to ten stories, and to one charge
  if (!run && !note && (!Mine.key() || done)) { e.innerHTML = ''; return; }
  e.className = 'me';
  e.innerHTML = run ? `<div><b>${t().meRun}</b><span role="status">${t().meStep(run.web_search, run.web_fetch)}</span></div><button class="btn" id="stop">${t().meStop}</button>`
    : `<div>${note ? `<b role="status">${esc(note)}</b>` : `<b>${t().meT}</b>`}${done ? '' : `<span>${t().meHint}</span>`}</div>${done ? '' : `<button class="btn" id="go">${t().meGo}</button>`}`;
}
async function personal() {
  if (run || !feed || (st.ran?.day === today() && st.ran.done)) return;
  const day = today(), ctl = new AbortController(); let lock;
  run = { web_search: 0, web_fetch: 0, ctl }; note = ''; strip();
  st.ran = { day }; save(); // marked at the start, so a failed automatic search is not repeated, and paid for, on each reload
  try { lock = await navigator.wakeLock?.request('screen'); } catch {}
  try {
    const res = await Mine.search({ st, topics, items: pool(), today: day, lang: lang(), model: st.model, signal: ctl.signal, onStep: s => { Object.assign(run, s); strip(); } });
    st.mine = [...res.stories, ...st.mine].slice(0, 80); index();
    const keep = (st.days[day] || []).filter(x => byId[x.id] && st.r[x.id]);
    st.days[day] = [...keep, ...Learn.pick(pool().filter(i => !Learn.isOff(st.off, i.topic)), st, day, keep).map(copy)]; st.ran.done = true; save();
    note = t().meDone(res.stories.length, money(res.cost));
  } catch (e) {
    console.error(e);
    note = (t().meErr[e.kind] || t().meErr.empty) + (e.kind === 'other' ? ' ' + e.message : '') + (e.spent ? ' ' + t().meSpent(money(e.spent)) : '');
  }
  run = null; lock?.release?.();
  if (view() === 'today') viewToday(); else toast(note);
}
function mineForm() {
  const has = !!Mine.key();
  return `<section class="data mine" id="mine"><h2>${t().meT}</h2><p>${t().me}</p>
  <label for="key">${t().meKey}</label><input id="key" type="password" autocomplete="off" spellcheck="false" placeholder="${has ? '••••••••••••' : 'sk-ant-...'}"><a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener noreferrer">${t().meGet}</a>
  <label for="model">${t().meModel}</label><select id="model">${Object.entries(Mine.MODELS).map(([k, m]) => `<option value="${k}"${k === st.model ? ' selected' : ''}>${m.name}: ${t().models[k]}</option>`).join('')}</select>
  <label class="tick"><input type="checkbox" id="auto"${st.auto ? ' checked' : ''}>${t().meAuto}</label>
  <div><button class="btn" id="savekey">${t().meSave}</button>${has ? `<button class="btn" id="dropkey">${t().meDrop}</button>` : ''}</div><p>${t().meNote}</p></section>`;
}
/* saved stories. After a while the app asks, once a day at most, whether one is still wanted.
   Keeping it doubles the wait before the next time: 14 days, 28, 56... */
const DAY = 864e5, WAIT = 14;
let dropped = null;
const byAge = () => Object.values(st.saved).sort((a, b) => b.at - a.at);
function due() {
  if (st.asked === today()) return null;
  return byAge().reverse().find(s => Date.now() >= s.next) || null;
}
function saveStory(id) {
  if (st.saved[id]) delete st.saved[id];
  else st.saved[id] = { item: byId[id], at: Date.now(), wait: WAIT, next: Date.now() + WAIT * DAY };
  signal(id, 'k', !!st.saved[id]); // saving counts as interest for as long as the story is saved
  save();
}
function review() {
  const e = $('#ask'), s = due(); e.className = 'me ask';
  if (dropped) { e.innerHTML = `<div><b role="status">${t().dropped}</b><span>${L(dropped.item.title)}</span></div><button class="btn" id="undrop">${t().undo}</button>`; return; }
  if (!s) { e.innerHTML = ''; return; }
  e.style.setProperty('--c', `var(--${Learn.broad(s.item.topic)})`);
  e.innerHTML = `<div><b>${t().askT}</b><a data-out="${esc(s.item.id)}" href="${web(s.item.url)}" target="_blank" rel="noopener noreferrer">${L(s.item.title)}</a><span>${t().ask(Math.floor((Date.now() - s.at) / DAY))}</span></div><p><button class="btn" data-keep="${esc(s.item.id)}">${t().keep}</button><button class="btn" data-drop="${esc(s.item.id)}">${t().drop}</button></p>`;
}
function viewSaved() {
  const l = byAge();
  $('#main').innerHTML = `<div class="head"><h1>${t().saved}</h1></div>` + (l.length ? `<div class="grid">${l.map(s => card({ id: s.item.id }, 1, 0)).join('')}</div>` : `<div class="empty"><h2>${t().noSavedT}</h2><p>${t().noSaved}</p></div>`);
  photos();
}
function viewEarlier() {
  const ds = Object.keys(st.days).filter(d => d !== today()).sort().reverse();
  $('#main').innerHTML = `<div class="head"><h1>${t().earlier}</h1></div>` + (ds.map(d => `<section class="day"><h2>${day(d, { weekday:'long', month:'long', day:'numeric' })}</h2>${st.days[d].map(x => { const s = st.r[x.id]?.s;
    return `<div class="row" style="--c:var(--${Learn.broad(x.topic)})"><i></i><div><a data-out="${esc(x.id)}" href="${web(x.url)}" target="_blank" rel="noopener noreferrer">${L(x.title)}</a><small>${esc(subName(x.topic))}, ${esc(x.source)}</small></div><output>${s ? `<span aria-label="${t().stars(s)}">${s} ★</span>` : `<small>${t().notRated}</small>`}</output></div>`; }).join('')}</section>`).join('') || `<div class="empty"><h2>${t().noDays}</h2></div>`);
}
function row(key, name, v, opts) {
  const p = x => Math.round(x * 100), sc = p(v.score), off = Learn.isOff(st.off, key), d = t().desc(p(v.like), p(v.dislike), v.n, v.opens, v.saves);
  const label = opts.broad ? `<button class="nm" data-open="${key}" aria-expanded="${open.has(key)}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg><em></em>${name}</button>` : `<span class="nm">${name}</span>`;
  return `<div class="r ${off ? 'off' : ''}">${label}<output class="${v.w ? '' : 'no'}">${v.w ? (sc > 0 ? '+' : sc < 0 ? '−' : '') + Math.abs(sc) : '–'}</output>
  <button role="switch" aria-checked="${!off}" data-off="${key}" aria-label="${t().show(name)}"${!opts.broad && st.off[Learn.broad(key)] ? ' disabled' : ''}><span></span></button>
  <div class="fly" role="img" aria-label="${name}: ${d}" title="${d}"><div><i class="d" style="width:${v.dislike * 100}%"></i></div><div><i class="l" style="width:${v.like * 100}%"></i></div></div></div>`;
}
function viewProfile() {
  const lv = Learn.level(st.r), nx = Learn.target(st.r), pos = x => (x - 1) / 9 * 100, by = (a, b) => b.v.score - a.v.score || b.v.w - a.v.w;
  const fmt = x => new Intl.NumberFormat(t().loc, { maximumFractionDigits: 1 }).format(x);
  const list = Object.entries(topics).map(([k, b]) => ({ k, b, v: Learn.forBroad(st.r, k) })).sort(by);
  $('#main').innerHTML = `<div class="head"><h1>${t().profile}</h1></div>
  <section class="level"><div><h2>${t().lvT}</h2><p>${t().lv}</p></div><div class="scale"><div class="bar"><i style="width:${pos(lv)}%"></i></div><div class="to" style="left:${pos(nx)}%"></div><span class="you" style="left:${Math.max(16, pos(lv))}%">${t().youAt}: ${fmt(lv)}</span><span class="next" style="left:${Math.max(18, Math.min(66, pos(nx)))}%">${t().next}: ${fmt(nx)}</span><span class="lo">1 ${t().easy}</span><span class="hi">10 ${t().hardest}</span></div></section>
  <section><div class="head"><h2 style="font-size:32px">${t().likesT}</h2><p>${t().likes}</p></div>
  <div class="key"><span>${t().d}<i style="background:var(--dislike)"></i></span><span><i style="background:var(--like)"></i>${t().l}</span></div>
  ${list.map(({ k, b, v }) => `<div class="subj" style="--c:var(--${k})">${row(k, L(b), v, { broad: true })}<div class="subs"${open.has(k) ? '' : ' hidden'}>${Object.keys(b.subs).map(s => ({ s: `${k}/${s}`, v: Learn.forSub(st.r, `${k}/${s}`) })).sort(by).map(x => row(x.s, esc(subName(x.s)), x.v, {})).join('')}</div></div>`).join('')}</section>
  ${mineForm()}
  <section class="data"><h2>${t().dataT}</h2><p>${t().data}</p><textarea id="backup" aria-label="${t().paste}" placeholder="${t().paste}"></textarea><div><button class="btn" id="copy">${t().copy}</button><button class="btn" id="restore">${t().restore}</button></div></section>`;
}

const VIEWS = { today: viewToday, saved: viewSaved, earlier: viewEarlier, profile: viewProfile };
const view = () => VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'today';
function chrome() {
  document.documentElement.lang = lang() === 'es' ? 'es-419' : 'en-US'; document.title = t().name;
  if (st.theme) document.documentElement.dataset.theme = st.theme; else delete document.documentElement.dataset.theme;
  $('#brand').textContent = t().name;
  $('#tabs').innerHTML = Object.keys(VIEWS).map(v => `<a href="#${v}"${v === view() ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24">${ICON[v]}</svg>${t()[v]}</a>`).join('');
  $('#lang').textContent = t().other; $('#lang').ariaLabel = t().otherLabel; $('#lang').title = t().otherLabel;
  const th = st.theme || 'auto'; $('#theme').innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${THEME[th]}</svg>`; $('#theme').ariaLabel = t().themes[th]; $('#theme').title = t().themes[th];
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
}
const syncMarks = () => { for (const m of document.querySelectorAll('.mark')) { const on = !!st.saved[m.dataset.save]; m.ariaPressed = on; m.ariaLabel = on ? t().unsave : t().save; } };
let shownDay;
function draw() { chrome(); if (!feed) return; shownDay = today(); VIEWS[view()](); }

$('#lang').onclick = () => { st.lang = lang() === 'es' ? 'en' : 'es'; save(); draw(); };
$('#theme').onclick = () => { st.theme = { '': 'light', light: 'dark', dark: '' }[st.theme]; save(); chrome(); toast(t().themes[st.theme || 'auto']); };
// Opening a story's link is a sign of interest. It counts once per story, and stays on the device like the rest.
function signal(id, k, on) {
  const i = byId[id] || Object.values(st.days).flat().find(x => x.id === id); if (!i) return;
  const r = { topic: i.topic, d: i.difficulty, t: Date.now(), ...st.r[id] };
  if (on) r[k] = 1; else delete r[k];
  if (r.s || r.p || r.o || r.k) st.r[id] = r; else delete st.r[id];
}
function opened(e) {
  const id = e.target.closest('[data-out]')?.dataset.out; if (!id || e.button > 1 || st.r[id]?.o) return;
  signal(id, 'o', true); save();
}
$('#main').addEventListener('click', opened); $('#main').addEventListener('auxclick', opened);
let toMine = false;
$('#main').addEventListener('click', e => { if (e.target.closest('[data-me]')) toMine = true; });
addEventListener('hashchange', () => { dropped = null; draw(); scrollTo(0, 0); if (toMine) { toMine = false; $('#mine')?.scrollIntoView(); } });
$('#main').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
  if (D.star || D.felt) {
    const c = b.closest('.card'), i = byId[c.dataset.id], r = { topic: i.topic, d: i.difficulty, ...st.r[i.id], t: Date.now() }, k = D.star ? 's' : 'p', v = +(D.star || D.felt);
    if (r[k] === v) delete r[k]; else r[k] = v;
    if (r.s || r.p || r.o || r.k) st.r[i.id] = r; else delete st.r[i.id];
    save(); c.querySelector('.foot').innerHTML = controls(i); c.querySelector(`[data-${D.star ? 'star' : 'felt'}="${v}"]`).focus({ preventScroll: true });
    const n = $('#count'); if (n) n.innerHTML = headline(edition());
    const lv = Learn.level(st.r); for (const m of document.querySelectorAll('.meter b')) m.style.left = (lv - .5) * 10 + '%';
  } else if (D.save) {
    saveStory(D.save); const on = !!st.saved[D.save]; // the card stays in Saved until you leave, so a slip can be tapped back
    b.ariaPressed = on; b.ariaLabel = on ? t().unsave : t().save; toast(on ? t().savedMsg : t().unsavedMsg);
  } else if (D.keep) {
    const s = st.saved[D.keep]; s.wait *= 2; s.next = Date.now() + s.wait * DAY; st.asked = today(); save(); review();
  } else if (D.drop) {
    dropped = st.saved[D.drop]; delete st.saved[D.drop]; signal(D.drop, 'k', false); st.asked = today(); save(); review(); syncMarks();
  } else if (b.id === 'undrop') {
    st.saved[dropped.item.id] = { ...dropped, next: Date.now() + dropped.wait * DAY }; signal(dropped.item.id, 'k', true); dropped = null; save(); review(); syncMarks();
  } else if (D.open) {
    open.has(D.open) ? open.delete(D.open) : open.add(D.open);
    b.ariaExpanded = open.has(D.open); b.closest('.subj').querySelector('.subs').hidden = !open.has(D.open);
  } else if (D.off) {
    if (st.off[D.off]) delete st.off[D.off]; else st.off[D.off] = 1;
    save(); viewProfile(); $(`[data-off="${D.off}"]`).focus({ preventScroll: true });
  } else if (b.id === 'copy') {
    const s = JSON.stringify({ r: st.r, off: st.off, days: st.days, saved: st.saved }); $('#backup').value = s;
    (navigator.clipboard?.writeText(s) ?? Promise.reject()).then(() => toast(t().copied), () => { $('#backup').select(); toast(t().copyFail); });
  } else if (b.id === 'restore') {
    try {
      const x = JSON.parse($('#backup').value), ok = k => topics[Learn.broad(k)]?.subs[k.split('/')[1]];
      if (!x.r || !x.off || !x.days) throw 0;
      const r = Object.fromEntries(Object.entries(x.r).filter(([, v]) => ok(v.topic))), days = {};
      for (const [d, l] of Object.entries(x.days)) if (/^\d{4}-\d\d-\d\d$/.test(d)) days[d] = l.filter(i => ok(i.topic));
      const saved = Object.fromEntries(Object.entries(x.saved || {}).filter(([id, s]) => s?.item?.id === id && ok(s.item.topic) && s.item.title && s.item.summary && Number.isInteger(s.item.difficulty) && /^\d{4}-\d\d-\d\d$/.test(s.item.published) && s.at > 0 && s.next > 0 && s.wait > 0));
      Object.assign(st, { r, off: x.off, days, saved }); save(); index(); draw(); toast(t().restored);
    } catch { toast(t().bad); }
  } else if (b.id === 'go') personal();
  else if (b.id === 'stop') run?.ctl.abort();
  else if (b.id === 'savekey') {
    const k = $('#key').value.trim(); if (!/^sk-ant-/.test(k)) return toast(t().meBad);
    Mine.setKey(k); note = ''; viewProfile(); toast(t().meSaved);
  } else if (b.id === 'dropkey') { Mine.setKey(''); note = ''; viewProfile(); toast(t().meDropped); }
  else if (b.id === 'retry') start();
});
$('#main').addEventListener('change', e => {
  if (e.target.id === 'model') st.model = e.target.value; else if (e.target.id === 'auto') st.auto = e.target.checked; else return;
  save();
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && shownDay && shownDay !== today()) start(); });

async function start() {
  chrome();
  try {
    const get = async u => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw r.status; return r.json(); };
    [topics, feed] = await Promise.all([get('topics.json'), get('feed.json')]);
    const cut = new Date(Date.now() - 21 * 864e5).toISOString().slice(0, 10); st.mine = st.mine.filter(i => i.added >= cut);
    index(); for (const id in st.saved) signal(id, 'k', true); save(); // covers stories saved before saving counted
    draw();
    if (Mine.key() && st.auto && st.ran?.day !== today()) personal();
  } catch (e) { console.error(e); $('#main').innerHTML = `<div class="empty"><h2>${t().offline}</h2><div><button class="btn" id="retry">${t().retry}</button></div></div>`; }
}
start();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
