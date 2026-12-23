// Builds the page from content.js. You don't need to edit this file.
(function () {
  const S = window.SITE, $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const real = (v) => !!v && !/\[.*\]/.test(v);
  const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ballSrc = (n) => `images/balls/${n}.webp`;

  // ---------- hero: the one-sentence intro with live time ----------
  $('brand').textContent = S.name;
  $('meta-name').innerHTML = `<a href="#about">${esc(S.name)}</a>, ${esc(S.role)}`;
  $('status').textContent = S.status;
  const city = S.location.split(',')[0];
  function nowParts() {
    const d = new Date(), tz = S.timeZone;
    const time = d.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' });
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: 'numeric', hourCycle: 'h23', weekday: 'short' }).formatToParts(d).map((x) => [x.type, x.value]));
    const hour = (Number(p.hour) % 24) + Number(p.minute) / 60, day = (S.week || {})[p.weekday] || [];
    const row = day.find(([a, b]) => hour >= a && hour < b) || day[0] || [0, 24, 'building something'];
    return { time, doing: row[2] };
  }
  function tick() {
    const { time, doing } = nowParts();
    const yours = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    const pop = S.photo ? `<img class="pop" src="${esc(S.photo)}" alt="">` : '';
    let act = esc(doing);
    Object.entries(S.autoLinks || {}).forEach(([word, url]) => { act = act.replace(esc(word), `<a class="in" href="${esc(url)}" target="_blank" rel="noopener">${esc(word)}</a>`); });
    $('hello').innerHTML = `<b>Hi, I'm</b> <a class="u who" href="#about">${esc(S.firstName)}${pop}</a>, ${esc(S.whatIDo)}. It's <b class="t u">${esc(time)}<span class="tip">${esc(yours)} where you are</span></b> for me, so I'm probably <b>${act}</b>.`;
    $('foot-clock').textContent = `${time} my time`;
  }
  tick(); setInterval(tick, 20000);
  const links = [[`mailto:${S.email}`, S.email], [S.linkedin, 'LinkedIn'], [S.github, 'GitHub'], [S.tableau, 'Tableau Public'], [S.resumePdf, 'Resume']];
  $('hero-links').innerHTML = links.filter(([h]) => real(h)).map(([h, l]) => `<a href="${esc(h)}"${ext(h)}>${esc(l)}</a>`).join('');

  // giant moving words
  const words = ['Product strategy', 'Discovery', 'Prototyping', 'Market intelligence', 'SQL', 'Python', 'Pricing tests', 'Brand design', 'AI products'];
  const row = words.map((w) => `<span>${w}</span><span class="dot">&#9679;</span>`).join('');
  $('mega').innerHTML = row + row;

  // ---------- finished work: folders ----------
  const sheet = $('sheet'), sheetIn = $('sheet-in');
  const open = (html, cls = '') => { const on = $('onyx'); if (on && sheetIn.contains(on)) $('studio').appendChild(on); sheet.className = `sheet ${cls}`; sheetIn.innerHTML = html; if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; };
  sheet.addEventListener('click', (e) => { if (e.target === sheet || e.target.closest('.x') || e.target.closest('a[href^="#"]')) sheet.close(); });

  $('work-intro').innerHTML = `<b>${esc(S.intro)}</b><small>Open a folder to see the work inside.</small>`;
  const inFolder = (f) => S.work.filter((p) => p.category === f.name);
  $('folders').innerHTML = S.folders.map((f, i) => {
    const peek = (f.peek || inFolder(f).map((p) => p.image).filter((x) => real(x))).slice(0, 3);
    const n = f.goTo ? S.studio.volumes.reduce((a, v) => a + v.items.length, 0) : inFolder(f).length;
    const dark = parseInt(f.color.slice(1), 16) < 0x555555;
    return `<button class="folder up${dark ? ' dark' : ''}" style="--c:${esc(f.color)}" data-i="${i}" aria-label="Open folder ${esc(f.name)}">
      <span class="icon"><span class="back"></span><span class="peek">${peek.length ? peek.map((s) => `<img src="${esc(s)}" alt="" loading="lazy">`).join('') : inFolder(f).slice(0, 3).map((p) => `<span class="doc"><b>${esc(p.title.split(':')[0])}</b><i></i><i></i><i></i></span>`).join('')}</span><span class="front"></span></span>
      <span class="cap"><span class="name">${esc(f.short || f.name)}</span><span class="count">${n} ${n === 1 ? 'file' : 'files'}</span></span></button>`;
  }).join('');

