'use strict';

/* ---------- curated library ---------- */
const CATEGORIES = [
  { name: 'All', icon: '❝', color: '#b34a1f' },
  { name: 'Coding', icon: '⌨️', color: '#5c6b3c' },
  { name: 'Writing', icon: '✍️', color: '#b8862b' },
  { name: 'Marketing', icon: '📣', color: '#b34a1f' },
  { name: 'Business', icon: '💼', color: '#7a4a2b' },
  { name: 'Study', icon: '🎓', color: '#4a6b6b' },
  { name: 'Productivity', icon: '⚡', color: '#8a6d1f' },
  { name: 'Career', icon: '🧭', color: '#6b4a5c' },
  { name: 'Image', icon: '🎨', color: '#a03d5c' },
];
const catColor = n => (CATEGORIES.find(c => c.name === n) || {}).color || '#b34a1f';

const BUILTIN = [
  // Coding
  { id:'b1', title:'Debug like a senior engineer', category:'Coding', tags:['debugging','bug-fix'],
    body:'Act as a senior [language] engineer. Here is my code and the error I get:\n\n[code and error]\n\n1) Explain the root cause in plain words. 2) Give the fixed code. 3) Tell me how to avoid this class of bug next time. Keep it practical — no theory lectures.' },
  { id:'b2', title:'Explain this code, line by line', category:'Coding', tags:['learning','code-review'],
    body:'Explain the following [language] code to a beginner. Go block by block, say what each part does and why it is written that way, then summarise the whole thing in two sentences:\n\n[code]' },
  { id:'b3', title:'Build a feature, step by step', category:'Coding', tags:['build','planning'],
    body:'I want to build [feature] in [tech stack]. Break it into small steps I can do one at a time. For each step give: what to create, the exact code, and how to test that it works before moving on. Start with step 1 only and wait for me.' },
  { id:'b4', title:'Code review with teeth', category:'Coding', tags:['code-review','quality'],
    body:'Review this [language] code like a strict but fair senior developer. List issues by severity (must-fix / should-fix / nitpick): bugs, security risks, performance, readability. For each, show the improved snippet:\n\n[code]' },
  // Writing
  { id:'b5', title:'Rewrite it sharper', category:'Writing', tags:['editing','clarity'],
    body:'Rewrite the text below so it is clearer, shorter and more confident. Keep my meaning and voice, cut filler words, and give me 2 versions: one formal, one friendly.\n\n[text]' },
  { id:'b6', title:'Hook-first social post', category:'Writing', tags:['social','hooks'],
    body:'Write a [platform] post about [topic] for [audience]. Start with a scroll-stopping first line (no "In today\'s world"), keep paragraphs to 1–2 lines, end with a question that invites replies. Give me 3 hook options first.' },
  { id:'b7', title:'Story from a single idea', category:'Writing', tags:['story','creative'],
    body:'Write a short story (about 400 words) based on this idea: [idea]. Genre: [genre]. Give it a strong opening line, one twist in the middle, and an ending that echoes the beginning.' },
  { id:'b8', title:'Email that gets a reply', category:'Writing', tags:['email','professional'],
    body:'Write a short professional email to [person/role] about [purpose]. Tone: polite but direct. Subject line included. Under 120 words, one clear call to action, no corporate jargon like "synergy" or "circle back".' },
  // Marketing
  { id:'b9', title:'30 days of content ideas', category:'Marketing', tags:['content','social'],
    body:'I run a [business/niche] targeting [audience]. Give me 30 content ideas for [platform], one per day, mixing: educational, behind-the-scenes, myth-busting, customer stories and offers. Format as a table with day, idea and hook line.' },
  { id:'b10', title:'Ad copy that sells the outcome', category:'Marketing', tags:['ads','copywriting'],
    body:'Write 5 ad variations for [product] aimed at [audience]. Their biggest pain is [pain point]. Each ad: a bold headline, 2 lines of body focused on the outcome (not features), and a call to action. No hype words like "revolutionary".' },
  { id:'b11', title:'Landing page in one pass', category:'Marketing', tags:['copywriting','landing-page'],
    body:'Write landing page copy for [product/service] for [audience]. Sections: hero headline + subheadline, 3 benefits with one-line proof each, how it works in 3 steps, FAQ (4 questions), final call to action. Tone: [tone].' },
  { id:'b12', title:'SEO article outline', category:'Marketing', tags:['seo','blog'],
    body:'Create an SEO article outline targeting the keyword "[keyword]" for [audience]. Include: search intent, a title under 60 characters, H2/H3 structure, questions to answer, and internal-link ideas. Then write the introduction.' },
  // Business
  { id:'b13', title:'Stress-test my business idea', category:'Business', tags:['startup','validation'],
    body:'Act as a brutally honest startup mentor. My idea: [idea]. Target customer: [customer]. Attack it: who already does this, why would anyone switch, what is the cheapest way to test demand this week, and what would make you say "kill it"?' },
  { id:'b14', title:'One-page business plan', category:'Business', tags:['planning','startup'],
    body:'Write a one-page business plan for [business idea] in [city/market]. Cover: problem, solution, target customer, how money is made, startup costs, first 90 days of actions, and the biggest risk with a mitigation.' },
  { id:'b15', title:'Pricing without guessing', category:'Business', tags:['pricing','strategy'],
    body:'Help me price [product/service]. My cost is [cost], competitors charge around [competitor price], and my customers value [main benefit]. Suggest 3 pricing tiers with what goes in each, and explain the psychology behind the middle tier.' },
  { id:'b16', title:'Negotiate like a pro', category:'Business', tags:['negotiation','scripts'],
    body:'I am negotiating [what] with [other party]. My goal is [goal], my walk-away point is [limit]. Give me: an opening line, responses to the 3 most likely pushbacks, and phrases that keep it friendly but firm.' },
  // Study
  { id:'b17', title:'Explain it like I\'m five (then level up)', category:'Study', tags:['learning','concepts'],
    body:'Explain [topic] at three levels: 1) like I am five, with a real-life analogy, 2) like a high-school student, 3) like an expert, with the key terms defined. End with one question to test whether I understood.' },
  { id:'b18', title:'Turn notes into a quiz', category:'Study', tags:['revision','quiz'],
    body:'Turn the notes below into a 10-question quiz that mixes recall and application. Ask me one question at a time, wait for my answer, then tell me if I am right and why before the next question.\n\n[notes]' },
  { id:'b19', title:'7-day crash study plan', category:'Study', tags:['planning','exams'],
    body:'I have 7 days to learn [subject] for [exam/goal], and I can study [hours] hours a day. Build a day-by-day plan: topics in the right order, active-recall exercises, and a revision slot. Tell me what to skip if time runs short.' },
  { id:'b20', title:'Socratic tutor', category:'Study', tags:['learning','tutor'],
    body:'Be my Socratic tutor for [topic]. Never give the answer directly — ask me one guiding question at a time, react to my reasoning, and only reveal the answer if I am stuck twice. Start by asking what I already know.' },
  // Productivity
  { id:'b21', title:'Plan my day in 10 minutes', category:'Productivity', tags:['planning','focus'],
    body:'Here is everything on my plate today: [task list]. I work from [start time] to [end time]. Prioritise using impact vs effort, build a realistic schedule with breaks, and tell me the single most important task to do first.' },
  { id:'b22', title:'Summarise anything into action', category:'Productivity', tags:['summary','meetings'],
    body:'Summarise the following [article/meeting notes/thread] into: 3 key points, decisions made, action items with owners, and anything still unresolved. Keep it under 200 words.\n\n[text]' },
  { id:'b23', title:'Decision maker', category:'Productivity', tags:['decisions','clarity'],
    body:'Help me decide between [option A] and [option B] for [situation]. Build a pros/cons table, score each on cost, time, risk and long-term value, ask me the one question that matters most, then give your recommendation.' },
  { id:'b24', title:'Break a big goal into weeks', category:'Productivity', tags:['goals','planning'],
    body:'My goal: [goal] in [timeframe]. I can spend [hours per week] hours a week. Break it into weekly milestones, each with 3 concrete actions and a simple way to measure progress. Flag the week most people quit and how to get past it.' },
  // Career
  { id:'b25', title:'Resume bullet upgrade', category:'Career', tags:['resume','jobs'],
    body:'Rewrite these resume bullets for a [job title] role. Start each with a strong action verb, add numbers wherever the original implies scale, and mirror keywords from this job description: [job description].\n\nMy bullets: [bullets]' },
  { id:'b26', title:'Mock interview, real pressure', category:'Career', tags:['interview','practice'],
    body:'Act as the hiring manager interviewing me for [role] at [company type]. Ask one question at a time, follow up on vague answers, and after 6 questions give me honest feedback: what landed, what sounded weak, and how to fix it.' },
  { id:'b27', title:'Cover letter that sounds human', category:'Career', tags:['cover-letter','jobs'],
    body:'Write a cover letter for [role] at [company]. My relevant experience: [experience]. One specific reason I want this company: [reason]. Under 250 words, confident not desperate, no "I am writing to express my interest".' },
  // Image
  { id:'b28', title:'Image prompt, dialled in', category:'Image', tags:['image','art'],
    body:'Write a detailed image-generation prompt for: [subject]. Style: [style, e.g. cinematic photo / flat illustration]. Include composition, lighting, colour palette, mood, camera/lens or art medium, and a negative prompt (what to avoid). Give me 2 variations: safe and bold.' },
  { id:'b29', title:'Logo concept brief', category:'Image', tags:['logo','branding'],
    body:'Create 5 logo concepts for [brand name], a [business type] for [audience]. For each: the core idea, symbol, typography style, colour palette with hex codes, and an image-generation prompt to visualise it. Keep them simple enough to work as a favicon.' },
  { id:'b30', title:'Product photo prompt', category:'Image', tags:['image','product'],
    body:'Write an image prompt for a premium product photo of [product]. Setting: [setting]. Specify surface, background, props (maximum 3), lighting direction, shadows, colour grading and aspect ratio [ratio]. It should look like a real brand shoot, not AI art.' },
];

