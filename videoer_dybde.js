// Dybdevideoer til forklaringsvideoene (videoer.js): én video per pensumpunkt, hengt på en del av oversiktsvideoen.
// Hver dybdevideo følger samme mal: hva vi ANTAR om virkeligheten, hva vi TJENER på det, og hva vi TAPER.
// Der det er relevant tegnes modellen i 3D (enkel ortografisk projeksjon). Eksemplene er generelle, uten tall fra øvinger
// eller semesteroppgave. Kurver og søyler er prinsippskisser og er merket slik. Tidene er sekunder i lydsporet lyd/<id>.mp3.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil) return;
  const {W, H, C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, boks, rulle, nett, hake, kryss, merke, graf, kurve, bjelke, ramme, illustr, S1} = VD.T;
  const PI = Math.PI;
  const BL = 'rgba(31,111,191,0.18)', RO = 'rgba(209,68,47,0.18)', ORA = 'rgba(217,115,13,0.2)';

  // ---------- Felles hjelpere ----------
  function tag(g, s, c){ g.save(); g.font = '600 19px system-ui, "Segoe UI", sans-serif'; const w = g.measureText(s).width + 20; g.restore(); merke(g, s, 18 + w/2, 34, c || C.bl, 19); }
  // Kamera: x mot høyre, y opp, z mot deg. Gir [skjerm-x, skjerm-y, dybde].
  function kam(cx, cy, s, yaw, pitch){ const ca = Math.cos(yaw), sa = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    return p=>{ const x = p[0]*ca + p[2]*sa, z = -p[0]*sa + p[2]*ca; return [cx + s*x, cy - s*(p[1]*cp - z*sp), p[1]*sp + z*cp]; }; }
  const fl = (g, P, pts, fyll, c, lw, dash)=>sti(g, pts.map(P), c, lw == null ? 2 : lw, dash, fyll);
  const l3 = (g, P, a, b, c, w, dash)=>{ const p = P(a), q = P(b); linje(g, p[0], p[1], q[0], q[1], c, w, dash); };
  const p3 = (g, P, a, b, c, w)=>{ const p = P(a), q = P(b); pil(g, p[0], p[1], q[0], q[1], c, w); };
  const LYS3 = {t:'#eef2f6', f:'#d5dde5', s:'#bcc7d2'};
  function flater(a, b){ const [x0, y0, z0] = a, [x1, y1, z1] = b; return [
    [[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], 't'], [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], 't'],
    [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 'f'], [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], 'f'],
    [[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], 's'], [[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], 's']]; }
  function boks3(g, P, a, b, f, c, lw){ f = f || LYS3; flater(a, b).map(q=>({q, d:q[0].reduce((s, p)=>s + P(p)[2], 0)})).sort((u, v)=>u.d - v.d).forEach(o=>fl(g, P, o.q[0], f[o.q[1]], c || C.st, lw == null ? 2 : lw)); }
  function kanter3(g, P, a, b, c, w, dash){ const [x0, y0, z0] = a, [x1, y1, z1] = b; [[x0, x1], [y0, y1], [z0, z1]]; [y0, y1].forEach(y=>[z0, z1].forEach(z=>l3(g, P, [x0, y, z], [x1, y, z], c, w, dash))); [x0, x1].forEach(x=>[z0, z1].forEach(z=>l3(g, P, [x, y0, z], [x, y1, z], c, w, dash))); [x0, x1].forEach(x=>[y0, y1].forEach(y=>l3(g, P, [x, y, z0], [x, y, z1], c, w, dash))); }
  function nett3(g, P, y, x0, x1, z0, z1, nx, nz, c, lw){ for(let i = 0; i <= nx; i++){ const x = mix(x0, x1, i/nx); l3(g, P, [x, y, z0], [x, y, z1], c, lw); } for(let j = 0; j <= nz; j++){ const z = mix(z0, z1, j/nz); l3(g, P, [x0, y, z], [x1, y, z], c, lw); } }

  // ---------- Symmetri ----------
  // Platen fra øving 3 (1000 x 300, hull Ø100) liggende i xz-planet. klipp = [x0, x1, z0, z1] er den delen som tegnes.
  function plate3(g, P, klipp, y, fyll, c){ const [x0, x1, z0, z1] = klipp, bane = pts=>pts.forEach((q, i)=>{ const p = P([q[0], y, q[1]]); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); });
    const ring = []; for(let i = 0; i <= 40; i++){ const a = i/40*PI*2; ring.push([50*Math.cos(a), 50*Math.sin(a)]); }
    g.save(); g.beginPath(); bane([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]); g.closePath(); g.clip();
    g.beginPath(); bane([[-500, -150], [500, -150], [500, 150], [-500, 150]]); g.closePath(); bane(ring); g.closePath(); g.fillStyle = fyll; g.fill('evenodd');
    if(c){ g.beginPath(); bane(ring); g.strokeStyle = c; g.lineWidth = 2.5; g.stroke(); } g.restore();
    if(c) [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]].forEach(k=>{ for(let i = 0; i < 40; i++){ const a = [mix(k[0][0], k[1][0], i/40), mix(k[0][1], k[1][1], i/40)], b = [mix(k[0][0], k[1][0], (i + 1)/40), mix(k[0][1], k[1][1], (i + 1)/40)], m = [(a[0] + b[0])/2, (a[1] + b[1])/2]; if(m[0]*m[0] + m[1]*m[1] > 2500) l3(g, P, [a[0], y, a[1]], [b[0], y, b[1]], c, 2.5); } }); }
  const plate3t = (g, P, klipp)=>{ plate3(g, P, klipp, -16, '#b9c4cf', C.st); plate3(g, P, klipp, 0, C.lys, C.st); };
  // Kvartmodellen sett rett forfra. (X, Y) er øvre venstre hjørne, hullet ligger nede til venstre.
  function kvart(g, X, Y, sc, fin, varm){ const w = 500*sc, h = 150*sc, r = 50*sc, yb = Y + h;
    const bane = ()=>{ g.beginPath(); g.moveTo(X, Y); g.lineTo(X + w, Y); g.lineTo(X + w, yb); g.lineTo(X + r, yb); g.arc(X, yb, r, 0, -PI/2, true); g.closePath(); };
    g.save(); bane(); g.fillStyle = C.lys; g.fill(); g.clip(); nett(g, X, Y, w, h, fin ? 20 : 6, fin ? 6 : 2, C.gra, 1);
    if(fin){ sirkel(g, X, yb, r*2.8, C.lys); [1.5, 2.1, 2.8].forEach(k=>sirkel(g, X, yb, r*k, null, C.bl, 1.3)); for(let i = 0; i <= 10; i++){ const a = -i*PI/20; linje(g, X + r*Math.cos(a), yb + r*Math.sin(a), X + r*2.8*Math.cos(a), yb + r*2.8*Math.sin(a), C.bl, 1.2); } }
    if(varm){ const rg = g.createRadialGradient(X, yb - r, 2, X, yb - r, r*1.5); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(X, Y, w, h); }
    g.restore(); g.save(); bane(); g.strokeStyle = C.st; g.lineWidth = 2.5; g.stroke(); g.restore();
    linje(g, X, Y - 12, X, yb - r, C.bl, 2.5, [8, 6]); linje(g, X + r, yb, X + w + 12, yb, C.bl, 2.5, [8, 6]); }
  function helplate(g, x, y, w, h, r, varm){ const cx = x + w/2, cy = y + h/2; rekt(g, x, y, w, h, C.lys, C.st, 2.5); nett(g, x, y, w, h, 12, 4, C.gra, 1);
    if(varm) [-1, 1].forEach(s=>{ const rg = g.createRadialGradient(cx, cy + s*r, 1, cx, cy + s*r, r*1.5); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(cx - r*2, cy - r*2.6, r*4, r*5.2); });
    sirkel(g, cx, cy, r, C.hv, C.st, 2.5); }
  function svai(g, x, y, w, h, dx, c, lw, dash){ [x, x + w].forEach(xb=>{ const pts = []; for(let i = 0; i <= 16; i++){ const s = i/16; pts.push([xb + dx*(1 - Math.cos(PI*s))/2, y + h - h*s]); } sti(g, pts, c, lw, dash); }); linje(g, x + dx, y, x + w + dx, y, c, lw, dash); }

  const sym = [
    (g, t)=>{ tag(g, 'Antar'); const P = kam(285, 235, 0.4, -0.5 + 0.08*Math.sin(t*0.6), 0.9); plate3t(g, P, [-500, 500, -150, 150]);
      alfa(g, vis(t, 1.4, 5), ()=>{ plate3(g, P, [0, 500, 0, 150], 0, 'rgba(31,111,191,0.45)', C.bl); txt(g, 'en del  →  hele svaret', 285, 390, 21, C.bl); });
      alfa(g, inn(t, 5.2), ()=>{ l3(g, P, [0, 0, -210], [0, 0, 210], C.bl, 2.5, [8, 6]); l3(g, P, [-560, 0, 0], [560, 0, 0], C.bl, 2.5, [8, 6]); });
      alfa(g, inn(t, 6.4), ()=>txt(g, 'Symmetrisk?', 600, 110, 21, C.sv, 'left'));
      ['geometri', 'materiale', 'opplagre', 'last'].forEach((s, i)=>alfa(g, inn(t, [8.64, 9.76, 10.88, 12][i]), ()=>{ hake(g, 612, 160 + i*46, 20); txt(g, s, 634, 160 + i*46, 21, C.sv, 'left'); }));
      alfa(g, inn(t, 12), ()=>{ p3(g, P, [505, 0, 0], [660, 0, 0]); p3(g, P, [-505, 0, 0], [-660, 0, 0]); const a = P([-600, 0, 0]), b = P([600, 0, 0]); txt(g, 'F', a[0] + 6, a[1] - 22, 17, C.last); txt(g, 'F', b[0] - 6, b[1] + 24, 17, C.last); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const P = kam(235, 205, 0.6, -0.5 + 0.08*Math.sin(t*0.6), 0.9), u = ph(t, 14.88, 16.8);
      alfa(g, 1 - u, ()=>{ const Q = kam(235 - 80*u, 205 + 14*u, 0.6, -0.5 + 0.08*Math.sin(t*0.6), 0.9); plate3t(g, Q, [-500, 0, -150, 150]); });
      plate3t(g, P, [0, 500, -150, 150]);
      alfa(g, inn(t, 14.9), ()=>{ fl(g, P, [[0, -70, -215], [0, 150, -215], [0, 150, 215], [0, -70, 215]], 'rgba(31,111,191,0.16)', C.bl, 2, [8, 6]); const p = P([0, 150, -215]); txt(g, 'symmetriplan', p[0], p[1] - 16, 17, C.bl); });
      alfa(g, inn(t, 17.6), ()=>[-100, 100].forEach(z=>{ p3(g, P, [0, 0, z], [-150, 0, z], C.last, 3.5); const m = P([-85, 0, z]); kryss(g, m[0], m[1], 20); }));
      alfa(g, inn(t, 19.3), ()=>{ p3(g, P, [0, 0, 100], [0, 120, 100], C.gr, 3.5); p3(g, P, [0, 0, 60], [0, 0, 250], C.gr, 3.5); });
      alfa(g, inn(t, 21.36), ()=>merke(g, 'låst vinkelrett på planet', 170, 415, C.last, 18)); alfa(g, inn(t, 19.3), ()=>merke(g, 'fri langs planet', 420, 415, C.gr, 18));
      alfa(g, inn(t, 24.24), ()=>{ merke(g, 'skall og bjelke', 690, 70, C.or, 18); l3(g, P, [0, 0, -260], [0, 0, 300], C.or, 2.5); l3(g, P, [0, -60, 0], [0, 210, 0], C.or, 2.5); });
      alfa(g, inn(t, 26.5), ()=>{ [[0, 0, -260], [0, 210, 0]].forEach(q=>{ const p = P(q); bue(g, p[0], p[1], 15, 0.6, 5.4, C.or, 3.5); kryss(g, p[0], p[1], 18); }); txt(g, 'lås også rotasjon om', 690, 106, 17, C.sv); txt(g, 'aksene i planet', 690, 130, 17, C.sv); }); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const x = 70, y = 90, w = 340, h = 102, cx = x + w/2, cy = y + h/2, u1 = inn(t, 31.2, 0.8), u2 = inn(t, 34.8, 0.8);
      helplate(g, x, y, w, h, 17); alfa(g, 0.8*u1, ()=>rekt(g, x - 3, y - 3, w/2 + 3, h + 6, C.hv)); alfa(g, 0.8*u2, ()=>rekt(g, cx, cy, w/2 + 3, h/2 + 3, C.hv));
      alfa(g, u1, ()=>linje(g, cx, y - 20, cx, y + h + 20, C.bl, 2.5, [8, 6])); alfa(g, u2, ()=>linje(g, x - 14, cy, x + w + 14, cy, C.bl, 2.5, [8, 6]));
      alfa(g, vis(t, 31.6, 36.7), ()=>txt(g, 'halv modell: ½ så mange frihetsgrader', 240, 250, 19, C.gr));
      alfa(g, inn(t, 36.8), ()=>txt(g, 'kvart modell: ¼ så mange', 240, 250, 19, C.gr));
      alfa(g, inn(t, 37.68, 0.9), ()=>{ pil(g, cx + w/4, cy + 4, 470, 262, C.gra, 2.5); kvart(g, 410, 270, 0.62, true); txt(g, 'finere mesh der det trengs', 565, 398, 19, C.bl); });
      alfa(g, inn(t, 40.48), ()=>{ pil(g, x + w + 6, cy, x + w + 52, cy, C.last, 3.5); pil(g, x - 6, cy, x - 52, cy, C.last, 3.5); txt(g, 'F', x + w + 36, cy - 22, 16, C.last); txt(g, 'F', x - 30, cy - 22, 16, C.last);
        pil(g, 726, 316, 778, 316, C.last, 3.5); txt(g, 'F / 2', 752, 292, 17, C.last); txt(g, 'lasten deles også', 240, 290, 19, C.last); }); },
    (g, t)=>{ tag(g, 'Taper', C.last);
      alfa(g, inn(t, 44.48), ()=>{ ramme(g, 90, 180, 220, 150); linje(g, 200, 110, 200, 375, C.bl, 2.5, [8, 6]); ramme(g, 490, 180, 220, 150, C.gra, 7); linje(g, 600, 110, 600, 375, C.bl, 2.5, [8, 6]); });
      alfa(g, inn(t, 46.8), ()=>{ pil(g, 268, 95, 268, 170); txt(g, 'F', 290, 112, 22, C.last); txt(g, 'skjev last', 200, 408, 20, C.sv); });
      alfa(g, inn(t, 48.3), ()=>{ [490, 710].forEach(xx=>pil(g, xx, 95, xx, 170)); svai(g, 490, 180, 220, 150, 34 + 8*Math.sin(t*3), C.last, 4, [9, 6]); txt(g, 'knekkform til siden', 600, 408, 20, C.sv); });
      alfa(g, inn(t, 50.3), ()=>{ kryss(g, 200, 255, 60); kryss(g, 600, 255, 60); txt(g, 'finnes ikke i en halv modell', 400, 60, 21, C.last); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: plate med hull', 400, 78, 21, C.sv);
      helplate(g, 50, 170, 320, 96, 16, true); txt(g, 'hele platen', 210, 300, 18, C.st); kvart(g, 450, 165, 0.62, true, true); txt(g, 'kvartmodellen', 605, 300, 18, C.st);
      alfa(g, inn(t, 55.4), ()=>txt(g, 'kvart modell', 605, 345, 22, C.last)); alfa(g, inn(t, 57.6), ()=>{ txt(g, 'hele platen', 210, 345, 22, C.last); txt(g, '=', 408, 345, 34, C.gr); hake(g, 408, 395, 30); txt(g, 'samme spenning ved hullkanten', 408, 430, 16, C.gr); });
      },
  ];

  // ---------- Bjelkeantakelsen ----------
  function ibjelke3(g, P, L, h, b){ const tf = h*0.22, tw = b*0.16; boks3(g, P, [-L, -h, -b], [L, -h + tf, b]); boks3(g, P, [-L, -h + tf, -tw], [L, h - tf, tw]); boks3(g, P, [-L, h - tf, -b], [L, h, b]); }
  function iprofil(g, x, y, s, c){ rekt(g, x - s, y - s, 2*s, s*0.3, c || C.st); rekt(g, x - s*0.15, y - s*0.7, s*0.3, s*1.4, c || C.st); rekt(g, x - s, y + s*0.7, 2*s, s*0.3, c || C.st); }
  const bpt = (x1, x2, y, d, s)=>{ const L = x2 - x1, dy = d*PI/L*Math.cos(PI*s), m = Math.hypot(1, dy); return {x:x1 + L*s, y:y + d*Math.sin(PI*s), nx:-dy/m, ny:1/m}; };
  function boyd(g, x1, x2, y, h, d){ const top = [], bun = []; for(let i = 0; i <= 40; i++){ const p = bpt(x1, x2, y, d, i/40); top.push([p.x - p.nx*h/2, p.y - p.ny*h/2]); bun.unshift([p.x + p.nx*h/2, p.y + p.ny*h/2]); } sti(g, top.concat(bun), C.st, 2.5, null, C.lys); }
  function skiver(g, x1, x2, y, h, d, n, c, lw){ for(let k = 1; k < n; k++){ const p = bpt(x1, x2, y, d, k/n); linje(g, p.x - p.nx*h/2, p.y - p.ny*h/2, p.x + p.nx*h/2, p.y + p.ny*h/2, c, lw); } }
  function utsnitt(g, cx, cy, gam, c, vinkel){ g.save(); g.translate(cx, cy); g.rotate(-0.2); rekt(g, -150, -55, 300, 110, C.lys, C.st, 2.5); linje(g, -168, 0, 168, 0, C.sv, 2, [9, 6]);
    if(vinkel === 'rett') sti(g, [[20, 0], [20, -20], [0, -20]], C.sv, 2); if(vinkel === 'gamma'){ linje(g, 0, -86, 0, 86, C.gra, 2, [6, 5]); if(gam > 0.02){ g.save(); g.strokeStyle = C.last; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 78, -PI/2, -PI/2 + gam); g.stroke(); g.restore(); txt(g, 'γ', 78*Math.sin(gam/2) + 8, -96, 22, C.last); } }
    g.save(); g.rotate(gam); rekt(g, -5, -72, 10, 144, c); g.restore(); g.restore(); }

  const bjelkeD = [
    (g, t)=>{ tag(g, 'Antar'); const u = ph(t, 2.56, 4.6), P = kam(400, 190, 150, -0.6 + 0.1*Math.sin(t*0.7), 0.45);
      alfa(g, 1 - u, ()=>ibjelke3(g, P, 1.7, 0.42, 0.3));
      alfa(g, u, ()=>{ l3(g, P, [-1.7, 0, 0], [1.7, 0, 0], C.st, 5); for(let i = 0; i <= 4; i++){ const p = P([-1.7 + i*0.85, 0, 0]); sirkel(g, p[0], p[1], 7, C.sv); } txt(g, 'en linje med noder', 400, 270, 20, C.st); });
      alfa(g, inn(t, 6.2), ()=>{ iprofil(g, 350, 360, 34); txt(g, '?', 430, 360, 60, C.bl); txt(g, 'tverrsnittet', 560, 360, 21, C.sv); }); },
    (g, t)=>{ tag(g, 'Antar'); const d = 38*ph(t, 15.84, 17.6), gr = inn(t, 19.1); boyd(g, 120, 680, 140, 80, d); boks(g, 120, 182); rulle(g, 680, 182);
      alfa(g, inn(t, 13.12, 0.8), ()=>skiver(g, 120, 680, 140, 80, d, 10, gr > 0.5 ? C.gr : C.bl, 3.5));
      alfa(g, inn(t, 15.84), ()=>pil(g, 400, 46 + d, 400, 96 + d));
      alfa(g, gr, ()=>merke(g, 'skivene vipper, men er fortsatt plane', 400, 258, C.gr, 18));
      alfa(g, inn(t, 20.72), ()=>{ const x = 250, y = 348, h = 116; linje(g, x, y - h/2 - 6, x, y + h/2 + 6, C.sv, 2.5); sti(g, [[x, y - h/2], [x - 80, y - h/2], [x + 80, y + h/2], [x, y + h/2]], C.bl, 2.5, null, BL); [-2, -1, 1, 2].forEach(i=>pil(g, x, y + i*h/4.4, x + i*34, y + i*h/4.4, C.bl, 2.5)); txt(g, 'trykk', x - 124, y - h/2 + 10, 17, C.st, 'center', 500); txt(g, 'strekk', x + 128, y + h/2 - 10, 17, C.st, 'center', 500); txt(g, 'tøyning ε: lineær over høyden', x, y + h/2 + 26, 17, C.bl); });
      alfa(g, inn(t, 24), ()=>txt(g, 'σ = M / W', 600, 348, 38, C.sv)); },
    (g, t)=>{ tag(g, 'Antar'); merke(g, 'Euler-Bernoulli', 210, 84, C.bl, 20); utsnitt(g, 210, 225, 0, C.bl, t > 29.84 ? 'rett' : null);
      alfa(g, inn(t, 29.84), ()=>txt(g, '90° på aksen', 210, 340, 19, C.bl)); alfa(g, inn(t, 31.92), ()=>{ txt(g, 'skjærdeformasjon neglisjert', 210, 372, 18, C.sv); txt(g, 'γ = 0', 210, 404, 22, C.last); });
      alfa(g, inn(t, 35.36), ()=>{ merke(g, 'Timoshenko', 590, 84, C.or, 20); const gam = 0.2*ph(t, 36.4, 38); utsnitt(g, 590, 225, gam, C.or, 'gamma'); });
      alfa(g, inn(t, 38.4), ()=>{ txt(g, 'skiven vipper litt ekstra', 590, 340, 19, C.or); txt(g, 'skjærdeformasjon med', 590, 372, 18, C.sv); txt(g, 'γ ≠ 0', 590, 404, 22, C.last); }); },
    (g, t)=>{ tag(g, 'Taper', C.last); const y0 = 385, sk = (x, hB, hS, u)=>{ rekt(g, x, y0 - hB, 56, hB, C.bl); if(hS*u > 0.5) rekt(g, x, y0 - hB - hS*u, 56, hS*u, C.or); };
      alfa(g, inn(t, 40.7), ()=>{ txt(g, 'lang og slank', 200, 92, 20, C.sv); bjelke(g, 60, 340, 125, 9, 8); boks(g, 60, 130); rulle(g, 340, 130); linje(g, 80, y0, 320, y0, C.sv, 2.5); sk(110, 150, 0, 1); sk(234, 150, 5, 1); txt(g, 'E-B', 138, y0 + 18, 16, C.st); txt(g, 'Timoshenko', 262, y0 + 18, 16, C.st); });
      alfa(g, inn(t, 43.1), ()=>merke(g, 'forskjell ≈ 0', 200, 205, C.gr, 18));
      alfa(g, inn(t, 44.32), ()=>{ rekt(g, 520, 62, 160, 84, C.lys, C.st, 2.5); txt(g, 'kort og høy', 600, 104, 20, C.sv); boks(g, 532, 146); rulle(g, 668, 146); linje(g, 480, y0, 720, y0, C.sv, 2.5); sk(510, 90, 0, 1); sk(634, 90, 72, ph(t, 46.2, 47.7)); txt(g, 'E-B', 538, y0 + 18, 16, C.st); txt(g, 'Timoshenko', 662, y0 + 18, 16, C.st); });
      alfa(g, inn(t, 47.7), ()=>{ linje(g, 510, y0 - 162, 566, y0 - 162, C.last, 2.5, [6, 5]); pil(g, 538, y0 - 96, 538, y0 - 156, C.last, 3); merke(g, 'E-B: for liten nedbøyning', 600, 204, C.last, 17); });
      alfa(g, inn(t, 41.5), ()=>{ rekt(g, 60, 424, 16, 16, C.bl); txt(g, 'bøyning', 84, 433, 15, C.st, 'left', 500); }); alfa(g, inn(t, 46.2), ()=>{ rekt(g, 160, 424, 16, 16, C.or); txt(g, 'skjær', 184, 433, 15, C.st, 'left', 500); }); txt(g, 'nedbøyning', 400, 433, 15, C.st, 'center', 500); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); const A = [250, 96], F1 = [120, 350], F2 = [380, 350], m = (p, q, u)=>[mix(p[0], q[0], u), mix(p[1], q[1], u)], K1 = m(A, F1, 0.55), K2 = m(A, F2, 0.55);
      [[A, F1], [A, F2], [K1, K2]].forEach(k=>linje(g, k[0][0], k[0][1], k[1][0], k[1][1], C.st, 6)); [A, F1, F2, K1, K2].forEach(p=>sirkel(g, p[0], p[1], 7, C.sv)); boks(g, 120, 356); boks(g, 380, 356);
      pil(g, 250, 28, 250, 84); txt(g, 'F', 264, 40, 18, C.last, 'left');
      const ring = (p, s, lx, ly, al)=>{ sirkel(g, p[0], p[1], 24, null, C.last, 3, [7, 5]); txt(g, s, lx, ly, 18, C.last, al || 'left'); };
      alfa(g, inn(t, 57.2), ()=>ring(A, 'knutepunkt', 288, 112)); alfa(g, inn(t, 58.6), ()=>{ const p = m(A, F2, 0.8); sirkel(g, p[0], p[1], 6, C.hv, C.sv, 2); ring(p, 'hull', p[0] + 34, p[1]); }); alfa(g, inn(t, 59.36), ()=>ring(F1, 'sveis', 86, 330, 'right'));
      alfa(g, inn(t, 54.4), ()=>txt(g, 'bjelkemodellen ser ikke det lokale', 250, 420, 18, C.last));
      alfa(g, inn(t, 60.56), ()=>{ txt(g, 'Eksempel: en rammekonstruksjon', 620, 96, 16, C.st, 'center', 500); merke(g, 'bjelkemodell', 620, 140, C.bl, 20); });
      alfa(g, inn(t, 62.56), ()=>{ pil(g, 620, 164, 620, 200, C.sv, 3); txt(g, 'snittkrefter N, V, M', 620, 222, 20, C.sv); });
      alfa(g, inn(t, 65.2), ()=>{ pil(g, 620, 244, 620, 280, C.sv, 3); merke(g, 'skall', 570, 304, C.or, 20); merke(g, 'solid', 672, 304, C.or, 20); txt(g, 'detaljene', 620, 344, 18, C.sv); }); },
  ];

  // ---------- Skallantakelsen ----------
  const dia = (g, cx, y, h, a, b, c, fy)=>{ linje(g, cx, y - 8, cx, y + h + 8, C.sv, 2); sti(g, [[cx, y], [cx + a, y], [cx + b, y + h], [cx, y + h]], c, 2.5, null, fy); };
  const skall = [
    (g, t)=>{ tag(g, 'Antar'); const u = ph(t, 3.2, 5.6), hh = mix(0.24, 0, u), P = kam(400, 205, 150, -0.55 + 0.09*Math.sin(t*0.7), 0.6);
      alfa(g, inn(t, 6.24), ()=>kanter3(g, P, [-1.5, -0.24, -1], [1.5, 0.24, 1], C.gra, 1.5, [6, 5]));
      if(hh > 0.004) boks3(g, P, [-1.5, -hh, -1], [1.5, hh, 1]); else { fl(g, P, [[-1.5, 0, -1], [1.5, 0, -1], [1.5, 0, 1], [-1.5, 0, 1]], 'rgba(227,233,239,0.9)', C.st, 2.5); nett3(g, P, 0, -1.5, 1.5, -1, 1, 6, 4, C.bl, 1.3); }
      alfa(g, 1 - u, ()=>{ const a = P([1.56, 0.24, 1]), b = P([1.56, -0.24, 1]); linje(g, a[0] + 8, a[1], b[0] + 8, b[1], C.last, 3); txt(g, 't', a[0] + 26, (a[1] + b[1])/2, 24, C.last); });
      alfa(g, inn(t, 3.4), ()=>merke(g, 'tykkelsen t: bare et tall i egenskapene', 400, 395, C.last, 18));
      alfa(g, inn(t, 6.5), ()=>{ const p = P([0.9, 0, -1]); txt(g, 'midtplanet', p[0] + 30, p[1] - 58, 20, C.bl); pil(g, p[0] + 20, p[1] - 44, p[0] - 30, p[1] + 20, C.bl, 2.5); }); },
    (g, t)=>{ tag(g, 'Antar'); const x = 60, y = 115, w = 200, h = 180, th = 0.17*ph(t, 12.4, 14.2); rekt(g, x, y, w, h, C.lys, C.st, 2.5); linje(g, x - 12, y + h/2, x + w + 12, y + h/2, C.gra, 1.5, [6, 5]); txt(g, 'gjennom tykkelsen', x + w/2, y - 22, 16, C.st, 'center', 500);
      alfa(g, inn(t, 11.6), ()=>{ g.save(); g.translate(x + w/2, y + h/2); g.rotate(th); linje(g, 0, -h/2 - 16, 0, h/2 + 16, C.bl, 5); sirkel(g, 0, -h/2, 6, C.bl); sirkel(g, 0, h/2, 6, C.bl); g.restore(); txt(g, 'rett linje forblir rett', x + w/2, y + h + 40, 18, C.bl); });
      alfa(g, inn(t, 14.96), ()=>{ dia(g, 395, y, h, -15, 75, C.last, RO); txt(g, 'spenning', 425, y + h + 28, 18, C.last); txt(g, 'lineær', 425, y + h + 50, 15, C.st, 'center', 500); });
      alfa(g, inn(t, 18.56), ()=>txt(g, '=', 500, y + h/2, 32, C.sv));
      alfa(g, inn(t, 20.08), ()=>{ dia(g, 545, y, h, 30, 30, C.bl, BL); txt(g, 'membran', 560, y + h + 28, 18, C.bl); txt(g, 'lik hele veien', 560, y + h + 50, 15, C.st, 'center', 500); });
      alfa(g, inn(t, 23.6), ()=>{ txt(g, '+', 625, y + h/2, 32, C.sv); dia(g, 700, y, h, -45, 45, C.or, ORA); txt(g, 'bøyning', 700, y + h + 28, 18, C.or); txt(g, 'skifter fortegn', 700, y + h + 50, 15, C.st, 'center', 500); }); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); const x = 50, y = 150, w = 340, h = 140, cx = 500; rekt(g, x, y, w, h, C.lys, C.st, 2.5); linje(g, x, y + h/2, x + w, y + h/2, C.gra, 1.5, [6, 5]); dia(g, cx, y, h, -20, 100, C.last, RO); linje(g, cx + 40, y, cx + 40, y + h, C.bl, 2, [5, 4]);
      alfa(g, inn(t, 29.04), ()=>{ linje(g, x, y, x + w, y, C.last, 5); merke(g, 'Top', 220, y - 24, C.last, 19); sirkel(g, cx - 20, y, 7, C.last); txt(g, 'σm − σb', cx + 10, y - 26, 19, C.last); });
      alfa(g, inn(t, 29.76), ()=>{ linje(g, x, y + h, x + w, y + h, C.last, 5); merke(g, 'Bottom', 220, y + h + 24, C.last, 19); sirkel(g, cx + 100, y + h, 7, C.last); txt(g, 'σm + σb', cx + 60, y + h + 28, 19, C.last); });
      alfa(g, inn(t, 30.64), ()=>{ merke(g, 'Middle', 220, y + h/2, C.bl, 19); sirkel(g, cx + 40, y + h/2, 7, C.bl); txt(g, 'σm', cx + 56, y + h/2 - 2, 19, C.bl, 'left'); });
      alfa(g, inn(t, 33.2), ()=>txt(g, 'bare membran, bøyning = 0', cx + 56, y + h/2 + 24, 16, C.st, 'left', 500));
      alfa(g, inn(t, 27.6), ()=>txt(g, 'les av begge sider', 220, 380, 20, C.sv)); illustr(g); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const P1 = kam(215, 225, 105, -0.55, 0.62), P2 = kam(590, 225, 105, -0.55, 0.62), a = [-1.3, -0.15, -0.9], b = [1.3, 0.15, 0.9];
      merke(g, 'solid', 215, 96, C.st, 20); boks3(g, P1, a, b); nett3(g, P1, 0.15, -1.3, 1.3, -0.9, 0.9, 16, 11, C.st, 0.9);
      for(let i = 0; i <= 16; i++){ const xx = mix(-1.3, 1.3, i/16); l3(g, P1, [xx, -0.15, 0.9], [xx, 0.15, 0.9], C.st, 0.9); } for(let j = 0; j <= 11; j++){ const zz = mix(-0.9, 0.9, j/11); l3(g, P1, [1.3, -0.15, zz], [1.3, 0.15, zz], C.st, 0.9); } [-0.05, 0.05].forEach(yy=>{ l3(g, P1, [-1.3, yy, 0.9], [1.3, yy, 0.9], C.st, 0.9); l3(g, P1, [1.3, yy, -0.9], [1.3, yy, 0.9], C.st, 0.9); });
      alfa(g, inn(t, 39.2), ()=>txt(g, 'flere lag over tykkelsen', 215, 352, 19, C.sv)); alfa(g, inn(t, 42.2), ()=>txt(g, 'enorm modell', 215, 384, 21, C.last));
      alfa(g, inn(t, 43.52), ()=>{ merke(g, 'skall', 590, 96, C.bl, 20); fl(g, P2, [[-1.3, 0, -0.9], [1.3, 0, -0.9], [1.3, 0, 0.9], [-1.3, 0, 0.9]], C.lys, C.st, 2.5); nett3(g, P2, 0, -1.3, 1.3, -0.9, 0.9, 8, 5, C.bl, 1.4); });
      alfa(g, inn(t, 44.9), ()=>{ hake(g, 548, 366, 24); txt(g, 'ett lag', 572, 366, 21, C.gr, 'left'); }); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); ['spenning på tvers av tykkelsen', 'sveiser', 'kontakttrykk'].forEach((s, i)=>alfa(g, inn(t, [47.36, 50.4, 51.2][i]), ()=>{ kryss(g, 52, 100 + i*42, 18); txt(g, s, 76, 100 + i*42, 19, C.sv, 'left'); }));
      alfa(g, inn(t, 52.32), ()=>merke(g, 'holder bare når t er liten mot L og b', 200, 250, C.bl, 18));
      alfa(g, inn(t, 56.64), ()=>{ const P = kam(590, 230, 13, -0.6 + 0.07*Math.sin(t*0.7), 0.55); boks3(g, P, [-10, -3.5, -5], [10, 3.5, 5]); fl(g, P, [[-2.5, 3.5, -3.25], [2.5, 3.5, -3.25], [2.5, 3.5, 3.25], [-2.5, 3.5, 3.25]], '#5b6772', C.st, 2);
        txt(g, 'Eksempel: et skipsdekk', 590, 70, 16, C.st, 'center', 500); const p = P([0, -3.5, 5]); alfa(g, inn(t, 59.12), ()=>txt(g, 'store flater', p[0] - 10, p[1] + 26, 19, C.sv)); });
      alfa(g, inn(t, 57.68), ()=>merke(g, 'tynne plater', 590, 108, C.or, 19));
      alfa(g, inn(t, 59.6), ()=>txt(g, 't ≪ L', 200, 320, 26, C.sv)); alfa(g, inn(t, 60.7), ()=>{ hake(g, 96, 372, 24); txt(g, 'typisk skalltilfelle', 120, 372, 20, C.gr, 'left'); }); },
  ];

  // ---------- Lineære og kvadratiske elementer ----------
  // Element tegnet fra en avbildning f(ξ, η) → [x, y] med ξ, η i [-1, 1]. rett = rette kanter mellom nodene.
  function elem(g, f, mid, rett, fy, c){ const n = rett ? 1 : 16, pts = []; [[-1, -1, 1, 0], [1, -1, 0, 1], [1, 1, -1, 0], [-1, 1, 0, -1]].forEach(k=>{ for(let i = 0; i < n; i++) pts.push(f(k[0] + 2*k[2]*i/n, k[1] + 2*k[3]*i/n)); });
    sti(g, pts, c || C.st, 3, null, fy || C.lys); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(q=>{ const p = f(q[0], q[1]); sirkel(g, p[0], p[1], 8, C.sv); }); if(mid) [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(q=>{ const p = f(q[0], q[1]); sirkel(g, p[0], p[1], 8*mid, C.bl); }); }
  // Ren bøyning av en blokk: sidene dreier seg th, topp og bunn blir sirkelbuer.
  const boyf = (cx, cy, a, b, th)=>(xi, eta)=>{ if(th < 0.002) return [cx + a*xi, cy + b*eta]; const R = a/th, r = R + eta*b, fi = xi*th; return [cx + r*Math.sin(fi), cy - R + r*Math.cos(fi)]; };
  function rutef(g, f, nx, ny, c, lw){ for(let i = 0; i <= nx; i++){ const a = f(-1 + 2*i/nx, -1), b = f(-1 + 2*i/nx, 1); linje(g, a[0], a[1], b[0], b[1], c, lw); } for(let j = 0; j <= ny; j++){ const pts = []; for(let i = 0; i <= nx; i++) pts.push(f(-1 + 2*i/nx, -1 + 2*j/ny)); sti(g, pts, c, lw); } }
  const moment = (g, cx, cy, a)=>{ bue(g, cx - a - 34, cy, 22, PI*0.6, PI*1.4, C.last, 3.5); bue(g, cx + a + 34, cy, 22, PI*0.4, -PI*0.4 + PI*2, C.last, 3.5); };

  const orden = [
    (g, t)=>{ tag(g, 'Antar'); const f = (x, e)=>[215 + 95*x, 215 + 95*e]; elem(g, f);
      alfa(g, inn(t, 0.6), ()=>{ [[-1, -1, 26, -18], [1, -1, 34, 10], [1, 1, 18, 26], [-1, 1, -12, 30]].forEach(q=>{ const p = f(q[0], q[1]); pil(g, p[0], p[1], p[0] + q[2]*1.5, p[1] + q[3]*1.5, C.bl, 4); }); txt(g, 'kjent: forskyvning i nodene', 215, 385, 19, C.bl); });
      alfa(g, inn(t, 3.68), ()=>{ txt(g, '?', 215, 215, 80, C.or); txt(g, 'mellom nodene: en gjetning', 215, 415, 19, C.or); });
      alfa(g, inn(t, 5.6), ()=>{ graf(g, 470, 330, 280, 200, 'langs kanten', 'forskyvning u'); const l = s=>0.25 + (s - 0.08)/0.84*0.45, q = s=>l(s) + 1.1*(s - 0.08)*(0.92 - s); kurve(g, 470, 330, 260, 190, l, ph(t, 5.8, 6.8) * 0.92, C.gra, 3); kurve(g, 470, 330, 260, 190, q, ph(t, 6.6, 7.6)*0.92, C.bl, 3.5); [0.08, 0.92].forEach(s=>sirkel(g, 470 + 260*s, 330 - 190*l(s), 8, C.sv)); });
      alfa(g, inn(t, 6.88), ()=>merke(g, 'polynom', 610, 96, C.bl, 20)); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); const a = ph(t, 11.84, 13.3), f = (x, e)=>[210 + 95*x + a*(20*x*e + 12*e), 220 + 95*e + a*(14*x*e - 10*x)]; merke(g, 'lineært: noder i hjørnene', 210, 82, C.st, 18); elem(g, f, 0, true);
      alfa(g, inn(t, 11.84), ()=>txt(g, 'rette kanter', 210, 375, 20, C.sv));
      alfa(g, inn(t, 13.3), ()=>{ graf(g, 470, 200, 280, 110, 'langs kanten', 'u'); kurve(g, 470, 200, 260, 100, s=>0.15 + 0.7*s, ph(t, 13.4, 14.6), C.bl, 3.5); });
      alfa(g, inn(t, 15.84), ()=>{ graf(g, 470, 385, 280, 110, 'langs kanten', 'tøyning ε'); kurve(g, 470, 385, 260, 100, s=>0.5, ph(t, 16, 17.2), C.or, 3.5); merke(g, 'ε ≈ konstant', 640, 300, C.or, 18); }); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); const a = ph(t, 24, 25.4), f = (x, e)=>[210 + 95*x - a*16*x*e, 220 + 95*e + a*26*(x*x - 0.5)]; merke(g, 'kvadratisk: node midt på hver kant', 210, 82, C.bl, 18); elem(g, f, inn(t, 21.6, 0.4));
      alfa(g, inn(t, 24), ()=>txt(g, 'kantene kan krumme', 210, 375, 20, C.sv));
      alfa(g, inn(t, 24.4), ()=>{ graf(g, 470, 200, 280, 110, 'langs kanten', 'u'); kurve(g, 470, 200, 260, 100, s=>0.15 + 0.2*s + 0.6*s*s, ph(t, 24.5, 25.6), C.bl, 3.5); });
      alfa(g, inn(t, 25.6), ()=>{ graf(g, 470, 385, 280, 110, 'langs kanten', 'tøyning ε'); kurve(g, 470, 385, 260, 100, s=>0.15 + 0.7*s, ph(t, 25.7, 26.9), C.or, 3.5); merke(g, 'ε kan være lineær', 650, 360, C.or, 17); });
      alfa(g, inn(t, 27.92), ()=>txt(g, 'bedre der spenningen endrer seg raskt, og i bøyning', 400, 428, 18, C.gr)); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); const th1 = 0.34*ph(t, 33.6, 35.2), th2 = 0.34*ph(t, 35.9, 37.4), f1 = boyf(200, 185, 105, 52, th1), f2 = boyf(590, 185, 105, 52, th2);
      merke(g, 'virkeligheten', 220, 96, C.gr, 19); elem(g, f1, 0, false); moment(g, 200, 185, 105);
      alfa(g, inn(t, 35.52), ()=>{ merke(g, 'lineært element', 590, 96, C.or, 19); elem(g, f2, 0, true, '#fbe9d8'); moment(g, 590, 185, 105); });
      alfa(g, inn(t, 38.88), ()=>{ const p = f1(-1, 1), q = f1(-1, -1), r = f1(-0.8, 1), e1 = [(q[0] - p[0]), (q[1] - p[1])], n1 = Math.hypot(e1[0], e1[1]), e2 = [r[0] - p[0], r[1] - p[1]], n2 = Math.hypot(e2[0], e2[1]), s = 18; sti(g, [[p[0] + e1[0]/n1*s, p[1] + e1[1]/n1*s], [p[0] + e1[0]/n1*s + e2[0]/n2*s, p[1] + e1[1]/n1*s + e2[1]/n2*s], [p[0] + e2[0]/n2*s, p[1] + e2[1]/n2*s]], C.gr, 2.5); txt(g, 'hjørnene er 90°', 200, 268, 18, C.gr); });
      alfa(g, inn(t, 40.4), ()=>{ const p = f2(-1, 1), q = f2(-1, -1), r = f2(1, 1), bx = (r[0] - p[0]), by = (r[1] - p[1]), nb = Math.hypot(bx, by), L = 62, nx = by/nb, ny = -bx/nb, sx = q[0] - p[0], sy = q[1] - p[1], ns = Math.hypot(sx, sy);
        sti(g, [[p[0], p[1]], [p[0] + nx*L, p[1] + ny*L], [p[0] + sx/ns*L, p[1] + sy/ns*L]], C.last, 0, null, 'rgba(209,68,47,0.55)'); linje(g, p[0], p[1], p[0] + nx*L, p[1] + ny*L, C.last, 2.5, [6, 4]); txt(g, 'γ', p[0] - 14, p[1] - 70, 24, C.last); txt(g, 'falsk skjærtøyning', 590, 268, 18, C.last); });
      alfa(g, inn(t, 43.68), ()=>{ txt(g, 'energi', 150, 330, 18, C.sv, 'right'); rekt(g, 165, 314, 150, 32, C.bl); txt(g, 'bøyning', 240, 330, 16, C.hv); const w = 210*ph(t, 43.9, 45.2); rekt(g, 315, 314, w, 32, C.last); if(w > 150) txt(g, 'falsk skjær', 420, 330, 16, C.hv); });
      alfa(g, inn(t, 46.3), ()=>merke(g, 'altfor stivt', 640, 330, C.last, 19));
      alfa(g, inn(t, 48.48), ()=>merke(g, 'skjærlåsing (shear locking)', 400, 396, C.sv, 22)); illustr(g); },
    (g, t)=>{ tag(g, 'Kuren', C.gr); const th = 0.34;
      alfa(g, inn(t, 50.6), ()=>{ elem(g, boyf(150, 200, 95, 48, th), 1, false); txt(g, 'kvadratiske elementer', 150, 300, 19, C.sv); }); alfa(g, inn(t, 51.6), ()=>hake(g, 150, 345, 34));
      alfa(g, inn(t, 53.2), ()=>{ const f = boyf(420, 200, 95, 48, th), pts = []; [[-1, -1, 1, 0], [1, -1, 0, 1], [1, 1, -1, 0], [-1, 1, 0, -1]].forEach(k=>{ for(let i = 0; i < 6; i++) pts.push(f(k[0] + 2*k[2]*i/6, k[1] + 2*k[3]*i/6)); }); sti(g, pts, C.st, 3, null, C.lys); rutef(g, f, 6, 4, C.st, 1.6); txt(g, 'flere over tykkelsen', 420, 300, 19, C.sv); });
      alfa(g, inn(t, 54.4), ()=>hake(g, 420, 345, 34));
      alfa(g, inn(t, 55.52), ()=>{ merke(g, 'prisen', 670, 120, C.or, 20); pil(g, 600, 215, 600, 165, C.or, 4); txt(g, 'frihetsgrader', 618, 190, 19, C.sv, 'left'); }); alfa(g, inn(t, 57.6), ()=>{ pil(g, 600, 285, 600, 235, C.or, 4); txt(g, 'regnetid', 618, 260, 19, C.sv, 'left'); }); illustr(g); },
  ];

  // Ny del i d-bjelke (09.12): to måter å bøye seg på (linjal og kortstokk), tommelregel og hva Ansys bruker. Lokal tid fra BA.
  const BA = 51.78, BD = 35.54, skiftB = (f, d)=>(g, t)=>f(g, t - d);
  const bjelkeNy = (g, T)=>{ const t = T - BA, a1 = ph(t, 16.1, 16.6), a2 = ph(t, 23.3, 23.8); tag(g, 'Antar');
    alfa(g, 1 - a1, ()=>{ txt(g, 'en bjelke bøyer seg på to måter', 400, 62, 21, C.sv);
      alfa(g, inn(t, 4.48), ()=>{ const u = ph(t, 4.6, 6), pts = [], n = 30; for(let i = 0; i <= n; i++){ const q = i/n; pts.push([70 + 280*q, 190 + 46*u*Math.sin(PI*q)]); } sti(g, pts, '#e0a100', 16); sti(g, pts, C.sv, 1.5);
        for(let i = 1; i < 14; i++){ const q = i/14, x = 70 + 280*q, y = 190 + 46*u*Math.sin(PI*q), sl = 46*u*PI*Math.cos(PI*q)/280, nn = Math.hypot(1, sl); linje(g, x + sl*8/nn, y - 8/nn, x + sl*(i%2 ? 2 : -1)/nn, y - (i%2 ? 2 : -1)/nn, C.sv, 1.5); }
        merke(g, '1  krumming (bøyning)', 210, 110, C.bl, 18); txt(g, 'som en linjal', 210, 290, 18, C.st, 'center', 500); });
      alfa(g, inn(t, 6.88), ()=>{ const u = ph(t, 7.2, 8.8), n = 11; for(let i = 0; i < n; i++){ const y = 248 - i*10, dx = 5.5*u*i; rekt(g, 520 + dx, y, 130, 9, i%2 ? '#f4f6f8' : '#ffffff', C.st, 1.5); } pil(g, 470 + 0*u, 144, 512 + 55*u, 144, C.last, 4);
        merke(g, '2  skyves skjevt (skjær)', 600, 110, C.or, 18); txt(g, 'som en kortstokk', 600, 290, 18, C.st, 'center', 500); });
      alfa(g, inn(t, 11.12), ()=>{ sti(g, [[60, 320], [60, 332], [360, 332], [360, 320]], C.bl, 2.5); merke(g, 'Euler-Bernoulli: bare krummingen', 210, 358, C.bl, 18); });
      alfa(g, inn(t, 14.16), ()=>{ sti(g, [[60, 388], [60, 400], [740, 400], [740, 388]], C.or, 2.5); merke(g, 'Timoshenko: begge', 400, 424, C.or, 18); }); });
    const stolpe = (x, y, w, andel, tid)=>{ rekt(g, x, y, w*(1 - andel), 30, C.bl); const u = ph(t, tid, tid + 1.2); rekt(g, x + w*(1 - andel), y, w*andel*u, 30, C.or); };
    alfa(g, a1*(1 - a2), ()=>{ txt(g, 'hvor mye av nedbøyningen kommer fra hva?', 400, 62, 20, C.sv);
      alfa(g, inn(t, 16.48), ()=>{ txt(g, 'lang og slank', 150, 130, 19, C.sv); bjelke(g, 60, 340, 165, 8, 8); boks(g, 60, 170); rulle(g, 340, 170); stolpe(420, 150, 320, 0.03, 17); txt(g, 'nesten bare krumming', 580, 200, 17, C.bl); });
      alfa(g, inn(t, 19.84), ()=>{ txt(g, 'kort og høy', 150, 262, 19, C.sv); rekt(g, 130, 284, 140, 70, C.lys, C.st, 2.5); boks(g, 140, 354); rulle(g, 260, 354); stolpe(420, 300, 320, 0.42, 21.4); txt(g, 'skjevheten betyr mye', 580, 350, 17, C.or); });
      rekt(g, 420, 410, 14, 14, C.bl); txt(g, 'krumming', 442, 418, 15, C.st, 'left', 500); rekt(g, 540, 410, 14, 14, C.or); txt(g, 'skjær', 562, 418, 15, C.st, 'left', 500); });
    alfa(g, a2, ()=>{ txt(g, 'tommelregel', 400, 62, 21, C.sv); const x1 = 150, x2 = 650, y = 150, h = 44;
      rekt(g, x1, y, x2 - x1, h, C.lys, C.st, 2.5); boks(g, x1 + 10, y + h); rulle(g, x2 - 10, y + h);
      alfa(g, inn(t, 24.9), ()=>{ linje(g, x1, y - 22, x2, y - 22, C.bl, 2); linje(g, x1, y - 30, x1, y - 14, C.bl, 2); linje(g, x2, y - 30, x2, y - 14, C.bl, 2); txt(g, 'lengde L', 400, y - 38, 18, C.bl); });
      alfa(g, inn(t, 26.5), ()=>{ linje(g, x2 + 26, y, x2 + 26, y + h, C.or, 2); linje(g, x2 + 18, y, x2 + 34, y, C.or, 2); linje(g, x2 + 18, y + h, x2 + 34, y + h, C.or, 2); txt(g, 'høyde h', x2 + 44, y + h/2, 18, C.or, 'left'); });
      alfa(g, inn(t, 27.28), ()=>merke(g, 'L større enn 10 · h:  Euler-Bernoulli holder', 400, 268, C.bl, 20));
      alfa(g, inn(t, 29.04), ()=>txt(g, 'Ansys bruker Timoshenko', 400, 330, 21, C.or));
      alfa(g, inn(t, 31.2), ()=>merke(g, 'kort bjelke: litt større nedbøyning enn håndformelen', 400, 392, C.sv, 19)); });
    illustr(g); };

  // Nye deler i d-orden (09.12): buen tegnet med rette streker mot bøyelige linjaler, og når man bruker hva. Lokal tid fra OA og OB.
  const OA = 32.68, OD = 19.86, OB = 79.36, skiftO = (f, d)=>(g, t)=>f(g, t - d);
  const bueP = (cx, cy, R, u)=>{ const a = PI*(0.12 + 0.76*u); return [cx - R*Math.cos(a), cy - R*Math.sin(a)]; };
  const buePts = (cx, cy, R, u0, u1, n)=>{ const pts = []; for(let i = 0; i <= n; i++) pts.push(bueP(cx, cy, R, mix(u0, u1, i/n))); return pts; };
  const ordenNy = [
    (g, T)=>{ const t = T - OA, R = 165, cy = 330, c1 = 210, c2 = 590; tag(g, 'Eksempel', C.or);
      txt(g, 'tegn en bue', 400, 60, 21, C.sv);
      const venstre = n=>{ sti(g, buePts(c1, cy, R, 0, 1, 40), C.gra, 9); if(n === 2) for(let k = 0; k < 2; k++){ const pts = buePts(c1, cy, R, k/2, (k + 1)/2, 20); sti(g, pts.concat([pts[0]]), 'rgba(0,0,0,0)', 0.1, null, 'rgba(209,68,47,0.35)'); }
        const kn = buePts(c1, cy, R, 0, 1, n); sti(g, kn, C.sv, 3.5); kn.forEach(p=>sirkel(g, p[0], p[1], n > 4 ? 5 : 7, C.sv)); };
      alfa(g, 1 - inn(t, 3.3), ()=>sti(g, buePts(c1, cy, R, 0, 1, 40), C.gra, 9));
      const b = ph(t, 6.2, 7);
      alfa(g, inn(t, 3.44)*(1 - b), ()=>{ venstre(2); txt(g, 'få rette streker: kantete', c1, 370, 19, C.last); });
      alfa(g, b, ()=>{ venstre(8); txt(g, 'mange korte streker: treffer', c1, 370, 19, C.gr); });
      alfa(g, inn(t, 0.3), ()=>txt(g, 'med rette streker', c1, 110, 18, C.st, 'center', 500));
      alfa(g, inn(t, 9.2), ()=>merke(g, 'lineære elementer', c1, 412, C.st, 19));
      alfa(g, inn(t, 11.76), ()=>{ linje(g, 400, 95, 400, 425, C.gra, 1.5, [6, 6]); txt(g, 'med bøyelige linjaler', c2, 110, 18, C.st, 'center', 500); sti(g, buePts(c2, cy, R, 0, 1, 40), C.gra, 9);
        const u = ph(t, 13.4, 15); if(u > 0.02) sti(g, buePts(c2, cy, R, 0, u, 40), C.bl, 3.5); [0, 0.5, 1].forEach(q=>{ if(u >= q){ const p = bueP(c2, cy, R, q); sirkel(g, p[0], p[1], 7, C.sv); } }); [0.25, 0.75].forEach(q=>{ if(u >= q){ const p = bueP(c2, cy, R, q); sirkel(g, p[0], p[1], 6, C.bl); } }); });
      alfa(g, inn(t, 15.2), ()=>txt(g, 'to biter som kan krumme: treffer', c2, 370, 19, C.gr));
      alfa(g, inn(t, 17), ()=>merke(g, 'kvadratiske elementer', c2, 412, C.bl, 19)); illustr(g); },
    (g, T)=>{ const t = T - OB; tag(g, 'Valget', C.gr); txt(g, 'Når bruker du hva?', 400, 56, 24, C.sv, 'center', 700);
      const ikon = (x, y, kv)=>{ const s = 44; if(kv){ const pts = []; for(let i = 0; i <= 10; i++) pts.push([x + s*i/10, y - 7*Math.sin(PI*i/10)]); for(let i = 0; i <= 10; i++) pts.push([x + s - s*i/10, y + s + 7*Math.sin(PI*i/10)]); pts.push(pts[0]); sti(g, pts, C.st, 2.5, null, C.lys); [[s/2, -7], [s, s/2], [s/2, s + 7], [0, s/2]].forEach(q=>sirkel(g, x + q[0], y + q[1], 4.5, C.bl)); } else rekt(g, x, y, s, s, C.lys, C.st, 2.5); [[0, 0], [s, 0], [s, s], [0, s]].forEach(q=>sirkel(g, x + q[0], y + q[1], 5, C.sv)); };
      const rad = (x, y, s, tid, c)=>alfa(g, inn(t, tid), ()=>{ hake(g, x, y, 18); txt(g, s, x + 22, y, 18.5, c || C.sv, 'left', 500); });
      alfa(g, inn(t, 2.24), ()=>{ ikon(60, 92, true); merke(g, 'kvadratiske', 190, 104, C.bl, 20); txt(g, 'førstevalget', 190, 134, 16, C.st, 'center', 500); });
      rad(60, 186, 'når du skal lese av spenninger', 4.7); rad(60, 226, 'når noe bøyes', 6.56); rad(60, 266, 'krum geometri, som rundt et hull', 7.9);
      alfa(g, inn(t, 11.52), ()=>{ linje(g, 400, 90, 400, 350, C.gra, 1.5, [6, 6]); ikon(440, 92, false); merke(g, 'lineære', 560, 104, C.st, 20); txt(g, 'holder når', 560, 134, 16, C.st, 'center', 500); });
      rad(440, 186, 'du bare trenger forskyvninger', 13.4); rad(440, 226, 'rask grovsjekk', 15.1); rad(440, 266, 'store modeller, lang regnetid', 16.9);
      alfa(g, inn(t, 20), ()=>txt(g, 'da: finere mesh', 462, 306, 17, C.or, 'left', 600));
      alfa(g, inn(t, 21.9), ()=>txt(g, 'og flere elementer over tykkelsen', 462, 332, 17, C.or, 'left', 600));
      alfa(g, inn(t, 25.6), ()=>merke(g, 'Regel: bruk kvadratiske, med mindre du har en god grunn', 400, 402, C.sv, 20)); },
  ];

  // Hjelperne deles med videoer_dybde2.js og senere filer.
  VD.D = {tag, kam, fl, l3, p3, boks3, kanter3, nett3, kvart, helplate, elem, boyf, rutef, dia, iprofil, BL, RO, ORA};

  // ---------- Registrering ----------
  VD.leggTil({id:'d-sym', forelder:'ideal', deler:[3], tittel:'Symmetri: en del av modellen, hele svaret', steg:'Dybde', d:59.9, plakat:42, scener:sym, seg:[
    S1(0, 'Når kan du bruke symmetri?', 'Symmetri lar deg regne på en del av modellen og likevel få hele svaret. Men det gjelder bare når fire ting er symmetriske: geometrien, materialet, opplagrene og lasten.'),
    S1(13.36, 'Slik gjør du det', 'Slik gjør du det. Du kutter modellen i symmetriplanet. I snittet kan ingenting bevege seg på tvers av planet, så der låser du forskyvningen vinkelrett på planet. For skall og bjelker låser du også rotasjonene om aksene som ligger i planet.'),
    S1(29.92, 'Hva tjener du?', 'Hva tjener du? En halv modell har halvparten så mange frihetsgrader, og med to symmetriplan regner du på en kvart. Da har du råd til finere mesh der det trengs. Husk at lasten også deles.'),
    S1(43.2, 'Hva taper du?', 'Hva taper du? Alt som ikke er symmetrisk. En skjev last, eller en knekkform som vipper til siden, finnes ikke i en halv modell.'),
    S1(52.9, 'Eksempel: plate med hull', 'Et eksempel er en plate med hull. En kvart modell gir samme spenning ved hullkanten som hele platen.')],
    oppg:'Når kan du bruke symmetri, hvilke randbetingelser setter du i symmetriplanet, og hva kan en symmetrimodell aldri vise?', stikk:['Krever symmetrisk geometri, materiale, opplagre og last', 'I symmetriplanet: forskyvning vinkelrett på planet = 0', 'Skall og bjelke: også rotasjon om aksene i planet = 0', 'Gevinst: færre frihetsgrader, råd til finere mesh. Lasten deles også', 'Tap: usymmetrisk last og usymmetriske knekkformer finnes ikke i modellen', 'Eksempel: en kvart modell av en plate med hull gir samme spenning ved hullkanten som hele platen']});
  VD.leggTil({id:'d-bjelke', forelder:'element', deler:[1], tittel:'Bjelkeantakelsen: plane tverrsnitt', steg:'Dybde', d:101.54, plakat:22.5, scener:[bjelkeD[0], bjelkeD[1], bjelkeD[2], bjelkeD[3], bjelkeNy, skiftB(bjelkeD[4], BD)], seg:[
    S1(0, 'En linje i stedet for en bjelke', 'Et bjelkeelement er bare en linje. For at en linje skal kunne oppføre seg som en hel bjelke, må vi anta noe om tverrsnittet.'),
    S1(9, 'Plane tverrsnitt forblir plane', 'Antakelsen er at plane tverrsnitt forblir plane. Tenk deg skiver på tvers av bjelken. Når bjelken bøyer seg, vipper hver skive, men den holder seg flat. Da varierer tøyningen lineært over høyden, og spenningen blir M delt på W.'),
    S1(27.36, 'Euler-Bernoulli og Timoshenko', 'I Euler-Bernoulli står skivene i tillegg vinkelrett på bjelkeaksen. Det betyr at skjærdeformasjonen er neglisjert. Timoshenko lar skivene vippe litt ekstra, og tar med skjærdeformasjonen.'),
    S1(40.56, 'Slank mot kort bjelke', 'For en lang og slank bjelke er forskjellen nesten null. Men for en kort og høy bjelke gir Euler-Bernoulli for liten nedbøyning, fordi skjæret står for en stor del.'),
    S1(BA, 'To måter å bøye seg på', 'Hvorfor blir det slik? En bjelke bøyer seg på to måter. Den krummer seg, som en linjal. Og den skyves skjevt, som en kortstokk du dytter på toppen. Euler-Bernoulli regner bare med krummingen. Timoshenko regner med begge. I en lang bjelke er krummingen nesten alt. I en kort og høy bjelke betyr skjevheten mye. En tommelregel: er lengden mer enn ti ganger høyden, holder Euler-Bernoulli. Ansys bruker Timoshenko, så en kort bjelke får litt større nedbøyning enn håndformelen gir.'),
    S1(52.2 + BD, 'Hva taper du?', 'Hva taper du med bjelkeelementer? Alt som skjer lokalt: spenninger i knutepunkter, rundt hull og i sveiser. Bjelkemodellen gir snittkreftene. Detaljene må regnes med skall eller solid.')],
    oppg:'Hva antar et bjelkeelement om tverrsnittet, hva er forskjellen på Euler-Bernoulli og Timoshenko, og hva kan en bjelkemodell ikke vise?', stikk:['Plane tverrsnitt forblir plane: lineær tøyning over høyden, σ = M / W', 'Euler-Bernoulli: tverrsnittet står vinkelrett på aksen, skjærdeformasjon neglisjert', 'Timoshenko: tar med skjærdeformasjon', 'Slank bjelke: nesten ingen forskjell. Kort og høy: Euler-Bernoulli gir for liten nedbøyning', 'To bidrag til nedbøyningen: krumming (som en linjal) og skjær (som en kortstokk som skyves skjevt). E-B har bare det første, Timoshenko begge', 'Tommelregel: L større enn ca. 10 · h, da holder Euler-Bernoulli. Ansys bruker Timoshenko, så korte bjelker får litt større nedbøyning enn håndformelen', 'Tap: lokale spenninger i knutepunkter, hull og sveiser', 'Bjelkemodellen gir snittkreftene, detaljene regnes med skall eller solid']});
  VD.leggTil({id:'d-skall', forelder:'element', deler:[2], tittel:'Skallantakelsen: membran og bøyning', steg:'Dybde', d:62.67, plakat:26.5, scener:skall, seg:[
    S1(0, 'En flate uten tykkelse', 'Et skallelement er en flate uten tykkelse. Tykkelsen er bare et tall du oppgir. Flaten ligger i midtplanet av platen.'),
    S1(9.2, 'Rett linje gjennom tykkelsen', 'Antakelsen ligner på bjelkens: en rett linje gjennom tykkelsen forblir rett. Da kan spenningen bare variere lineært gjennom platen. Den deles i to: membranspenning, som er lik gjennom hele tykkelsen, og bøyespenning, som skifter fortegn fra topp til bunn.'),
    S1(27.24, 'Top, Bottom og Middle', 'Derfor må du lese av både Top og Bottom. Midtflaten viser bare membrandelen, og der er bøyespenningen null.'),
    S1(35.52, 'Hva tjener du?', 'Hva tjener du? En tynn plate modellert med solid trenger flere elementer over tykkelsen, og modellen blir enorm. Med skall holder det med ett lag.'),
    S1(46.3, 'Hva taper du?', 'Hva taper du? Spenninger på tvers av tykkelsen, og detaljer som sveiser og kontakttrykk. Antakelsen holder bare når tykkelsen er liten mot de andre målene. Et skipsdekk, med tynne plater og store flater, er et typisk skalltilfelle.')],
    oppg:'Hva antar et skallelement, hvorfor må du lese av både Top og Bottom, og når holder ikke antakelsen?', stikk:['Flate i midtplanet, tykkelsen er en egenskap', 'Rett linje gjennom tykkelsen forblir rett: spenningen varierer lineært', 'Membran (lik gjennom tykkelsen) + bøyning (skifter fortegn)', 'Les Top og Bottom. Middle viser bare membrandelen', 'Gevinst: ett lag elementer i stedet for flere solidlag over tykkelsen', 'Tap: spenning på tvers av tykkelsen, sveiser, kontakttrykk. Krever liten tykkelse mot de andre målene', 'Typisk skalltilfelle: et skipsdekk med tynne plater og store flater']});
  VD.leggTil({id:'d-orden', forelder:'mesh', deler:[0], tittel:'Lineære og kvadratiske elementer, og skjærlåsing', steg:'Dybde', d:110.63, plakat:47.5 + 19.86, scener:[orden[0], orden[1], orden[2], ordenNy[0], skiftO(orden[3], OD), skiftO(orden[4], OD), ordenNy[1]], seg:[
    S1(0, 'Elementet gjetter mellom nodene', 'Et element kjenner bare forskyvningene i nodene sine. Mellom nodene må det gjette, og gjetningen er et polynom.'),
    S1(8.32, 'Lineært element', 'Et lineært element har noder bare i hjørnene. Kantene er rette, og forskyvningen varierer lineært. Da blir tøyningen nesten konstant i hele elementet.'),
    S1(19.76, 'Kvadratisk element', 'Et kvadratisk element har en ekstra node midt på hver kant. Kantene kan krumme, og tøyningen kan variere lineært. Det passer mye bedre der spenningen endrer seg raskt, og i bøyning.'),
    S1(OA, 'Bilde: buen og linjalene', 'Tenk at du skal tegne en bue med rette streker. Med få streker blir buen kantete. Du trenger mange korte streker for å treffe. Slik er lineære elementer. Kvadratiske elementer er som bøyelige linjaler. Hver bit kan krumme, så du treffer buen med mye færre biter.'),
    S1(33.12 + OD, 'Skjærlåsing', 'Se hva som skjer i ren bøyning. Det lineære elementet klarer ikke å krumme kantene. I stedet blir det skjevt, og får en skjærtøyning som ikke finnes i virkeligheten. Den tar opp energi, og elementet blir altfor stivt. Det kalles skjærlåsing.'),
    S1(50.4 + OD, 'Kuren og prisen', 'Kuren er kvadratiske elementer, eller flere elementer over tykkelsen. Prisen er flere frihetsgrader og lengre regnetid.'),
    S1(OB, 'Når bruker du hva?', 'Så når bruker du hva? Kvadratiske elementer er førstevalget når du skal lese av spenninger, når noe bøyes, og når geometrien er krum, som rundt et hull. Lineære elementer holder når du bare trenger forskyvninger eller en rask grovsjekk, og i store modeller der regnetiden blir for lang. Da må meshet være finere, og tynne deler må ha flere elementer over tykkelsen. En grei regel: bruk kvadratiske, med mindre du har en god grunn til noe annet.')],
    oppg:'Hva er forskjellen på et lineært og et kvadratisk element, hva er skjærlåsing, og når velger du hver av dem?', stikk:['Elementet kjenner bare nodeforskyvningene og interpolerer med et polynom mellom dem', 'Lineært: hjørnenoder, rette kanter, tilnærmet konstant tøyning', 'Kvadratisk: node midt på hver kant, krumme kanter, lineær tøyning', 'Skjærlåsing: lineært element i bøyning får falsk skjærtøyning og blir for stivt', 'Kur: kvadratiske elementer eller flere elementer over tykkelsen', 'Pris: flere frihetsgrader og lengre regnetid', 'Bilde: en bue tegnet med rette streker trenger mange korte (lineære). Biter som kan krumme treffer med få (kvadratiske)', 'Kvadratiske er førstevalget: spenninger, bøyning og krum geometri (hull, avrundinger)', 'Lineære holder for forskyvninger, grovsjekk og svært store modeller, men krever finere mesh og flere elementer over tykkelsen']});
})();