const CAP = '<svg class="cap-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 1 9l11 5 9-4.1V16h2V9L12 4z" fill="currentColor"/><path d="M5.5 12.2V16c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3v-3.8L12 15.1l-6.5-2.9z" fill="currentColor"/></svg>';
  const grad = (p) => p.graduated ? `<span class="grad-cap" role="img" aria-label="Graduated from the idea bin" title="Graduated from the idea bin">\u{1F393}</span>` : '';
  function folderView(fi) {
    const f = S.folders[fi], all = inFolder(f), list = all.filter((p) => !p.license), lic = all.filter((p) => p.license);
    open(`<div class="sheet-pad"><div class="sheet-bar"><span class="crumb">Folder</span><button class="x">Close</button></div>
      <h3>${esc(f.name)}</h3>
      ${lic.length ? `<h4 class="sub-h">Licenses</h4><div class="lic-rows">${lic.map((p) => `<button class="lic" data-p="${S.work.indexOf(p)}" data-f="${fi}"><b>${esc(p.title)}</b><span>${esc(p.state)}${real(p.status) ? ` · ${esc(p.status)}` : ''}</span><span>${esc(p.issuer)}</span></button>`).join('')}</div><h4 class="sub-h">Certifications</h4>` : ''}${f.note ? `<p class="folder-note">${esc(f.note)}</p>` : ''}<div class="files">${list.map((p) => `<button class="file" data-p="${S.work.indexOf(p)}" data-f="${fi}">
        ${real(p.image) ? `<div class="thumb">${grad(p)}<img src="${esc(p.image)}" alt=""></div>` : `<div class="thumb type" style="--c:${esc(f.color)}">${esc(p.title.split(':')[0])}</div>`}
        <div class="meta"><b>${esc(p.title)}</b>${real(p.stat) ? `<strong class="stat">${esc(p.stat)}</strong>` : ''}${p.shows ? `<small class="shows">Shows: ${esc(p.shows)}</small>` : ''}<span>${esc(((p.problem || '').match(/^.*?[.?!](\s|$)/) || [p.problem || ''])[0].trim())}</span></div></button>`).join('')}</div></div>`);
  }
  function caseView(pi, fi) {
    const p = S.work[pi];
    const facts = (p.category === 'Certifications' ? [['Issued by', p.issuer], ['State', p.state], ['Status', p.status], [p.license ? 'Issued' : 'Earned', p.date], ['What it covers', p.problem]] : [['The question', p.problem], ['The opportunity', p.opportunity], ['Product vision', p.vision], ['What I did', p.did], ['How I validated it', p.validation], ['Result', p.result], ['What changed', p.update], ['My role', p.role], ['Coming next', p.next]]).filter(([, v]) => real(v))
      .map(([k, v]) => `<div class="fact"><h4>${k}</h4><p>${esc(v)}</p></div>`).join('');
    const gal = (p.gallery || []).length ? `<div class="gallery ${esc(p.galleryStyle || '')}">${p.gallery.map((g) => typeof g === 'string' ? `<img src="${esc(g)}" alt="${esc(p.title)}" loading="lazy">` : `<figure class="gfig"><img src="${esc(g.src)}" alt="${esc(g.caption || p.title)}" loading="lazy"><figcaption>${esc(g.caption || '')}</figcaption></figure>`).join('')}</div>` : '';
    const media = gal ? `<div class="case-media">${gal}</div>` : p.embed ? `<div class="case-media"><iframe src="${esc(p.embed)}?:showVizHome=no&:embed=true" loading="lazy" title="${esc(p.title)}"></iframe></div>`
      : real(p.image) ? `<div class="case-media"><img src="${esc(p.image)}" alt="${esc(p.title)}"></div>` : '';
    open(`<div class="sheet-pad"><div class="sheet-bar"><span class="crumb"><button data-back="${fi}">${esc(S.folders[fi].short || S.folders[fi].name)}</button> / ${esc(p.title)}</span><button class="x">Close</button></div>
      <h3>${esc(p.title)}${grad(p)}</h3>${real(p.stat) ? `<p class="stat-big">${esc(p.stat)}</p>` : ''}${p.shows ? `<p class="shows-line"><b>Skills shown</b> ${esc(p.shows)}</p>` : ''}<ul class="tags">${p.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${media}<div class="facts">${facts}</div>${real(p.link) ? `<a class="btn" href="${esc(p.link)}"${ext(p.link)}>${esc(p.linkLabel || 'View project')}</a>` : ''}${real(p.link2) ? ` <a class="btn btn-alt" href="${esc(p.link2)}" target="_blank" rel="noopener">${esc(p.link2Label || 'Read more')}</a>` : ''}</div>`);
  }
  $('folders').addEventListener('click', (e) => {
    const b = e.target.closest('.folder'); if (!b) return;
    const f = S.folders[b.dataset.i];
    if (f.goTo) onyxView(); else folderView(+b.dataset.i);
  });
  sheet.addEventListener('click', (e) => {
    const file = e.target.closest('.file, .lic'); if (file) return caseView(+file.dataset.p, +file.dataset.f);
    const back = e.target.closest('[data-back]'); if (back) folderView(+back.dataset.back);
  });

  // ---------- Studio Onyx ----------
  const st = S.studio;
  $('onyx').innerHTML = `
    <div class="onyx-head up"><img src="images/onyx/star-logo.png" alt="Studio Onyx star logo"><h2>Studio<b>Onyx</b></h2>
      <div class="motto">${esc(st.motto)}<br>${esc(st.since)}<br><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></div></div>
    <div class="onyx-stats up">${st.stats.map((s) => `<div><b>${esc(s.value)}</b>${esc(s.label)}</div>`).join('')}</div>
    ${st.volumes.map((v, vi) => `<div class="vol vol-${vi + 1}"><div class="vol-head up"><div><span class="v">Portfolio ${esc(v.vol.toLowerCase())}</span><span class="n">${esc(v.name)}.</span></div><p>${esc(v.line)}</p></div>
      <div class="entries">${v.items.map((it, k) => `<article class="entry up ${esc(it.size || 'tall')}">
        <div class="media"${it.bg ? ` style="background:${esc(it.bg)}"` : ''}>${it.video ? `<video src="${esc(it.video)}" poster="${esc(it.image)}" muted loop playsinline preload="none"></video>` : `<img src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy"${it.fit ? ` style="object-fit:${esc(it.fit)};object-position:center"` : ''}>`}</div>
        <p class="num">${String(k + 1).padStart(2, '0')}</p><span class="kind">${esc(it.kind)}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p>
        ${it.link ? `<a class="site" href="${esc(it.link)}" target="_blank" rel="noopener">Visit the website</a>` : ''}</article>`).join('')}</div></div>`).join('')}
    <div class="story up"><b>21K</b><div><h3>${esc(st.story.title)}</h3><p>${esc(st.story.text)}</p></div></div>`;
  // Studio Onyx lives in its own folder (opens as a sheet) to keep the page short
  const onyxNode = $('onyx');
  function onyxView() {
    open('<div class="sheet-pad onyx onyx-sheet"><div class="sheet-bar"><span class="crumb">Folder</span><button class="x">Close</button></div></div>', 'wide');
    sheetIn.firstChild.appendChild(onyxNode);
    onyxNode.querySelectorAll('.up').forEach((el) => el.classList.add('in'));
  }
  sheet.addEventListener('close', () => { if (onyxNode.parentNode !== $('studio')) { onyxNode.querySelectorAll('video').forEach((v) => v.pause()); $('studio').appendChild(onyxNode); } });
  document.querySelectorAll('a[href="#studio"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); onyxView(); }));
  const vio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !reduce) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .35 });
  document.querySelectorAll('.entry video').forEach((v) => vio.observe(v));

  // ---------- About + footer ----------
  $('about-text').textContent = S.about;
  if ($('about-note')) $('about-note').textContent = S.aboutNote || '';
  if (S.photo) $('portrait').src = S.photo; else $('portrait').remove();
  $('skills').innerHTML = Object.entries(S.skills).map(([g, l]) => `<div class="skill"><h3 class="label">${esc(g)}</h3><p>${l.map(esc).join(', ')}</p></div>`).join('');
  $('exp').innerHTML = S.experience.map((e) => `<li><span class="when">${esc(e.dates)}</span><div><strong>${esc(e.role)}</strong><span class="org">${esc(e.org)}</span>${(e.points || [e.point]).filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('')}</div></li>`).join('');
  const lk = (t, u) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  $('edu').innerHTML = S.education.map((e) => `<li><span class="when">${esc(e.dates)}</span><div><strong>${lk(e.degree, e.degreeLink)}</strong><span class="org">${lk(e.school, e.schoolLink)}</span>${e.note ? `<span class="edu-note">${esc(e.note)}</span>` : ''}</div></li>`).join('');
  $('email').href = `mailto:${S.email}`; $('email').textContent = S.email;
  $('foot-cols').innerHTML = `<div><span>Elsewhere</span>${[[S.linkedin, 'LinkedIn'], [S.github, 'GitHub'], [S.tableau, 'Tableau Public']].filter(([h]) => real(h)).map(([h, l]) => `<a href="${esc(h)}"${ext(h)}>${l}</a>`).join('')}</div>
