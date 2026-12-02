{
  const C = window.FBEED;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- Fontes das mídias ---------- */
  const foto = (n, grande) => grande ? `assets/fotos/${n}.jpg` : `assets/fotos/thumb/${n}.jpg`;
  const vthumb = v => v.local ? v.capa : `https://drive.google.com/thumbnail?id=${v.drive}&sz=w800`;
  const img = (src, alt, cls = '') =>
    `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.classList.add('off')">`;
  const fotos = C.midia.fotos, vids = C.midia.videos;

  /* ---------- Menu mobile ---------- */
  const nav = $('#nav'), mb = $('#menuBtn');
  mb.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    mb.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
  const top = $('#top');
  const onScroll = () => top.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Hero: faixa de fotos em movimento ---------- */
  const heroPick = C.midia.heroi;
  $('#heroStrip').innerHTML = [...heroPick, ...heroPick].map(f => `<div class="cell">${img(foto(f, true), '')}</div>`).join('');

  /* ---------- Atuação ---------- */
  const areas = [
    ['Competições oficiais', 'Organização de campeonatos, circuitos e seletivas do DF, com regulamentos, arbitragem e calendário oficial.', 'M4 20h16M7 20V10h10v10M9 10V5h6v5'],
    ['Formação', 'Capacitação de atletas, técnicos, árbitros e gestores de equipes, com foco em saúde, desempenho e carreira.', 'M3 9l9-5 9 5-9 5-9-5zm4 2.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5'],
    ['Inclusão pelo jogo', 'Projetos sociais que levam os games e os esports a escolas, periferias e pessoas com deficiência em todo o DF.', 'M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z'],
    ['Parcerias públicas', 'Execução de projetos com o Governo do Distrito Federal por termos de fomento, com transparência e prestação de contas.', 'M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18M12 3l9 5H3l9-5z'],
    ['Representação', 'Voz dos clubes, equipes e atletas do Distrito Federal junto a entidades nacionais, governo e mercado.', 'M8 12a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5m0-4.6c.6-.3 1.3-.4 2-.4 3 0 6 2 6 5'],
    ['Eventos e festivais', 'Produção de festivais, mostras e experiências que aproximam o público do esporte eletrônico.', 'M5 3v18l7-4 7 4V3H5z']
  ];
  $('#cards').innerHTML = areas.map(([t, d, p]) => `
    <article class="card">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>
      <h3>${t}</h3><p>${d}</p>
    </article>`).join('');

  /* ---------- Eventos ---------- */
  $('#evNext').innerHTML = `<div class="mosaic">${C.midia.eventoNextLevel.map((f, i) =>
    `<button class="ph" data-photo="${fotos.indexOf(f)}" aria-label="Ampliar foto">${img(foto(f, i === 0), 'Festival Next Level')}</button>`).join('')}</div>`;
  const v0 = vids[0];
  $('#evCup').innerHTML = v0.local
    ? `<button class="vthumb big" data-video="0" aria-label="Assistir vídeo da Cerrado CUP"><video src="${esc(v0.local)}" poster="${esc(v0.capa)}" muted loop playsinline autoplay preload="metadata"></video><span class="play"></span></button>`
    : `<button class="vthumb big" data-video="0" aria-label="Assistir vídeo da Cerrado CUP">${img(vthumb(v0), 'Vídeo da Cerrado CUP')}<span class="play"></span></button>`;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('#evCup video').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });

  /* ---------- Galeria ---------- */
  let shown = 13; // 1 grande + 12 pequenas = grade completa
  const gal = $('#gallery'), more = $('#moreBtn');
  const renderGal = () => {
    gal.innerHTML = fotos.slice(0, shown).map((f, i) =>
      `<button class="ph${i === 0 ? ' big' : ''}${shown === fotos.length && i === fotos.length - 1 && fotos.length % 2 === 0 ? ' wide' : ''}" data-photo="${i}" aria-label="Ampliar foto ${i + 1}">${img(foto(f, i === 0), `Festival Next Level – foto ${i + 1}`)}</button>`).join('');
    more.hidden = shown >= fotos.length;
  };
  more.addEventListener('click', () => { shown = fotos.length; renderGal(); });
  renderGal();

  /* ---------- Vídeos ---------- */
  $('#vids').innerHTML = vids.map((id, i) =>
    `<button class="vthumb" data-video="${i}" aria-label="Assistir vídeo ${i + 1}">${img(vthumb(id), `Cerrado CUP – vídeo ${i + 1}`)}<span class="play"></span><span class="vn">Vídeo ${String(i + 1).padStart(2, '0')}</span></button>`).join('');

  /* ---------- Diretoria ---------- */
  const ini = n => { const w = n.trim().split(/\s+/); return (w[0][0] + w[w.length - 1][0]).toUpperCase(); };
  $('#board').innerHTML = C.diretoria.map(p => `
    <article class="person"><div class="avatar">${esc(p.foto ? '' : ini(p.nome))}${p.foto ? img(p.foto, p.nome) : ''}</div>
    <div><h3>${esc(p.nome)}</h3><p>${esc(p.cargo)}</p></div></article>`).join('');

  /* ---------- Transparência ---------- */
  $('#docs').innerHTML = C.documentos.map(d => d.url
    ? `<li><a href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.titulo)}<span>Abrir ↗</span></a></li>`
    : `<li><div>${esc(d.titulo)}<span class="soon">Em breve</span></div></li>`).join('');

  /* ---------- Contato ---------- */
  const k = C.contato, rows = [];
  if (k.whatsapp) rows.push(`<a class="btn btn-k" href="https://wa.me/${esc(k.whatsapp)}?text=${encodeURIComponent('Olá! Quero saber mais sobre a filiação à FBEED.')}" target="_blank" rel="noopener">Falar no WhatsApp</a>`);
  if (k.email) rows.push(`<a class="row" href="mailto:${esc(k.email)}"><small>E-mail</small>${esc(k.email)}</a>`);
  if (k.instagram) rows.push(`<a class="row" href="https://instagram.com/${esc(k.instagram)}" target="_blank" rel="noopener"><small>Instagram</small>@${esc(k.instagram)}</a>`);
  if (k.youtube) rows.push(`<a class="row" href="${esc(k.youtube)}" target="_blank" rel="noopener"><small>YouTube</small>Canal oficial</a>`);
  if (k.endereco) rows.push(`<div class="row"><small>Sede</small>${esc(k.endereco)}</div>`);
  if (!k.whatsapp && !k.email && !k.instagram) rows.unshift(`<div class="row"><small>Canais oficiais</small>E-mail, WhatsApp e redes sociais em breve.</div>`);
  $('#contact').innerHTML = rows.join('');
  $('#footInfo').textContent = [k.endereco, k.cnpj && `CNPJ ${k.cnpj}`, `© ${new Date().getFullYear()} FBEED`].filter(Boolean).join(' · ');

  /* ---------- Lightbox (fotos e vídeos) ---------- */
  const lb = $('#lb'), stage = $('#lbStage'), count = $('#lbCount');
  let mode = 'photo', idx = 0, lastFocus = null;
  const list = () => mode === 'photo' ? fotos : vids;
  const show = () => {
    const n = list().length; idx = (idx + n) % n;
    stage.innerHTML = mode === 'photo'
      ? `<img src="${esc(foto(fotos[idx], true))}" alt="Festival Next Level – foto ${idx + 1}" onerror="this.classList.add('off')">`
      : vids[idx].local
        ? `<video src="${esc(vids[idx].local)}" poster="${esc(vids[idx].capa)}" controls autoplay playsinline></video>`
        : `<iframe src="https://drive.google.com/file/d/${esc(vids[idx].drive)}/preview" title="Cerrado CUP – vídeo ${idx + 1}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    count.textContent = `${idx + 1} / ${n}`;
  };
  const open = (m, i) => { mode = m; idx = i; lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = 'hidden'; show(); $('#lbX').focus(); };
  const close = () => { lb.hidden = true; stage.innerHTML = ''; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-photo]'), v = e.target.closest('[data-video]');
    if (p) open('photo', +p.dataset.photo);
    else if (v) open('video', +v.dataset.video);
  });
  $('#lbX').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => { idx--; show(); });
  $('#lbNext').addEventListener('click', () => { idx++; show(); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') { idx--; show(); }
    if (e.key === 'ArrowRight') { idx++; show(); }
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null || mode !== 'photo') return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { idx += dx < 0 ? 1 : -1; show(); }
  });

  /* ---------- Revelação suave ao rolar ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  document.querySelectorAll('.band h2, .card, .event, .person, .pillars li').forEach(el => { el.classList.add('rv'); io.observe(el); });
}
