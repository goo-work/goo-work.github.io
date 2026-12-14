{
const SITE = window.SITE || { name: '한판' };
// 바로 해 볼 수 있는 것(live)을 앞에 둔다. 같은 묶음 안에서는 목록 파일 순서 그대로
const GAMES = (window.GAMES || []).filter(g => g && g.id && g.title).map((g, i) => [g, i]).sort((a, b) => !!b[0].live - !!a[0].live || a[1] - b[1]).map(p => p[0]);
const main = document.getElementById('main');
const rail = document.getElementById('rail');
// 실행 플랫폼: 이름, 필요한 것, 열렸을 때 버튼, 준비 중 버튼, 아이콘(직접 그린 일반 도형)
const PLATFORMS = {
  roblox: { name: '로블록스', need: '로블록스 계정과 앱 필요', go: '로블록스에서 플레이', wait: '공개 준비 중', icon: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>' },
  web: { name: '웹사이트', need: '설치 없이 여기서 바로', go: '바로 플레이', wait: '공개 준비 중', icon: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c6 6 6 13 0 19c-6-6-6-13 0-19"/>' },
  pc: { name: '윈도우 PC', need: '내려받아 실행', go: '다운로드', wait: '다운로드 준비 중', icon: '<rect x="2" y="3.5" width="20" height="13" rx="1.5"/><path d="M12 16.5V21M7 21h10"/>' },
  steam: { name: '스팀', need: '스팀 계정과 앱 필요', go: '스팀에서 보기', wait: '공개 준비 중', icon: '<path d="M7 7h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.500 1.500L15 15H9l-1.500 1.500A3 3 0 0 1 2 15v-3a5 5 0 0 1 5-5zM8 9.500v4M6 11.500h4M16 11.500h.01"/>' },
  android: { name: '안드로이드', need: '앱 설치 필요', go: '앱 받기', wait: '공개 준비 중', icon: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18.500h2"/>' },
};
const plat = g => PLATFORMS[g.kind] || PLATFORMS.web;
const mark = p => `<svg class="mark" viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>`;
const external = g => /^https:/i.test(g.url || '');
const goWord = g => SITE.go?.[g.kind] || plat(g).go;
const need = g => g.kind === 'web' && (external(g) || !g.url) ? '설치 없이 브라우저에서' : plat(g).need;
const unit = SITE.unit || '게임';
const badge = g => `<span class="plat">${mark(plat(g))}${plat(g).name}</span>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// javascript: 같은 주소가 데이터에 잘못 들어가도 실행되지 않게 한다
const safe = u => (/^(https:\/\/|(?![a-z][a-z0-9+.-]*:|\/\/))/i.test(u || '') ? u || '' : '');
const day = d => { const [y, m, n] = d.split('-').map(Number); return `${y}년 ${m}월 ${n}일`; };
const find = id => GAMES.find(g => g.id === id);
let filter = 'all', query = '';
// 완성률은 본인 확인용: 내 PC(파일로 열기, localhost)나 주소 끝에 ?me 를 붙였을 때만 보인다
const ME = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]me(&|=|$)/.test(location.search);
// 완성률 공통 기준(합 100): 핵심 기능 40, 품질 20, 법무·보안 15, 실기기 시험 10, 출시 준비 10, 실제 공개 5
const PARTS = [['핵심 기능', 40], ['품질', 20], ['법무·보안', 15], ['실기기 시험', 10], ['출시 준비', 10], ['실제 공개', 5]];
const sum = a => a.reduce((n, v) => n + v, 0);
const done = g => !ME ? null : Array.isArray(g.parts) ? sum(g.parts) : Number.isFinite(g.done) ? Math.max(0, Math.min(100, g.done)) : null;
const parts = g => Array.isArray(g.parts) ? `<p class="parts">${PARTS.map(([n, m], i) => `<span>${n} <b>${g.parts[i] || 0}</b>/${m}</span>`).join('')}</p>` : '';
const bar = g => done(g) === null ? '' : `<div class="mine" title="내 확인용"><span style="width:${done(g)}%"></span><b>완성 ${done(g)}%</b></div>`;

function action(g) {
  const url = safe(g.url);
  if (!url) return `<span class="btn off">${esc(g.wait || plat(g).wait)}</span>`;
  if (g.kind === 'web' && !external(g)) return `<a class="btn" href="#/play/${esc(g.id)}">${goWord(g)}</a>`;
  if (g.kind !== 'pc') return `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${goWord(g)}</a>`;
  return `<a class="btn" href="${esc(url)}" rel="noopener">${goWord(g)}${g.size ? ` <small>${esc(g.size)}</small>` : ''}</a>`;
}
const art = g => `<picture><source media="(max-width:760px) and (orientation:portrait)" srcset="${esc(g.tall || g.wide)}"><img src="${esc(g.wide)}" alt=""></picture>`;
const state = g => `<span class="state${safe(g.url) ? ' live' : ''}">${esc(g.state)}</span>`;

function drawRail(cur, page) {
  rail.innerHTML = `<a class="up" href="../index.html" aria-label="메인 홈페이지로"><svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500L12 4l9 7.500M6 9.500V20h12V9.500"/></svg><span>메인으로</span></a><a class="brand" href="#/"${page === 'home' ? ' aria-current="page"' : ''}><img src="../shared/logo.svg" alt=""><b>${esc(SITE.name)}</b></a>
  <div class="list">${GAMES.map(g => `<a href="#/item/${esc(g.id)}" title="${esc(g.title)}, ${plat(g).name}"${g.id === cur ? ' aria-current="page"' : ''}>
    <i><img src="${esc(g.icon)}" alt="">${mark(plat(g))}</i><span><b>${esc(g.title)}</b><small>${plat(g).name}</small></span></a>`).join('')}</div>`;
}

function hero(g, home) {
  const h = home ? 'h2' : 'h1';
  return `<section class="hero${g.titleInArt ? ' baked' : ''}">${art(g)}<div class="copy">
    <${h}${g.titleInArt ? ' class="hide"' : ''}>${esc(g.title)}</${h}>
    <div class="on">${badge(g)}<span>${need(g)}</span></div>
    <p>${esc(g.pitch)}</p>
    <div class="acts">${action(g)}${home ? `<a class="btn ghost" href="#/item/${esc(g.id)}">자세히 보기</a>` : ''}${state(g)}</div>
  </div></section>`;
}

function cards() {
  const q = query.trim().toLowerCase();
  const list = GAMES.filter(g => (filter === 'all' || g.kind === filter) && (!q || `${g.title} ${g.genre} ${g.pitch}`.toLowerCase().includes(q)));
  const one = g => `<a class="card" href="#/item/${esc(g.id)}" style="--c:${esc(g.color)};--g:${esc(g.ground)}">
    <img src="${esc(g.card || g.wide)}" alt="" loading="lazy"><div>${badge(g)}<h3>${esc(g.title)}</h3><p>${esc(g.genre)}</p>${bar(g)}
    <footer><span>${need(g)}</span>${state(g)}</footer></div></a>`;
  if (!list.length) return '<p class="none">조건에 맞는 것이 없습니다.</p>';
  const now = list.filter(g => g.live), wip = list.filter(g => !g.live);
  if (!now.length || !wip.length) return list.map(one).join('');
  return `<h3 class="grp">${esc(SITE.labels?.live || '바로 해 보기')}</h3>${now.map(one).join('')}<h3 class="grp">만드는 중</h3>${wip.map(one).join('')}`;
}

function home() {
  const f = find(SITE.featured) || GAMES[0];
  if (!f) { main.innerHTML = '<section class="band"><h1>아직 올린 것이 없습니다.</h1></section>'; return; }
  const kinds = Object.keys(PLATFORMS).filter(k => GAMES.some(g => g.kind === k));
  const news = GAMES.flatMap(g => (g.updates || []).map(u => ({ g, d: u[0], t: u[1] }))).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6);
  main.innerHTML = `<h1 class="hide">${esc(SITE.name)}, ${esc(SITE.tagline)}</h1>${hero(f, true)}
  <section class="band"><div class="head"><h2>${esc(unit)} ${GAMES.length}개</h2>
    <div class="tools">${GAMES.length > 6 ? '<input id="q" type="search" placeholder="찾기" aria-label="찾기">' : ''}
    <div class="chips" role="group" aria-label="실행 플랫폼">${['all', ...kinds].map(k => `<button data-k="${k}" aria-pressed="${k === filter}">${PLATFORMS[k] ? mark(PLATFORMS[k]) + PLATFORMS[k].name : '전체'}</button>`).join('')}</div></div></div>
    <div class="grid" id="grid">${cards()}</div></section>
  <section class="band"><h2>작업 일지</h2><ul class="log">${news.map(n => `<li><time datetime="${esc(n.d)}">${esc(day(n.d))}</time><a href="#/item/${esc(n.g.id)}">${esc(n.g.title)}</a><span>${esc(n.t)}</span></li>`).join('')}</ul></section>`;
  const grid = document.getElementById('grid');
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    filter = b.dataset.k;
    main.querySelectorAll('[data-k]').forEach(o => o.setAttribute('aria-pressed', o === b));
    grid.innerHTML = cards();
  });
  const q = document.getElementById('q');
  if (q) { q.value = query; q.oninput = () => { query = q.value; grid.innerHTML = cards(); }; }
}

function detail(g) {
  const facts = [['실행 플랫폼', plat(g).name], [SITE.labels?.device || '플레이 기기', g.device === plat(g).name ? '' : g.device], [SITE.labels?.genre || '장르', g.genre], [SITE.labels?.players || '인원', g.players]].filter(f => f[1]);
  main.innerHTML = `${hero(g)}
  <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
  ${done(g) === null ? '' : `<section class="band me"><h2>내 확인용</h2>${bar(g)}${parts(g)}${g.left ? `<p>남은 것: ${esc(g.left)}</p>` : ''}<p class="hint">이 칸은 내 PC에서 열 때나 주소 끝에 ?me 를 붙일 때만 보입니다.</p></section>`}
  <section class="band two"><div class="about"><h2>${esc(SITE.about || '어떤 게임인가')}</h2>${(g.about || []).map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <ul class="feats">${(g.features || []).map(f => `<li><b>${esc(f[0])}</b>${esc(f[1])}</li>`).join('')}</ul></section>
  ${g.shots?.length ? `<section class="band"><h2>그림</h2><div class="shots">${g.shots.map(s => `<figure><button data-full="${esc(s[0])}" data-cap="${esc(s[1])}" aria-label="${esc(s[1])} 크게 보기"><img src="${esc(s[0])}" alt="" loading="lazy"></button><figcaption>${esc(s[1])}</figcaption></figure>`).join('')}</div></section>` : ''}
  <section class="band two">${g.controls?.length ? `<div><h2>조작</h2><dl class="keys">${g.controls.map(c => `<div><dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd></div>`).join('')}</dl></div>` : ''}
    ${g.updates?.length ? `<div><h2>작업 일지</h2><ul class="log own">${g.updates.map(u => `<li><time datetime="${esc(u[0])}">${esc(day(u[0]))}</time><span>${esc(u[1])}</span></li>`).join('')}</ul></div>` : ''}</section>
  ${g.note ? `<p class="band note">${esc(g.note)}</p>` : ''}${others(g)}`;
  main.querySelectorAll('[data-full]').forEach(b => b.onclick = () => zoom(b.dataset.full, b.dataset.cap));
}

// 상세 페이지 아래에서 다른 것으로 바로 넘어간다
function others(g) {
  const i = GAMES.indexOf(g), rest = [...GAMES.slice(i + 1), ...GAMES.slice(0, i)].slice(0, 3);
  return rest.length ? `<section class="band"><h2>다른 ${esc(unit)}</h2><div class="more">${rest.map(o => `<a href="#/item/${esc(o.id)}"><img src="${esc(o.icon)}" alt=""><span><b>${esc(o.title)}</b><small>${mark(plat(o))}${plat(o).name}</small></span></a>`).join('')}</div></section>` : '';
}

function zoom(src, cap) {
  const d = document.createElement('dialog');
  d.className = 'zoom';
  d.innerHTML = `<img src="${esc(src)}" alt="${esc(cap)}"><form method="dialog"><span>${esc(cap)}</span><button class="btn ghost">닫기</button></form>`;
  d.onclick = e => { if (e.target === d) d.close(); };
  d.onclose = () => d.remove();
  document.body.append(d);
  d.showModal();
}

function play(g) {
  main.innerHTML = `<div class="play"><header><a class="btn ghost" href="#/item/${esc(g.id)}">나가기</a><h1>${esc(g.title)}</h1>
    <button class="btn ghost" id="again">새로 시작</button><button class="btn ghost" id="full">전체 화면</button></header>
    <iframe src="${esc(safe(g.url))}" title="${esc(g.title)}" allow="fullscreen; autoplay; gamepad"></iframe></div>`;
  const f = main.querySelector('iframe');
  f.onload = () => f.focus();
  document.getElementById('again').onclick = () => { f.src = safe(g.url); };
  const full = document.getElementById('full');
  if (f.requestFullscreen) full.onclick = () => f.requestFullscreen().then(() => f.focus()).catch(() => {});
  else full.remove(); // 아이폰은 이 기능이 없다
}

function foot() {
  const c = SITE.contact, link = /@/.test(c) && !/^https:/.test(c) ? 'mailto:' + c : safe(c);
  main.insertAdjacentHTML('beforeend', `<footer class="foot"><b>${esc(SITE.name)}</b><span>${esc(SITE.tagline)}</span>${c ? `<a href="${esc(link)}">문의</a>` : ''}${GAMES.some(g => g.kind === 'roblox') ? '<small>Roblox는 Roblox Corporation의 상표이며, 이 사이트는 Roblox와 제휴 관계가 아닙니다.</small>' : ''}${SITE.legal ? `<small>${esc(SITE.legal)}</small>` : ''}</footer>`);
}

let first = true;
function route() {
  if (!first && location.hash === '#main') return;
  document.querySelectorAll('dialog').forEach(d => d.close());
  const [, page, id] = location.hash.split('/');
  const g = find(id), mode = page === 'play' && g?.kind === 'web' && safe(g.url) && !external(g) ? 'play' : page === 'item' && g ? 'game' : page ? 'lost' : 'home';
  const tone = g || find(SITE.featured) || GAMES[0] || {};
  document.body.style.setProperty('--c', tone.color || '#ffd9b0');
  document.body.style.setProperty('--g', tone.ground || '#1d1512');
  document.body.dataset.page = mode;
  document.title = g ? `${g.title} | ${SITE.name}` : SITE.name;
  drawRail(g?.id, mode);
  if (mode === 'home') home();
  else if (mode === 'game') detail(g);
  else if (mode === 'play') play(g);
  else main.innerHTML = '<section class="band"><h1>없는 페이지입니다</h1><p>주소가 바뀌었을 수 있습니다.</p><a class="btn" href="#/">첫 화면으로</a></section>';
  if (mode !== 'play') foot();
  scrollTo(0, history.state?.y || 0);
  if (!first && mode !== 'play') main.focus({ preventScroll: true });
  first = false;
  rail.querySelector('.list [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
if (SITE.look) document.documentElement.dataset.look = SITE.look;
addEventListener('hashchange', route);
// 뒤로 가면 보던 위치로 돌아간다
history.scrollRestoration = 'manual';
let timer;
addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(() => history.replaceState({ y: scrollY }, ''), 120); }, { passive: true });
addEventListener('click', e => { if (e.target.closest('a')) { clearTimeout(timer); history.replaceState({ y: scrollY }, ''); } }, true);
// 그림 파일이 없으면 깨진 표시 대신 바탕색만 남긴다
addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
if (window.GAMES) route();
else main.innerHTML = '<section class="band"><h1>목록을 읽지 못했습니다</h1><p>games.js 또는 apps.js에 쉼표나 따옴표가 빠졌는지 확인하세요.</p></section>';
}