<div><span>Resume</span><a href="${esc(S.resumePdf)}">Download PDF</a></div>${S.phone ? `<div><span>Call</span><a href="tel:+1${esc(S.phone.replace(/\D/g, ''))}">${esc(S.phone)}</a></div>` : ''}`;
  $('foot').textContent = `${S.name}, ${new Date().getFullYear()}`;

  // ---------- resume pop-up (name/logo and every Resume link) ----------
  const resumeView = () => open(`<div class="sheet-pad"><div class="sheet-bar"><span class="crumb">${esc(S.name)}, resume</span><span class="bar-btns"><a class="x dl" href="${esc(S.resumePdf)}" download>Download PDF</a><button class="x">Close</button></span></div>
    <div class="resume-pages">${(S.resumeImages || []).map((src, i) => `<img src="${esc(src)}" alt="${esc(S.name)} resume page ${i + 1}">`).join('')}</div></div>`, 'resume');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.classList.contains('brand') && e.target.closest('img')) { e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); history.replaceState(null, '', location.pathname + location.search); return; }
    if (a.classList.contains('brand') || a.getAttribute('href') === S.resumePdf && !a.classList.contains('dl')) { e.preventDefault(); resumeView(); }
  });
  // ---------- email: open mail app, and copy the address so it always works ----------
  const toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="mailto:"]'); if (!a) return;
    const addr = a.getAttribute('href').slice(7);
    (navigator.clipboard ? navigator.clipboard.writeText(addr) : Promise.reject()).then(() => { toast.textContent = `Copied ${addr}`; }, () => { toast.textContent = addr; })
      .finally(() => { toast.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove('on'), 2600); });
  });

  // ---------- menu: the section on screen is bold ----------
  const navLinks = [...document.querySelectorAll('.nav nav a')];
  navLinks.forEach((a) => a.setAttribute('data-t', a.textContent));
  const navSecs = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = () => {
    const mid = innerHeight * .35; let cur = null;
    navSecs.forEach((sec) => { const r = sec.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = sec; });
    navLinks.forEach((a) => { const on = cur && a.getAttribute('href') === `#${cur.id}`; a.classList.toggle('on', !!on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();

  // ---------- entrances ----------
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.up').forEach((el) => { const sib = [...el.parentNode.children].filter((x) => x.classList.contains('up')).indexOf(el); el.style.transitionDelay = `${Math.min(sib, 5) * 70}ms`; io.observe(el); });

  // ---------- crumpled paper physics (idea bin + footer pile) ----------
  function pit(stage, items, opts) {
    const binSvg = opts.bin;
    let binFront = null;
    if (binSvg) {
      // Silver wire-mesh wastebasket in two layers, so balls sit inside it:
      // the back layer (inner mesh, floor, back of the rim) is behind the balls,
      // the front layer (front mesh, base band, front of the rim) is in front of them.
      const body = 'M5 14 A124 10 0 0 0 253 14 L223 290 A94 7 0 0 1 35 290 Z';
      const defs = (p) => `<defs>
        <pattern id="${p}mesh" width="11" height="12" patternUnits="userSpaceOnUse"><path d="M0 0 L11 12 M11 0 L0 12" stroke="#fff" stroke-width="1.5" fill="none"/></pattern><pattern id="${p}meshB" width="11" height="12" patternUnits="userSpaceOnUse" patternTransform="translate(5 3)"><path d="M0 0 L11 12 M11 0 L0 12" stroke="#fff" stroke-width="1.1" fill="none"/></pattern>
        <mask id="${p}meshMask"><rect width="260" height="300" fill="url(#${p}mesh)"/></mask><mask id="${p}meshMaskB"><rect width="260" height="300" fill="url(#${p}meshB)"/></mask>
        <linearGradient id="${p}metal" x1="0" x2="1"><stop offset="0" stop-color="#55595e"/><stop offset=".2" stop-color="#a7adb3"/><stop offset=".36" stop-color="#dfe3e7"/><stop offset=".56" stop-color="#8d9399"/><stop offset=".8" stop-color="#bfc4c9"/><stop offset="1" stop-color="#585c61"/></linearGradient>
        <linearGradient id="${p}rimG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8fa"/><stop offset=".5" stop-color="#a9afb5"/><stop offset="1" stop-color="#7c8288"/></linearGradient>
        <radialGradient id="${p}floorG" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#9ea3a8" stop-opacity=".55"/><stop offset="1" stop-color="#6f747a" stop-opacity=".7"/></radialGradient>
        <clipPath id="${p}bodyClip"><path d="${body}"/></clipPath>
        <filter id="${p}soft" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>`;
      binSvg.innerHTML = `${defs('b')}
      <ellipse cx="129" cy="297" rx="104" ry="6" fill="#000" opacity=".22" filter="url(#bsoft)"/>
      <ellipse cx="129" cy="288" rx="92" ry="8" fill="url(#bfloorG)"/>
      <g clip-path="url(#bbodyClip)"><rect width="260" height="300" fill="#7d8389" mask="url(#bmeshMaskB)" opacity=".45"/></g>
      <path d="M5 13 A124 10 0 0 1 253 13" fill="none" stroke="url(#brimG)" stroke-width="8"/>
      <path d="M8.5 13 A120.5 7.4 0 0 1 249.5 13" fill="none" stroke="#5f6469" stroke-width=".8" opacity=".5"/>`;
      binFront = binSvg.cloneNode(false); binFront.removeAttribute('id'); binFront.classList.add('front');
      binFront.innerHTML = `${defs('f')}
      <g clip-path="url(#fbodyClip)"><rect width="260" height="300" fill="url(#fmetal)" mask="url(#fmeshMask)"/><rect width="260" height="300" fill="url(#fmetal)" opacity=".06"/></g>
      <path d="${body}" fill="none" stroke="#8a9096" stroke-width=".8" opacity=".6"/>
      <path d="M34 284 A95 8 0 0 0 224 284 L223 293 A94 8 0 0 1 35 293 Z" fill="url(#fmetal)"/>
      <path d="M35 293 A94 8 0 0 0 223 293" fill="none" stroke="#5f6469" stroke-width="1"/>
      <path d="M5 13 A124 10 0 0 0 253 13" fill="none" stroke="url(#frimG)" stroke-width="8"/>
      <path d="M5 11 A124 10 0 0 0 253 11" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
      binSvg.after(binFront);
    }
    const balls = items.map((it) => {
      const el = document.createElement('div');
      el.className = 'ball'; el.style.width = el.style.height = `${it.r * 2}px`;
      el.innerHTML = `<div class="spin" style="background-image:url('${esc(it.src)}')"></div>`;
      const tag = it.label ? Object.assign(document.createElement('span'), { className: 'tag', textContent: it.label }) : null;
      if (tag) { tag.setAttribute('aria-hidden', 'true'); stage.appendChild(tag); }
      if (it.open) { el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', it.label ? `Open idea: ${it.label}` : 'Crumpled scrap'); }
      stage.appendChild(el);
      return { ...it, el, spin: el.firstElementChild, tag, lift: 0, x: 0, y: -300, vx: 0, vy: 0, a: Math.random() * 6, w: 0, inside: false, held: false };
    });
    // ---- physics of a crumpled paper ball ----
    // A sheet of printer paper weighs about 5 g; loosely crumpled it is about 7 cm across, with a drag
    // coefficient near 0.7. That puts its terminal speed near 5.5 m/s, so drag is strong: throws arc short
    // and slow down fast. It barely bounces (restitution about 0.25), and its uneven shape grabs the floor,
    // so it rolls a little and stops. Units: the bin is about 30 cm tall, which sets pixels per metre.
    const PH = { g: 9.81, vt: 5.5, e: 0.25, eBall: 0.2, eRim: 0.35, eWall: 0.2, slide: 0.55, roll: 2.2, binM: 0.3 };
    let W, H, G = null, PX = 1000;
    // when most of the ideas end up in the bin, a note appears beside it
    const notes = (opts.notes || []).slice().sort((a, b) => b.at - a.at);
    const fullNote = binSvg && notes.length ? Object.assign(document.createElement('p'), { className: 'bin-full' }) : null;
    if (fullNote) { fullNote.setAttribute('aria-live', 'polite'); stage.appendChild(fullNote); }
    if (document.fonts) document.fonts.ready.then(() => balls.forEach((b) => { b.tw = 0; }));   // label widths change once the handwriting font loads
    const measure = () => {
      const s = stage.getBoundingClientRect(); W = s.width; H = s.height;
      if (binSvg) { const b = binSvg.getBoundingClientRect(), k = b.width / 260; G = { cx: b.left - s.left + 130 * k, rim: b.top - s.top + 12 * k, floorIn: b.top - s.top + 290 * k, topHalf: 121 * k, botHalf: 93 * k, h: 278 * k }; PX = G.h / PH.binM; }
      else PX = H / 0.6;
    };
    const floor = () => H - (opts.floorPad || 24);
    const halfAt = (y) => G.botHalf + (G.topHalf - G.botHalf) * Math.min(1, Math.max(0, (G.floorIn - y) / G.h));
    function place() {
      balls.forEach((b, i) => {
        if (G && b.inBin) { b.x = G.cx + (Math.random() - .5) * G.topHalf * 1.1; b.inside = true; }
        else b.x = b.at != null ? W * b.at : b.r + Math.random() * (W - 2 * b.r);
        b.y = -b.r - i * (opts.gap || 55) - Math.random() * 30; b.vx = (Math.random() - .5) * 60; b.vy = 0; b.w = (Math.random() - .5) * 4;
      });
    }
    // keeps a ball out of the can's walls; inside balls stay in, outside balls stay out (exit is over the rim only)
    function walls(b, hit) {
      if (!G || b.y + b.r * .2 < G.rim) return;
      const hw = halfAt(b.y), dx = b.x - G.cx;
      if (b.inside && Math.abs(dx) > hw - b.r * .8) { b.x = G.cx + Math.sign(dx) * (hw - b.r * .8); if (hit && Math.sign(b.vx) === Math.sign(dx)) b.vx = -b.vx * PH.eWall; }
      if (!b.inside && Math.abs(dx) < hw + b.r * .85) { b.x = G.cx + Math.sign(dx || 1) * (hw + b.r * .85); if (hit && Math.sign(b.vx) !== Math.sign(dx || 1)) b.vx = -b.vx * PH.eWall; }
    }
    let running = false, last = 0;
    function sub(dt) {
      const g = PH.g * PX, k = PH.g / (PH.vt * PH.vt) / PX;   // quadratic air drag: a = -k |v| v
      for (const b of balls) {
        if (b.held || b.sleep) continue;
        const sp = Math.hypot(b.vx, b.vy);
        b.vx -= k * sp * b.vx * dt; b.vy += (g - k * sp * b.vy) * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.w *= Math.exp(-0.8 * dt);                                    // tumbling slows a little in the air
        if (Math.hypot(b.vx, b.vy) < 60) b.w *= Math.exp(-10 * dt);       // resting paper does not keep spinning
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * PH.eWall; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * PH.eWall; }
        const onBinFloor = G && b.inside && Math.abs(b.x - G.cx) < halfAt(b.y);
        const ground = (onBinFloor ? G.floorIn : floor()) - b.r * .92;
        if (b.y > ground) {
          b.y = ground;
          if (b.vy > 0) { b.vy = b.vy > 120 ? -b.vy * PH.e : 0; b.vx *= b.vy ? PH.slide : 1; }
          // touching the floor: it rolls, and the rough shape brakes it quickly
          const dec = PH.roll * PX * dt;
          b.vx = Math.abs(b.vx) <= dec ? 0 : b.vx - Math.sign(b.vx) * dec;
          b.w += (b.vx / b.r - b.w) * Math.min(1, 18 * dt);
        }
        if (G) {
          if (b.y + b.r * .2 < G.rim) b.inside = Math.abs(b.x - G.cx) < G.topHalf;
          walls(b, true);
          // the rolled rim: a hard edge at each side of the opening
          for (const sx of [-1, 1]) {
            const dx = b.x - (G.cx + sx * G.topHalf), dy = b.y - G.rim, d = Math.hypot(dx, dy), rr = b.r * .85;
            if (d < rr && d > 0) {
              const nx = dx / d, ny = dy / d; b.x += nx * (rr - d); b.y += ny * (rr - d);
              const vn = b.vx * nx + b.vy * ny;
              if (vn < 0) { b.vx -= (1 + PH.eRim) * vn * nx; b.vy -= (1 + PH.eRim) * vn * ny; b.w += vn * .01 * sx; }
            }
          }
        }
      }
      for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], b = balls[j];
        if (G && a.inside !== b.inside && Math.max(a.y, b.y) > G.rim) continue;   // the wall is between them
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = (a.r + b.r) * .82;
        if (d < m && d > 0) {
          if (a.sleep && b.sleep) continue;
          if (m - d > 1.5) { a.sleep = b.sleep = false; }
          const nx = dx / d, ny = dy / d, o = (m - d) / (a.held || b.held ? 1 : 2);
          if (!a.held) { a.x -= nx * o; a.y -= ny * o; } if (!b.held) { b.x += nx * o; b.y += ny * o; }
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          a.w *= .9; b.w *= .9;
          if (rv < 0) { const imp = -(1 + PH.eBall) * rv / 2; if (!a.held) { a.vx -= imp * nx; a.vy -= imp * ny; } if (!b.held) { b.vx += imp * nx; b.vy += imp * ny; } }
        }
      }
    }
    // labels: each one sits above its ball, and steps up (and tilts) if it would cover another label
    // returns true while a label is still sliding into place, so the loop keeps running until it lands
    function labels() {
      const placed = []; let busy = false;
      [...balls].sort((p, q) => p.y - q.y).forEach((b, i) => {
        if (!b.tag) return;
        const inBin = G && b.inside && b.y > G.rim;
        if (!b.tw) { b.tw = b.tag.offsetWidth; b.th = b.tag.offsetHeight; }
        let lift = 0;
        const box = (l) => { const x0 = Math.min(Math.max(b.x - b.tw / 2, 4), W - b.tw - 4), y1 = b.y - b.r - 4 - l; return [x0, y1 - b.th, x0 + b.tw, y1]; };
        for (let t = 0; t < 8; t++) {
          const r = box(lift);
          if (!placed.some((q) => r[0] < q[2] + 6 && r[2] > q[0] - 6 && r[1] < q[3] + 4 && r[3] > q[1] - 4)) break;
          lift += b.th * .8;
        }
        const r = box(lift); placed.push(r);
        b.lift += (lift - b.lift) * .25; if (Math.abs(lift - b.lift) > .5) busy = true; else b.lift = lift;
        const shift = r[0] - (b.x - b.tw / 2);
        b.tag.style.transform = `translate(${(b.x + shift).toFixed(1)}px, ${(b.y - b.r - 4 - b.lift).toFixed(1)}px) translate(-50%, -100%) rotate(${lift ? (i % 2 ? 3 : -5) : -3}deg)`;
        b.tag.style.opacity = inBin && lift > b.th * 3 ? .75 : 1;
      });
      return busy;
    }
    function step(t) {
      let dt = Math.min(.05, (t - last) / 1000 || .016); last = t; let moving = false;
      const n = Math.ceil(dt / (1 / 240)); for (let i = 0; i < n; i++) sub(dt / n);
      for (const b of balls) {
        b.a += b.w * dt;
        const deep = G && b.inside && b.y > G.rim - b.r * .6;
        b.el.style.zIndex = deep && !b.held ? 2 : 4;
        b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px)`;
        b.spin.style.transform = `rotate(${b.a.toFixed(3)}rad)`;
        // a ball that has stopped going anywhere goes to sleep: no more jitter or spin until something hits it
        const mv = Math.hypot(b.x - (b.px ?? 1e9), b.y - (b.py ?? 1e9));
        b.still = !b.held && mv < .4 ? (b.still || 0) + 1 : 0;
        if (b.still > 24 && !b.sleep) { b.sleep = true; b.vx = b.vy = b.w = 0; }
        if (Math.abs(b.w) < .02) b.w = 0;
        if (!b.sleep && (b.held || mv > .15 || b.w)) moving = true;
        b.px = b.x; b.py = b.y;
      }
      if (labels()) moving = true;
      if (fullNote) {
        const n = balls.filter((b) => b.inside && b.y > G.rim && !b.held).length, note = notes.find((x) => n >= Math.min(x.at, balls.length));
        if (note && fullNote.textContent !== note.text) fullNote.textContent = note.text;
        fullNote.classList.toggle('on', !!note);
      }
      if (moving) requestAnimationFrame(step); else running = false;
    }
    const wake = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); } };
    let drag = null;
    stage.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.ball, .tag'); if (!el) return;
      const b = balls.find((x) => x.el === el || x.tag === el); if (!b) return; const s = stage.getBoundingClientRect();
      drag = { b, ox: e.clientX - s.left - b.x, oy: e.clientY - s.top - b.y, sx: e.clientX, sy: e.clientY, t: performance.now(), hist: [] };
      balls.forEach((x) => { x.sleep = false; x.still = 0; }); b.held = true; b.vx = b.vy = 0; try { b.el.setPointerCapture(e.pointerId); } catch {} wake();
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return; const s = stage.getBoundingClientRect(), b = drag.b, now = performance.now();
      b.x = Math.max(b.r, Math.min(W - b.r, e.clientX - s.left - drag.ox)); b.y = Math.min(floor() - b.r * .92, e.clientY - s.top - drag.oy);
      if (G) {
        if (b.inside) b.y = Math.min(b.y, G.floorIn - b.r * .92);
        if (b.y + b.r * .2 < G.rim) b.inside = Math.abs(b.x - G.cx) < G.topHalf;   // over the rim it can go in or out
        walls(b, false);                                                         // below the rim the walls hold it
      }
      drag.hist.push([now, b.x, b.y]); drag.hist = drag.hist.filter(([t]) => now - t < 80);
    });
    const release = (e) => {
      if (!drag) return; const b = drag.b, h = drag.hist, f = h[0], l = h[h.length - 1];
      if (f && l && l[0] > f[0]) { const k = 1000 / (l[0] - f[0]), cap = PH.vt * PX * 1.3; b.vx = (l[1] - f[1]) * k; b.vy = (l[2] - f[2]) * k; const sp = Math.hypot(b.vx, b.vy); if (sp > cap) { b.vx *= cap / sp; b.vy *= cap / sp; } b.w = b.vx / b.r * .6 + (Math.random() - .5) * 3; }
      b.held = false;
      if (e.type === 'pointerup' && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6 && performance.now() - drag.t < 350 && b.open) b.open();
      drag = null; wake();
    };
    stage.addEventListener('pointerup', release); stage.addEventListener('pointercancel', release);
    stage.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { const b = balls.find((x) => x.el === e.target); if (b && b.open) { e.preventDefault(); b.open(); } } });
    measure(); place();
    if (reduce) balls.forEach((b) => { b.y = (G && b.inside ? G.floorIn : floor()) - b.r; });
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); measure(); wake(); } }, { threshold: .25 }).observe(stage);
    addEventListener('resize', () => { measure(); balls.forEach((x) => { x.sleep = false; x.still = 0; }); wake(); });
    stage.pitWake = wake;
  }


  // ---------- idea notes ----------
  // The ball opens into a clean notebook page (images from career/paper-sim/build.py: only the title is in the image).
  // Everything else is live handwriting laid on the ruled lines, so it stays sharp and big enough to read on a phone.
  // ~~word~~ = crossed out, __word__ = pencil underline.
  const ink = (t) => esc(t).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/__(.+?)__/g, '<u>$1</u>');
  const STAGES = ['idea', 'sketch', 'prototype', 'done'];
  const noteFront = (d, turn) => `
    <p class="np-hook">${ink(d.hook || d.note || '')}</p>
    ${(d.notes || []).length ? `<ul class="np-list">${d.notes.map((x) => `<li>${ink(x)}</li>`).join('')}</ul>` : ''}
    ${d.first ? `<p class="np-first"><u>first test</u>: ${ink(d.first)}</p>` : ''}
    ${real(d.link) ? `<a class="np-link" href="${esc(d.link)}"${ext(d.link)}>${esc(d.linkLabel || 'Take a look')} &rarr;</a>` : ''}
    <div class="np-foot"><p class="np-stage" aria-label="Stage: ${esc(d.stage || 'idea')}">${STAGES.map((x) => `<span${x === (d.stage || 'idea') ? ' class="on"' : ''}>${x}</span>`).join('<i aria-hidden="true">&middot;</i>')}</p>${turn || ''}</div>`;
  const hasBack = (d) => d.more || d.aside || d.fine || real(d.doodle);
  const noteBack = (d, turn) => `
    ${d.aside ? `<p class="np-aside">${ink(d.aside)}</p>` : ''}
    ${d.more ? `<p class="np-more">${ink(d.more)}</p>` : ''}
    ${real(d.doodle) ? `<img class="np-doodle" src="${esc(d.doodle)}" alt="Jessica's sketch for ${esc(d.title)}">` : ''}
    ${d.fine ? `<p class="np-fine np-fine-gap">${esc(d.fine)}</p>` : ''}
    <div class="np-foot np-foot-end">${turn || ''}</div>`;
  // fallback when an idea has no paper images yet: a plain note in the sheet
  const openNote = (d) => open(`<div class="np-paper"><button class="x np-x" aria-label="Close">&times; close</button>
      <h3 class="np-title">${esc(d.title)}</h3><div class="np-text">${noteFront(d)}${hasBack(d) ? noteBack(d) : ''}</div></div>`, 'note fromball');
  // ---------- paper unfolding: the ball opens into its own page, which stays as the note ----------
  const UF = Object.assign({ count: 16, ext: '.webp', ms: 1000, back: 480, fw: 480, fh: 680, rows: 17, top: 0.9 }, S.unfold || {});
  const ufCache = {};
  const ufLoad = (cfg) => {
    if (!cfg || ufCache[cfg.path]) return ufCache[cfg && cfg.path];
    const fr = Array.from({ length: cfg.count || UF.count }, (_, i) => { const im = new Image(); im.decoding = 'async'; im.src = `${cfg.path}${String(i).padStart(2, '0')}${UF.ext}`; return im; });
    const page = new Image(); page.decoding = 'async'; page.src = cfg.path.replace(/f$/, 'page') + UF.ext;
    return (ufCache[cfg.path] = { fr, page });
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); S.ideas.forEach((d, i) => setTimeout(() => ufLoad(d.unfold), i * 300)); } }).observe($('bin-stage'));
  const frameBox = () => {
    let h = Math.min(innerHeight - 24, 980), w = h * UF.fw / UF.fh;
    if (w > innerWidth - 12) { w = innerWidth - 12; h = w * UF.fh / UF.fw; }
    return { w, h, x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 };
  };
  function openIdea(d, ball, angle) {
    const cfg = d.unfold, spin = ball && ball.querySelector('.spin');
    if (!cfg || !spin) return openNote(d);
    const { fr, page } = ufLoad(cfg), n = fr.length, f = frameBox(), back = hasBack(d);
    const layer = document.createElement('div'); layer.className = 'np-layer';
    const style = () => { const b = frameBox(), g = b.h * 0.92 / UF.rows; return `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;--g:${g.toFixed(2)}px;--top:${UF.top}`; };
    layer.innerHTML = `<div class="np-dim"></div>
      <div class="np-live" role="dialog" aria-modal="true" aria-label="Idea: ${esc(d.title)}" style="${style()}">
        <div class="np-face np-front">
          <img class="unfold" alt="" src="${fr[0].src}">
          <div class="np-hot">
            <button class="np-close" aria-label="Close note">&times; close</button>
            <h3 class="sr">${esc(d.title)}</h3>
            <div class="np-text" style="--line:${cfg.line || 2}">${noteFront(d, back ? '<button class="np-turn">turn over &#8631;</button>' : '')}</div>
          </div>
        </div>
        ${back ? `<div class="np-face np-back" inert>
          <img class="unfold" alt="" src="${cfg.path.replace(/f$/, 'back') + UF.ext}">
          <div class="np-hot">
            <button class="np-close" aria-label="Close note">&times; close</button>
            <h3 class="sr">${esc(d.title)}, back of the note</h3>
            <div class="np-text np-text-back" style="--line:1">${noteBack(d, '<button class="np-turn">&#8630; turn back</button>')}</div>
          </div>
        </div>` : ''}
      </div>`;
    document.body.appendChild(layer);
    const live = layer.querySelector('.np-live'), img = live.querySelector('.np-front .unfold');
    // start exactly where the ball sits: same size, same spot, same turn
    const r = spin.getBoundingClientRect(), k = spin.offsetWidth / (f.w * (cfg.fit || 0.9));
    const from = `translate(${r.left + r.width / 2 - (f.x + f.w / 2)}px, ${r.top + r.height / 2 - (f.y + f.h / 2)}px) rotate(${angle || 0}rad) scale(${k})`;
    ball.style.visibility = 'hidden';
    const play = (dir, ms, done) => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.max(0, Math.min(1, (now - t0) / ms)), e = dir > 0 ? 1 - Math.pow(1 - p, 1.4) : Math.pow(p, 1.2);
        const i = dir > 0 ? Math.min(n - 1, Math.floor(e * n)) : Math.max(0, n - 1 - Math.floor(e * n));
        const im = fr[i]; if (im.complete && im.naturalWidth && img.src !== im.src) img.src = im.src;
        if (p < 1) requestAnimationFrame(tick); else done();
      };
      requestAnimationFrame(tick);
    };
    const anim = !reduce && Element.prototype.animate;
    const face = () => live.querySelector(live.classList.contains('flip') ? '.np-back' : '.np-front');
    const finish = () => { if (page.complete && page.naturalWidth) img.src = page.src; else page.onload = () => { img.src = page.src; }; layer.classList.add('ready'); face().querySelector('.np-close').focus({ preventScroll: true }); };
    if (anim) {
      img.animate([{ transform: from }, { transform: 'none', offset: .45 }, { transform: 'none' }], { duration: UF.ms, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
      play(1, UF.ms, finish);
    } else { img.src = fr[n - 1].src; finish(); }
    const flip = (on) => {
      live.classList.toggle('flip', on);
      live.querySelector('.np-front').inert = on; const bk = live.querySelector('.np-back'); if (bk) bk.inert = !on;
      setTimeout(() => face().querySelector('.np-turn').focus({ preventScroll: true }), reduce ? 0 : 320);
    };
    let closing = false;
    const close = () => {
      if (closing) return; closing = true;
      if (live.classList.contains('flip')) { live.classList.add('nofx'); flip(false); }
      layer.classList.remove('ready'); layer.classList.add('closing');
      const end = () => { layer.remove(); ball.style.visibility = ''; ball.focus({ preventScroll: true }); removeEventListener('keydown', key); removeEventListener('resize', fit); };
      if (!anim) return end();
      img.src = fr[n - 1].src;
      img.animate([{ transform: 'none' }, { transform: 'none', offset: .5 }, { transform: from }], { duration: UF.back, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' });
      play(-1, UF.back, end);
    };
    // keep keyboard focus inside the note
    const key = (e) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      const els = [...face().querySelectorAll('button, a[href]')]; if (!els.length) return;
      const i = els.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); els[els.length - 1].focus(); }
      else if (!e.shiftKey && (i === els.length - 1 || i < 0)) { e.preventDefault(); els[0].focus(); }
    };
    const fit = () => { if (!closing) live.setAttribute('style', style()); };
    addEventListener('keydown', key); addEventListener('resize', fit);
    layer.querySelectorAll('.np-close').forEach((b) => b.addEventListener('click', close));
    layer.querySelectorAll('.np-turn').forEach((b) => b.addEventListener('click', () => flip(!live.classList.contains('flip'))));
    const t0 = performance.now();
    layer.querySelector('.np-dim').addEventListener('click', () => { if (performance.now() - t0 > 600) close(); });
  }

  const spots = [.09, .27, .73, .91, .44, .57];
  // Phones get a zoomed-out bin: smaller balls (the can shrinks in CSS, and the physics scale with it).
  const binScale = ($('bin-stage')?.offsetWidth || 1000) < 640 ? 0.78 : 1;
  const binItems = [
    ...S.ideas.map((d, i) => ({ src: d.ball || ballSrc(S.scraps[i]), r: (S.ideas.length > 4 ? 64 : 70) * binScale * (binScale < 1 ? .86 : 1), label: d.label || d.title, at: spots[i % spots.length], open() { openIdea(d, this.el, this.a); } })),
    ...S.scraps.slice(0, 9).map((n, i) => ({ src: ballSrc(n), r: (34 + (i % 3) * 5) * binScale, inBin: i < 7, at: i >= 7 ? [.42, .6][i - 7] : null }))
  ];
  pit($('bin-stage'), binItems, { bin: $('bin'), notes: S.binNotes || [] });
})();

