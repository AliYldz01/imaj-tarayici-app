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
      let k = 0, tx, ty, b;
      do {
        const d = r0 + (22 + 14 * k) * u;
        tx = px + dx * d; ty = py + dy * d;
        const right = dx >= -0.2;
        b = { x: right ? tx + 6 * u : tx - 6 * u - w, y: -ty - h / 2, w, h, right };
        k++;
      } while (hit(b) && k < 12);
      boxes.push(b);
      const sx = px + dx * r0, sy = py + dy * r0, ex = b.right ? b.x - 2 * u : b.x + w + 2 * u;
      g += `<path d="M${sx} ${-sy}L${tx} ${-ty}L${ex} ${-ty}" fill="none" stroke="${lc}" stroke-width="${u}"/><circle cx="${sx}" cy="${-sy}" r="${1.8 * u}" fill="${lc}"/>`;
      lines.forEach((t, i) => {
        g += `<text x="${b.right ? b.x + 2 * u : b.x + w - 2 * u}" y="${-ty + (i - (lines.length - 1) / 2) * fs * 1.25 + fs * 0.35}" fill="${color}" font-size="${fs}" font-weight="700" text-anchor="${b.right ? 'start' : 'end'}" paint-order="stroke" stroke="${bg}" stroke-width="${3 * u}">${t}</text>`;
      });
    };
    // dış ölçü okları için yer ayır (üst ve sol)
    boxes.push({ x: x0 - 1e3, y: -y1 - 60 * u, w: 2e3 + x1 - x0, h: 40 * u });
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
      callout(c[0], c[1], dx, dy, hg.d / 2, lines, col);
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
html[data-tema=acik] .lens{box-shadow:0 6px 24px #0005}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  W.temaUygula();
})(window);