/* ---------- state ---------- */
const LS = { custom:'promptlib.custom.v1', favs:'promptlib.favs.v1', copies:'promptlib.copies.v1', theme:'promptlib.theme.v1' };
const load = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let custom = load(LS.custom, []);
let favs = new Set(load(LS.favs, []));
let copies = load(LS.copies, {});           // id -> count (this browser)
let activeCat = 'All';
let favOnly = false;
let editingId = null;
let sheetId = null;

const $ = id => document.getElementById(id);
const allPrompts = () => [...custom, ...BUILTIN];
const byId = id => allPrompts().find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const varsOf = body => [...new Set([...body.matchAll(/\[([^\]\n]{1,60})\]/g)].map(m => m[1].trim()))];

let toastTimer;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- theme ---------- */
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('themeBtn').textContent = dark ? '☀️' : '🌙';
  document.querySelector('meta[name=theme-color]').content = dark ? '#171310' : '#f4eee1';
  save(LS.theme, dark ? 'dark' : 'light');
}
applyTheme(load(LS.theme, null) === 'dark' ||
  (load(LS.theme, null) === null && matchMedia('(prefers-color-scheme: dark)').matches));
$('themeBtn').addEventListener('click', () => applyTheme(!document.body.classList.contains('dark')));

/* ---------- stats (count-up) ---------- */
function countUp(el, target) {
  const from = parseInt(el.textContent, 10) || 0;
  if (from === target || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = target; return; }
  const t0 = performance.now(), dur = 650;
  const tick = now => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * e);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function renderStats() {
  countUp($('statTotal'), allPrompts().length);
  countUp($('statCats'), CATEGORIES.length - 1);
  countUp($('statFavs'), favs.size);
  countUp($('statCopies'), Object.values(copies).reduce((a, b) => a + b, 0));
}