// ---------- "Ask about me" chat (talks to /api/ask-me once the site is on Vercel) ----------
(function () {
  const S = window.SITE;
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const starters = S.chatStarters || ['What is Jessica looking for?', 'What tools does Jessica use most?', 'What is Studio Onyx?'];
  const N = S.firstName;
  // Suggested questions: a fresh set after every answer, never one already asked.
  const pool = [...new Set([...starters,
    `How does ${N} use AI?`, `What is ${N} building right now?`, `Is ${N} open to relocating?`, `Where is ${N} studying?`,
    `How do I contact ${N}?`, `What kind of problems does ${N} like to solve?`,
    ...(S.work || []).filter((w) => w.category !== 'Certifications').map((w) => `What did ${N} do on ${w.title.split(":")[0]}?`),
    ...(S.experience || []).map((e) => `What did ${N} do at ${e.org}?`)])];
  const asked = new Set();
  const suggest = () => {
    const left = pool.filter((q) => !asked.has(q.toLowerCase()));
    for (let i = left.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [left[i], left[j]] = [left[j], left[i]]; }
    return left.slice(0, 3);
  };
  const showSuggestions = (first) => {
    log.querySelector('.starters')?.remove();
    const qs = first ? starters : suggest();
    if (!qs.length) return;
    const d = document.createElement('div'); d.className = 'starters';
    d.innerHTML = `${first ? '' : '<span class="starters-label">You could also ask</span>'}${qs.map((q) => `<button>${esc(q)}</button>`).join('')}`;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  };
  const box = document.createElement('div');
  box.className = 'chat';
  box.innerHTML = `
    <button class="chat-open" aria-expanded="false">Ask about ${esc(S.firstName)}</button>
    <div class="chat-panel" hidden>
      <div class="chat-head"><div><strong>Ask about ${esc(S.firstName)}</strong><span>Answers come from ${esc(S.firstName)}'s resume and projects.</span></div><button class="chat-x" aria-label="Close">Close</button></div>
      <div class="chat-log" aria-live="polite"></div>
      <form class="chat-form"><input maxlength="500" placeholder="Ask a question" aria-label="Your question"><button>Send</button></form>
    </div>`;
  document.body.appendChild(box);
  const panel = box.querySelector('.chat-panel'), log = box.querySelector('.chat-log'), form = box.querySelector('form'), input = form.querySelector('input');
  const history = [];
  const SK = 'askJessica';
  const save = () => { try { sessionStorage.setItem(SK, JSON.stringify({ open: !panel.hidden, history })); } catch {} };
  const toggle = (open) => { panel.hidden = !open; box.querySelector('.chat-open').setAttribute('aria-expanded', open); if (open) input.focus(); save(); };
  box.querySelector('.chat-open').onclick = () => toggle(panel.hidden);
  box.querySelector('.chat-x').onclick = () => toggle(false);
  document.querySelectorAll('[data-ask]').forEach((b) => { b.onclick = () => toggle(true); });
  const add = (who, text) => { const d = document.createElement('div'); d.className = `msg ${who}`; d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
  // Backup answers from the site's own content, used when the AI service can't be reached
  // (for example in a preview that isn't on Vercel yet). Same facts, simpler wording.
  const facts = (() => {
    const F = [], f = (keys, text) => F.push({ keys: new Set(keys.toLowerCase().match(/[a-z0-9&+.]+/g) || []), text });
    f('looking for job role roles work hire hiring open available start when relocate relocating move location based remote full-time',
      `${S.firstName} is ${S.whatIDo}, currently ${/^[aeiou]|^MS/i.test(S.role) ? 'an' : 'a'} ${S.role}. ${S.status}.`);
    f('contact email reach talk interview resume', `You can email ${S.firstName} at ${S.email}. The resume is linked at the top of the page.`);
    f('who about background yourself summary tell', S.about);
    Object.entries(S.skills || {}).forEach(([g, l]) => f(`skills tools tool use stack ${g} ${l.join(' ')}`, `${g}: ${l.join(', ')}.`));
    (S.work || []).forEach((w) => f(`project work ${w.title} ${w.category || ''} ${(w.tools || []).join(' ')} ${w.shows || ''}`,
      `${w.title}: ${w.role ? w.role + ' ' : ''}${w.stat ? 'Result: ' + w.stat + '.' : ''}`));
    (S.experience || []).forEach((e) => f(`experience job worked ${e.role} ${e.org}`, `${e.role}, ${e.org} (${e.dates}). ${(e.points || [e.point || '']).join(' ')}`));
    (S.education || []).forEach((e) => f(`education degree school study studying ${e.degree} ${e.school}`, `${e.degree}, ${e.school} (${e.dates}).`));
    (S.ideas || []).forEach((d) => f(`idea ideas building working on next ${d.title} ${(d.tools || []).join(' ')}`, `${d.title} (an idea, ${(d.status || '').toLowerCase()}): ${d.hook || d.note || ''} ${(d.notes || []).join('. ')}. ${d.fine || ''}`));
    if (S.studio) f('studio onyx design brand creative clients agency', `Studio Onyx is ${S.firstName}'s design studio: brands, websites, campaigns and events for real clients. Open the Studio Onyx folder to see the work.`);
    return F;
  })();
  const hit = (keys, w) => keys.has(w) || (w.length > 5 && [...keys].some((k) => k.length > 5 && (k.startsWith(w.slice(0, -2)) || w.startsWith(k.slice(0, -2)))));
  const localAnswer = (q) => {
    const words = q.toLowerCase().match(/[a-z0-9&+.]+/g) || [];
    const stop = new Set(['what', 'is', 'the', 'a', 'an', 'does', 'do', 'did', 'jessica', 'her', 'she', 'they', 'their', 'of', 'in', 'on', 'for', 'to', 'and', 'how', 'with', 'about', 'me', 'can', 'you', 'has', 'have', 'most', 'are', 'was', 'where', 'does', 'did', 'know', 'now']);
    const scored = facts.map((x) => ({ x, s: words.filter((w) => w.length > 1 && !stop.has(w) && hit(x.keys, w)).length })).filter((r) => r.s).sort((a, b) => b.s - a.s);
    if (!scored.length) return `I don't have that one. ${S.firstName} would be happy to answer: ${S.email}.`;
    const t = scored[0].x.text;
    if (t.length <= 260) return t;
    const cut = t.slice(0, 260), dot = cut.lastIndexOf('. ');
    return dot > 80 ? cut.slice(0, dot + 1) : cut.slice(0, cut.lastIndexOf(', ')) + ', and more.';
  };
  let kb = null;
  async function claudeAnswer(q, wait) {
    try {
      if (!window.claude || !window.claude.use) return '';
      const sample = await Promise.race([window.claude.use('sample'), new Promise((r) => setTimeout(() => r(null), 8000))]);
      if (!sample) return '';
      if (kb === null) kb = await fetch('knowledge.md').then((r) => (r.ok ? r.text() : '')).catch(() => '');
      const sys = `You answer recruiters' questions about ${S.firstName} on her portfolio site. Use only the facts below. Infer sensibly from them (for example, if asked whether she knows a tool listed in her skills, say yes and where she used it). Use her name, not pronouns. Never say she is or was an analyst; she is an MSBA student and graduate assistant preparing for analyst roles. Never give a phone number. Plain and friendly. Keep it short: 1 or 2 sentences, under 45 words, the key point only; no em dashes, no emojis, no markdown. If the facts don't cover it, say so and give her email ${S.email}.\n\nFACTS:\n${kb}\n\nSITE STATUS: ${S.status}`;
      const msgs = [{ role: 'user', content: sys + '\n\nFirst question follows.' }, { role: 'assistant', content: 'Understood.' }];
      history.slice(-8).forEach((h) => msgs.push({ role: h.role === 'user' ? 'user' : 'assistant', content: h.text }));
      msgs.push({ role: 'user', content: q });
      const out = await sample(msgs, { modelTier: 'quick', cache: false, onText: ({ text }) => { if (text) wait.textContent = text; } });
      return (out && out.text || '').trim();
    } catch { return ''; }
  }
  const NUDGE_AT = 5, LIMIT = 8, CK = 'askJessicaCount', DAY = 864e5;
  // Count questions across tabs and refreshes for 24 hours, so the limit can't be reset by reloading.
  const used = () => { try { const c = JSON.parse(localStorage.getItem(CK) || 'null'); return c && Date.now() - c.t < DAY ? c.n : 0; } catch { return 0; } };
  const bump = () => { try { const c = JSON.parse(localStorage.getItem(CK) || 'null'); const fresh = !c || Date.now() - c.t >= DAY; localStorage.setItem(CK, JSON.stringify({ n: (fresh ? 0 : c.n) + 1, t: fresh ? Date.now() : c.t })); } catch {} };
  const nudge = (text) => { const d = add('bot nudge', text); const a = document.createElement('a'); a.href = `mailto:${S.email}`; a.textContent = S.email; d.append(a); };
  const lock = () => {
    log.querySelector('.starters')?.remove();
    input.disabled = true; form.querySelector('button').disabled = true; input.placeholder = `Email ${N} to keep chatting`;
  };
  async function ask(q) {
    if (input.disabled) return;
    log.querySelector('.starters')?.remove();
    asked.add(q.toLowerCase());
    bump();
    const qEl = add('me', q);
    const wait = add('bot pending', 'Thinking...');
    try {
      const r = await fetch('/api/ask-me', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: q, history }) });
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      wait.textContent = data.answer || localAnswer(q);
      history.push({ role: 'user', text: q }, { role: 'model', text: wait.textContent });
    } catch {
      // Preview only: the Claude page runtime can answer from the same knowledge file.
      const viaClaude = await claudeAnswer(q, wait);
      wait.textContent = viaClaude || localAnswer(q);
      history.push({ role: 'user', text: q }, { role: 'model', text: wait.textContent });
    }
    wait.classList.remove('pending');
    save();
    const n = Math.max(used(), history.filter((h) => h.role === 'user').length);
    if (n === NUDGE_AT) nudge(`You seem really interested! You might want to shoot ${N} an email: `);
    if (n >= LIMIT) { nudge(`That's the limit for questions this visit. ${N} would love to hear from you, so definitely send an email: `); lock(); return; }
    showSuggestions(false);
    // Keep the question and the start of its answer in view, not the bottom of the list.
    log.scrollTop += qEl.getBoundingClientRect().top - log.getBoundingClientRect().top - 10;
  }
  // Keep the conversation if the page reloads (for example when a new version is published).
  try {
    const saved = JSON.parse(sessionStorage.getItem(SK) || 'null');
    if (saved && saved.history && saved.history.length) {
      saved.history.forEach((h) => { history.push(h); if (h.role === 'user') asked.add(h.text.toLowerCase()); add(h.role === 'user' ? 'me' : 'bot', h.text); });
    }
    if (saved && saved.open) toggle(true);
  } catch {}
  if (used() >= LIMIT || history.filter((h) => h.role === 'user').length >= LIMIT) { nudge(`That's the limit for questions this visit. Send ${N} an email: `); lock(); }
  else showSuggestions(!history.length);
  log.addEventListener('click', (e) => { if (e.target.matches('.starters button')) ask(e.target.textContent); });
  form.onsubmit = (e) => { e.preventDefault(); const q = input.value.trim(); if (q) { input.value = ''; ask(q); } };
})();
