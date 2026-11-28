// İMAJ TARAYICI — telefon ve bilgisayar arayüzünün ortak parçaları
// G4 ikon seti · G1 teknik resim ölçüleri · G2 güven rozeti · G3 büyüteç
(function (W) {
  // ---------- G4: ince çizgili, tek tip ikonlar (24×24, currentColor)
  const P = {
    camera: '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.6l1.3-2h7.2l1.3 2h1.6A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.6"/>',
    burst: '<rect x="6" y="7" width="15" height="12" rx="2.2"/><circle cx="13.5" cy="13" r="3"/><path d="M3 15V6.5A2.5 2.5 0 0 1 5.5 4H16"/>',
    cube: '<path d="M12 2.8 20.2 7.4v9.2L12 21.2l-8.2-4.6V7.4z"/><path d="M3.8 7.4 12 12l8.2-4.6M12 12v9.2"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.7"/><path d="m21 16-5-5-9 9"/>',
    frame: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7.5" y="7.5" width="9" height="9" rx="1"/><path d="M3 7.5h2M3 12h2M3 16.5h2M19 7.5h2M19 12h2M19 16.5h2"/>',
    gear: '<path d="M19.15 10.55L21.52 10.76L21.52 13.24L19.15 13.45L18.08 16.03L19.61 17.85L17.85 19.61L16.03 18.08L13.45 19.15L13.24 21.52L10.76 21.52L10.55 19.15L7.97 18.08L6.15 19.61L4.39 17.85L5.92 16.03L4.85 13.45L2.48 13.24L2.48 10.76L4.85 10.55L5.92 7.97L4.39 6.15L6.15 4.39L7.97 5.92L10.55 4.85L10.76 2.48L13.24 2.48L13.45 4.85L16.03 5.92L17.85 4.39L19.61 6.15L18.08 7.97z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    ruler: '<path d="M3 15.5 15.5 3 21 8.5 8.5 21z"/><path d="m7 11.5 2 2M10 8.5l1.5 1.5M13 5.5l2 2M5.5 14l1.2 1.2"/>',
    sparkle: '<path d="M12 3.5 13.8 9.2 19.5 11 13.8 12.8 12 18.5 10.2 12.8 4.5 11 10.2 9.2z"/><path d="M18.5 3.5v3M17 5h3"/>',
    parts: '<rect x="3" y="4" width="8.5" height="7" rx="1.5"/><circle cx="16.5" cy="15.5" r="4.5"/><circle cx="16.5" cy="15.5" r="1.3"/><path d="M5.5 15.5h3M7 14v3"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    dims: '<path d="M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3M3 5v3M21 5v3"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
    mirror: '<path d="M12 3v18"/><path d="M9 7 3.5 17H9zM15 7l5.5 10H15z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    share: '<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12v6.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V12"/>',
    download: '<path d="M12 3.5V15M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>',
    more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
    save: '<path d="M5 3.5h11l3.5 3.5v11.5A2 2 0 0 1 17.5 20.5h-11A2 2 0 0 1 4.5 18.5V5A1.5 1.5 0 0 1 6 3.5z"/><path d="M8 3.5V8h7V3.5M7.5 20.5v-6h9v6"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.2"/><path d="m16 10.5 5-3v9l-5-3"/>',
    alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    undo: '<path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h9.5a5 5 0 0 1 0 10H11"/>',
    folder: '<path d="M3 7.5A2 2 0 0 1 5 5.5h4.5l2 2.5H19a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17A8.5 8.5 0 0 0 12 3.5z" fill="currentColor"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5"/>',
  };
  W.ic = (n, s) => `<svg class="ic" viewBox="0 0 24 24" width="${s || 18}" height="${s || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  W.applyIcons = (root) => (root || document).querySelectorAll('i[data-ic]').forEach((e) => { e.outerHTML = W.ic(e.dataset.ic, +e.dataset.s || 0); });

  // ---------- M7: ekrandaki tıklama -> çizim (mm) koordinatı
  W.ekranNokta = (svg, cx, cy) => { const p = svg.createSVGPoint(); p.x = cx; p.y = cy; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, -q.y]; };

  // ---------- G2: güven rozeti (motorun "confidence" sonucu)
  W.confBadge = (C, esc, big) => {
    if (!C) return '';
    const ico = { ok: 'check', warn: 'alert', bad: 'x' }[C.level];
    const rs = C.reasons.map((r) => `<li class="r-${r.level}">${W.ic(r.level === 'ok' ? 'check' : r.level === 'info' ? 'info' : 'alert', 14)}<span>${esc(r.text)}</span></li>`).join('');
    return `<details class="conf conf-${C.level}"${C.level !== 'ok' && big ? ' open' : ''}><summary><span class="dot"></span>${W.ic(ico, 20)}<b>${esc(C.title).toLocaleUpperCase('tr')}</b><small>${C.reasons.length} madde</small></summary><ul>${rs}</ul></details>`;
  };

  // ---------- G1: teknik resim ölçüleri (delik grupları, PCD, köşe yarıçapları) — çakışmasız etiket
  W.annotSvg = (A, M, u, fs, fmt) => {
    if (!A) return '';
    const [x0, y0, x1, y1] = M.bbox, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const boxes = [], col = '#7fd4ff', lc = '#8fa3b5', bg = '#0b0e12';
    const tw = (t) => t.length * fs * 0.58;
    const hit = (b) => boxes.some((q) => b.x < q.x + q.w && b.x + b.w > q.x && b.y < q.y + q.h && b.y + b.h > q.y);
    let g = '';
    const callout = (px, py, dx, dy, r0, lines, color) => {
      // (px,py) çember merkezi/nokta (dünya), (dx,dy) dışa yön; ekranda y aşağı -> -y
      const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      const w = Math.max(...lines.map(tw)) + 8 * u, h = lines.length * fs * 1.25 + 4 * u;
      const a0 = Math.atan2(dy, dx);
      let tx, ty, b, best = null;
      outer: for (const k of [0, 1, 2, 3]) {
        for (const da of [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, Math.PI]) {
          const ux = Math.cos(a0 + da), uy = Math.sin(a0 + da), d = r0 + (22 + 16 * k) * u;
          const X = px + ux * d, Y = py + uy * d, right = ux >= -0.2;
          const c = { x: right ? X + 6 * u : X - 6 * u - w, y: -Y - h / 2, w, h, right, ux, uy };
          if (!hit(c)) { best = { X, Y, c, ux, uy }; break outer; }
          if (!best) best = { X, Y, c, ux, uy };
        }
      }
      tx = best.X; ty = best.Y; b = best.c; dx = best.ux; dy = best.uy;
      boxes.push(b);
      const sx = px + dx * r0, sy = py + dy * r0, ex = b.right ? b.x - 2 * u : b.x + w + 2 * u;
      g += `<path d="M${sx} ${-sy}L${tx} ${-ty}L${ex} ${-ty}" fill="none" stroke="${lc}" stroke-width="${u}"/><circle cx="${sx}" cy="${-sy}" r="${1.8 * u}" fill="${lc}"/>`;
      lines.forEach((t, i) => {
        g += `<text x="${b.right ? b.x + 2 * u : b.x + w - 2 * u}" y="${-ty + (i - (lines.length - 1) / 2) * fs * 1.25 + fs * 0.35}" fill="${color}" font-size="${fs}" font-weight="700" text-anchor="${b.right ? 'start' : 'end'}" paint-order="stroke" stroke="${bg}" stroke-width="${3 * u}">${t}</text>`;
      });
    };
    // dış ölçü okları için yer ayır (üst ve sol)
    boxes.push({ x: x0 - 1e3, y: -y1 - 60 * u, w: 2e3 + x1 - x0, h: 40 * u });
    boxes.push({ x: x0 - 40 * u, y: -y1 - 4 * u, w: 38 * u, h: y1 - y0 + 8 * u });  // sol dikey ölçü şeridi
    (A.holes || []).forEach((hg) => hg.centers.forEach((c) => { const r = hg.d / 2 + 1.5 * u; boxes.push({ x: c[0] - r, y: -c[1] - r, w: 2 * r, h: 2 * r }); }));  // etiket delik üstüne binmesin
    (A.holes || []).forEach((hg) => {
      if (hg.pcd) {
        const [pcx, pcy] = hg.pcd.c, R = hg.pcd.D / 2;
        g += `<circle cx="${pcx}" cy="${-pcy}" r="${R}" fill="none" stroke="${lc}" stroke-width="${0.8 * u}" stroke-dasharray="${10 * u} ${3 * u} ${2 * u} ${3 * u}"/>`;
        g += `<path d="M${pcx - 4 * u} ${-pcy}h${8 * u}M${pcx} ${-pcy - 4 * u}v${8 * u}" stroke="${lc}" stroke-width="${u}"/>`;
      }
      const c = hg.centers.reduce((a, b) => (b[0] + b[1] > a[0] + a[1] ? b : a));
      let dx = c[0] - cx, dy = c[1] - cy;
      if (Math.hypot(dx, dy) < 1e-6) { dx = 1; dy = 1; }
      const lines = [(hg.n > 1 ? hg.n + '× ' : '') + 'Ø' + fmt(hg.d)];
      if (hg.pcd) lines.push('PCD ' + fmt(hg.pcd.D));
      callout(c[0], c[1], dx, dy, hg.d / 2, lines, hg.supheli ? '#ff8a3d' : col);  // Y13: şüpheli ölçü turuncu
    });
    (A.radii || []).forEach((rg) => callout(rg.at[0], rg.at[1], rg.dir[0], rg.dir[1], 0, [(rg.n > 1 ? rg.n + '× ' : '') + 'R' + fmt(rg.r)], '#ffb38a'));
    return g;
  };

  // ---------- G3: büyüteç (kontrol görüntüsünde kenar ile çizilen çizgiyi yakından gör)
  W.attachLens = (img, isOn) => {
    if (img._lens) return;
    const L = document.createElement('div');
    L.className = 'lens';
    img.parentNode.appendChild(L);
    img._lens = L;
    const Z = 4;
    const show = (e) => {
      if (!isOn() || !img.naturalWidth) return;
      const r = img.getBoundingClientRect(), pr = img.parentNode.getBoundingClientRect();
      // görüntü kutusu (object-fit: contain)
      const s = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s;
      const ox = r.left + (r.width - w) / 2, oy = r.top + (r.height - h) / 2;
      const x = e.clientX - ox, y = e.clientY - oy;
      if (x < 0 || y < 0 || x > w || y > h) { L.style.display = 'none'; return; }
      const D = L.offsetWidth || 150, touch = e.pointerType === 'touch';
      L.style.display = 'block';
      L.style.left = (e.clientX - pr.left - D / 2) + 'px';
      L.style.top = (e.clientY - pr.top - D / 2 - (touch ? D * 0.75 : 0)) + 'px';
      L.style.backgroundImage = `url("${img.src}")`;
      L.style.backgroundSize = `${w * Z}px ${h * Z}px`;
      L.style.backgroundPosition = `${-(x * Z - D / 2)}px ${-(y * Z - D / 2)}px`;
    };
    const hide = () => { L.style.display = 'none'; };
    img.addEventListener('pointerdown', (e) => { if (isOn()) { try { img.setPointerCapture(e.pointerId); } catch (_) {} show(e); } });
    img.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) show(e); });
    img.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') hide(); });
    img.addEventListener('pointerleave', hide);
    img.addEventListener('pointercancel', hide);
  };

  // ---------- G5: atölye modu (açık tema) — oto / koyu / açık
  const TEMA_AD = { oto: 'Tema: telefona göre', koyu: 'Tema: koyu', acik: 'Tema: atölye (açık)' };
  const mq = W.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  W.temaSec = () => { try { return localStorage.getItem('tema') || 'oto'; } catch (_) { return 'oto'; } };
  W.temaUygula = () => {
    const v = W.temaSec(), acik = v === 'acik' || (v === 'oto' && mq && mq.matches);
    document.documentElement.dataset.tema = acik ? 'acik' : 'koyu';
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = acik ? '#f4f6f9' : '#0f1318';
    document.querySelectorAll('[data-tema-btn]').forEach((b) => { b.innerHTML = W.ic(v === 'oto' ? 'auto' : v === 'acik' ? 'sun' : 'moon', 20); b.title = TEMA_AD[v]; });
  };
  W.temaDegistir = () => {
    const sira = ['oto', 'acik', 'koyu'], v = sira[(sira.indexOf(W.temaSec()) + 1) % 3];
    try { localStorage.setItem('tema', v); } catch (_) {}
    W.temaUygula(); return TEMA_AD[v];
  };
  if (mq && mq.addEventListener) mq.addEventListener('change', W.temaUygula);

  // ---------- G7: işlem adımları şeridi
  const ADIM = [['foto', 'Fotoğraf'], ['cerceve', 'Çerçeve'], ['kenar', 'Kenarlar'], ['cizim', 'Çizim'], ['hazir', 'Hazır']];
  W.adimSerit = (k, hata) => {
    const i = Math.max(0, ADIM.findIndex((a) => a[0] === (k || 'cerceve')));
    return `<div class="adim${hata ? ' hata' : ''}">` + ADIM.map((a, j) => {
      const st = j < i ? 'ok' : j === i ? (hata ? 'bad' : k === 'hazir' ? 'ok' : 'on') : '';
      const ico = st === 'ok' ? W.ic('check', 13) : st === 'bad' ? W.ic('x', 13) : '';
      return (j ? `<i class="ad-cz${j <= i ? ' ok' : ''}"></i>` : '') + `<span class="ad ${st}"><b>${ico}</b><small>${a[1]}</small></span>`;
    }).join('') + '</div>';
  };

  // ---------- G6: İMAJ MAKİNE marka bloğu
  W.markaHtml = (yol, kucuk) => `<div class="marka${kucuk ? ' k' : ''}"><img src="${yol}" alt="İMAJ MAKİNE"><a href="https://www.imajfiberlazer.com" target="_blank" rel="noopener">www.imajfiberlazer.com</a></div>`;


  // ---------- K2: hata mesajı yerine çözüm kartı
  W.cerceveMini = (D, cls) => {
    if (!D || !D.dots) return '';
    const seen = new Set(D.seen || []), [x0, y0, x1, y1] = D.window, r = Math.max(D.W, D.H) * 0.022;
    const dots = D.dots.map((p, i) => `<circle cx="${p[0]}" cy="${D.H - p[1]}" r="${r}" class="${seen.has(i) ? 'mg' : 'mr'}"/>`).join('');
    return `<svg class="${cls || 'cmini'}" viewBox="${-r * 2} ${-r * 2} ${D.W + r * 4} ${D.H + r * 4}"><rect x="0" y="0" width="${D.W}" height="${D.H}" rx="${r}" class="mpap"/><rect x="${x0}" y="${D.H - y1}" width="${x1 - x0}" height="${y1 - y0}" class="mwin"/>${dots}</svg>`;
  };
  W.cozumKart = (D, err, esc, retry) => {
    const lv = D ? (D.level === 'ok' ? 'warn' : D.level) : 'bad';
    const title = D && D.level !== 'ok' ? D.title : 'Ölçüm yapılamadı';
    const text = D && D.level !== 'ok' ? D.text : 'Kağıdı düz zemine koyun, çerçevenin tamamı görünsün, telefonu kağıda paralel tutup tekrar çekin.';
    const cnt = D && D.total ? `<small class="cz-n">${D.n}/${D.total} işaret görüldü</small>` : '';
    return `<div class="cozum cz-${lv}">${W.cerceveMini(D)}<div class="cz-m"><b>${W.ic(lv === 'bad' ? 'x' : 'alert', 18)} ${esc(title)}</b><p>${esc(text)}</p>${cnt}` +
      (retry ? `<button class="btn pri" onclick="${retry}">${W.ic('camera', 17)} Tekrar çek</button>` : '') +
      `<details class="cz-d"><summary>Teknik ayrıntı</summary>${esc(err || '')}</details></div></div>`;
  };

  // ---------- K4: çizim üzerinde kumpas — dokun, gerçek ölçüyü yaz; iki eksen ayrı düzelir
  W.kumpasEkle = (meta, items) => {
    const s = +meta.scale || 1, xy = meta.scale_xy || [1, 1], swap = Math.round((meta.rot || 0) / 90) % 2 === 1;
    const L = (meta.kumpas || []).slice();
    for (const it of items) {
      let k = it.k;
      if (k === 'w') k = swap ? 'y' : 'x'; else if (k === 'h') k = swap ? 'x' : 'y';
      const f = k === 'd' ? s * Math.sqrt(xy[0] * xy[1]) : k === 'x' ? s * xy[0] : s * xy[1];
      L.push({ k, raw: it.shown / f, real: it.real });
    }
    const med = (a) => { a = a.slice().sort((p, q) => p - q); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
    const rx = L.filter((e) => e.k !== 'y').map((e) => e.real / e.raw), ry = L.filter((e) => e.k !== 'x').map((e) => e.real / e.raw);
    const sx = rx.length ? med(rx) : ry.length ? med(ry) : 1, sy = ry.length ? med(ry) : sx;
    return { scale: 1, scale_xy: [sx, sy], kumpas: L };
  };
  const pct = (v) => (v >= 1 ? '+' : '−') + Math.abs((v - 1) * 100).toFixed(2).replace('.', ',') + '%';
  W.kumpasOzet = (meta) => {
    const L = meta.kumpas || [];
    if (!L.length) return '';
    const [sx, sy] = meta.scale_xy || [1, 1], ayri = Math.abs(sx - sy) > 1e-6;
    return `<div class="kozet">${W.ic('ruler', 15)}<span>${L.length} kumpas ölçüsü · ${ayri ? 'yatay ' + pct(sx) + ' · dikey ' + pct(sy) : 'ölçek ' + pct(sx)}</span><button class="btn sm" onclick="kumpasSifirla()">Sıfırla</button></div>`;
  };
  W.kumpasPanel = (c, el, fmt) => {
    if (!c) return '';
    const e = c.entities, circ = e.length === 1 && e[0].type === 'circle';
    let h = `<div class="kp-t">${W.ic('ruler', 16)} <b>Kumpasla ölçtüğünüz gerçek değer</b></div>`;
    const inp = (k, lab, v) => `<label class="kp-r"><span>${lab} <b>${fmt(v)}</b></span><input type="text" inputmode="decimal" data-k="${k}" data-v="${v}" placeholder="${fmt(v)}"></label>`;
    if (circ) h += inp('d', 'Ø', 2 * e[0].r);
    else if (el) { const b = el.getBBox(); h += inp('w', 'Genişlik', b.width) + inp('h', 'Yükseklik', b.height); }
    return h + `<div class="kp-b"><button class="btn pri sm" onclick="kumpasUygula()">Uygula</button><button class="btn sm" onclick="delSel()" style="color:var(--err)">${W.ic('trash', 15)} Sil</button></div>`;
  };
  W.kumpasOku = (root) => [...root.querySelectorAll('input[data-k]')].map((i) => ({ k: i.dataset.k, shown: +i.dataset.v, real: parseFloat((i.value || '').replace(',', '.')) })).filter((x) => x.real > 0);


  // ---------- K5: ilk kullanım turu (4 ekran) + demo
  // v3 kağıt: kenarda 2 sıra satranç halkası, ortası yeşil, üstte 250 mm ölçü çizgisi
  const kagit = (inner, rot) => {
    let m = '';
    const q = 7.6, X0 = 42, Y0 = 26, nx = 21, ny = 14;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (!(i < 2 || j < 2 || i >= nx - 2 || j >= ny - 2) || (i + j) % 2) continue;
      m += `<rect x="${(X0 + i * q).toFixed(1)}" y="${(Y0 + j * q).toFixed(1)}" width="${q}" height="${q}"/>`;
    }
    const gx = X0 + 2 * q, gy = Y0 + 2 * q, gw = (nx - 4) * q, gh = (ny - 4) * q;
    return `<g transform="rotate(${rot || 0} 120 75)"><rect x="34" y="12" width="172" height="134" rx="4" fill="#f4f4f2"/>` +
      `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#39b54a"/><g fill="#1c2026">${m}</g>` +
      `<path d="M52 19H188M52 16v6M188 16v6" stroke="#ff6a2b" stroke-width="1.6"/>${inner || ''}</g>`;
  };
  const parca = '<circle cx="98" cy="75" r="30" fill="#ff6a2b"/><circle cx="98" cy="75" r="10" fill="#39b54a"/>' +
    [0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${98 + 21 * Math.cos(a * Math.PI / 180)}" cy="${75 + 21 * Math.sin(a * Math.PI / 180)}" r="3" fill="#39b54a"/>`).join('') +
    '<rect x="138" y="54" width="40" height="42" rx="5" fill="#ff6a2b"/><circle cx="158" cy="75" r="8" fill="#39b54a"/>';
  const TUR = [
    { t: 'Yeşil kağıdı basın', p: 'Çerçeve listesinden <b>v3 Yeşil</b> kağıdı <b>%100 (gerçek boyut)</b> basın; mat kağıt en iyisi. Bir kez yapılır: üstteki turuncu çizgi çentikten çentiğe <b>250 mm</b> olmalı.',
      s: kagit('<g transform="translate(150 96)"><rect x="0" y="0" width="44" height="30" rx="5" fill="#2b3440"/><rect x="8" y="-10" width="28" height="12" fill="#f4f4f2"/><circle cx="36" cy="9" r="3" fill="#43d17a"/></g>', -4), b: 'frame', bt: 'Kağıdı indir' },
    { t: 'Parçayı yeşil alana koyun', p: 'Parçayı yeşil alanın içine, satranç halkasına değmeden koyun. Yeşil zemin gölgeyi parçadan ayırır; parlak (galvaniz, krom) parça için ayrı kağıt gerekmez.',
      s: kagit(parca, -4) },
    { t: 'Tam üstten çekin', p: '<b>FOTOĞRAF ÇEK</b>’e basın. Asistan kağıdın kenarını yeşil çizgiyle gösterir; altta kadraj, eğim, ışık ve netliği yazar. Hazır olunca telefon kısa titrer, <b>siz</b> çekersiniz.',
      s: kagit(parca, -4) + '<rect x="40" y="24" width="163" height="110" fill="#43d17a14" stroke="#43d17a" stroke-width="3" transform="rotate(-4 120 75)"/><rect x="22" y="4" width="196" height="142" rx="14" fill="none" stroke="#9aa7b5" stroke-width="3" stroke-dasharray="10 6"/>' },
    { t: 'Kontrol edin, kesime gönderin', p: 'Yeşil <b>KESİME HAZIR</b> görünce <b>Kesime gönder</b>’e basın. Bir ölçü şüpheliyse çizimde o ölçüye ya da deliğe dokunun; açılan kartta kumpas değerini yazın.',
      s: '<rect x="20" y="10" width="200" height="130" rx="10" fill="#0b0e12"/><g transform="translate(14 8)">' + parca.replace(/#39b54a/g, '#0b0e12').replace(/fill="#ff6a2b"/g, 'fill="#ff6a2b33" stroke="#ff6a2b" stroke-width="2"') + '</g><path d="M82 30h96" stroke="#e8edf3" stroke-width="1.5"/><text x="130" y="25" fill="#e8edf3" font-size="10" font-weight="700" text-anchor="middle">150,00 mm</text><rect x="46" y="116" width="148" height="18" rx="9" fill="#43d17a22" stroke="#43d17a"/><text x="120" y="129" fill="#43d17a" font-size="10" font-weight="800" text-anchor="middle">● KESİME HAZIR</text>' },
  ];
  W.turAc = (o) => {
    o = o || {};
    let i = 0;
    const el = document.createElement('div');
    el.className = 'tur';
    const ciz = () => {
      const T = TUR[i], son = i === TUR.length - 1;
      el.innerHTML = `<div class="tur-in"><div class="tur-g"><svg viewBox="0 0 240 150">${T.s}</svg></div><div class="tur-n">${TUR.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>` +
        `<small class="tur-a">ADIM ${i + 1} / ${TUR.length}</small><h3>${T.t}</h3><p>${T.p}</p>` +
        (T.b && o[T.b] ? `<button class="btn" data-a="x">${W.ic('download', 16)} ${T.bt}</button>` : '') +
        (son && o.demo ? `<button class="btn" data-a="demo" style="width:100%;justify-content:center">${W.ic('sparkle', 16)} Önce demo ile deneyin (çerçeve gerekmez)</button>` : '') +
        `<div class="tur-b"><button class="btn" data-a="gec">${son ? 'Kapat' : 'Geç'}</button>` +
        `<button class="btn pri" data-a="ileri">${son ? 'Başla' : 'İleri'}</button></div></div>`;
    };
    const kapat = () => { el.remove(); try { localStorage.setItem('tur1', '1'); } catch (_) {} };
    el.onclick = (e) => {
      const a = e.target.closest('[data-a]'); if (!a) { if (e.target === el) kapat(); return; }
      const k = a.dataset.a;
      if (k === 'ileri') { if (i < TUR.length - 1) { i++; ciz(); } else kapat(); }
      else if (k === 'gec') kapat();
      else if (k === 'demo') { kapat(); o.demo(); }
      else if (k === 'x') { kapat(); o[TUR[i].b](); }
    };
    ciz(); document.body.appendChild(el);
  };
  W.turIlk = (o) => { let d = '1'; try { d = localStorage.getItem('tur1'); } catch (_) {} if (!d) W.turAc(o); };

  // ---------- K6: akıllı arşiv — müşteri klasörleri, malzeme/kalınlık süzgeci, tekrar kes
  W.ARF = { mus: '', mal: '', kal: '', grup: true };
  const tr = (x) => String(x ?? '').toLocaleLowerCase('tr');
  W.arsivFiltre = (rows, esc) => {
    const uniq = (f) => [...new Set(rows.map(f).filter((v) => v !== '' && v != null))].sort((a, b) => (typeof a === 'number' ? a - b : String(a).localeCompare(String(b), 'tr')));
    const sel = (k, lab, vals, fmt) => `<select data-arf="${k}" onchange="ARF.${k}=this.value;renderList()"><option value="">${lab}</option>${vals.map((v) => `<option value="${esc(v)}"${String(W.ARF[k]) === String(v) ? ' selected' : ''}>${esc(fmt ? fmt(v) : v)}</option>`).join('')}</select>`;
    const mus = uniq((r) => r.customer), mal = uniq((r) => r.material), kal = uniq((r) => (r.thickness ? +r.thickness : ''));
    if (!mus.length && !mal.length && kal.length < 2) return '';
    return `<div class="arf">${mus.length ? sel('mus', 'Tüm müşteriler', mus) : ''}${mal.length ? sel('mal', 'Tüm malzemeler', mal) : ''}${kal.length ? sel('kal', 'Tüm kalınlıklar', kal, (v) => String(v).replace('.', ',') + ' mm') : ''}` +
      `<label class="arf-g"><input type="checkbox"${W.ARF.grup ? ' checked' : ''} onchange="ARF.grup=this.checked;renderList()"> Müşteriye göre</label></div>`;
  };
  W.arsivSuz = (rows, q) => {
    q = tr(q);
    const F = W.ARF;
    const out = rows.filter((r) => (!q || tr([r.name, r.customer, r.material, r.note].join(' ')).includes(q)) &&
      (!F.mus || r.customer === F.mus) && (!F.mal || r.material === F.mal) && (!F.kal || +r.thickness === +F.kal));
    if (!F.grup) return [{ g: null, items: out }];
    const G = new Map();
    out.forEach((r) => { const k = r.customer || ''; if (!G.has(k)) G.set(k, []); G.get(k).push(r); });
    return [...G.entries()].sort((a, b) => (a[0] === '') - (b[0] === '') || a[0].localeCompare(b[0], 'tr')).map(([g, items]) => ({ g: g || 'Müşterisiz', items }));
  };
  W.arsivGrupBas = (g, n) => g ? `<div class="arg">${W.ic('folder', 15)}<b>${g}</b><small>${n} parça</small></div>` : '';
  W.kesimRozet = (K) => (K && K.length ? `<span class="chip ks">${K.length}× kesildi</span>` : '');
  W.kesimKart = (meta, L, esc) => {
    const K = meta.kesimler || [];
    if (!K.length) return '';
    const s = K[K.length - 1], d = new Date(s.t);
    const top = K.reduce((a, k) => a + (+k.qty || 0), 0);
    return `<div class="kesk">${W.ic('clock', 16)}<div><b>${K.length} kez kesime gönderildi</b><small>son: ${d.toLocaleDateString(L)} · ${s.qty || 1} adet · toplam ${top} adet</small></div><button class="btn sm pri" onclick="tekrarKes()">${W.ic('rotate', 15)} Tekrar kes</button></div>`;
  };


  // ---------- M6: malzeme profilleri — malzemeye göre önerilen düzeltmeler ve zemin
  const MALZ = {
    'Krom': { ac: ['altpiksel', 'delik'], zemin: 'koyu zeminli çerçeve ya da siyah altlık', not: 'parlak yüzey: parlama kenarı kaydırır' },
    'Galvaniz': { ac: ['altpiksel', 'delik'], zemin: 'koyu zeminli çerçeve ya da siyah altlık', not: 'parlak ve desenli yüzey' },
    'Alüminyum': { ac: ['altpiksel', 'delik'], zemin: 'koyu zeminli çerçeve', not: 'açık renkli, parlak' },
    'Siyah sac': { ac: ['golge', 'kenar'], zemin: 'beyaz kağıt çerçeve', not: 'koyu ve kalın: gölge en büyük hata kaynağı' },
  };
  const AD = { golge: 'Gölge düzeltmesi', kenar: 'Çerçeve kenar düzeltmesi', altpiksel: 'Alt-piksel kenar', delik: 'Deliklere ikinci bakış' };
  // delikleri çizimdeki gibi grupla: yakın çaplar (en çok 0,05 mm ya da %0,5) tek satır; PCD çizim etiketinden
  W.deGrup = (C, A) => {
    const s = C.map((c) => ({ d: c.d, dis: c.hole === false })).sort((a, b) => b.d - a.d), G = [];
    s.forEach((c) => { const g = G.find((g) => g.dis === c.dis && Math.abs(g.d - c.d) <= Math.max(0.05, 0.005 * g.d)); if (g) { g.t += c.d; g.n++; g.d = g.t / g.n; } else G.push({ d: c.d, t: c.d, n: 1, dis: c.dis }); });
    G.forEach((g) => { const a = (A || []).find((a) => a.n === g.n && Math.abs(a.d - g.d) <= Math.max(0.06, 0.006 * g.d)); if (a) { g.d = a.d; if (a.pcd) g.pcd = a.pcd.D; if (a.pm) { g.pm = a.pm; g.supheli = a.supheli; } } });
    return G;
  };
  W.profilKart = (meta, esc) => {
    const P = MALZ[meta.material];
    if (!P || meta.profil_gec === meta.material) return '';
    const eksik = P.ac.filter((k) => !meta[k]);
    if (!eksik.length) return '';
    return `<div class="kesk2"><div class="r1">${W.ic('sparkle', 16)}<span><b>${esc(meta.material)}</b> için önerilen ayar</span>` +
      `<button class="btn sm pri" onclick="profilUygula()">Uygula</button><button class="btn sm" onclick="profilGec()" aria-label="Geç">✕</button></div>` +
      `<details><summary>Neden?</summary><small>${P.not} — açılır: ${eksik.map((k) => AD[k]).join(', ')}.</small></details></div>`;
  };
  W.profilDegis = (meta) => { const P = MALZ[meta.material]; const o = {}; if (P) P.ac.forEach((k) => (o[k] = true)); return o; };

  // ortak stiller
  const css = `.ic{vertical-align:-3px;flex:none}
.conf{border-radius:14px;border:1px solid;margin:4px 0 12px;overflow:hidden}
.conf summary{list-style:none;display:flex;align-items:center;gap:9px;padding:11px 13px;cursor:pointer;font-size:16px;letter-spacing:.4px}
.conf summary::-webkit-details-marker{display:none}
.conf summary small{margin-left:auto;color:var(--mut);font-weight:400;font-size:12px;letter-spacing:0}
.conf .dot{width:11px;height:11px;border-radius:50%;background:currentColor;box-shadow:0 0 10px currentColor;flex:none}
.conf-ok{color:var(--ok);background:#43d17a12;border-color:#43d17a66}.conf-warn{color:var(--warn);background:#ffc24b12;border-color:#ffc24b66}.conf-bad{color:var(--err);background:#ff5a5a12;border-color:#ff5a5a66}
.conf ul{list-style:none;margin:0;padding:0 13px 9px;color:var(--tx);font-size:13px}
.conf li{display:flex;gap:7px;padding:6px 0;border-top:1px solid #ffffff12;align-items:flex-start;line-height:1.35}
.conf li .ic{margin-top:1px}.r-ok .ic{color:var(--ok)}.r-warn .ic{color:var(--warn)}.r-bad .ic{color:var(--err)}.r-info .ic{color:var(--acc2)}
.lens{position:absolute;display:none;width:150px;height:150px;border-radius:50%;border:2px solid var(--acc);box-shadow:0 6px 24px #000c;pointer-events:none;background-repeat:no-repeat;background-color:#000;z-index:6}
.btn .ic,.ib .ic{pointer-events:none}
.adim{display:flex;align-items:flex-start;justify-content:center;gap:0;margin:10px auto 4px;max-width:340px;width:100%}
.adim .ad{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:52px}
.adim .ad b{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;background:var(--pan)}
.adim .ad small{font-size:11px;color:var(--mut);white-space:nowrap}
.adim .ad.ok b{background:var(--ok);border-color:var(--ok);color:#fff}
.adim .ad.on b{border-color:var(--acc);box-shadow:0 0 0 4px #ff6a2b33;animation:adnab 1.1s ease-in-out infinite}
.adim .ad.on small{color:var(--tx);font-weight:700}
.adim .ad.bad b{background:var(--err);border-color:var(--err);color:#fff}.adim .ad.bad small{color:var(--err);font-weight:700}
.adim .ad-cz{flex:1;height:2px;background:var(--line);margin-top:11px;min-width:8px}.adim .ad-cz.ok{background:var(--ok)}
@keyframes adnab{50%{box-shadow:0 0 0 7px #ff6a2b11}}
.marka{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fff;border-radius:14px;padding:12px 16px}
.marka img{height:44px;width:auto}.marka.k img{height:30px}
.marka a{color:#204B9B;font-weight:700;font-size:13px;text-decoration:none;letter-spacing:.2px}
.num,.big,.rrow b,.mrow b{font-variant-numeric:tabular-nums}
.u{color:var(--mut);font-weight:500;font-size:.78em}
.big .x{color:var(--mut);font-weight:400;margin:0 .28em;font-size:.8em}
.big small{color:var(--mut)}
html[data-tema=acik] #svg [fill="#ff6a2b22"]{fill:#e0560f1c}
html[data-tema=acik] .stat{background:#ffffffee}
html[data-tema=acik]{--bg:#f4f6f9;--pan:#ffffff;--pan2:#eef1f5;--line:#d4dbe4;--tx:#121820;--mut:#56616e;--acc:#e0560f;--acc2:#0b6db3;--ok:#1b8f4a;--warn:#a86f00;--err:#cf2d2d;color-scheme:light}
html[data-tema=acik] body{background:var(--bg);color:var(--tx)}
html[data-tema=acik] .viewer,html[data-tema=acik] .view{background:#fff!important}
html[data-tema=acik] #svg [fill="#0b0e12"],html[data-tema=acik] #svg [fill="#0f1318"]{fill:#fff}
html[data-tema=acik] #svg [stroke="#0b0e12"]{stroke:#fff}
html[data-tema=acik] #svg [stroke="#ff6a2b"]{stroke:#e0560f}
html[data-tema=acik] #svg [fill="#ff6a2b24"]{fill:#e0560f1c}
html[data-tema=acik] #svg [stroke="#7fd4ff"]{stroke:#0b6db3}
html[data-tema=acik] #svg [fill="#7fd4ff"]{fill:#0b6db3}
html[data-tema=acik] #svg [fill="#e8edf3"]{fill:#121820}
html[data-tema=acik] #svg [stroke="#e8edf3"]{stroke:#121820}
html[data-tema=acik] #svg [stroke="#6b7785"],html[data-tema=acik] #svg g[stroke="#6b7785"] line{stroke:#a3adb9}
html[data-tema=acik] #svg [stroke="#9aa7b5"]{stroke:#6b7785}
html[data-tema=acik] #svg [stroke="#8fa3b5"]{stroke:#56616e}
html[data-tema=acik] #svg [fill="#8fa3b5"]{fill:#56616e}
html[data-tema=acik] #svg [fill="#ffb38a"]{fill:#b54708}
html[data-tema=acik] #svg [stroke="#fff"]{stroke:#000}
html[data-tema=acik] #svg [stroke="#18202a"],html[data-tema=acik] #svg [stroke="#232b35"]{stroke:#e3e8ee}
html[data-tema=acik] .conf-ok{background:#1b8f4a10}html[data-tema=acik] .conf-warn{background:#a86f0010}html[data-tema=acik] .conf-bad{background:#cf2d2d10}
html[data-tema=acik] .conf li{border-top-color:#00000012}
html[data-tema=acik] select,html[data-tema=acik] textarea,html[data-tema=acik] input[type=text],html[data-tema=acik] input[type=number]{background:#fff;color:var(--tx)}
html[data-tema=acik] .cam3d{background:linear-gradient(135deg,#fff1e8,#fff);color:#c2410c}
html[data-tema=acik] .vtools button{background:#ffffffe6;color:var(--tx)}
html[data-tema=acik] #capMsg small{color:#3d4652}
html[data-tema=acik] .sheet,html[data-tema=acik] .modal{background:#0006}
.cozum{display:flex;gap:14px;align-items:flex-start;border:1px solid;border-radius:14px;padding:13px;margin:4px 0 12px}
.cz-bad{border-color:#ff5a5a66;background:#ff5a5a10}.cz-warn{border-color:#ffc24b66;background:#ffc24b10}
.cmini{width:118px;flex:none}.cmini .mpap,#capRing .mpap{fill:#f4f4f2}.cmini .mwin,#capRing .mwin{fill:none;stroke:#9aa7b5;stroke-width:1;stroke-dasharray:4 3}
#capRing .mg{fill:#1fa85a}#capRing .mr{fill:#e5484d}
.cmini .mg,.cmap .mg{fill:#1fa85a}.cmini .mr,.cmap .mr{fill:#e5484d}
.cz-m{flex:1;min-width:0}.cz-m b{display:flex;gap:6px;align-items:center;font-size:15.5px}.cz-bad .cz-m b{color:var(--err)}.cz-warn .cz-m b{color:var(--warn)}
.cz-m p{margin:6px 0 8px;font-size:14px;line-height:1.4;color:var(--tx)}.cz-n{display:block;color:var(--mut);font-size:12px;margin-bottom:9px}
.cz-d{margin-top:8px;color:var(--mut);font-size:11.5px}.cz-d summary{cursor:pointer}
.kpan{position:absolute;left:10px;right:10px;bottom:10px;background:var(--pan);border:1px solid var(--acc);border-radius:14px;padding:11px 12px;box-shadow:0 8px 30px #0008;z-index:5;max-width:420px}
.kp-t{display:flex;align-items:center;gap:7px;margin-bottom:8px}.kp-t small{color:var(--mut);margin-left:auto;font-size:11.5px}
.kp-r{display:flex;align-items:center;gap:10px;margin:6px 0}.kp-r span{flex:1;color:var(--mut);font-size:13.5px}.kp-r span b{color:var(--tx);font-variant-numeric:tabular-nums}
.kp-r input{width:110px!important;text-align:right;font-variant-numeric:tabular-nums}
.kp-b{display:flex;gap:8px;margin-top:9px}.kp-b .btn{flex:1;justify-content:center}
.kozet{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mut);background:var(--pan2);border:1px solid var(--line);border-radius:10px;padding:7px 10px;margin:0 0 10px}.kozet span{flex:1}
.gonder{width:100%;justify-content:center;font-size:16px;padding:13px;margin:0 0 10px;font-weight:800;letter-spacing:.3px}
.btn.pri.g-warn{background:var(--warn);border-color:var(--warn);color:#1a1300}.btn.pri.g-bad{background:var(--pan2);border-color:var(--err);color:var(--err)}
html[data-tema=acik] #svg [stroke="#ffffff"]{stroke:#000}
html[data-tema=acik] .kpan{box-shadow:0 8px 30px #0003}
.tur{position:fixed;inset:0;background:#000b;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px}
.tur-in{background:var(--pan);border:1px solid var(--line);border-radius:20px;max-width:420px;width:100%;padding:18px 18px 16px;box-shadow:0 20px 60px #000a}
.tur-g{background:var(--pan2);border-radius:14px;padding:10px;margin-bottom:12px}.tur-g svg{width:100%;height:auto;display:block}
.tur-n{display:flex;gap:6px;justify-content:center;margin-bottom:10px}.tur-n i{width:7px;height:7px;border-radius:4px;background:var(--line);transition:.2s}.tur-n i.on{width:22px;background:var(--acc)}
.tur-a{color:var(--acc);font-weight:800;letter-spacing:1px;font-size:11.5px}.tur h3{margin:4px 0 6px;font-size:20px}.tur p{margin:0 0 12px;color:var(--mut);font-size:14.5px;line-height:1.5}.tur p b{color:var(--tx)}
.tur-b{display:flex;gap:8px;margin-top:6px}.tur-b .btn{flex:1;justify-content:center}
.arf{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.arf select{flex:1 1 120px;width:auto!important;font-size:13px;padding:7px 8px}
.arf-g{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mut);flex:1 1 100%}
.arg{display:flex;align-items:center;gap:7px;margin:12px 2px 6px;color:var(--mut);font-size:13px}.arg b{color:var(--tx)}.arg small{margin-left:auto}
.chip.ks{background:#7fd4ff1c;color:var(--acc2);border-color:#7fd4ff55}
.kesk2{border:1px solid #ff6a2b55;background:#ff6a2b0d;border-radius:12px;padding:8px 10px;margin:10px 0}.kesk2 .r1{display:flex;align-items:center;gap:8px;font-size:14.5px}.kesk2 .r1 span{flex:1}.kesk2 .btn.sm{padding:7px 12px}.kesk2 summary{color:var(--mut);font-size:12.5px;cursor:pointer;margin-top:4px}.kesk2 small{display:block;color:var(--mut);font-size:12.5px;margin-top:4px}
.kesk{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--pan2);border-radius:12px;padding:10px 12px;margin:0 0 12px}.kesk>div{flex:1}.kesk small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
.fixbox{border:1px dashed var(--line);border-radius:12px;padding:10px 12px;margin:10px 0}.fixbox>b{font-size:13.5px}.fixbox>small{display:block;color:var(--mut);font-size:12px;margin:2px 0 4px}
.tgl{display:flex;gap:10px;align-items:flex-start;padding:7px 0;cursor:pointer}.tgl input{width:20px!important;height:20px;margin-top:2px;accent-color:var(--acc);flex:none}.tgl span b{display:block;font-size:14px;font-weight:600}.tgl span small{color:var(--mut);font-size:12px;line-height:1.35}
html[data-tema=acik] .lens{box-shadow:0 6px 24px #0005}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  W.temaUygula();
})(window);
