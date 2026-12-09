// Forklaringsvideoer for Elementmetoden: korte animasjoner (ca. 50 s) med innlest tale, én per steg i en elementanalyse.
// Bygget etter forskningen på multimedialæring (Mayer; Guo m.fl. 2014; Brame 2016):
//  - tale + tegning i stedet for tekst + tegning (modalitet), og ingen opplest tekst på skjermen (redundans). Teksting kan slås på.
//  - korte videoer delt i navngitte deler som du kan hoppe mellom og stoppe ved (segmentering).
//  - det som nevnes, tegnes eller lyser opp idet det sies (samtidighet og signalering), og merkelapper står inntil det de gjelder.
//  - bare det som forklarer poenget er med (koherens), og du tiltales direkte (personalisering).
//  - etter videoen forklarer du selv før stikkordene vises (gjenhenting / egenforklaring).
// Lyden ligger i lyd/<id>.mp3 (ElevenLabs, stemmen «Olaf»). Tidene i `seg` og i scenene er sekunder i lydsporet.
// Mangler lydfilen, leser nettleserens egen stemme teksten del for del, og tegningene følger samme tidslinje.
// Tall og kurver i scenene er prinsippskisser, bortsett fra der det står en formel.
window.Videoer = (function(){
  const W = 800, H = 450;
  const C = {st:'#4a5560', last:'#d1442f', bl:'#1f6fbf', gr:'#2e8b57', sv:'#1b1f24', gra:'#9aa3ad', lys:'#e3e9ef', gul:'#e0a100', or:'#d9730d', hv:'#ffffff'};
  const kl = x=>Math.max(0, Math.min(1, x)), ph = (t, a, b)=>{ const x = kl((t - a)/(b - a)); return x*x*(3 - 2*x); }, mix = (a, b, u)=>a + (b - a)*u;
  const inn = (t, a, d)=>ph(t, a, a + (d || 0.5)), vis = (t, a, b)=>inn(t, a)*(1 - ph(t, b - 0.4, b));
  function linje(g, x1, y1, x2, y2, c, w, dash){ g.save(); g.strokeStyle = c || C.st; g.lineWidth = w || 3; g.lineCap = 'round'; if(dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function sti(g, pts, c, w, dash, fyll){ g.save(); g.strokeStyle = c || C.st; g.lineWidth = w || 3; g.lineJoin = 'round'; g.lineCap = 'round'; if(dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i)=>i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if(fyll){ g.closePath(); g.fillStyle = fyll; g.fill(); } if(w !== 0) g.stroke(); g.restore(); }
  function pil(g, x1, y1, x2, y2, c, w){ const a = Math.atan2(y2 - y1, x2 - x1), h = 10 + (w || 3); linje(g, x1, y1, x2 - Math.cos(a)*h*0.6, y2 - Math.sin(a)*h*0.6, c || C.last, w || 4);
    g.save(); g.fillStyle = c || C.last; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(a - 0.42)*h, y2 - Math.sin(a - 0.42)*h); g.lineTo(x2 - Math.cos(a + 0.42)*h, y2 - Math.sin(a + 0.42)*h); g.closePath(); g.fill(); g.restore(); }
  function txt(g, s, x, y, px, c, al, vekt){ g.save(); g.font = `${vekt || 600} ${px || 20}px system-ui, "Segoe UI", sans-serif`; g.fillStyle = c || C.sv; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
  function alfa(g, a, fn){ if(a <= 0.01) return; g.save(); g.globalAlpha *= kl(a); fn(); g.restore(); }
  function rekt(g, x, y, w, h, fyll, c, lw){ g.save(); if(fyll){ g.fillStyle = fyll; g.fillRect(x, y, w, h); } if(c){ g.strokeStyle = c; g.lineWidth = lw || 3; g.strokeRect(x, y, w, h); } g.restore(); }
  function sirkel(g, x, y, r, fyll, c, lw, dash){ g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI*2); if(fyll){ g.fillStyle = fyll; g.fill(); } if(c){ g.strokeStyle = c; g.lineWidth = lw || 3; if(dash) g.setLineDash(dash); g.stroke(); } g.restore(); }
  function bue(g, x, y, r, a0, a1, c, w){ g.save(); g.strokeStyle = c; g.lineWidth = w || 3; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); const ex = x + r*Math.cos(a1), ey = y + r*Math.sin(a1), ta = a1 + Math.PI/2; g.fillStyle = c; g.beginPath(); g.moveTo(ex + 7*Math.cos(ta), ey + 7*Math.sin(ta)); g.lineTo(ex + 6*Math.cos(ta + 2.4), ey + 6*Math.sin(ta + 2.4)); g.lineTo(ex + 6*Math.cos(ta - 2.4), ey + 6*Math.sin(ta - 2.4)); g.closePath(); g.fill(); g.restore(); }
  function fast(g, x, y1, y2, side){ linje(g, x, y1, x, y2, C.sv, 4); for(let y = y1 + 6; y < y2; y += 12) linje(g, x, y, x + (side || -1)*10, y + 8, C.sv, 2); }
  function bakke(g, x1, x2, y){ linje(g, x1, y, x2, y, C.sv, 3); for(let x = x1 + 6; x < x2; x += 12) linje(g, x, y, x - 7, y + 8, C.sv, 1.5); }
  function boks(g, x, y){ sti(g, [[x, y], [x - 14, y + 22], [x + 14, y + 22]], C.sv, 2.5, null, C.hv); bakke(g, x - 22, x + 22, y + 22); }           // fastlager
  function rulle(g, x, y){ sti(g, [[x, y], [x - 14, y + 18], [x + 14, y + 18]], C.sv, 2.5, null, C.hv); sirkel(g, x - 8, y + 23, 4, C.hv, C.sv, 2); sirkel(g, x + 8, y + 23, 4, C.hv, C.sv, 2); bakke(g, x - 22, x + 22, y + 28); }
  function nett(g, x, y, w, h, nx, ny, c, lw){ for(let i = 0; i <= nx; i++) linje(g, x + w*i/nx, y, x + w*i/nx, y + h, c, lw || 1.5); for(let j = 0; j <= ny; j++) linje(g, x, y + h*j/ny, x + w, y + h*j/ny, c, lw || 1.5); }
  function hake(g, x, y, s, c){ sti(g, [[x - s*0.5, y], [x - s*0.12, y + s*0.38], [x + s*0.55, y - s*0.4]], c || C.gr, Math.max(3, s/6)); }
  function kryss(g, x, y, s, c){ linje(g, x - s/2, y - s/2, x + s/2, y + s/2, c || C.last, Math.max(3, s/6)); linje(g, x - s/2, y + s/2, x + s/2, y - s/2, c || C.last, Math.max(3, s/6)); }
  function merke(g, s, x, y, c, px){ g.save(); g.font = `600 ${px || 18}px system-ui, "Segoe UI", sans-serif`; const w = g.measureText(s).width + 20; g.fillStyle = c || C.bl; g.beginPath(); g.roundRect(x - w/2, y - 15, w, 30, 15); g.fill(); g.restore(); txt(g, s, x, y + 1, px || 18, C.hv); }
  function graf(g, x, y, w, h, xl, yl){ pil(g, x, y, x + w, y, C.sv, 2.5); pil(g, x, y, x, y - h, C.sv, 2.5); if(xl) txt(g, xl, x + w, y + 20, 15, C.st, 'right', 500); if(yl) txt(g, yl, x + 10, y - h - 4, 15, C.st, 'left', 500); }
  function kurve(g, x, y, w, h, fn, u, c, lw, prikker){ const pts = []; for(let i = 0; i <= 60; i++){ const s = i/60; if(s > u) break; pts.push([x + w*s, y - h*fn(s)]); } if(pts.length > 1) sti(g, pts, c, lw || 3.5); if(prikker) for(let k = 1; k <= prikker; k++){ const s = k/(prikker + 0.5); if(s <= u) sirkel(g, x + w*s, y - h*fn(s), 5, c); } }
  // Bjelke som bøyer seg: fritt opplagt mellom x1 og x2 med nedbøyning d på midten.
  function bjelke(g, x1, x2, y, d, tyk, c){ g.save(); g.strokeStyle = c || C.st; g.lineWidth = tyk || 12; g.lineCap = 'butt'; g.beginPath(); for(let i = 0; i <= 30; i++){ const s = i/30, yy = y + d*Math.sin(Math.PI*s); i ? g.lineTo(x1 + (x2 - x1)*s, yy) : g.moveTo(x1, yy); } g.stroke(); g.restore(); }
  function ramme(g, x, y, w, h, c, lw){ sti(g, [[x, y + h], [x, y], [x + w, y], [x + w, y + h]], c || C.st, lw || 9); boks(g, x, y + h); boks(g, x + w, y + h); }
  // Node med frihetsgrader: tre rette piler (forskyvning) fra tT og tre krumme (rotasjon) fra tR. Uten tR tegnes bare forskyvningene.
  function dof(g, x, y, t, tT, tR, kryssRot){ const ak = [[1, 0], [0, -1], [-0.62, 0.62]], L = 70;
    ak.forEach((a, i)=>alfa(g, inn(t, tT + i*0.22, 0.35), ()=>pil(g, x, y, x + a[0]*L, y + a[1]*L, C.bl, 4)));
    if(tR != null) ak.forEach((a, i)=>alfa(g, inn(t, tR + i*0.22, 0.35), ()=>{ const cx = x + a[0]*(L + 20), cy = y + a[1]*(L + 20), a0 = Math.atan2(a[1], a[0]); bue(g, cx, cy, 13, a0 + 0.9, a0 + 5.2, C.or, 3.5); if(kryssRot) kryss(g, cx, cy, 20, C.last); }));
    sirkel(g, x, y, 11, C.sv); }
  function kube(g, x, y, s, n, c, fyll){ const d = s*0.42; rekt(g, x, y, s, s, fyll || C.lys); sti(g, [[x, y], [x + d, y - d], [x + s + d, y - d], [x + s, y]], c, 0, null, '#f3f6f9'); sti(g, [[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]], c, 0, null, '#cfd8e1');
    for(let i = 0; i <= n; i++){ const a = s*i/n, b = d*i/n, lw = (i === 0 || i === n) ? 2.5 : 1.5; linje(g, x + a, y, x + a, y + s, c, lw); linje(g, x, y + a, x + s, y + a, c, lw); linje(g, x + a, y, x + a + d, y - d, c, lw); linje(g, x + b, y - b, x + s + b, y - b, c, lw); linje(g, x + s, y + a, x + s + d, y + a - d, c, lw); linje(g, x + s + b, y - b, x + s + b, y + s - b, c, lw); } }
  function illustr(g){ txt(g, 'Prinsippskisse', W - 16, H - 14, 13, C.gra, 'right', 500); }

  // ---------- 1. Idealisering ----------
  const ideal = [
    (g, t)=>{ const d = 16*inn(t, 6.7, 1.2); bjelke(g, 170, 630, 210, d, 14); boks(g, 170, 218); rulle(g, 630, 218); pil(g, 400, 110 + d, 400, 198 + d); txt(g, 'F', 420, 125 + d, 24, C.last);
      alfa(g, vis(t, 0.3, 4.3), ()=>txt(g, '?', 400, 330, 90, C.bl));
      alfa(g, inn(t, 4.3), ()=>{ sirkel(g, 190, 208, 30, null, C.last, 3.5, [7, 5]); txt(g, 'σ i sveisen?', 190, 290, 21, C.last); });
      alfa(g, inn(t, 6.7), ()=>{ linje(g, 400, 210, 480, 210, C.gra, 1.5, [5, 4]); pil(g, 465, 208, 465, 212 + Math.max(d, 6), C.bl, 3); txt(g, 'δ på midten?', 480, 290, 21, C.bl); });
      ['forenklinger', 'elementtype', 'mesh'].forEach((s, i)=>alfa(g, inn(t, 8.6 + i*0.6), ()=>merke(g, s, 250 + i*150, 380, C.st))); },
    (g, t)=>{ ramme(g, 250, 150, 300, 200); alfa(g, inn(t, 13.9), ()=>{ pil(g, 400, 50, 400, 138); txt(g, 'F', 422, 70, 24, C.last); });
      if(t > 15.3) for(let i = 0; i < 5; i++){ const u = ((t*0.3 + i/5)%1), s = u*350; [-1, 1].forEach(si=>{ const x = s < 150 ? 400 + si*s : 400 + si*150, y = s < 150 ? 150 : 150 + (s - 150); sirkel(g, x, y, 6, C.last); }); }
      alfa(g, inn(t, 18), ()=>{ merke(g, 'lastveien', 400, 250, C.last, 20); [250, 550].forEach(x=>{ pil(g, x, 430, x, 384, C.bl); txt(g, 'F/2', x + (x < 400 ? -40 : 40), 410, 20, C.bl); }); }); },
    (g, t)=>{ const u = ph(t, 23.7, 26.5); rekt(g, 200, 80, 400, 250, C.lys, C.st, 3); sirkel(g, 400, 205, 55, C.hv, C.st, 3);
      alfa(g, 1 - u, ()=>{ [[235, 112], [565, 112], [235, 298], [565, 298], [300, 112], [500, 298]].forEach(p=>sirkel(g, p[0], p[1], 8, C.hv, C.st, 2)); rekt(g, 280, 250, 34, 10, C.hv, C.st, 2); rekt(g, 490, 150, 34, 10, C.hv, C.st, 2); });
      alfa(g, vis(t, 23.9, 27.4), ()=>[[235, 112], [565, 112], [235, 298], [565, 298], [300, 112], [500, 298], [297, 255], [507, 155]].forEach(p=>kryss(g, p[0], p[1], 16)));
      alfa(g, inn(t, 26.6), ()=>txt(g, 'bare det som betyr noe for svaret', 400, 360, 19, C.gr));
      alfa(g, inn(t, 28), ()=>{ pil(g, 400, 410, 250, 410, C.st, 3); pil(g, 400, 410, 550, 410, C.st, 3); txt(g, 'enklere', 190, 410, 19, C.bl); txt(g, 'mer nøyaktig', 630, 410, 19, C.bl); merke(g, 'kompromiss', 400, 410, C.or); }); },
    (g, t)=>{ const v = ph(t, 36.5, 38), w = inn(t, 38.8);
      alfa(g, 1 - 0.85*v, ()=>{ g.save(); g.beginPath(); g.rect(400, 0, 400, H); g.clip(); ramme(g, 250, 150, 300, 200); g.restore(); });
      g.save(); g.beginPath(); g.rect(0, 0, 400, H); g.clip(); ramme(g, 250, 150, 300, 200); g.restore();
      pil(g, 400, 50, 400, 138); txt(g, v < 0.5 ? 'F' : 'F/2', 430, 70, 24, C.last);
      ['geometri', 'materiale', 'opplagre', 'last'].forEach((s, i)=>alfa(g, inn(t, [32.2, 33.1, 34.2, 35][i]), ()=>{ hake(g, 70, 150 + i*42, 20); txt(g, s, 92, 150 + i*42, 20, C.sv, 'left'); }));
      alfa(g, v, ()=>{ linje(g, 400, 30, 400, 400, C.bl, 2.5, [10, 7]); txt(g, 'symmetriplan', 400, 420, 17, C.bl); });
      alfa(g, w, ()=>{ linje(g, 424, 118, 424, 182, C.sv, 3); [134, 166].forEach(y=>sirkel(g, 414, y, 6, C.hv, C.sv, 2)); pil(g, 470, 150, 520, 150, C.last, 3); kryss(g, 495, 150, 22); txt(g, 'låst vinkelrett på planet', 600, 195, 18, C.sv); }); },
    (g, t)=>{ rekt(g, 120, 70, 300, 250, '#fffbe8', C.st, 2.5); txt(g, 'Håndoverslag', 270, 100, 20, C.st);
      alfa(g, inn(t, 43), ()=>txt(g, 'σ = M / W', 270, 165, 30, C.sv)); alfa(g, inn(t, 43.7), ()=>txt(g, 'δ = FL³ / 48EI', 270, 240, 30, C.sv)); alfa(g, inn(t, 43.7), ()=>txt(g, '(fritt opplagt, last på midten)', 270, 280, 14, C.st, 'center', 500));
      alfa(g, inn(t, 45), ()=>{ linje(g, 500, 330, 500, 90, C.sv, 3); linje(g, 490, 330, 720, 330, C.sv, 3); rekt(g, 530, 330 - 170, 60, 170, C.gul); txt(g, 'hånd', 560, 350, 17, C.st); });
      alfa(g, inn(t, 47.4), ()=>{ rekt(g, 630, 330 - 185*ph(t, 47.4, 48.6), 60, 185*ph(t, 47.4, 48.6), C.bl); txt(g, 'FEM', 660, 350, 17, C.st); });
      alfa(g, inn(t, 48.8), ()=>{ hake(g, 610, 110, 34); txt(g, 'samme størrelsesorden', 610, 400, 19, C.gr); }); illustr(g); },
  ];

  // ---------- 2. Elementvalg ----------
  function plate3d(g, x, y, w, d, tyk, c, mesh){ const sk = d*0.55; const top = [[x, y], [x + w, y], [x + w + sk, y - d], [x + sk, y - d]]; if(tyk > 1){ sti(g, [[x, y], [x + w, y], [x + w, y + tyk], [x, y + tyk]], c, 2, null, '#cfd8e1'); sti(g, [[x + w, y], [x + w + sk, y - d], [x + w + sk, y - d + tyk], [x + w, y + tyk]], c, 2, null, '#b9c4cf'); }
    sti(g, top, c, 2.5, null, C.lys); if(mesh) for(let i = 1; i < 6; i++){ linje(g, x + w*i/6, y, x + w*i/6 + sk, y - d, c, 1.3); if(i < 4) linje(g, x + sk*i/4, y - d*i/4, x + w + sk*i/4, y - d*i/4, c, 1.3); } }
  const element = [
    (g, t)=>{ alfa(g, inn(t, 0.3), ()=>{ rekt(g, 60, 205, 200, 16, C.lys, C.st, 2.5); txt(g, 'lang og slank', 160, 300, 20, C.sv); });
      alfa(g, inn(t, 1.2), ()=>{ plate3d(g, 310, 240, 150, 70, 7, C.st); txt(g, 'tynn plate', 400, 300, 20, C.sv); });
      alfa(g, inn(t, 2), ()=>{ kube(g, 590, 170, 90, 1, C.st); txt(g, 'massiv', 650, 300, 20, C.sv); });
      alfa(g, inn(t, 3.4), ()=>txt(g, 'Formen bestemmer elementtypen', 400, 380, 22, C.bl)); },
    (g, t)=>{ const u = ph(t, 10.2, 11.6); merke(g, 'Bjelkeelement', 130, 40, C.bl, 20);
      alfa(g, 1 - u, ()=>rekt(g, 60, 110, 330, 26, C.lys, C.st, 2.5)); alfa(g, u, ()=>{ linje(g, 60, 123, 390, 123, C.st, 5); [60, 170, 280, 390].forEach(x=>sirkel(g, x, 123, 7, C.sv)); txt(g, 'en linje', 225, 160, 18, C.st); });
      alfa(g, inn(t, 11.9), ()=>{ const x = 225, y = 250; rekt(g, x - 34, y - 40, 68, 10, C.st); rekt(g, x - 5, y - 30, 10, 60, C.st); rekt(g, x - 34, y + 30, 68, 10, C.st); txt(g, 'tverrsnitt = egenskap', x, y + 70, 18, C.sv); });
      alfa(g, inn(t, 14.4), ()=>{ dof(g, 590, 190, t, 15.4, 18.3); });
      alfa(g, inn(t, 17), ()=>txt(g, '3 forskyvninger', 590, 310, 19, C.bl)); alfa(g, inn(t, 18.3), ()=>txt(g, '+ 3 rotasjoner = 6 frihetsgrader', 590, 338, 19, C.or));
      alfa(g, inn(t, 19.8), ()=>{ hake(g, 210, 395, 22); txt(g, 'snittkrefter N, V, M', 232, 395, 19, C.gr, 'left'); });
      alfa(g, inn(t, 21.4), ()=>{ kryss(g, 480, 395, 18); txt(g, 'lokale spenninger i knutepunkt', 500, 395, 19, C.last, 'left'); }); },
    (g, t)=>{ const u = ph(t, 28.3, 29.8); merke(g, 'Skallelement', 125, 40, C.bl, 20); plate3d(g, 70, 200, 230, 90, mix(22, 0, u), C.st, u > 0.6);
      alfa(g, inn(t, 29.3), ()=>txt(g, 'en flate i midtplanet', 210, 240, 18, C.st)); alfa(g, inn(t, 30.7), ()=>txt(g, 'tykkelse t = egenskap', 210, 270, 18, C.sv));
      alfa(g, vis(t, 32.7, 36), ()=>{ dof(g, 590, 170, t, 32.9, 33.6); txt(g, '6 frihetsgrader', 590, 290, 19, C.or); });
      alfa(g, inn(t, 36), ()=>{ const x = 590, y = 190, h = 150; rekt(g, x - 90, y - h/2, 180, h, C.lys, C.st, 2.5); linje(g, x - 90, y, x + 90, y, C.gra, 1.5, [6, 5]); linje(g, x, y - h/2, x, y + h/2, C.sv, 2);
        sti(g, [[x, y - h/2], [x - 60, y - h/2], [x + 60, y + h/2], [x, y + h/2]], C.last, 2.5, null, 'rgba(209,68,47,0.18)'); for(let i = -2; i <= 2; i++){ if(i) pil(g, x, y + i*h/4.4, x - i*26, y + i*h/4.4, C.last, 2.5); }
        alfa(g, inn(t, 37.7), ()=>merke(g, 'Top', x + 130, y - h/2 + 8, C.last)); alfa(g, inn(t, 38.7), ()=>merke(g, 'Bottom', x + 142, y + h/2 - 8, C.last)); txt(g, 'bøyespenning gjennom tykkelsen', x, y + h/2 + 30, 17, C.st); txt(g, 'Middle viser ikke bøyningen', x, y + h/2 + 56, 17, C.st, 'center', 500); }); },
    (g, t)=>{ merke(g, 'Solidelement', 125, 40, C.bl, 20); const n = t < 43.6 ? 1 : t < 44.3 ? 2 : 4; kube(g, 80, 150, 170, n, C.st); alfa(g, inn(t, 43.8), ()=>txt(g, 'fyller hele volumet', 200, 355, 18, C.st));
      alfa(g, vis(t, 45.3, 52.6), ()=>{ dof(g, 590, 190, t, 46.2, 48.3, true); txt(g, '3 frihetsgrader', 590, 300, 19, C.bl); alfa(g, inn(t, 48.3), ()=>txt(g, 'ingen rotasjoner', 590, 328, 19, C.last)); });
      alfa(g, vis(t, 49.9, 52.6), ()=>merke(g, 'viser alt, men dyrt', 200, 400, C.or));
      alfa(g, inn(t, 52.7), ()=>{ kube(g, 440, 180, 90, 1, C.st, C.hv); pil(g, 590, 215, 640, 215, C.sv, 3); kube(g, 660, 180, 90, ph(t, 53.6, 54.2) > 0.5 ? 2 : 1, C.bl, C.hv); txt(g, '1', 485, 300, 24, C.sv); alfa(g, inn(t, 54.6), ()=>txt(g, '8', 705, 300, 26, C.bl)); txt(g, 'halv størrelse  →  ca. 8 ganger så mange', 595, 350, 18, C.sv); }); },
  ];

  // ---------- 3. Mesh og konvergens ----------
  function hullplate(g, x, y, w, h, r, fin, c){ rekt(g, x, y, w, h, C.lys, C.st, 3); nett(g, x, y, w, h, 8, 5, c, 1.3); const cx = x + w/2, cy = y + h/2;
    if(fin > 0) alfa(g, fin, ()=>{ sirkel(g, cx, cy, r*2.3, C.lys); [1.35, 1.75, 2.3].forEach(k=>sirkel(g, cx, cy, r*k, null, C.bl, 1.5)); for(let i = 0; i < 24; i++){ const a = i*Math.PI/12; linje(g, cx + r*Math.cos(a), cy + r*Math.sin(a), cx + r*2.3*Math.cos(a), cy + r*2.3*Math.sin(a), C.bl, 1.3); } });
    sirkel(g, cx, cy, r, C.hv, C.st, 3); }
  const lhjorne = (g, x, y, s, u)=>{ sti(g, [[x, y], [x + s, y], [x + s, y + s*0.45], [x + s*0.45, y + s*0.45], [x + s*0.45, y + s], [x, y + s]], C.st, 3, null, C.lys); const cx = x + s*0.45, cy = y + s*0.45;
    g.save(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y); g.lineTo(x + s, y + s*0.45); g.lineTo(cx, cy); g.lineTo(cx, y + s); g.lineTo(x, y + s); g.closePath(); g.clip(); nett(g, x, y, s, s, 6, 6, C.gra, 1.2); const n = Math.round(mix(0, 4, u)); for(let k = 1; k <= n; k++) nett(g, cx - s*0.3/k, cy - s*0.3/k, s*0.6/k, s*0.6/k, 4, 4, C.bl, 1.2);
    const rg = g.createRadialGradient(cx, cy, 2, cx, cy, 20 + 30*u); rg.addColorStop(0, 'rgba(209,68,47,0.9)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x, y, s, s); g.restore(); };
  const mesh = [
    (g, t)=>{ const u = inn(t, 0.4, 1.2), f = ph(t, 6, 7.5); rekt(g, 200, 90, 400, 240, C.lys, C.st, 3); alfa(g, u*(1 - f), ()=>nett(g, 200, 90, 400, 240, 4, 3, C.bl, 2)); alfa(g, f, ()=>nett(g, 200, 90, 400, 240, 10, 6, C.bl, 1.5));
      alfa(g, inn(t, 2.9)*(1 - f), ()=>{ for(let i = 0; i <= 4; i++) for(let j = 0; j <= 3; j++) sirkel(g, 200 + 100*i, 90 + 80*j, 7 + 2*Math.sin(t*4), C.last); txt(g, 'nodene', 400, 365, 20, C.last); });
      alfa(g, f, ()=>{ for(let i = 0; i <= 10; i++) for(let j = 0; j <= 6; j++) sirkel(g, 200 + 40*i, 90 + 40*j, 3.5, C.last); txt(g, 'mindre elementer  →  bedre svar', 400, 365, 21, C.bl); }); },
    (g, t)=>{ hullplate(g, 150, 70, 500, 270, 42, inn(t, 10.3, 1.2), C.gra); alfa(g, inn(t, 11.2), ()=>{ const rg = g.createRadialGradient(400, 205, 40, 400, 205, 100); rg.addColorStop(0, 'rgba(209,68,47,0.55)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.beginPath(); g.arc(400, 205, 100, 0, Math.PI*2); g.arc(400, 205, 42, 0, Math.PI*2, true); g.fill('evenodd'); merke(g, 'fint her', 400, 100, C.last); });
      alfa(g, inn(t, 14.9), ()=>{ merke(g, 'grovt her', 215, 300, C.st); merke(g, 'grovt her', 585, 300, C.st); });
      alfa(g, inn(t, 17), ()=>txt(g, 'færre elementer  =  kortere regnetid', 400, 390, 21, C.gr)); },
    (g, t)=>{ const f1 = s=>1 - Math.exp(-7*s), f2 = s=>1 - Math.exp(-2.6*s); graf(g, 150, 370, 520, 290, 'antall elementer', 'resultat'); const u = ph(t, 23.5, 28.3);
      kurve(g, 150, 370, 500, 220, f1, u, C.bl, 4, 6); alfa(g, inn(t, 28.6), ()=>{ linje(g, 150, 150, 660, 150, C.gr, 2.5, [9, 6]); merke(g, 'konvergert', 560, 122, C.gr); });
      alfa(g, inn(t, 30.4), ()=>txt(g, 'forskyvning', 668, 150, 18, C.bl, 'left')); kurve(g, 150, 370, 500, 220, f2, ph(t, 31.8, 33.8), C.or, 4, 6); alfa(g, inn(t, 32.6), ()=>txt(g, 'spenning', 668, 176, 18, C.or, 'left')); illustr(g); },
    (g, t)=>{ const u = ph(t, 35.5, 39.5); lhjorne(g, 90, 90, 270, u); graf(g, 450, 370, 290, 250, 'finere mesh', 'σ i hjørnet'); kurve(g, 450, 370, 270, 225, s=>0.12 + 0.85*s*s*0.9 + 0.1*s, u, C.last, 4, 5); alfa(g, inn(t, 37.5), ()=>pil(g, 722, 160, 740, 125, C.last, 3.5));
      alfa(g, inn(t, 39.8), ()=>merke(g, 'singularitet', 225, 400, C.last, 20)); alfa(g, inn(t, 41.8), ()=>{ txt(g, 'tallet kan ikke brukes', 600, 50, 20, C.last); kryss(g, 480, 50, 20); }); illustr(g); },
  ];

  // ---------- 4. Randbetingelser og laster ----------
  const rand = [
    (g, t)=>{ bjelke(g, 200, 600, 150, 10 + 3*Math.sin(t*2), 14); boks(g, 200, 158); rulle(g, 600, 158); pil(g, 400, 60, 400, 138);
      alfa(g, inn(t, 3.8), ()=>{ linje(g, 150, 320, 650, 320, C.st, 6); txt(g, 'for løs', 150, 355, 19, C.last); txt(g, 'for stiv', 650, 355, 19, C.last); const x = mix(150, 400, ph(t, 4.4, 6.4)) + (t > 6.5 && t < 8 ? 0 : 0); sti(g, [[x, 312], [x - 14, 285], [x + 14, 285]], C.gr, 2, null, C.gr); alfa(g, inn(t, 6.6), ()=>txt(g, 'som virkeligheten', 400, 355, 20, C.gr)); }); },
    (g, t)=>{ const dx = 190*ph(t, 10.7, 13.6), ut = 1 - ph(t, 17.9, 18.4);
      alfa(g, ut, ()=>{ rekt(g, 170 + dx, 120, 200, 110, C.lys, C.st, 3); [200, 340].forEach(x=>{ sirkel(g, x + dx, 240, 9, C.hv, C.sv, 2.5); }); bakke(g, 120, 700, 251); pil(g, 90 + dx, 175, 165 + dx, 175); txt(g, 'F', 100 + dx, 150, 22, C.last);
        alfa(g, inn(t, 11), ()=>txt(g, 'flytter seg uten å deformeres', 400, 80, 20, C.last)); });
      alfa(g, vis(t, 16.1, 26.3), ()=>merke(g, 'stivlegemebevegelse', 400, 300, C.bl, 21));
      alfa(g, inn(t, 18.4), ()=>{ const bx = 230 + 220*ph(t, 19.4, 21.8); linje(g, 170, 220, 630, 220, C.sv, 5); linje(g, 200, 222, 200, 262, C.sv, 4); linje(g, 600, 222, 600, 262, C.sv, 4);
        rekt(g, bx, 190, 110, 27, C.bl, C.sv, 2.5); linje(g, bx + 6, 196, bx + 6, 211, C.hv, 2); pil(g, bx - 60, 203, bx - 6, 203); txt(g, 'en bok som glir på et bord', 400, 80, 20, C.sv);
        alfa(g, vis(t, 21, 26.3), ()=>txt(g, 'hvor stopper den? Det finnes ikke ett svar', 400, 130, 18, C.last)); });
      alfa(g, vis(t, 23.7, 26.3), ()=>{ txt(g, 'K er singulær', 250, 355, 26, C.sv); pil(g, 365, 355, 425, 355, C.sv, 3); txt(g, 'ingen løsning', 540, 355, 26, C.last); });
      alfa(g, inn(t, 26.5), ()=>{ const x = 130, y = 330; txt(g, 'I 3D:', 80, y, 20, C.sv); [0, 1, 2].forEach(i=>alfa(g, inn(t, 30.2 + i*0.2), ()=>pil(g, x + i*55, y, x + 38 + i*55, y, C.bl, 3.5))); [0, 1, 2].forEach(i=>alfa(g, inn(t, 31.4 + i*0.2), ()=>bue(g, x + 190 + i*45, y, 13, 0.6, 5.2, C.or, 3.5))); alfa(g, inn(t, 28.2), ()=>txt(g, '6 stivlegemebevegelser må hindres', 440, y, 18, C.sv, 'left'));
        alfa(g, inn(t, 30.2), ()=>txt(g, '3 forskyvninger', 185, y + 38, 16, C.bl)); alfa(g, inn(t, 31.4), ()=>txt(g, '3 rotasjoner', 365, y + 38, 16, C.or)); }); },
    (g, T)=>{ const t = T - 10.68, s = ph(t, 23.2, 25.6), n = 22*s; fast(g, 200, 80, 300, -1);
      const pts = []; for(let i = 0; i <= 20; i++){ const u = i/20; pts.push([200 + (380 + 50*s)*u, 110 + n*(1 - Math.exp(-7*u))]); } for(let i = 20; i >= 0; i--){ const u = i/20; pts.push([200 + (380 + 50*s)*u, 270 - n*(1 - Math.exp(-7*u))]); } sti(g, pts, C.st, 3, null, C.lys);
      [150, 190, 230].forEach(y=>pil(g, 600 + 50*s, y, 665 + 50*s, y, C.last, 3.5));
      alfa(g, inn(t, 24), ()=>merke(g, 'stivere enn virkeligheten', 420, 45, C.or));
      alfa(g, inn(t, 28.3), ()=>{ pil(g, 470, 90, 470, 106 + n, C.bl, 3); pil(g, 470, 290, 470, 274 - n, C.bl, 3); txt(g, 'trekker seg sammen på tvers', 520, 330, 18, C.bl); txt(g, 'men ikke ved innspenningen', 330, 360, 18, C.sv); });
      alfa(g, inn(t, 30.9), ()=>{ [[202, 112], [202, 268]].forEach(p=>{ const rg = g.createRadialGradient(p[0], p[1], 2, p[0], p[1], 34); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(p[0], p[1] - 34 + (p[1] > 200 ? 0 : 34), 36, 34); sirkel(g, p[0] + 4, p[1] + (p[1] > 200 ? -4 : 4), 22, null, C.last, 3, [6, 4]); }); merke(g, 'kunstige spenningstopper', 330, 410, C.last); }); },
    (g, T)=>{ const t = T - 10.68, u = ph(t, 39.8, 41.4); rekt(g, 100, 200, 600, 190, C.lys, C.st, 3); nett(g, 100, 200, 600, 190, 12, 4, C.gra, 1.2);
      alfa(g, 1 - u, ()=>{ if(t > 36.2){ pil(g, 400, 100, 400, 196, C.last, 5); const k = inn(t, 37.6, 1); sti(g, [[370, 200], [400, 200 + 120*k], [430, 200]], C.last, 2, null, 'rgba(209,68,47,0.6)'); alfa(g, inn(t, 38.2), ()=>merke(g, 'σ → ∞', 500, 150, C.last, 20)); } });
      alfa(g, u, ()=>{ for(let i = -2; i <= 2; i++) pil(g, 400 + i*30, 130, 400 + i*30, 196, C.last, 3.5); sti(g, [[330, 200], [345, 232], [455, 232], [470, 200]], C.last, 2, null, 'rgba(209,68,47,0.4)'); txt(g, 'fordelt på en flate', 580, 150, 19, C.gr); });
      alfa(g, inn(t, 36), ()=>txt(g, 'lasten der den virker', 190, 150, 19, C.sv));
      alfa(g, inn(t, 42), ()=>{ linje(g, 100, 340, 700, 340, C.bl, 2.5, [9, 6]); sti(g, [[200, 340], [300, 362], [500, 362], [600, 340]], C.bl, 2.5, null, 'rgba(31,111,191,0.25)'); txt(g, 'et stykke unna: samme spenning uansett', 400, 315, 18, C.bl); });
      alfa(g, inn(t, 45), ()=>merke(g, 'Saint-Venants prinsipp', 400, 60, C.bl, 20)); },
  ];

  // ---------- 5. K · u = F ----------
  function fjaer(g, x1, x2, y, c){ const n = 9, pts = [[x1, y]]; for(let i = 0; i < n; i++) pts.push([x1 + (x2 - x1)*(i + 0.5)/n, y + (i%2 ? 13 : -13)]); pts.push([x2, y]); sti(g, pts, c || C.st, 3.5); }
  function matrise(g, x, y, n, c, s, fy){ for(let i = 0; i < n; i++) for(let j = 0; j < n; j++) rekt(g, x + j*s, y + i*s, s - 3, s - 3, fy ? fy(i, j) : c); }
  const los = [
    (g, t)=>{ const y = 150, del = [['K', 250, 3, C.bl], ['·', 330, 3.5, C.sv], ['u', 400, 3.8, C.gr], ['=', 480, 4.3, C.sv], ['F', 570, 4.9, C.last]]; del.forEach(d=>alfa(g, inn(t, d[2], 0.35), ()=>txt(g, d[0], d[1], y, 110, d[3], 'center', 700)));
      alfa(g, inn(t, 5.8), ()=>{ linje(g, 250, 215, 250, 262, C.bl, 2.5); merke(g, 'stivheten', 250, 280, C.bl, 20); });
      alfa(g, inn(t, 7.4), ()=>{ linje(g, 400, 215, 400, 322, C.gr, 2.5); merke(g, 'forskyvningene i nodene', 400, 340, C.gr, 20); });
      alfa(g, inn(t, 9.9), ()=>{ linje(g, 570, 215, 570, 262, C.last, 2.5); merke(g, 'lastene', 570, 280, C.last, 20); });
      },
    (g, t)=>{ const d = 14*Math.sin(t*2.2)*0.5 + 14; const u = ph(t, 18, 20.5); alfa(g, 1 - 0.0, ()=>{ fast(g, 90, 60, 150); fjaer(g, 90, 280 + d, 105); sirkel(g, 280 + d, 105, 10, C.sv); pil(g, 295 + d, 105, 360 + d, 105); txt(g, 'k', 185, 65, 26, C.bl); });
      alfa(g, inn(t, 13.8), ()=>{ fast(g, 90, 190, 250); rekt(g, 90, 208, 200, 24, C.lys, C.st, 2.5); txt(g, 'stav', 190, 262, 17, C.st); txt(g, 'k = EA / L', 190, 320, 34, C.sv); });
      alfa(g, inn(t, 18), ()=>{ const s = 24, cols = [C.bl, C.gr, C.or]; cols.forEach((c, k)=>{ const x0 = mix(450 + k*110, 520 + k*s, u), y0 = mix(70, 190 + k*s, u); g.save(); g.globalAlpha *= 0.75; matrise(g, x0, y0, 2, c, s); g.restore(); });
        alfa(g, 1 - u, ()=>txt(g, 'elementstivheter', 600, 150, 18, C.st)); alfa(g, inn(t, 20.6), ()=>{ rekt(g, 512, 182, 4*s + 12, 4*s + 12, null, C.sv, 3); txt(g, 'global K', 566, 320, 22, C.sv); txt(g, 'overlapp i felles noder', 566, 350, 17, C.st, 'center', 500); }); }); },
    (g, t)=>{ const b = [['forskyvning', 'u', 23.6, C.gr, 'løses direkte', 'hvor langt noden flytter seg'], ['tøyning', 'ε = Δu / L', 31.4, C.or, 'forskjell mellom nodene', 'hvor mye materialet strekkes'], ['spenning', 'σ = E · ε', 38.7, C.last, 'regnes til slutt', 'E-modulen ganger tøyningen']];
      b.forEach((d, i)=>alfa(g, inn(t, d[2]), ()=>{ const x = 50 + i*255; rekt(g, x, 50, 200, 110, C.hv, d[3], 4); txt(g, d[0], x + 100, 82, 21, d[3]); txt(g, d[1], x + 100, 122, 26, C.sv); txt(g, d[4], x + 100, 182, 16, d[3]); txt(g, d[5], x + 100, 206, 15, C.st, 'center', 500); if(i) pil(g, x - 50, 105, x - 6, 105, C.sv, 3.5); }));
      alfa(g, inn(t, 42.3), ()=>{ const y = 370, xs = [110, 250, 390, 530, 670], f = x=>-80*Math.sin((x - 110)/560*Math.PI*0.9); sti(g, xs.map(x=>[x, y + f(x)*0.9]), C.gr, 4); xs.forEach(x=>sirkel(g, x, y + f(x)*0.9, 5, C.gr));
        for(let i = 0; i < 4; i++){ const h = (f(xs[i + 1]) - f(xs[i]))*0.55; linje(g, xs[i], 405 + h, xs[i + 1], 405 + h, C.last, 4); if(i) linje(g, xs[i], 405 + h, xs[i], 405 + (f(xs[i]) - f(xs[i - 1]))*0.55, C.last, 1.5, [4, 4]); }
        txt(g, 'jevn', 740, 300, 17, C.gr); txt(g, 'hopper', 740, 405, 17, C.last); merke(g, 'to ledd etterpå: spenning er mindre nøyaktig', 400, 250, C.sv); }); illustr(g); },
    (g, T)=>{ const t = T - 9.52; graf(g, 110, 380, 330, 300, 'forskyvning', 'last'); const u = ph(t, 44.6, 46.5), fl = s=>s, fn = s=>mix(s, 1.25*(1 - Math.exp(-2.4*s)) * 0.8 + 0.0, u);
      kurve(g, 110, 380, 300, 260, fn, ph(t, 38.9, 40.6), u > 0.5 ? C.or : C.bl, 4.5);
      alfa(g, (1 - u)*inn(t, 40.2), ()=>merke(g, 'K konstant', 330, 80, C.bl)); alfa(g, (1 - u)*inn(t, 41.9), ()=>{ [[0.35, 'F'], [0.7, '2F']].forEach(p=>{ const x = 110 + 300*p[0], y = 380 - 260*p[0]; linje(g, 110, y, x, y, C.gra, 1.5, [5, 4]); linje(g, x, y, x, 380, C.gra, 1.5, [5, 4]); sirkel(g, x, y, 6, C.bl); txt(g, p[1], 88, y, 18, C.last); txt(g, p[0] < 0.5 ? 'u' : '2u', x, 400, 18, C.gr); }); });
      alfa(g, inn(t, 44.7), ()=>merke(g, 'ikke-lineært', 610, 60, C.or, 20)); ['kontakt som åpner seg', 'flyt', 'store forskyvninger'].forEach((s, i)=>alfa(g, inn(t, [45, 46.7, 47.5][i]), ()=>{ sirkel(g, 500, 115 + i*38, 5, C.or); txt(g, s, 516, 115 + i*38, 19, C.sv, 'left'); }));
      alfa(g, inn(t, 48.9), ()=>txt(g, 'stivheten endrer seg underveis', 610, 245, 18, C.or));
      alfa(g, inn(t, 51.1), ()=>{ const n = Math.floor(mix(0, 5, ph(t, 51.2, 54.5))); for(let k = 1; k <= n; k++){ const s = k/5.5, x = 110 + 300*s, y = 380 - 260*fn(s); linje(g, 110, y, x, y, C.gra, 1.5, [5, 4]); sirkel(g, x, y, 6, C.or); } txt(g, 'last i steg', 610, 300, 19, C.sv); alfa(g, inn(t, 53.6), ()=>txt(g, 'iterasjon til likevekt (Newton-Raphson)', 610, 330, 17, C.sv, 'center', 500)); }); illustr(g); },
  ];

  // ---------- 6. Resultatkontroll ----------
  function fargeplott(g, x, y, w, h){ const gr = g.createLinearGradient(x, y, x + w, y + h); ['#1f4fbf', '#19a7c9', '#2fb45a', '#e6d21f', '#e07b00', '#d1442f'].forEach((c, i)=>gr.addColorStop(i/5, c)); g.fillStyle = gr; g.fillRect(x, y, w, h); rekt(g, x, y, w, h, null, C.sv, 3); }
  // Tre måter å vise spenning på (fagets ord): unaverage, average og mean. a1..a3 er synlighet for hver rad.
  function visning3(g, x0, y0, w, h, gap, a1, a2, a3){ const el = [[0.1, 0.34], [0.2, 0.5], [0.36, 0.8], [0.5, 1]], f = v=>`hsl(${mix(215, 8, v)},70%,52%)`, n = el.length;
    const rad = (i, navn, forkl, tegn)=>{ const y = y0 + i*(h + gap); txt(g, navn, x0 - 18, y + h/2, 19, C.sv, 'right'); tegn(y); rekt(g, x0, y, n*w, h, null, C.sv, 2); for(let k = 1; k < n; k++) linje(g, x0 + k*w, y, x0 + k*w, y + h, C.sv, 1.5); txt(g, forkl, x0 + n*w + 16, y + h/2, 15, C.st, 'left', 500); };
    const grad = (y, xa, xb, va, vb)=>{ const gr = g.createLinearGradient(xa, 0, xb, 0); gr.addColorStop(0, f(va)); gr.addColorStop(1, f(vb)); g.fillStyle = gr; g.fillRect(xa, y, xb - xa, h); };
    alfa(g, a1, ()=>rad(0, 'unaverage', 'elementets egne verdier: hopp', y=>el.forEach((e, k)=>grad(y, x0 + k*w, x0 + (k + 1)*w, e[0], e[1]))));
    alfa(g, a2, ()=>rad(1, 'average', 'gjennomsnitt i noden: glatt', y=>{ const nv = [el[0][0]]; for(let k = 1; k < n; k++) nv.push((el[k - 1][1] + el[k][0])/2); nv.push(el[n - 1][1]); for(let k = 0; k < n; k++) grad(y, x0 + k*w, x0 + (k + 1)*w, nv[k], nv[k + 1]); }));
    alfa(g, a3, ()=>rad(2, 'mean', 'ett gjennomsnitt per element', y=>el.forEach((e, k)=>{ g.fillStyle = f((e[0] + e[1])/2); g.fillRect(x0 + k*w, y, w, h); }))); }
  const kontroll = [
    (g, t)=>{ fargeplott(g, 80, 110, 300, 190); alfa(g, vis(t, 0.3, 3.3), ()=>txt(g, 'riktig?', 230, 345, 24, C.last)); alfa(g, inn(t, 1.6), ()=>txt(g, 'pent  ≠  riktig', 230, 70, 24, C.sv));
      ['Reaksjonskrefter', 'Deformert form', 'Singularitet eller konsentrasjon', 'Average, unaverage og mean'].forEach((s, i)=>alfa(g, inn(t, 5 + i*0.4), ()=>{ rekt(g, 440, 120 + i*52, 26, 26, C.hv, C.st, 2.5); txt(g, s, 480, 134 + i*52, 19, C.sv, 'left'); })); },
    (g, t)=>{ merke(g, '1  Reaksjonskrefter', 150, 40, C.bl, 20); bjelke(g, 180, 620, 190, 8, 14); boks(g, 180, 198); rulle(g, 620, 198); pil(g, 400, 80, 400, 176, C.last, 5); txt(g, 'F', 425, 100, 26, C.last);
      alfa(g, inn(t, 8.7), ()=>{ pil(g, 180, 300, 180, 240, C.bl, 5); pil(g, 620, 300, 620, 246, C.bl, 5); txt(g, 'R₁', 150, 285, 24, C.bl); txt(g, 'R₂', 655, 285, 24, C.bl); });
      alfa(g, inn(t, 10.2), ()=>{ txt(g, 'R₁ + R₂ = F', 380, 290, 32, C.sv); hake(g, 520, 288, 30); });
      ['enheter', 'størrelse', 'retning'].forEach((s, i)=>alfa(g, inn(t, [13.6, 14.4, 15.3][i]), ()=>merke(g, s, 250 + i*150, 390, C.st))); alfa(g, inn(t, 12.2), ()=>txt(g, 'avslører feil i', 400, 350, 18, C.st, 'center', 500)); },
    (g, t)=>{ merke(g, '2  Deformert form', 140, 40, C.bl, 20); const d = 34*ph(t, 17.4, 19.2); linje(g, 180, 170, 620, 170, C.gra, 2, [7, 6]); bjelke(g, 180, 620, 170, d, 14); boks(g, 180, 178); rulle(g, 620, 178); pil(g, 400, 70 + d, 400, 156 + d, C.last, 5);
      alfa(g, vis(t, 19.4, 21.4), ()=>txt(g, 'bøyer den seg slik du ventet?', 400, 260, 21, C.bl));
      alfa(g, inn(t, 21.4), ()=>{ rekt(g, 250, 300, 230, 26, C.gul); txt(g, 'håndoverslag', 240, 313, 18, C.st, 'right'); rekt(g, 250, 345, 245*ph(t, 22.1, 23.3), 26, C.bl); txt(g, 'FEM', 240, 358, 18, C.st, 'right'); alfa(g, inn(t, 23.5), ()=>hake(g, 560, 335, 34)); }); illustr(g); },
    (g, t)=>{ merke(g, '3  Singularitet eller konsentrasjon', 215, 40, C.bl, 20); const u1 = ph(t, 29, 31.8), u2 = ph(t, 32.3, 35.2);
      graf(g, 70, 330, 260, 200, 'finere mesh', 'σ'); kurve(g, 70, 330, 240, 170, s=>1 - Math.exp(-5*s), u1, C.gr, 4, 5); alfa(g, inn(t, 29), ()=>{ sirkel(g, 260, 265, 18, C.hv, C.st, 3); txt(g, 'hull: flater ut', 200, 388, 19, C.gr); }); alfa(g, inn(t, 31.5), ()=>hake(g, 110, 386, 24));
      graf(g, 450, 330, 260, 200, 'finere mesh', 'σ'); kurve(g, 450, 330, 240, 185, s=>0.1 + 0.9*s*s, u2, C.last, 4, 5); alfa(g, inn(t, 32.3), ()=>{ sti(g, [[500, 150], [500, 190], [540, 190]], C.st, 3.5); txt(g, 'skarpt hjørne: uten grense', 590, 388, 19, C.last); }); alfa(g, inn(t, 35), ()=>kryss(g, 452, 388, 20));
      alfa(g, inn(t, 35.6), ()=>txt(g, 'les spenningen et stykke unna', 590, 422, 18, C.sv)); illustr(g); },
    (g, t)=>{ merke(g, '4  Average, unaverage og mean', 190, 40, C.bl, 20); const x0 = 180, w = 90, h = 50, gap = 26, y0 = 80;
      visning3(g, x0, y0, w, h, gap, inn(t, 40.7), inn(t, 39.8), inn(t, 41.6));
      alfa(g, vis(t, 43.3, 46), ()=>merke(g, 'omtrent like: fint nok mesh', 400, 330, C.gr, 19));
      alfa(g, inn(t, 46.2), ()=>{ sirkel(g, x0 + 3*w, y0 + h/2, 38, null, C.last, 3.5, [7, 5]); merke(g, 'stor forskjell: for grovt mesh', 400, 330, C.last, 19); });
      alfa(g, inn(t, 49.9), ()=>{ txt(g, 'Størst feilkilde:', 300, 390, 22, C.sv, 'right'); rekt(g, 320, 372, 330*ph(t, 51.4, 52.6), 34, C.or); alfa(g, inn(t, 51.6), ()=>txt(g, 'idealiseringen din', 335, 390, 19, C.hv, 'left')); alfa(g, inn(t, 53.2), ()=>{ rekt(g, 320, 414, 50, 20, C.gra); txt(g, 'programmet', 380, 425, 17, C.st, 'left', 500); }); }); illustr(g); },
  ];

  const S1 = (t, tittel, tekst)=>({t, tittel, tekst});
  // Rolig tempo er standard. Valget huskes mellom videoene.
  function lagretFart(){ try { const f = parseFloat(localStorage.getItem('vid_fart')); if([0.75, 0.9, 1, 1.25].includes(f)) return f; } catch(e){} return 0.9; }
  const V = [
    {id:'ideal', tittel:'Fra virkelighet til modell', steg:'Idealisering', d:50.1, scener:ideal, seg:[
      S1(0, 'Hva skal analysen svare på?', 'Før du åpner programmet, må du vite hva analysen skal svare på. Er det spenningen i en sveis, eller nedbøyningen på midten? Svaret styrer alt du gjør videre.'),
      S1(11.28, 'Lastveien', 'Se så på den virkelige konstruksjonen. Hvor kommer lasten inn, og hvilken vei går den ned til opplagrene? Det kaller vi lastveien, og modellen må ha den med.'),
      S1(22.08, 'Forenklinger', 'Så forenkler du. Små hull og avrundinger langt fra det du skal finne, kan fjernes. Hver forenkling er et kompromiss, og du må kunne forsvare den.'),
      S1(32, 'Symmetri', 'Er geometri, materiale, opplagre og last symmetrisk, holder det å regne på halve modellen. Da låser du bevegelsen vinkelrett på symmetriplanet.'),
      S1(42.64, 'Håndoverslag', 'Til slutt gjør du et håndoverslag. Da vet du omtrent hvilket svar du venter, og har noe å kontrollere resultatet mot.')],
      oppg:'Du får utdelt en ramme med en last. Hva gjør du før du åpner programmet, og hvorfor?', stikk:['Problemformulering: hva skal analysen svare på, og hvilke krav gjelder', 'Lastveien fra last til opplagre', 'Forenklinger er kompromisser du må kunne forsvare', 'Symmetri krever symmetrisk geometri, materiale, opplagre og last', 'Håndoverslag gir noe å kontrollere resultatet mot']},
    {id:'element', tittel:'Bjelke, skall eller solid?', steg:'Elementvalg', d:56.96, scener:element, seg:[
      S1(0, 'Formen bestemmer', 'Du har tre hovedtyper elementer å velge mellom, og valget handler om formen på det du regner på.'),
      S1(6.24, 'Bjelkeelement', 'Er delen lang og slank, bruker du bjelkeelementer. Modellen er en linje, og tverrsnittet er bare en egenskap. Hver node har seks frihetsgrader: tre forskyvninger og tre rotasjoner. Du får snittkrefter, men ikke lokale spenninger i knutepunktene.'),
      S1(24.48, 'Skallelement', 'Er delen en tynn plate, bruker du skallelementer. Modellen er en flate i midtplanet, og tykkelsen er en egenskap. Også her har hver node seks frihetsgrader. Husk å lese spenningen på både oversiden og undersiden.'),
      S1(40.16, 'Solidelement', 'Er delen massiv, bruker du solidelementer. De fyller hele volumet, og hver node har bare tre frihetsgrader, ingen rotasjoner. Solid viser alt, men er dyrt. Halverer du elementstørrelsen, får du omtrent åtte ganger så mange elementer.')],
      oppg:'Hvilken elementtype velger du for en kranarm, et skrog og en flens, og hva er forskjellen i frihetsgrader?', stikk:['Bjelke: linje, tverrsnitt som egenskap, 6 frihetsgrader, gir N, V og M', 'Skall: flate i midtplanet, tykkelse som egenskap, 6 frihetsgrader, les Top og Bottom', 'Solid: volum, 3 frihetsgrader (ingen rotasjoner), dyrt', 'Halv elementstørrelse gir omtrent 8 ganger så mange solidelementer']},
    {id:'mesh', tittel:'Mesh og konvergens', steg:'Mesh', d:43.92, scener:mesh, seg:[
      S1(0, 'Hva meshet gjør', 'Meshet deler modellen i elementer. Programmet regner bare ut forskyvningene i nodene, så størrelsen på elementene bestemmer hvor godt svaret blir.'),
      S1(9.92, 'Fint der det trengs', 'Bruk fint mesh der spenningen endrer seg raskt, som rundt hull og radier. Ellers kan meshet være grovt. Det sparer regnetid uten å koste nøyaktighet.'),
      S1(20.72, 'Konvergens', 'Hvordan vet du at meshet er fint nok? Du forfiner det og regner på nytt, helt til resultatet slutter å endre seg. Da har det konvergert. Forskyvning konvergerer først, spenning senere.'),
      S1(34.16, 'Singularitet', 'Men pass på. I et skarpt hjørne fortsetter spenningen å stige for hver forfining. Det er en singularitet, og det tallet kan du aldri bruke.')],
      oppg:'Hvordan viser du at meshet ditt er fint nok, og når vil spenningen aldri konvergere?', stikk:['Fint mesh der spenningen endrer seg raskt, grovt ellers', 'Forfin til resultatet slutter å endre seg', 'Forskyvning konvergerer før spenning', 'Skarpt hjørne gir singularitet: spenningen stiger uten grense']},
    {id:'rand', tittel:'Opplagre og laster', steg:'Laster og randbetingelser', d:57.55, scener:rand, seg:[
      S1(0, 'Regelen', 'Randbetingelsene forteller hvordan modellen er holdt fast. Regelen er enkel: hold den fast nok, men ikke mer enn virkeligheten gjør.'),
      S1(9.04, 'For få opplagre', 'Har du for få opplagre, kan hele modellen flytte seg eller rotere uten at noe deformeres. Det kalles stivlegemebevegelse. Tenk på en bok som glir på et bord. Da finnes det ikke ett svar, og programmet melder at stivhetsmatrisen er singulær. I tre dimensjoner må du hindre seks slike bevegelser: tre forskyvninger og tre rotasjoner.'),
      S1(33.16, 'For mange opplagre', 'Har du for mange, blir modellen stivere enn virkeligheten. En kant som er fast innspent, kan heller ikke trekke seg sammen på tvers, og du får kunstige spenningstopper i hjørnene.'),
      S1(44.44, 'Laster', 'Lasten skal stå der den virker. En punktlast i én node gir uendelig spenning, så fordel den på en flate. Et stykke unna betyr fordelingen lite. Det er Saint-Venants prinsipp.')],
      oppg:'Hva skjer med for få og med for mange randbetingelser, og hvorfor setter du ikke en punktlast i én node?', stikk:['For få: modellen kan flytte seg eller rotere uten å deformeres (stivlegemebevegelse). K er singulær, ingen løsning. 6 bevegelser i 3D: 3 forskyvninger og 3 rotasjoner', 'For mange: for stiv modell', 'Fast innspent kant hindrer tverrkontraksjon og gir kunstige topper i hjørnene', 'Punktlast i én node gir singularitet, fordel lasten', 'Saint-Venant: et stykke unna betyr fordelingen lite']},
    {id:'los', tittel:'Likningen K · u = F', steg:'Løsning', d:65.65, scener:los, seg:[
      S1(0, 'Likningen', 'Hele elementmetoden er én likning: K ganger u er lik F. K er stivheten, u er forskyvningene i nodene, og F er lastene.'),
      S1(11.52, 'Stivhetsmatrisen', 'Tenk på hvert element som en fjær. En stav har stivheten E ganger A delt på L. Programmet setter alle elementstivhetene sammen i nodene til én stor matrise.'),
      S1(23.52, 'Forskyvning, tøyning, spenning', 'Så løser programmet likningen, og det eneste det finner direkte, er forskyvningene: hvor langt hver node flytter seg. Tøyningen er hvor mye materialet strekkes, og den finner programmet fra forskjellen i forskyvning mellom nodene. Spenningen er så E-modulen ganger tøyningen. Fordi spenningen regnes ut i to ledd etterpå, er den alltid mindre nøyaktig enn forskyvningen.'),
      S1(48.16, 'Lineært og ikke-lineært', 'I en lineær analyse er K konstant. Dobler du lasten, dobles forskyvningen. Men med kontakt som åpner seg, flyt eller store forskyvninger endrer stivheten seg underveis. Da må lasten settes på i steg, og programmet itererer seg fram til likevekt.')],
      oppg:'Forklar hva programmet faktisk regner ut, i hvilken rekkefølge, og hva som gjør en analyse ikke-lineær.', stikk:['K · u = F: stivhet, forskyvninger i nodene, laster', 'Elementstivheter (stav: k = EA/L) settes sammen til global K', 'Rekkefølge: forskyvning, så tøyning (forskjell i forskyvning mellom nodene), så spenning (E · ε)', 'Derfor er spenning mindre nøyaktig enn forskyvning', 'Ikke-lineært: kontakt som åpner seg, flyt, store forskyvninger. Last i steg og iterasjon']},
    {id:'kontroll', tittel:'Fire kontroller før du stoler på svaret', steg:'Resultatkontroll', d:54.4, scener:kontroll, seg:[
      S1(0, 'Pent er ikke riktig', 'Et fint fargeplott er ikke et bevis. Før du stoler på resultatet, går du gjennom fire kontroller.'),
      S1(7.28, 'Reaksjonskrefter', 'Én. Summen av reaksjonskreftene skal være lik lasten du satte på. Det avslører feil i enheter, størrelse og retning.'),
      S1(16.4, 'Deformert form', 'To. Se på den deformerte formen. Bøyer den seg slik du ventet? Sammenlign nedbøyningen med håndoverslaget.'),
      S1(24.56, 'Singularitet eller konsentrasjon', 'Tre. Skill mellom singularitet og spenningskonsentrasjon. Ved et hull flater spenningen ut når du forfiner. I et skarpt hjørne vokser den uten grense. Les da spenningen et stykke unna.'),
      S1(38.16, 'Average, unaverage og mean', 'Fire. Sammenlign average, unaverage og mean. Viser de tre omtrent det samme, er meshet fint nok. Er forskjellen stor, er meshet for grovt. Og husk at den største feilkilden er idealiseringen din, ikke programmet.')],
      oppg:'Sensor viser deg et spenningsplott. Hvilke fire kontroller gjør du før du stoler på det?', stikk:['Sum reaksjonskrefter = påført last (enheter, størrelse, retning)', 'Deformert form ser rimelig ut, nedbøyning mot håndoverslag', 'Hull: konvergerer. Skarpt hjørne: singularitet, les et stykke unna', 'Average, unaverage og mean: viser de omtrent det samme, er meshet fint nok. Stor forskjell betyr for grovt mesh', 'Størst feilkilde er idealiseringen']},
  ];
  V.forEach(v=>{ v.lyd = 'lyd/' + v.id + '.mp3'; });

  const plakat = v=>v.plakat != null ? v.plakat : v.seg[1].t + (v.seg[Math.min(2, v.seg.length - 1)].t - v.seg[1].t)*0.92;
  function segNr(v, t){ let i = 0; v.seg.forEach((s, k)=>{ if(t >= s.t - 0.001) i = k; }); return i; }
  function tegn(v, g, t){ g.clearRect(0, 0, W, H); rekt(g, 0, 0, W, H, C.hv); const i = segNr(v, t), lt = t - v.seg[i].t; alfa(g, i ? ph(lt, 0, 0.35) : 1, ()=>v.scener[i](g, t)); }

  // ---------- Spilleren ----------
  let S = null, stilSatt = false;
  const lagret = ()=>{ try { return JSON.parse(localStorage.getItem('videoer_sett') || '{}') || {}; } catch(e){ return {}; } };
  const lagre = ny=>{ try { localStorage.setItem('videoer_sett', JSON.stringify(ny)); } catch(e){} };
  const mmss = s=>Math.floor(s/60) + ':' + String(Math.floor(s%60)).padStart(2, '0');
  const esc = s=>String(s).replace(/[&<>"]/g, c=>({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
  function stil(){ if(stilSatt) return; stilSatt = true; const st = document.createElement('style'); st.textContent = `
.vid-liste{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:14px}
.vid-kort{display:block;text-align:left;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:0;cursor:pointer;color:var(--fg);font:inherit;overflow:hidden}
.vid-kort:hover{border-color:var(--accent)}
.vid-kort canvas{display:block;width:100%;aspect-ratio:16/9;background:#fff;border-bottom:1px solid var(--line)}
.vid-kort .inn{padding:10px 12px 12px}
.vid-kort .steg{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.vid-kort strong{display:block;margin:2px 0 4px;font-size:16px}
.vid-sp{max-width:760px}
.vid-scene{position:relative;background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden}
.vid-scene canvas{display:block;width:100%;aspect-ratio:16/9;cursor:pointer}
.vid-stor{position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,255,255,.55);border:0;cursor:pointer}
.vid-stor[hidden]{display:none}
.vid-stor span{width:84px;height:84px;border-radius:50%;background:var(--accent);color:var(--accent-fg);display:grid;place-items:center;font-size:36px;padding-left:6px}
.vid-del{font-weight:600;margin:10px 0 6px;min-height:1.4em}
.vid-del small{color:var(--muted);font-weight:400;margin-right:8px}
.vid-linje{position:relative;height:14px;background:var(--line);border-radius:7px;cursor:pointer;margin:8px 0}
.vid-linje i{position:absolute;left:0;top:0;bottom:0;background:var(--accent);border-radius:7px;pointer-events:none}
.vid-linje b{position:absolute;top:0;bottom:0;width:3px;background:var(--surface);pointer-events:none}
.vid-knapper{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.vid-knapper button{font:inherit;padding:7px 12px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer}
.vid-knapper button.pri{background:var(--accent);color:var(--accent-fg);border-color:var(--accent);min-width:92px}
.vid-knapper button.paa{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}
.vid-knapper .tid{margin-left:auto;color:var(--muted);font-variant-numeric:tabular-nums}
.vid-tekst{margin-top:10px;padding:10px 12px;border-left:3px solid var(--accent);background:var(--accent-soft);border-radius:0 8px 8px 0}
.vid-etter{margin-top:14px}
.vid-deler{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.vid-deler button{font:inherit;font-size:13px;padding:4px 10px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--muted);cursor:pointer}

.vid-tema{margin-top:22px}
.vid-tema h2{margin:0 0 2px;font-size:18px}
.vid-rad{display:grid;grid-template-columns:minmax(220px,300px) 1fr;gap:14px;align-items:start;margin-top:10px}
@media (max-width:640px){.vid-rad{grid-template-columns:1fr}}
.vid-dyp{display:flex;flex-direction:column;gap:8px}
.vid-dyp button{display:flex;gap:10px;align-items:center;text-align:left;font:inherit;color:var(--fg);background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:6px 10px 6px 6px;cursor:pointer}
.vid-dyp button:hover{border-color:var(--accent)}
.vid-dyp canvas{width:96px;aspect-ratio:16/9;background:#fff;border-radius:6px;border:1px solid var(--line);flex:none}
.vid-dyp strong{display:block;font-size:14px}
.vid-valg{display:flex;flex-direction:column;gap:6px;margin:8px 0 4px}
.vid-valg label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}
.vid-raad{margin:10px 0 0;padding:10px 12px;border-left:3px solid var(--accent);background:var(--accent-soft);border-radius:0 8px 8px 0}
.vid-raad .vid-knapper{margin-top:6px}
.vid-deler button.paa{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}`; document.head.appendChild(st); }

  function stopp(){ if(!S) return; cancelAnimationFrame(S.raf); try { S.a.pause(); S.a.removeAttribute('src'); S.a.load(); } catch(e){} try { window.speechSynthesis && speechSynthesis.cancel(); } catch(e){} S = null; }
  function lerret(el){ const r = Math.min(2, window.devicePixelRatio || 1); el.width = W*r; el.height = H*r; const g = el.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); return g; }

  const hoved = ()=>V.filter(v=>!v.forelder), under = v=>V.filter(x=>x.forelder === v.id);
  // Fast rekkefølge gjennom alle videoene: oversikten for et tema, så dybdevideoene i temaet, så neste tema.
  const rekke = ()=>hoved().flatMap(v=>[v].concat(under(v)));
  function renderListe(main){ stopp(); const sett = lagret(), merk = v=>sett[v.id] ? ' · sett ✓' : '';
    main.innerHTML = `<h1>Forklaringsvideoer</h1><p class="muted">Hvert tema har én oversiktsvideo og dybdevideoer som går inn i ett punkt om gangen. Start med oversikten, og trykk «Neste video» etter hver video. Da kommer dybdevideoene i temaet i tur og orden, og så neste tema. Forklar høyt med egne ord før du ser stikkordene.</p>
      ${(()=>{ const R = rekke(), nv = R.find(x=>!sett[x.id]) || R[0], sett_n = R.filter(x=>sett[x.id]).length; return `<div class="vid-knapper" style="margin-top:12px"><button class="pri" data-id="${nv.id}" data-start="1">▶ ${sett_n ? 'Fortsett' : 'Start'}: ${esc(nv.tittel)}</button><span class="small muted">${sett_n} av ${R.length} videoer sett</span></div>`; })()}
      ${hoved().map((v, i)=>{ const u = under(v); return `<section class="vid-tema"><h2>${i + 1}. ${esc(v.steg)}</h2><div class="vid-rad">
        <button class="vid-kort" data-id="${v.id}"><canvas></canvas><div class="inn"><div class="steg">1 · Oversikt</div><strong>${esc(v.tittel)}</strong><span class="small muted">${mmss(v.d)} · ${v.seg.length} deler${merk(v)}</span></div></button>
        <div class="vid-dyp">${u.length ? '<div class="small muted">Dybdevideoer, i denne rekkefølgen</div>' : '<div class="small muted">Dybdevideoer kommer.</div>'}${u.map((x, k)=>`<button data-id="${x.id}"><canvas></canvas><span><strong>${k + 2} · ${esc(x.tittel)}</strong><span class="small muted">${mmss(x.d)}${merk(x)}</span></span></button>`).join('')}</div></div></section>`; }).join('')}
      <p class="small muted" style="margin-top:18px">Kurver og fargeplott er prinsippskisser der det står i hjørnet. Videoene forklarer pensum med generelle eksempler og få tall. Temaene følger de samme seks stegene som <a href="#huskerom">huskerommet</a>.</p>`;
    main.querySelectorAll('button[data-id]').forEach(b=>{ const v = V.find(x=>x.id === b.dataset.id), c = b.querySelector('canvas'); if(c) tegn(v, lerret(c), plakat(v)); b.onclick = ()=>renderSpiller(main, v, !!b.dataset.start); }); }

  function renderSpiller(main, v, auto){ stopp(); const far = v.forelder ? V.find(x=>x.id === v.forelder) : null, R = rekke(), ix = R.indexOf(v), neste = R[ix + 1] || null, forr = R[ix - 1] || null, harDyp = !far,
      tema = far || v, gruppe = [tema].concat(under(tema)), gi = gruppe.indexOf(v), settF = lagret(), nesteTxt = neste ? (neste.forelder ? '' : 'Neste tema: ') + neste.tittel : '';
    main.innerHTML = `<div class="vid-sp"><p style="margin:0 0 6px"><a href="#videoer" id="vid-tilbake">← Alle videoer</a>${far ? ` · <a href="#videoer" id="vid-far">Oversikt: ${esc(far.tittel)}</a>` : ''}</p><h1 style="margin-top:0">${esc(v.tittel)}</h1>
      <div class="vid-deler" id="vid-sti" style="margin:0 0 10px"><span class="small muted" style="align-self:center">Tema ${hoved().indexOf(tema) + 1}: ${esc(tema.steg)}</span>${gruppe.map((x, i)=>`<button data-g="${x.id}" class="${x === v ? 'paa' : ''}" title="${esc(x.tittel)}">${i ? i + 1 : '1 Oversikt'}${settF[x.id] ? ' ✓' : ''}</button>`).join('')}</div>
      <div class="vid-scene"><canvas id="vid-c"></canvas><button class="vid-stor" id="vid-stor" aria-label="Spill av"><span>▶</span></button></div>
      <div class="vid-del" id="vid-del"></div>
      <div class="vid-linje" id="vid-linje"><i></i>${v.seg.slice(1).map(s=>`<b style="left:${s.t/v.d*100}%"></b>`).join('')}</div>
      <div class="vid-knapper"><button class="pri" id="vid-spill">▶ Spill</button><button id="vid-forrige" title="Forrige del (pil venstre)">⏮ Del</button><button id="vid-igjen" title="Hør denne delen igjen">↺ Igjen</button><button id="vid-neste" title="Neste del (pil høyre)">Del ⏭</button>
        <button id="vid-fart" title="Hastighet. Rolig tempo (0,9×) er standard">0,9×</button><button id="vid-pause" title="Stopp etter hver del, slik at du kan tenke før du går videre">Stopp etter hver del</button><button id="vid-tekst" title="Vis teksten som leses">Tekst</button><span class="tid" id="vid-tid"></span></div>
      <div class="vid-deler" id="vid-deler">${v.seg.map((s, i)=>`<button data-i="${i}">${i + 1}. ${esc(s.tittel)}</button>`).join('')}</div>
      <div class="vid-tekst" id="vid-t" hidden></div><p class="small muted" id="vid-modus" style="margin-top:8px"></p>
      <div class="vid-knapper" style="margin-top:6px">${forr ? `<button id="vid-fv" title="${esc(forr.tittel)}">← Forrige video</button>` : ''}<span class="small muted">Video ${gi + 1} av ${gruppe.length} i temaet</span>${neste ? `<button id="vid-nv2" style="margin-left:auto">${esc(nesteTxt)} →</button>` : ''}</div>
      <div class="card vid-etter" id="vid-etter" hidden>
        <div class="vid-knapper" style="margin-bottom:14px">${neste ? `<button class="pri" id="vid-nv">Neste video: ${esc(nesteTxt)} →</button>` : '<strong>Du har sett den siste videoen.</strong>'}<button id="vid-om">Se videoen igjen</button></div>
        ${harDyp ? `<h3 style="margin-top:0">Hva satt ikke?</h3><p class="small muted">Kryss av delene du ikke kunne forklart selv. Da får du se hva du bør se på.</p><div class="vid-valg">${v.seg.map((s, i)=>`<label><input type="checkbox" data-i="${i}"> <span>${i + 1}. ${esc(s.tittel)}</span></label>`).join('')}</div><div id="vid-raad"></div><hr style="border:0;border-top:1px solid var(--line);margin:14px 0">` : ''}
        <h3 style="margin-top:0">Din tur: forklar høyt</h3><p>${esc(v.oppg)}</p><p class="small muted">Svar uten å se på noe. Sjekk deg selv mot stikkordene etterpå.</p>
        <div class="vid-knapper"><button id="vid-stikk">Vis stikkord</button>${far ? `<button id="vid-tilfar">Tilbake til oversikten</button>` : ''}<a href="#pugg" style="margin-left:6px">Pugg temaet</a></div>
        <ul id="vid-stikkliste" hidden>${v.stikk.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div></div>`;
    const $ = id=>main.querySelector('#' + id), g = lerret($('vid-c')), a = new Audio();
    S = {v, a, g, t:0, spiller:false, modus:'lyd', fart:lagretFart(), stoppDel:false, tekst:false, sist:0, raf:0, segSnakket:-1, ferdig:false, venter:false};
    const s = S, tts = ()=>('speechSynthesis' in window);
    a.preload = 'auto'; a.addEventListener('error', ()=>{ if(S !== s || s.modus !== 'lyd') return; const gikk = s.spiller; s.modus = tts() ? 'tts' : 'stille'; if(s.modus === 'stille') s.tekst = true; s.segSnakket = -1; s.sist = performance.now(); oppdater(); if(gikk) snakk(); }); a.src = v.lyd;
    function snakk(){ if(s.modus !== 'tts') return; const i = segNr(v, s.t); if(s.segSnakket === i) return; s.segSnakket = i; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(v.seg[i].tekst), st = speechSynthesis.getVoices().find(x=>/^(nb|no)/i.test(x.lang)); u.lang = 'nb-NO'; if(st) u.voice = st; u.rate = s.fart; s.snakker = true; u.onend = u.onerror = ()=>{ s.snakker = false; }; speechSynthesis.speak(u); } catch(e){ s.snakker = false; } }
    function sett(t, behold){ s.t = Math.max(0, Math.min(v.d, t)); s.ferdig = false; s.venter = false; if(s.modus === 'lyd'){ try { a.currentTime = s.t; } catch(e){} } else { s.t = v.seg[segNr(v, s.t)].t; s.segSnakket = -1; s.snakker = false; try { speechSynthesis.cancel(); } catch(e){} if(s.spiller) snakk(); } if(!behold) oppdater(); }
    function spill(){ if(s.ferdig || s.t >= v.d - 0.05) sett(0, true); s.spiller = true; s.venter = false; s.sist = performance.now(); $('vid-etter').hidden = true;
      if(s.modus === 'lyd'){ a.playbackRate = s.fart; const p = a.play(); if(p && p.catch) p.catch(()=>{ if(S === s && s.modus === 'lyd' && a.error){ s.modus = tts() ? 'tts' : 'stille'; snakk(); oppdater(); } }); } else { s.segSnakket = -1; s.t = v.seg[segNr(v, s.t)].t; snakk(); } oppdater(); }
    function pause(){ s.spiller = false; if(s.modus === 'lyd') a.pause(); else { try { speechSynthesis.cancel(); } catch(e){} s.snakker = false; } oppdater(); }
    function slutt(){ s.spiller = false; s.ferdig = true; s.t = v.d; if(s.modus === 'lyd') a.pause(); $('vid-etter').hidden = false; const ny = Object.assign({}, lagret(), {[v.id]:Date.now()}); lagre(ny); oppdater(); }
    function oppdater(){ if(S !== s) return; const i = segNr(v, s.t); tegn(v, g, !s.spiller && s.t < 0.05 ? plakat(v) : s.t); $('vid-stor').hidden = s.spiller || s.t > 0.05; $('vid-spill').textContent = s.spiller ? '❚❚ Pause' : s.venter ? '▶ Fortsett' : s.ferdig ? '↺ Spill igjen' : '▶ Spill';
      $('vid-del').innerHTML = `<small>Del ${i + 1} av ${v.seg.length}</small>${esc(v.seg[i].tittel)}`; $('vid-linje').firstElementChild.style.width = (s.t/v.d*100) + '%'; $('vid-tid').textContent = mmss(s.t) + ' / ' + mmss(v.d);
      $('vid-t').hidden = !s.tekst; if(s.tekst) $('vid-t').textContent = v.seg[i].tekst; $('vid-tekst').classList.toggle('paa', s.tekst); $('vid-pause').classList.toggle('paa', s.stoppDel); $('vid-fart').textContent = String(s.fart).replace('.', ',') + '×';
      main.querySelectorAll('#vid-deler button').forEach((b, k)=>b.classList.toggle('paa', k === i));
      $('vid-modus').textContent = s.modus === 'tts' ? 'Lydsporet er ikke lastet opp ennå, så nettleserens egen stemme leser teksten.' : s.modus === 'stille' ? 'Ingen lyd tilgjengelig i denne nettleseren. Teksten vises under videoen.' : ''; }
    function tikk(n){ if(S !== s) return; s.raf = requestAnimationFrame(tikk); if(!s.spiller) return; const dt = Math.min(0.1, (n - s.sist)/1000); s.sist = n; const forrige = segNr(v, s.t); let t;
      if(s.modus === 'lyd') t = a.currentTime; else { t = s.t + dt*s.fart; const grense = forrige + 1 < v.seg.length ? v.seg[forrige + 1].t : v.d; if(t >= grense && s.modus === 'tts' && s.snakker) t = grense - 0.02; }
      const naa = segNr(v, t);
      if(naa > forrige && s.stoppDel){ s.t = v.seg[naa].t; s.spiller = false; s.venter = true; if(s.modus === 'lyd'){ a.pause(); try { a.currentTime = s.t; } catch(e){} } else { try { speechSynthesis.cancel(); } catch(e){} s.segSnakket = -1; } oppdater(); return; }
      s.t = t; if(s.modus === 'tts' && naa !== s.segSnakket) snakk();
      if(t >= v.d - 0.03 || (s.modus === 'lyd' && a.ended)){ if(s.modus === 'tts' && s.snakker){ s.t = v.d - 0.05; } else { slutt(); return; } }
      oppdater(); }
    const veksle = ()=>s.spiller ? pause() : spill(), hopp = d=>{ const i = segNr(v, s.t), k = d === 0 ? i : d < 0 ? (s.t - v.seg[i].t > 1.5 ? i : Math.max(0, i - 1)) : Math.min(v.seg.length - 1, i + 1); sett(v.seg[k].t); };
    s.veksle = veksle; s.hopp = hopp;
    $('vid-spill').onclick = veksle; $('vid-stor').onclick = veksle; $('vid-c').onclick = veksle; $('vid-forrige').onclick = ()=>hopp(-1); $('vid-igjen').onclick = ()=>{ hopp(0); if(!s.spiller) spill(); }; $('vid-neste').onclick = ()=>hopp(1);
    $('vid-fart').onclick = ()=>{ const f = [0.9, 1, 1.25, 0.75]; s.fart = f[(f.indexOf(s.fart) + 1)%f.length]; try { localStorage.setItem('vid_fart', String(s.fart)); } catch(e){} a.playbackRate = s.fart; oppdater(); };
    $('vid-pause').onclick = ()=>{ s.stoppDel = !s.stoppDel; oppdater(); }; $('vid-tekst').onclick = ()=>{ s.tekst = !s.tekst; oppdater(); };
    $('vid-linje').onclick = e=>{ const r = e.currentTarget.getBoundingClientRect(); sett((e.clientX - r.left)/r.width*v.d); };
    main.querySelectorAll('#vid-deler button').forEach(b=>b.onclick = ()=>{ sett(v.seg[+b.dataset.i].t); if(!s.spiller) spill(); });
    $('vid-stikk').onclick = ()=>{ $('vid-stikkliste').hidden = false; $('vid-stikk').hidden = true; }; $('vid-om').onclick = ()=>{ sett(0); spill(); }; if(neste){ $('vid-nv').onclick = $('vid-nv2').onclick = ()=>renderSpiller(main, neste, true); } if(forr) $('vid-fv').onclick = ()=>renderSpiller(main, forr, true);
    main.querySelectorAll('#vid-sti button').forEach(b=>b.onclick = ()=>{ const x = V.find(q=>q.id === b.dataset.g); if(x !== v) renderSpiller(main, x, true); });
    $('vid-tilbake').onclick = e=>{ e.preventDefault(); renderListe(main); };
    if(far){ $('vid-far').onclick = e=>{ e.preventDefault(); renderSpiller(main, far); }; $('vid-tilfar').onclick = ()=>renderSpiller(main, far); }
    if(harDyp){ const raad = ()=>{ const valgt = [...main.querySelectorAll('.vid-valg input:checked')].map(x=>+x.dataset.i); $('vid-raad').innerHTML = valgt.map(i=>{ const sg = v.seg[i], dv = sg.dyp && V.find(x=>x.id === sg.dyp);
          return `<div class="vid-raad"><strong>${esc(sg.tittel)}</strong><div class="vid-knapper">${dv ? `<button class="pri" data-dyp="${dv.id}">Se dybdevideoen: ${esc(dv.tittel)} (${mmss(dv.d)})</button>` : ''}<button data-del="${i}">Hør del ${i + 1} igjen</button>${dv ? '' : '<span class="small muted">Dybdevideo for denne delen kommer.</span>'}</div></div>`; }).join('');
        $('vid-raad').querySelectorAll('[data-dyp]').forEach(b=>b.onclick = ()=>renderSpiller(main, V.find(x=>x.id === b.dataset.dyp))); $('vid-raad').querySelectorAll('[data-del]').forEach(b=>b.onclick = ()=>{ sett(v.seg[+b.dataset.del].t); spill(); window.scrollTo(0, 0); }); };
      main.querySelectorAll('.vid-valg input').forEach(x=>x.onchange = raad); }
    oppdater(); s.raf = requestAnimationFrame(tikk); window.scrollTo(0, 0); if(auto) spill(); }

  window.addEventListener('hashchange', ()=>{ if(location.hash !== '#videoer') stopp(); });
  document.addEventListener('keydown', e=>{ if(!S || location.hash !== '#videoer' || e.ctrlKey || e.metaKey || e.altKey || (e.target && /^(INPUT|TEXTAREA|BUTTON|A)$/.test(e.target.tagName))) return;
    if(e.key === ' '){ e.preventDefault(); S.veksle(); } else if(e.key === 'ArrowLeft'){ e.preventDefault(); S.hopp(-1); } else if(e.key === 'ArrowRight'){ e.preventDefault(); S.hopp(1); } });

  // Verktøykasse og registrering for dybdevideoer (videoer_dybde*.js). forelder = id til oversiktsvideoen, del = hvilken del av den videoen utdyper.
  const T = {W, H, C, kl, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, bakke, boks, rulle, nett, hake, kryss, merke, graf, kurve, bjelke, ramme, dof, kube, illustr, visning3, S1};
  function leggTil(v){ v.lyd = 'lyd/' + v.id + '.mp3'; V.push(v); const far = V.find(x=>x.id === v.forelder); (v.deler || []).forEach(i=>{ if(far && far.seg[i]) far.seg[i].dyp = v.id; }); }
  return { render(main){ stil(); renderListe(main); }, stopp, liste:V, T, leggTil,
    // Til testing: tegn ett bilde av en video ved tiden t på et lerret.
    bilde(id, t, el){ const v = V.find(x=>x.id === id); tegn(v, lerret(el), t); } };
})();