/* ---------- filtering ---------- */
function visiblePrompts() {
  const q = $('searchInput').value.trim().toLowerCase();
  let list = allPrompts().filter(p => {
    if (activeCat !== 'All' && p.category !== activeCat) return false;
    if (favOnly && !favs.has(p.id)) return false;
    if (!q) return true;
    return (p.title + ' ' + p.body + ' ' + p.category + ' ' + (p.tags || []).join(' ')).toLowerCase().includes(q);
  });
  const sort = $('sortSelect').value;
  if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === 'newest') list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  else list.sort((a, b) => (copies[b.id] || 0) - (copies[a.id] || 0) || a.title.localeCompare(b.title));
  return list;
}

function renderChips() {
  const counts = {};
  allPrompts().forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
  $('catChips').innerHTML = CATEGORIES.map(c => `
    <button class="chip ${c.name === activeCat ? 'active' : ''}" data-cat="${esc(c.name)}" role="tab"
      aria-selected="${c.name === activeCat}">${c.icon} ${esc(c.name)}<span class="count">${c.name === 'All' ? allPrompts().length : (counts[c.name] || 0)}</span></button>`).join('');
  $('catChips').querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
    activeCat = ch.dataset.cat; renderChips(); renderGrid();
  }));
}

function highlightVars(body) {
  return esc(body).replace(/\[([^\]]{1,60})\]/g, '<span class="var">[$1]</span>');
}

function renderGrid() {
  const list = visiblePrompts();
  const grid = $('promptGrid');
  $('resultCount').innerHTML = `Showing <strong>${list.length}</strong> of ${allPrompts().length} prompts` +
    (activeCat !== 'All' ? ` in ${esc(activeCat)}` : '') + (favOnly ? ' · favourites only' : '');
  $('emptyState').hidden = list.length > 0;
  grid.hidden = list.length === 0;
  if (!list.length) {
    $('emptyText').textContent = favOnly && !favs.size
      ? 'You have not starred any prompts yet. Tap the ☆ on any card to keep it here.'
      : 'No prompts match that search. Try a shorter word, or clear the filters.';
    return;
  }
  grid.innerHTML = list.map((p, i) => `
    <article class="p-card" data-id="${p.id}" style="--spine:${catColor(p.category)};animation-delay:${Math.min(i, 10) * 55}ms" tabindex="0" role="button" aria-label="Open prompt: ${esc(p.title)}">
      <div class="p-top">
        <span class="p-cat">${esc(p.category)}${p.custom ? ' · yours' : ''}</span>
        <button class="p-fav ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="${favs.has(p.id) ? 'Remove from' : 'Add to'} favourites" aria-pressed="${favs.has(p.id)}">${favs.has(p.id) ? '★' : '☆'}</button>
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="p-body">${highlightVars(p.body)}</p>
      <div class="p-meta">
        ${(p.tags || []).slice(0, 3).map(t => `<span class="tag">#${esc(t)}</span>`).join('')}
        ${copies[p.id] ? `<span class="p-copies">copied ${copies[p.id]}×</span>` : ''}
      </div>
      <div class="p-actions">
        <button class="copy-btn" data-copy="${p.id}">⧉ Copy prompt</button>
        <button class="mini-btn" data-open="${p.id}">Fill in →</button>
        ${p.custom ? `<button class="mini-btn" data-edit="${p.id}" aria-label="Edit">✎</button>
                      <button class="mini-btn" data-del="${p.id}" aria-label="Delete">🗑</button>` : ''}
      </div>
    </article>`).join('');

  grid.querySelectorAll('.p-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      openSheet(card.dataset.id);
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); openSheet(card.dataset.id); }
    });
  });
  grid.querySelectorAll('[data-fav]').forEach(b => b.addEventListener('click', () => toggleFav(b.dataset.fav)));
  grid.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copyPrompt(byId(b.dataset.copy), null, b)));
  grid.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openSheet(b.dataset.open)));
  grid.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => startEdit(b.dataset.edit)));
  grid.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => deleteCustom(b.dataset.del)));
}

function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  save(LS.favs, [...favs]);
  renderStats(); renderGrid();
  if (sheetId === id) syncSheetFav();
  toast(favs.has(id) ? '★ Added to favourites' : 'Removed from favourites');
}

/* ---------- copy ---------- */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }
}
async function copyPrompt(p, filledText, btn) {
  if (!p) return;
  const ok = await copyText(filledText ?? p.body);
  if (!ok) { toast('Copy blocked — long-press the text to copy manually'); return; }
  copies[p.id] = (copies[p.id] || 0) + 1;
  save(LS.copies, copies);
  renderStats();
  if (btn) {
    const old = btn.textContent;
    btn.textContent = '✓ Copied!'; btn.classList.add('copied');
    setTimeout(() => { btn.textContent = old; btn.classList.remove('copied'); renderGrid(); }, 1400);
  } else renderGrid();
  toast('Copied — paste it into your AI chat 🚀');
}

/* ---------- detail sheet with fill-in variables ---------- */
function filledBody(p) {
  let out = p.body;
  $('sheetVars').querySelectorAll('input[data-var]').forEach(inp => {
    const v = inp.value.trim();
    if (v) out = out.split('[' + inp.dataset.var + ']').join(v);
  });
  return out;
}
function syncSheetFav() {
  const on = favs.has(sheetId);
  $('sheetFav').textContent = on ? '★ Favourited' : '☆ Favourite';
  $('sheetFav').setAttribute('aria-pressed', on);
}
function openSheet(id) {
  const p = byId(id); if (!p) return;
  sheetId = id;
  $('sheetCat').textContent = p.category + (p.custom ? ' · your prompt' : '');
  $('sheetCat').style.color = catColor(p.category);
  $('sheetTitle').textContent = p.title;
  $('sheetTags').innerHTML = (p.tags || []).map(t => `<span class="tag">#${esc(t)}</span>`).join('');
  const vars = varsOf(p.body);
  $('sheetVars').innerHTML = vars.length
    ? '<p class="field-label">Fill in the blanks</p>' + vars.map(v => `
        <label>${esc(v[0].toUpperCase() + v.slice(1))}
          <input type="text" data-var="${esc(v)}" placeholder="[${esc(v)}]" autocomplete="off">
        </label>`).join('')
    : '';
  const update = () => $('sheetPreview').textContent = filledBody(p);
  $('sheetVars').querySelectorAll('input').forEach(inp => inp.addEventListener('input', update));
  update(); syncSheetFav();
  $('sheetBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
  const first = $('sheetVars').querySelector('input');
  if (first && innerWidth > 640) first.focus();
}
function closeSheet() {
  $('sheetBackdrop').hidden = true;
  document.body.style.overflow = '';
  sheetId = null;
}
$('sheetClose').addEventListener('click', closeSheet);
$('sheetBackdrop').addEventListener('click', e => { if (e.target === e.currentTarget) closeSheet(); });
$('sheetCopy').addEventListener('click', () => copyPrompt(byId(sheetId), filledBody(byId(sheetId)), $('sheetCopy')));
$('sheetFav').addEventListener('click', () => toggleFav(sheetId));

/* ---------- add / edit / delete custom ---------- */
function fillCategorySelect() {
  $('fCategory').innerHTML = CATEGORIES.slice(1).map(c => `<option>${esc(c.name)}</option>`).join('');
}
function resetForm() {
  editingId = null;
  $('promptForm').reset();
  $('formTitle').textContent = 'Add your own prompt';
  $('formSubmit').textContent = 'Add to library';
  $('formCancel').hidden = true;
}
function startEdit(id) {
  const p = byId(id); if (!p) return;
  editingId = id;
  $('fTitle').value = p.title;
  $('fCategory').value = p.category;
  $('fTags').value = (p.tags || []).join(', ');
  $('fBody').value = p.body;
  $('formTitle').textContent = 'Edit your prompt';
  $('formSubmit').textContent = 'Save changes';
  $('formCancel').hidden = false;
  $('addCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('fTitle').focus();
}
function deleteCustom(id) {
  const p = byId(id);
  if (!confirm(`Delete "${p.title}" from your library?`)) return;
  custom = custom.filter(x => x.id !== id);
  favs.delete(id); delete copies[id];
  save(LS.custom, custom); save(LS.favs, [...favs]); save(LS.copies, copies);
  if (editingId === id) resetForm();
  renderChips(); renderStats(); renderGrid();
  toast('Prompt deleted');
}
$('formCancel').addEventListener('click', resetForm);
$('promptForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = {
    title: $('fTitle').value.trim(),
    category: $('fCategory').value,
    tags: $('fTags').value.split(',').map(t => t.trim().replace(/^#/, '')).filter(Boolean).slice(0, 5),
    body: $('fBody').value.trim(),
  };
  if (!data.title || !data.body) return;
  if (editingId) {
    const p = custom.find(x => x.id === editingId);
    Object.assign(p, data);
    toast('✓ Prompt updated');
  } else {
    custom.unshift({ id: 'c' + Date.now().toString(36), custom: true, createdAt: Date.now(), ...data });
    toast('✓ Added to your library');
  }
  save(LS.custom, custom);
  resetForm();
  activeCat = 'All'; favOnly = false; $('favToggle').setAttribute('aria-pressed', 'false');
  $('searchInput').value = ''; $('clearSearch').hidden = true;
  renderChips(); renderStats(); renderGrid();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- export / import ---------- */
$('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ app: 'prompt-library', version: 1, custom, favs: [...favs], copies }, null, 2)],
    { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'prompt-library-backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Backup downloaded ⬇');
});
$('importInput').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const incoming = Array.isArray(data.custom) ? data.custom.filter(p => p && p.title && p.body) : [];
    if (!incoming.length && !Array.isArray(data.favs)) throw new Error('empty');
    const known = new Set(custom.map(p => p.id));
    let added = 0;
    incoming.forEach(p => {
      if (!known.has(p.id)) {
        custom.unshift({ id: p.id || 'c' + Math.random().toString(36).slice(2), custom: true,
          title: String(p.title).slice(0, 70), category: CATEGORIES.some(c => c.name === p.category) ? p.category : 'Writing',
          tags: Array.isArray(p.tags) ? p.tags.slice(0, 5).map(String) : [],
          body: String(p.body).slice(0, 2000), createdAt: p.createdAt || Date.now() });
        added++;
      }
    });
    (data.favs || []).forEach(id => { if (byId(id)) favs.add(id); });
    save(LS.custom, custom); save(LS.favs, [...favs]);
    renderChips(); renderStats(); renderGrid();
    toast(`Imported ${added} prompt${added === 1 ? '' : 's'} ✓`);
  } catch { toast('That file does not look like a Prompt Library backup'); }
});

/* ---------- toolbar wiring ---------- */
$('searchInput').addEventListener('input', e => {
  $('clearSearch').hidden = !e.target.value;
  renderGrid();
});
$('clearSearch').addEventListener('click', () => {
  $('searchInput').value = ''; $('clearSearch').hidden = true;
  renderGrid(); $('searchInput').focus();
});
$('sortSelect').addEventListener('change', renderGrid);
$('favToggle').addEventListener('click', () => {
  favOnly = !favOnly;
  $('favToggle').setAttribute('aria-pressed', String(favOnly));
  renderGrid();
});
$('resetFilters').addEventListener('click', () => {
  $('searchInput').value = ''; $('clearSearch').hidden = true;
  activeCat = 'All'; favOnly = false;
  $('favToggle').setAttribute('aria-pressed', 'false');
  renderChips(); renderGrid();
});
$('randomBtn').addEventListener('click', () => {
  const list = allPrompts();
  openSheet(list[Math.floor(Math.random() * list.length)].id);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('sheetBackdrop').hidden) closeSheet();
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (e.key === '/' && !typing) { e.preventDefault(); $('searchInput').focus(); }
});

/* ---------- init ---------- */
fillCategorySelect();
renderChips();
renderStats();
renderGrid();
