// Animerte scener til huskerommet: én liten film per post som viser selve fenomenet (ramma som deles i to, meshet som forfines osv.).
// Hver scene tegnes på et lerret på 600 x 380 og går i sløyfe. window.HUSK_ANIM['<romId>-<plass>'] = {d: lengde i sekunder, p: tidspunkt for stillbildet, f(g, t)}.
// f tegner bildet ved tiden t og returnerer bildeteksten som hører til. huskerom3d.js spiller scenene av på tavla ved hver post.
window.HUSK_ANIM = (function(){
  const C = {st:'#4a5560', last:'#d1442f', bl:'#1f6fbf', gr:'#2e8b57', sv:'#1b1f24', gra:'#9aa3ad', lys:'#e3e9ef', gul:'#e0a100'};
  const kl = x=>Math.max(0, Math.min(1, x)), ph = (t, a, b)=>{ const x = kl((t - a)/(b - a)); return x*x*(3 - 2*x); }, mix = (a, b, u)=>a + (b - a)*u;
  const steg = (t, liste)=>{ let s = liste[0][1]; liste.forEach(([t0, x])=>{ if(t >= t0) s = x; }); return s; };
  function linje(g, x1, y1, x2, y2, c, w, dash){ g.save(); g.strokeStyle = c || C.st; g.lineWidth = w || 3; g.lineCap = 'round'; if(dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function sti(g, pts, c, w, dash, fyll){ g.save(); g.strokeStyle = c || C.st; g.lineWidth = w || 3; g.lineJoin = 'round'; g.lineCap = 'round'; if(dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i)=>i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if(fyll){ g.closePath(); g.fillStyle = fyll; g.fill(); } if(w !== 0) g.stroke(); g.restore(); }
  function pil(g, x1, y1, x2, y2, c, w){ const a = Math.atan2(y2 - y1, x2 - x1), h = 11 + (w || 3); linje(g, x1, y1, x2 - Math.cos(a)*h*0.6, y2 - Math.sin(a)*h*0.6, c || C.last, w || 4);
    g.save(); g.fillStyle = c || C.last; g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - Math.cos(a - 0.42)*h, y2 - Math.sin(a - 0.42)*h); g.lineTo(x2 - Math.cos(a + 0.42)*h, y2 - Math.sin(a + 0.42)*h); g.closePath(); g.fill(); g.restore(); }
  function txt(g, s, x, y, px, c, al, vekt){ g.save(); g.font = `${vekt || 600} ${px || 18}px system-ui, "Segoe UI", sans-serif`; g.fillStyle = c || C.sv; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); }
  function alfa(g, a, fn){ if(a <= 0.01) return; g.save(); g.globalAlpha *= kl(a); fn(); g.restore(); }
  function rekt(g, x, y, w, h, fyll, c, lw){ g.save(); if(fyll){ g.fillStyle = fyll; g.fillRect(x, y, w, h); } if(c){ g.strokeStyle = c; g.lineWidth = lw || 3; g.strokeRect(x, y, w, h); } g.restore(); }
  function sirkel(g, x, y, r, fyll, c, lw){ g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI*2); if(fyll){ g.fillStyle = fyll; g.fill(); } if(c){ g.strokeStyle = c; g.lineWidth = lw || 3; g.stroke(); } g.restore(); }
  function fast(g, x, y1, y2, side){ linje(g, x, y1, x, y2, C.sv, 4); for(let y = y1 + 6; y < y2; y += 12) linje(g, x, y, x + (side || -1)*10, y + 8, C.sv, 2); }
  function bakke(g, x1, x2, y){ linje(g, x1, y, x2, y, C.sv, 3); for(let x = x1 + 4; x < x2; x += 12) linje(g, x, y, x - 7, y + 8, C.sv, 1.5); }
  function ledd(g, x, y){ sti(g, [[x, y], [x - 13, y + 20], [x + 13, y + 20]], C.sv, 3, null, '#fff'); bakke(g, x - 20, x + 20, y + 20); }
  function rulle(g, x, y){ sti(g, [[x, y], [x - 13, y + 18], [x + 13, y + 18]], C.sv, 3, null, '#fff'); sirkel(g, x - 7, y + 23, 4, '#fff', C.sv, 2); sirkel(g, x + 7, y + 23, 4, '#fff', C.sv, 2); bakke(g, x - 20, x + 20, y + 28); }
  function nett(g, x, y, w, h, nx, ny, c, lw){ for(let i = 0; i <= nx; i++) linje(g, x + w*i/nx, y, x + w*i/nx, y + h, c || C.bl, lw || 1.5); for(let j = 0; j <= ny; j++) linje(g, x, y + h*j/ny, x + w, y + h*j/ny, c || C.bl, lw || 1.5); }
  function hake(g, x, y, s, c){ sti(g, [[x - s*0.5, y], [x - s*0.12, y + s*0.4], [x + s*0.55, y - s*0.45]], c || C.gr, Math.max(3, s*0.18)); }
  function kryss(g, x, y, s, c){ linje(g, x - s, y - s, x + s, y + s, c || C.last, 4); linje(g, x - s, y + s, x + s, y - s, c || C.last, 4); }
  function fjaer(g, x1, x2, y, c){ const n = 8, pts = [[x1, y]]; for(let i = 0; i < n; i++) pts.push([x1 + (x2 - x1)*(i + 0.5)/n, y + (i%2 ? 9 : -9)]); pts.push([x2, y]); sti(g, pts, c || C.st, 2.5); }
  function glod(g, x, y, r, c, a){ const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(255,255,255,0)'); alfa(g, a == null ? 1 : a, ()=>{ g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI*2); g.fill(); }); }
  const varme = v=>{ v = kl(v); const h = 240 - 240*v; return `hsl(${h},80%,${52 - 8*Math.abs(v - 0.5)}%)`; };
  function ramme(g, heng, c){ sti(g, [[170, 280], [170, 110]], c || C.st, 7); sti(g, [[430, 280], [430, 110]], c || C.st, 7);
    g.save(); g.strokeStyle = c || C.st; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(170, 110); g.quadraticCurveTo(300, 110 + 2*(heng || 0), 430, 110); g.stroke(); g.restore(); ledd(g, 170, 280); ledd(g, 430, 280); }
  // Utkraget bjelke fra en vegg, tegnet som et bånd som bøyer seg. avvik(u) gir nedbøyning ved u = x/L, skjaer vipper ikke snittene
  function utkrager(g, x0, y0, L, h, avvik, n, c, rette){ const top = [], bunn = [], snitt = [];
    for(let i = 0; i <= 40; i++){ const u = i/40, x = x0 + L*u, y = y0 + avvik(u), d = (avvik(Math.min(1, u + 0.01)) - avvik(Math.max(0, u - 0.01)))/(0.02*L)*(u > 0.99 || u < 0.01 ? 2 : 1), vink = rette ? 0 : Math.atan(d);
      top.push([x + Math.sin(vink)*h/2, y - Math.cos(vink)*h/2]); bunn.push([x - Math.sin(vink)*h/2, y + Math.cos(vink)*h/2]); if(n && i%(40/n) === 0) snitt.push([top[i], bunn[i]]); }
    sti(g, top.concat(bunn.reverse()), c || C.st, 2.5, null, C.lys); snitt.forEach(s=>linje(g, s[0][0], s[0][1], s[1][0], s[1][1], c || C.st, 1.5)); }
  function kube(g, x, y, s, n, c){ const d = s*0.42; rekt(g, x, y, s, s, C.lys); sti(g, [[x, y], [x + d, y - d], [x + s + d, y - d], [x + s, y]], c, 0, null, '#f3f6f9'); sti(g, [[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]], c, 0, null, '#cfd8e1');
    for(let i = 0; i <= n; i++){ const a = s*i/n, b = d*i/n; linje(g, x + a, y, x + a, y + s, c, 1.5); linje(g, x, y + a, x + s, y + a, c, 1.5); linje(g, x + a, y, x + a + d, y - d, c, 1.5); linje(g, x + b, y - b, x + s + b, y - b, c, 1.5); linje(g, x + s, y + a, x + s + d, y + a - d, c, 1.5); linje(g, x + s + b, y - b, x + s + b, y + s - b, c, 1.5); } }
  function graf(g, x, y, w, h, xl, yl){ pil(g, x, y, x + w, y, C.sv, 2.5); pil(g, x, y, x, y - h, C.sv, 2.5); if(xl) txt(g, xl, x + w - 4, y + 16, 14, C.st, 'right', 500); if(yl) txt(g, yl, x + 8, y - h - 2, 14, C.st, 'left', 500); }

  const A = {};
  // ---------- Rom 1: Idealisering ----------
  A['ideal-0'] = {d:9, p:8.5, f(g, t){ const dy = 26*ph(t, 6, 7.5); fast(g, 90, 100, 240);
    g.save(); g.strokeStyle = C.st; g.lineWidth = 14; g.beginPath(); g.moveTo(92, 170); g.quadraticCurveTo(245, 170, 400, 170 + dy); g.stroke(); g.restore(); pil(g, 400, 95 + dy, 400, 158 + dy); txt(g, 'F', 418, 110 + dy, 20, C.last);
    alfa(g, 1 - ph(t, 2.4, 3), ()=>txt(g, '?', 500, 170, 120, C.bl));
    alfa(g, ph(t, 3, 3.6), ()=>{ txt(g, 'Spenning', 505, 62, 15, C.st); rekt(g, 450, 76, 110, 20, '#fff', C.st, 2); rekt(g, 450, 76, 110*0.72*ph(t, 3.3, 5), 20, C.gul); linje(g, 560, 70, 560, 102, C.last, 3); txt(g, 'σ ≤ tillatt', 505, 116, 16, C.sv); });
    alfa(g, ph(t, 6, 6.6), ()=>{ linje(g, 400, 170, 470, 170, C.gra, 1.5, [5, 4]); linje(g, 400, 170 + dy, 470, 170 + dy, C.gra, 1.5, [5, 4]); pil(g, 455, 168, 455, 170 + Math.max(dy, 4), C.bl, 2.5); txt(g, 'δ ≤ krav', 505, 215, 16, C.sv); });
    return steg(t, [[0, 'Hva skal analysen svare på?'], [3, 'Krav 1: spenningen mot tillatt spenning'], [6, 'Krav 2: nedbøyningen mot kravet']]); }};
  A['ideal-1'] = {d:9, p:8, f(g, t){ ramme(g); pil(g, 300, 30, 300, 100); txt(g, 'F', 318, 48, 20, C.last);
    if(t > 2) for(let i = 0; i < 4; i++){ const u = ((t*0.33 + i/4)%1), s = u*300; [-1, 1].forEach(si=>{ const x = s < 130 ? 300 + si*s : 300 + si*130, y = s < 130 ? 110 : 110 + (s - 130); sirkel(g, x, y, 6, C.last); }); }
    alfa(g, ph(t, 5.5, 6.5), ()=>{ [170, 430].forEach(x=>{ pil(g, x, 362, x, 318, C.bl); txt(g, 'F/2', x + 34, 345, 17, C.bl); }); });
    return steg(t, [[0, 'Hvor kommer lasten fra?'], [2, 'Følg lasten ned til opplagrene: lastveien'], [5.5, 'Modellen må ha samme lastvei som virkeligheten']]); }};
  A['ideal-2'] = {d:9, p:8.5, f(g, t){ const u = ph(t, 2.5, 4.5), v = ph(t, 5.5, 7.5); rekt(g, 120, 70, 360, 220, C.lys, C.st, 3); sirkel(g, 300, 180, 46, '#fff', C.st, 3);
    alfa(g, 1 - u, ()=>{ [[150, 100], [300, 96], [450, 100], [150, 260], [300, 264], [450, 260], [150, 180], [450, 180]].forEach(p=>sirkel(g, p[0], p[1], 7, '#fff', C.st, 2));
      [[120, 70, 1, 1], [480, 70, -1, 1], [120, 290, 1, -1], [480, 290, -1, -1]].forEach(k=>sti(g, [[k[0], k[1] + 16*k[3]], [k[0], k[1]], [k[0] + 16*k[2], k[1]]], '#fff', 0, null, '#fff')); rekt(g, 215, 120, 26, 8, '#fff', C.st, 2); rekt(g, 360, 232, 26, 8, '#fff', C.st, 2); });
    alfa(g, v, ()=>{ nett(g, 120, 70, 360, 220, 6, 4, C.bl, 1.5); sirkel(g, 300, 180, 46, '#fff', C.st, 3); [58, 72].forEach(r=>sirkel(g, 300, 180, r, null, C.bl, 1.5)); for(let i = 0; i < 16; i++){ const a = i*Math.PI/8; linje(g, 300 + 46*Math.cos(a), 180 + 46*Math.sin(a), 300 + 72*Math.cos(a), 180 + 72*Math.sin(a), C.bl, 1.5); } });
    return steg(t, [[0, 'Den virkelige delen har mange små detaljer'], [2.5, 'Fjern detaljer som ikke påvirker svaret'], [5.5, 'Enkel modell, fint mesh bare der det trengs']]); }};
  A['ideal-3'] = {d:11, p:10, f(g, t){ const u = ph(t, 2, 3.2), v = ph(t, 4, 6), w = ph(t, 6.5, 7.6), heng = 9*(t < 4 ? 0.5 + 0.5*Math.sin(t*2.2) : 0), h2 = t > 8 ? 9*(0.5 + 0.5*Math.sin(t*2.2)) : 0;
    alfa(g, 1 - v, ()=>{ g.save(); g.translate(60*v, 0); g.beginPath(); g.rect(300, 0, 300, 380); g.clip(); ramme(g, heng); g.restore(); });
    g.save(); g.beginPath(); g.rect(0, 0, 300, 380); g.clip(); if(v < 1) ramme(g, heng); else { sti(g, [[170, 280], [170, 110]], C.st, 7); g.strokeStyle = C.st; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(170, 110); g.quadraticCurveTo(240, 110 + h2*0.5, 300, 110 + h2); g.stroke(); ledd(g, 170, 280); } g.restore();
    const hy = v < 1 ? heng : h2; pil(g, 300, mix(30, 58, v) + hy, 300, 102 + hy, C.last, mix(5, 3.5, v)); txt(g, v < 0.5 ? 'F' : 'F/2', 326, 54, 22, C.last);
    alfa(g, u, ()=>linje(g, 300, 20, 300, 330, C.bl, 2.5, [10, 7])); alfa(g, u*(1 - w), ()=>txt(g, 'symmetriplan', 300, 348, 15, C.bl));
    alfa(g, w, ()=>{ linje(g, 322, 82 + h2, 322, 150 + h2, C.sv, 3); [98, 126].forEach(y=>sirkel(g, 313, y + h2, 6, '#fff', C.sv, 2)); linje(g, 300, 110 + h2, 306, 110 + h2, C.st, 7); txt(g, 'låst på tvers av planet', 420, 118, 15, C.sv); });
    alfa(g, ph(t, 8, 8.8), ()=>{ txt(g, 'Samme nedbøyning og spenning', 420, 200, 15, C.gr); hake(g, 420, 235, 30); });
    return steg(t, [[0, 'Ramme med last F midt på'], [2, 'Geometri, materiale, opplagre og last er symmetriske'], [4, 'Kutt i symmetriplanet: halv modell, halv last'], [6.5, 'Lås bevegelsen på tvers av planet. Samme resultat.']]); }};
  A['ideal-4'] = {d:10, p:9.5, f(g, t){ linje(g, 110, 110, 490, 110, C.st, 10); ledd(g, 110, 116); rulle(g, 490, 116); pil(g, 300, 40, 300, 100); txt(g, 'F', 318, 56, 20, C.last); linje(g, 110, 168, 490, 168, C.gra, 1.5); txt(g, 'L', 300, 180, 16, C.st);
    alfa(g, ph(t, 1.5, 2.3), ()=>txt(g, 'M = F·L / 4', 190, 215, 22, C.sv)); alfa(g, ph(t, 3, 3.8), ()=>txt(g, 'σ = M / W', 190, 255, 22, C.sv)); alfa(g, ph(t, 4.5, 5.3), ()=>txt(g, 'δ = F·L³ / 48EI', 190, 295, 22, C.sv));
    alfa(g, ph(t, 6.5, 7.3), ()=>{ rekt(g, 350, 196, 200, 118, '#fff', C.gr, 3); txt(g, 'Hånd:  5,9 mm', 450, 226, 18, C.sv); txt(g, 'FEM:   6,1 mm', 450, 256, 18, C.sv); hake(g, 450, 290, 24); });
    return steg(t, [[0, 'Regn for hånd før du modellerer'], [1.5, 'Likevekt, σ = M/W og bjelkeformler gir størrelsesorden'], [6.5, 'Da har du noe å kontrollere resultatet mot']]); }};

  // ---------- Rom 2: Elementvalg ----------
  A['element-0'] = {d:10, p:9.5, f(g, t){ const u = ph(t, 2, 4), h = mix(64, 6, u), w = ph(t, 4.5, 5.5), m = ph(t, 7, 8);
    rekt(g, 110, 130 - h/2, 380, h, C.lys, C.st, 3); alfa(g, 1 - u, ()=>{ linje(g, 110, 104, 490, 104, C.st, 2); linje(g, 110, 156, 490, 156, C.st, 2); });
    const ix = mix(60, 300, u), iy = mix(130, 215, u), s = mix(1, 0.6, u); g.save(); g.translate(ix, iy); g.scale(s, s); rekt(g, -24, -34, 48, 9, C.st); rekt(g, -24, 25, 48, 9, C.st); rekt(g, -4, -26, 8, 52, C.st); g.restore(); alfa(g, u, ()=>txt(g, 'tverrsnittet er en egenskap', 300, 250, 15, C.st));
    alfa(g, u, ()=>{ sirkel(g, 110, 130, 7, C.bl); sirkel(g, 490, 130, 7, C.bl); });
    alfa(g, w*(1 - m), ()=>{ pil(g, 490, 130, 548, 130, C.bl, 3); pil(g, 490, 130, 490, 72, C.bl, 3); pil(g, 490, 130, 528, 96, C.bl, 3); [[548, 130], [490, 72], [528, 96]].forEach(p=>{ g.save(); g.strokeStyle = C.last; g.lineWidth = 2.5; g.beginPath(); g.arc(p[0], p[1], 9, 0.6, 5.2); g.stroke(); g.restore(); }); txt(g, '3 forskyvninger + 3 rotasjoner', 470, 40, 15, C.sv, 'right'); });
    alfa(g, m, ()=>{ sti(g, [[110, 300], [300, 345], [490, 300]], C.last, 2.5, null, 'rgba(209,68,47,.18)'); linje(g, 110, 300, 490, 300, C.sv, 2); txt(g, 'M', 300, 318, 18, C.last); txt(g, 'N, V og M', 520, 318, 15, C.sv); });
    return steg(t, [[0, 'En virkelig bjelke'], [2, 'Bjelkeelement: en linje, med tverrsnittet som egenskap'], [4.5, 'Hver node har 6 frihetsgrader'], [7, 'Gir snittkrefter og nominelle spenninger, ikke lokale']]); }};
  A['element-1'] = {d:10, p:9.5, f(g, t){ const u = ph(t, 2, 4), tk = mix(30, 0, u), v = ph(t, 5.5, 6.5), P = [[140, 110], [380, 70], [480, 110], [240, 150]];
    sti(g, P.map(p=>[p[0], p[1] + 15 - tk/2]), C.st, 3, null, C.lys); if(tk > 1){ sti(g, [P[3], P[2]].map(p=>[p[0], p[1] + 15 - tk/2]).concat([P[2], P[3]].map(p=>[p[0], p[1] + 15 + tk/2])), C.st, 3, null, '#cfd8e1'); sti(g, [P[0], P[3]].map(p=>[p[0], p[1] + 15 - tk/2]).concat([P[3], P[0]].map(p=>[p[0], p[1] + 15 + tk/2])), C.st, 3, null, '#bcc7d2'); }
    alfa(g, u, ()=>{ for(let i = 1; i < 6; i++){ const a = i/6; linje(g, mix(140, 380, a), mix(110, 70, a) + 15, mix(240, 480, a), mix(150, 110, a) + 15, C.bl, 1.5); } for(let j = 1; j < 3; j++){ const b = j/3; linje(g, mix(140, 240, b), mix(110, 150, b) + 15, mix(380, 480, b), mix(70, 110, b) + 15, C.bl, 1.5); } txt(g, 'flate i midtplanet, tykkelsen t er en egenskap', 300, 190, 15, C.st); });
    alfa(g, v, ()=>{ const gr = g.createLinearGradient(0, 230, 0, 310); gr.addColorStop(0, '#d1442f'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(1, '#1f6fbf'); g.fillStyle = gr; g.fillRect(170, 230, 190, 80); rekt(g, 170, 230, 190, 80, null, C.st, 2.5); linje(g, 170, 270, 360, 270, C.sv, 1.5, [6, 5]);
      txt(g, 'Top: strekk', 372, 240, 15, C.last, 'left'); txt(g, 'Middle: nær null', 372, 270, 15, C.sv, 'left'); txt(g, 'Bottom: trykk', 372, 300, 15, C.bl, 'left'); txt(g, 'bøyning', 150, 270, 14, C.st, 'right', 500); });
    return steg(t, [[0, 'En tynn plate'], [2, 'Skallelement: flate i midtplanet, tykkelsen som egenskap'], [5.5, 'I bøyning: les spenningen i Top og Bottom, ikke bare Middle']]); }};
  A['element-2'] = {d:10, p:9.5, f(g, t){ const fin = t > 5.5, n = fin ? 4 : 2; kube(g, 170, 120, 170, n, C.bl);
    alfa(g, ph(t, 1.8, 2.6)*(1 - ph(t, 5, 5.5)), ()=>{ sirkel(g, 340, 120, 7, C.last); pil(g, 340, 120, 400, 120, C.last, 3); pil(g, 340, 120, 340, 58, C.last, 3); pil(g, 340, 120, 300, 152, C.last, 3); txt(g, '3 frihetsgrader per node', 480, 70, 15, C.sv); txt(g, '(bare forskyvninger)', 480, 90, 14, C.st, 'center', 500); });
    alfa(g, ph(t, 5.5, 6.3), ()=>{ txt(g, 'Halv elementstørrelse', 490, 170, 15, C.sv); txt(g, '8 → 64 elementer', 490, 196, 20, C.last); txt(g, '8 × regnearbeid', 490, 222, 15, C.st, 'center', 500); });
    alfa(g, 1 - ph(t, 5, 5.5), ()=>txt(g, '8 elementer', 250, 320, 15, C.st)); alfa(g, ph(t, 5.5, 6.3), ()=>txt(g, '64 elementer', 250, 320, 15, C.st));
    return steg(t, [[0, 'Solidelement: et volum, for massive deler'], [1.8, 'Bare forskyvninger i nodene, ingen rotasjoner'], [5.5, 'Dyrt: halver elementstørrelsen, og antallet åttedobles']]); }};
  A['element-3'] = {d:10, p:9.5, f(g, t){ const a = ph(t, 1, 3)*46, b = ph(t, 3.5, 5.5), v = ph(t, 6.5, 7.5);
    fast(g, 40, 70, 190); utkrager(g, 42, 125, 220, 14, u=>a*u*u*(3 - u)/2, 8); pil(g, 262, 70 + a, 262, 112 + a, C.last, 3); txt(g, 'Slank', 150, 50, 16, C.sv);
    fast(g, 350, 60, 220); utkrager(g, 352, 135, 130, 96, u=>b*(12*u*u*(3 - u)/2 + 22*u), 5, C.st, true); pil(g, 482, 32 + b*34, 482, 80 + b*34, C.last, 3); txt(g, 'Kort og høy', 430, 42, 16, C.sv);
    alfa(g, v, ()=>{ txt(g, 'δ =', 60, 300, 17, C.sv); rekt(g, 90, 288, 150, 24, C.bl); txt(g, 'bøyning', 165, 300, 14, '#fff'); txt(g, 'Euler-Bernoulli', 165, 330, 14, C.st, 'center', 500);
      txt(g, 'δ =', 330, 300, 17, C.sv); rekt(g, 360, 288, 90, 24, C.bl); rekt(g, 450, 288, 90, 24, C.last); txt(g, 'bøyning', 405, 300, 14, '#fff'); txt(g, '+ skjær', 495, 300, 14, '#fff'); txt(g, 'Timoshenko', 450, 330, 14, C.st, 'center', 500); });
    return steg(t, [[0, 'Slank bjelke: snittene står vinkelrett på aksen (bare bøyning)'], [3.5, 'Kort, høy bjelke: skjærdeformasjon kommer i tillegg'], [6.5, 'Lav L/h: Euler-Bernoulli alene gir for liten nedbøyning']]); }};
  A['element-4'] = {d:10, p:9.5, f(g, t){ const B = t >= 5, u = B ? ph(t, 6.5, 8.5) : ph(t, 1.5, 3.5), dx = B ? 0 : 26*u, ny = B ? 3 : 2;
    nett(g, 90, 90, 200, 180, 3, 3, C.bl, 2); rekt(g, 90, 90, 200, 180, 'rgba(31,111,191,.08)'); fast(g, 90, 80, 280);
    g.save(); g.translate(dx, 0); nett(g, 290, 90, 200 + (B ? 10*u : 0), 180, 3, ny, C.gr, 2); rekt(g, 290, 90, 200, 180, 'rgba(46,139,87,.08)'); pil(g, 498, 180, 548, 180, C.last); for(let j = 0; j <= ny; j++) sirkel(g, 290, 90 + 180*j/ny, 6, C.gr); g.restore();
    for(let j = 0; j <= 3; j++) sirkel(g, 290, 90 + 60*j, 6, B ? C.gr : C.bl);
    if(!B) alfa(g, u, ()=>{ kryss(g, 303, 150, 7); kryss(g, 303, 210, 7); txt(g, 'nodene treffer ikke', 300, 305, 16, C.last); });
    else alfa(g, ph(t, 5.3, 6.3), ()=>{ txt(g, 'delte noder i skjøten', 300, 305, 16, C.gr); hake(g, 300, 60, 24); });
    return steg(t, [[0, 'To skallflater møtes i en skjøt'], [1.5, 'Nodene treffer ikke: flatene henger ikke sammen'], [5, 'Med delte noder går kreftene over skjøten']]); }};

  // ---------- Rom 3: Mesh ----------
  A['mesh-0'] = {d:9, p:8.5, f(g, t){ const u = ph(t, 3, 5), v = ph(t, 5.5, 7); rekt(g, 110, 70, 380, 220, C.lys, C.st, 3); nett(g, 110, 70, 380, 220, 8, 4, C.bl, 1.5);
    alfa(g, u, ()=>{ sirkel(g, 300, 180, 80, C.lys); [50, 61, 72, 80].forEach(r=>sirkel(g, 300, 180, r, null, C.bl, 1.5)); for(let i = 0; i < 24; i++){ const a = i*Math.PI/12; linje(g, 300 + 40*Math.cos(a), 180 + 40*Math.sin(a), 300 + 80*Math.cos(a), 180 + 80*Math.sin(a), C.bl, 1.5); } });
    glod(g, 300, 136, 30, 'rgba(209,68,47,.9)', v); glod(g, 300, 224, 30, 'rgba(209,68,47,.9)', v); sirkel(g, 300, 180, 40, '#fff', C.st, 3);
    [[100, 60], [500, 540]].forEach(p=>[110, 180, 250].forEach(y=>pil(g, p[0], y, p[1], y, C.last, 3)));
    alfa(g, v, ()=>txt(g, 'høyest spenning ved hullkanten', 300, 325, 15, C.last));
    return steg(t, [[0, 'Plate med hull i strekk, grovt mesh'], [3, 'Fint mesh der spenningen endrer seg raskt'], [5.5, 'Grovt mesh ellers sparer regnetid']]); }};
  A['mesh-1'] = {d:9, p:8.5, f(g, t){ const a = 70*ph(t, 0.5, 2.5), f = (x0, x)=>230 - a*Math.sin(Math.PI*(x - x0)/200), kurve = x0=>{ const p = []; for(let i = 0; i <= 40; i++) p.push([x0 + 5*i, f(x0, x0 + 5*i)]); return p; };
    alfa(g, ph(t, 2.5, 3.3), ()=>{ const p = kurve(60); sti(g, p.concat([[160, f(60, 160)]]), C.last, 0, null, 'rgba(209,68,47,.2)'); sti(g, [[60, 230], [160, f(60, 160)], [260, 230]], C.bl, 4); [60, 160, 260].forEach(x=>sirkel(g, x, f(60, x), 7, C.bl)); txt(g, 'Første orden', 160, 285, 17, C.sv); txt(g, 'hjørnenoder, rette kanter', 160, 308, 14, C.st, 'center', 500); });
    sti(g, kurve(60), C.sv, 2, [7, 6]); sti(g, kurve(340), C.sv, 2, [7, 6]);
    alfa(g, ph(t, 5, 5.8), ()=>{ sti(g, kurve(340), C.gr, 4); [340, 390, 440, 490, 540].forEach((x, i)=>sirkel(g, x, f(340, x), i%2 ? 5 : 7, i%2 ? '#fff' : C.gr, C.gr, 2.5)); txt(g, 'Andre orden', 440, 285, 17, C.sv); txt(g, 'midtnoder følger krumningen', 440, 308, 14, C.st, 'center', 500); });
    return steg(t, [[0, 'Det virkelige feltet er krumt (stiplet)'], [2.5, 'Første orden: rette kanter treffer ikke kurven'], [5, 'Andre orden: bedre i bøyning, men flere frihetsgrader']]); }};
  A['mesh-2'] = {d:9, p:8.5, f(g, t){ const i = t < 2 ? 0 : t < 5 ? 1 : 2, n = [1, 2, 4][i], k = [2, 3, 4][i];
    rekt(g, 70, 80, 190, 190, C.lys); nett(g, 70, 80, 190, 190, n, n, C.bl, 2); for(let a = 0; a <= n; a++) for(let b = 0; b <= n; b++) sirkel(g, 70 + 190*a/n, 80 + 190*b/n, 5, C.bl);
    txt(g, 'h: mindre elementer', 165, 50, 17, C.sv); txt(g, `${(n + 1)*(n + 1)} noder`, 165, 300, 16, C.bl);
    rekt(g, 340, 80, 190, 190, C.lys, C.gr, 2); for(let a = 0; a < k; a++){ const s = 190*a/(k - 1); [[340 + s, 80], [340 + s, 270], [340, 80 + s], [530, 80 + s]].forEach(p=>sirkel(g, p[0], p[1], 5, C.gr)); }
    const p = []; for(let x = 0; x <= 40; x++){ const u = x/40; p.push([350 + 170*u, 175 - (i === 0 ? 50*(u - 0.5) : i === 1 ? 55*Math.sin(Math.PI*u) - 20 : 50*Math.sin(Math.PI*u) + 22*Math.sin(3*Math.PI*u) - 20)]); } sti(g, p, C.last, 3);
    txt(g, 'p: høyere polynomgrad', 435, 50, 17, C.sv); txt(g, `grad ${k - 1}, ${4*(k - 1)} noder`, 435, 300, 16, C.gr);
    return steg(t, [[0, 'To veier til bedre nøyaktighet'], [2, 'h-forfining: flere og mindre elementer'], [5, 'p-forfining: samme element, høyere polynomgrad']]); }};
  A['mesh-3'] = {d:10, p:9.5, f(g, t){ graf(g, 80, 290, 300, 220, 'antall elementer', 'resultat'); const N = Math.min(5, Math.floor(t/1.3) + 1), P = []; for(let i = 0; i < 5; i++) P.push([115 + i*58, 290 - 190*(1 - Math.exp(-0.95*(i + 1)))]);
    linje(g, 80, 100, 380, 100, C.gra, 1.5, [6, 5]); sti(g, P.slice(0, N), C.bl, 3); P.slice(0, N).forEach(p=>sirkel(g, p[0], p[1], 6, C.bl));
    const n = [2, 4, 6, 9, 13][N - 1]; rekt(g, 420, 90, 140, 140, C.lys); nett(g, 420, 90, 140, 140, n, n, C.bl, 1.2); txt(g, `${n*n} elementer`, 490, 250, 15, C.st);
    alfa(g, ph(t, 7, 7.8), ()=>{ linje(g, 360, 98, 360, 112, C.gr, 3); txt(g, 'under 2 % endring', 300, 132, 15, C.gr); hake(g, 490, 300, 26); });
    return steg(t, [[0, 'Forfin meshet og regn på nytt'], [2.6, 'Resultatet endrer seg mindre for hver forfining'], [7, 'Konvergert. Forskyvning konvergerer før spenning']]); }};
  A['mesh-4'] = {d:10, p:9.5, f(g, t){ const B = t >= 5.2, a = B ? mix(32, 92, ph(t, 6, 8)) : 32*ph(t, 1, 3), f = k=>u=>k*u*u*(3 - u)/2; fast(g, 70, 70, 200);
    const p = []; for(let i = 0; i <= 30; i++) p.push([72 + 420*i/30, 120 + f(92)(i/30)]); sti(g, p, C.sv, 2, [7, 6]); txt(g, 'riktig nedbøyning', 492, 232, 14, C.st, 'right', 500);
    utkrager(g, 72, 120, 420, 26, f(a), 5, B ? C.gr : C.bl); pil(g, 492, 55 + a, 492, 104 + a, C.last, 3);
    if(!B) alfa(g, ph(t, 2.5, 3.3), ()=>{ rekt(g, 270, 250, 44, 34, C.gul, C.sv, 2.5); g.save(); g.strokeStyle = C.sv; g.lineWidth = 5; g.beginPath(); g.arc(292, 250, 13, Math.PI, 0); g.stroke(); g.restore(); txt(g, 'Første orden: for stiv (shear locking)', 300, 310, 16, C.last); });
    else alfa(g, ph(t, 5.4, 6.2), ()=>txt(g, 'Andre orden: følger riktig form', 300, 310, 16, C.gr));
    return steg(t, [[0, 'Bøyning med første ordens elementer'], [2.5, 'Låsing: elementene blir for stive i bøyning'], [5.2, 'Kur: andre ordens elementer, eller flere over tykkelsen']]); }};

  // ---------- Rom 4: Laster og randbetingelser ----------
  A['rand-0'] = {d:10, p:9.5, f(g, t){ const B = t >= 5.2, u = B ? ph(t, 6, 8) : ph(t, 1, 3), s = 34*u, c = 16*u;
    const P = B ? [[170, 90 + c], [430 + s, 90 + c], [430 + s, 270 - c], [170, 270 - c]] : [[170, 90], [300, 90 + c*0.9], [430 + s, 90 + c], [430 + s, 270 - c], [300, 270 - c*0.9], [170, 270]]; sti(g, P, C.st, 3, null, C.lys);
    rekt(g, 170, 90, 260, 180, null, C.gra, 1.5); [130, 180, 230].forEach(y=>pil(g, 440 + s, y, 492 + s, y, C.last, 3));
    if(!B){ fast(g, 170, 80, 280); glod(g, 176, 94, 34, 'rgba(209,68,47,.95)', u); glod(g, 176, 266, 34, 'rgba(209,68,47,.95)', u); alfa(g, ph(t, 3, 3.8), ()=>txt(g, 'kunstige topper i hjørnene', 300, 320, 16, C.last)); }
    else { linje(g, 150, 80, 150, 280, C.sv, 3); for(let y = 98 + c; y < 270 - c; y += 28) sirkel(g, 160, y, 8, '#fff', C.sv, 2); sti(g, [[170, 180], [150, 168], [150, 192]], C.sv, 2.5, null, C.sv); alfa(g, ph(t, 5.4, 6.2), ()=>txt(g, 'kanten kan trekke seg sammen fritt', 300, 320, 16, C.gr)); }
    return steg(t, [[0, 'Fast innspent kant: all bevegelse er låst'], [3, 'Kanten får ikke trekke seg sammen: for stiv modell'], [5.2, 'Lås bare det virkeligheten låser']]); }};
  A['rand-1'] = {d:9, p:8.5, f(g, t){ const B = t >= 4.6, u = B ? 0 : ph(t, 1, 3.6), ry = B ? Math.sin(t*9)*1.2*(1 - ph(t, 5.5, 7)) : 0;
    g.save(); g.translate(300 + 330*u*u, 170 + 60*u*u + ry); g.rotate(0.7*u); rekt(g, -110, -28, 220, 56, C.lys, C.st, 3); pil(g, -180, 0, -118, 0); txt(g, 'F', -165, -20, 20, C.last); g.restore();
    if(!B) alfa(g, ph(t, 2.2, 3), ()=>{ txt(g, 'K er singulær', 250, 290, 26, C.last); txt(g, 'ingen entydig løsning', 250, 320, 16, C.st, 'center', 500); });
    else { ledd(g, 205, 200); rulle(g, 395, 200); alfa(g, ph(t, 5.5, 6.3), ()=>{ hake(g, 300, 290, 28); txt(g, '2D: 3 låste bevegelser.  3D: 6', 300, 330, 16, C.gr); }); }
    return steg(t, [[0, 'Last, men ingen opplagre'], [1, 'Modellen flytter seg uten motstand: stivlegemebevegelse'], [4.6, 'Hindre alle stivlegemebevegelser, men ikke mer']]); }};
  A['rand-2'] = {d:10, p:9.5, f(g, t){ const B = t >= 5, u = B ? ph(t, 5.3, 6.8) : ph(t, 1, 2.8); rekt(g, 120, 120, 360, 180, C.lys, C.st, 3); bakke(g, 100, 500, 300);
    g.save(); g.beginPath(); g.rect(120, 120, 360, 180); g.clip(); if(!B){ glod(g, 300, 120, 30 + 46*u, 'rgba(209,68,47,1)', 1); glod(g, 300, 120, 16, 'rgba(120,0,0,1)', u); } else glod(g, 300, 96, 130, 'rgba(224,161,0,.75)', u);
    g.fillStyle = 'rgba(224,161,0,.32)'; g.fillRect(120, 236, 360, 64); g.restore(); linje(g, 120, 236, 480, 236, C.gra, 1.5, [6, 5]);
    if(!B){ pil(g, 300, 40, 300, 112, C.last, 5); alfa(g, ph(t, 2.5, 3.3), ()=>txt(g, 'punktlast i én node: singularitet', 300, 86, 15, C.last, 'left')); }
    else for(let x = 240; x <= 360; x += 24) pil(g, x, 62, x, 112, C.last, 3);
    if(B) alfa(g, u, ()=>txt(g, 'fordelt på en flate', 380, 86, 15, C.sv, 'left')); txt(g, 'et stykke unna: likt i begge tilfeller (Saint-Venant)', 300, 268, 14, C.sv);
    return steg(t, [[0, 'Punktlast i én node'], [2.5, 'Spenningen under lasten vokser uten grense'], [5, 'Fordel lasten på en kant eller flate. Langt unna er svaret likt']]); }};
  A['rand-3'] = {d:10, p:9.5, f(g, t){ const u = ph(t, 1.5, 3.5) - ph(t, 8.6, 9.6), sak = [['Bonded', 'limt', 0, 0, C.bl, 'lineær'], ['No Separation', 'glir, åpner ikke', 24, 0, C.bl, 'lineær'], ['Frictionless', 'glir og åpner seg', 16, 18, C.last, 'ikke-lineær']];
    sak.forEach((s, i)=>{ const x = 110 + i*190; rekt(g, x - 70, 190, 140, 34, '#cfd8e1', C.st, 2.5); bakke(g, x - 80, x + 80, 224);
      g.save(); g.translate(s[2]*u, -s[3]*u); rekt(g, x - 70, 156, 140, 34, C.lys, C.st, 2.5); pil(g, x + 20, 150, x + 52, 112, C.last, 3); g.restore();
      if(i === 0) for(let k = -2; k <= 2; k++) linje(g, x + k*26 - 5, 186, x + k*26 + 5, 194, C.gr, 3);
      txt(g, s[0], x, 70, 17, C.sv); txt(g, s[1], x, 92, 14, C.st, 'center', 500); alfa(g, ph(t, 4.5 + (i === 2 ? 2 : 0), 5.3 + (i === 2 ? 2 : 0)), ()=>{ rekt(g, x - 52, 262, 104, 28, s[4]); txt(g, s[5], x, 276, 15, '#fff'); }); });
    return steg(t, [[0, 'Tre måter to flater kan møtes på'], [4.5, 'Bonded og No Separation endrer seg ikke: lineære'], [6.5, 'Frictionless, Rough og Frictional kan åpne seg: ikke-lineært']]); }};
  A['rand-4'] = {d:10, p:9.5, f(g, t){ const u = ph(t, 2, 4.5), loft = x=>-24*u*Math.pow(1 - Math.abs(x - 300)/150, 1.4), v = ph(t, 5.5, 6.5); bakke(g, 110, 490, 262); rekt(g, 110, 262, 380, 0, null);
    const top = [], bunn = []; for(let x = 150; x <= 450; x += 10){ top.push([x, 236 + loft(x)]); bunn.push([x, 261 + loft(x)]); } sti(g, top.concat(bunn.reverse()), C.st, 3, null, C.lys);
    rekt(g, 290, 100 + loft(300), 20, 136, C.lys, C.st, 3); pil(g, 300, 92 + loft(300), 300, 34 + loft(300), C.last, 5); txt(g, 'F', 320, 50, 20, C.last);
    [215, 385].forEach(x=>{ linje(g, x, 228 + loft(x), x, 282, C.sv, 6); rekt(g, x - 12, 222 + loft(x), 24, 9, C.sv); rekt(g, x - 12, 278, 24, 9, C.sv); });
    alfa(g, v, ()=>{ [152, 448].forEach(x=>{ pil(g, x, 318, x, 268, C.bl, 4); txt(g, 'Q', x, 334, 18, C.bl); }); [215, 385].forEach(x=>pil(g, x, 150, x, 208 + loft(x), C.gr, 4)); txt(g, 'B', 198, 160, 18, C.gr); txt(g, 'B', 402, 160, 18, C.gr); });
    alfa(g, ph(t, 7, 7.8), ()=>txt(g, 'B = F/2 + Q', 480, 80, 22, C.sv));
    return steg(t, [[0, 'T-stykke boltet til underlaget, strekk i steget'], [2, 'En tynn flens bøyer seg og vipper om ytterkanten'], [5.5, 'Hevarmkraften Q kommer i tillegg: boltkraften blir større enn F/2']]); }};

  // ---------- Rom 5: Løsning ----------
  A['los-0'] = {d:10, p:9.5, f(g, t){ const i = t < 1 ? -1 : t < 3.5 ? 2 : t < 6 ? 0 : 1, u = ph(t, 6.5, 8.5), X = [190, 300, 410], navn = ['K', 'u', 'F'];
    navn.forEach((s, k)=>{ if(k === i) rekt(g, X[k] - 38, 52, 76, 84, k === 1 ? 'rgba(46,139,87,.16)' : 'rgba(31,111,191,.14)', k === 1 ? C.gr : C.bl, 3); txt(g, s, X[k], 96, 68, C.sv); }); txt(g, '·', 245, 92, 60, C.sv); txt(g, '=', 355, 94, 56, C.sv);
    txt(g, i === 2 ? 'F: lastene (kjent)' : i === 0 ? 'K: stivheten (kjent)' : i === 1 ? 'u: forskyvningene i nodene (ukjent)' : '', 300, 164, 17, i === 1 ? C.gr : C.bl);
    fast(g, 100, 200, 290); const x = [100, 220 + 14*u, 340 + 30*u, 460 + 50*u]; for(let k = 0; k < 3; k++) fjaer(g, x[k] + (k ? 9 : 0), x[k + 1] - 9, 245); for(let k = 1; k < 4; k++){ sirkel(g, x[k] - (x[k] - (100 + 120*k)), 245, 0); sirkel(g, x[k], 245, 9, i === 1 ? C.gr : C.st); }
    pil(g, x[3] + 14, 245, x[3] + 66, 245, C.last, 4); alfa(g, u, ()=>{ for(let k = 1; k < 4; k++){ linje(g, 100 + 120*k, 275, 100 + 120*k, 300, C.gra, 1.5); pil(g, 100 + 120*k, 290, x[k] + 0.1, 290, C.gr, 2.5); } });
    return steg(t, [[0, 'Likningen programmet løser'], [1, 'Lastene F er kjent'], [3.5, 'Stivheten K er kjent fra materiale, geometri og elementer'], [6, 'Programmet løser for forskyvningene u. Alt annet regnes etterpå']]); }};
  A['los-1'] = {d:11, p:10.5, f(g, t){ const u = ph(t, 2, 4), v = ph(t, 5, 7), w = ph(t, 7.3, 8), s = 58, x0 = 213, y0 = 130;
    fjaer(g, 159, 291, 60, C.bl); fjaer(g, 309, 441, 60, C.last); [150, 300, 450].forEach((x, i)=>{ sirkel(g, x, 60, 9, C.st); txt(g, String(i + 1), x, 34, 15, C.st); }); txt(g, 'k₁', 225, 88, 17, C.bl); txt(g, 'k₂', 375, 88, 17, C.last);
    for(let i = 0; i < 3; i++) for(let j = 0; j < 3; j++) rekt(g, x0 + s*j, y0 + s*i, s, s, '#fff', C.gra, 1.5); txt(g, 'K =', 170, y0 + s*1.5, 22, C.sv);
    const blokk = (dx, dy, c, n, a)=>alfa(g, a, ()=>{ g.save(); g.translate(dx, dy); rekt(g, 0, 0, 2*s, 2*s, c === C.bl ? 'rgba(31,111,191,.2)' : 'rgba(209,68,47,.2)', c, 3); [[0, 0, n], [1, 0, '−' + n], [0, 1, '−' + n], [1, 1, n]].forEach(e=>{ if(!(w > 0.5 && ((c === C.bl && e[0] === 1 && e[1] === 1) || (c === C.last && e[0] === 0 && e[1] === 0)))) txt(g, e[2], s*(e[0] + 0.5), s*(e[1] + 0.5), 17, c); }); g.restore(); });
    blokk(mix(30, x0, u), mix(190, y0, u), C.bl, 'k₁', ph(t, 1.2, 2)); blokk(mix(455, x0 + s, v), mix(190, y0 + s, v), C.last, 'k₂', ph(t, 4.2, 5));
    alfa(g, w, ()=>txt(g, 'k₁+k₂', x0 + s*1.5, y0 + s*1.5, 15, C.sv));
    return steg(t, [[0, 'Hvert element har sin egen stivhet, som en fjær'], [2, 'Elementmatrisen legges inn der elementets noder hører hjemme'], [7.3, 'I den felles noden legges stivhetene sammen: global K']]); }};
  A['los-2'] = {d:10, p:9.5, f(g, t){ const a = [ph(t, 0.8, 1.6), ph(t, 3.5, 4.3), ph(t, 6.2, 7)], X = [105, 300, 495], navn = ['Forskyvning u', 'Tøyning ε = du/dx', 'Spenning σ = E·ε'], c = [C.gr, C.gul, C.last], uv = [0, 14, 40, 78];
    X.forEach((x, i)=>alfa(g, a[i], ()=>{ rekt(g, x - 82, 70, 164, 150, '#fff', c[i], 3); linje(g, x - 66, 200, x + 66, 200, C.sv, 1.5);
      if(i === 0){ sti(g, uv.map((v, k)=>[x - 66 + 44*k, 200 - v*1.4]), c[i], 3.5); uv.forEach((v, k)=>sirkel(g, x - 66 + 44*k, 200 - v*1.4, 5, c[i])); }
      else for(let k = 0; k < 3; k++){ const h = (uv[k + 1] - uv[k])*2.6; rekt(g, x - 66 + 44*k, 200 - h, 44, h, i === 1 ? 'rgba(224,161,0,.35)' : 'rgba(209,68,47,.3)', c[i], 2.5); }
      txt(g, navn[i], x, 246, 15, C.sv); txt(g, i === 0 ? 'løses først, mest nøyaktig' : i === 1 ? 'derivert: konstant per element' : 'regnes ut til slutt', x, 268, 13, C.st, 'center', 500); }));
    alfa(g, a[1], ()=>pil(g, 192, 145, 213, 145, C.sv, 3)); alfa(g, a[2], ()=>pil(g, 387, 145, 408, 145, C.sv, 3));
    return steg(t, [[0, 'Programmet finner først forskyvningene i nodene'], [3.5, 'Tøyningen er den deriverte av forskyvningen'], [6.2, 'Spenningen kommer sist, og er derfor mindre nøyaktig']]); }};
  A['los-3'] = {d:10, p:9.5, f(g, t){ const k = ph(t, 1, 3) + ph(t, 4.5, 6.5), a = 28*k; fast(g, 50, 70, 200); utkrager(g, 52, 125, 220, 16, u=>a*u*u*(3 - u)/2, 0);
    pil(g, 272, mix(78, 56, kl(k - 1)) + a, 272, 112 + a, C.last, mix(3, 6, kl(k - 1))); txt(g, k > 1.05 ? '2F' : 'F', 296, 78 + a, 20, C.last); linje(g, 272, 125, 320, 125, C.gra, 1.5, [5, 4]); txt(g, k > 1.05 ? '2δ' : 'δ', 316, 125 + Math.max(a, 16)/2, 18, C.bl);
    graf(g, 380, 300, 180, 200, 'δ', 'F'); linje(g, 380, 300, 380 + 150*k/2, 300 - 170*k/2, C.bl, 3.5); sirkel(g, 380 + 150*k/2, 300 - 170*k/2, 6, C.bl);
    alfa(g, ph(t, 7, 7.8), ()=>txt(g, 'rett linje: resultater kan skaleres og legges sammen', 300, 340, 15, C.gr));
    return steg(t, [[0, 'Last F gir nedbøyning δ'], [4.5, 'Dobbel last gir dobbel nedbøyning og dobbel spenning'], [7, 'Superposisjon gjelder. Krever små forskyvninger og lineært materiale']]); }};
  A['los-4'] = {d:11, p:10.5, f(g, t){ const ox = 90, oy = 300, Am = 250, s = 130, f = x=>Am*(1 - Math.exp(-x/s)), df = x=>Am/s*Math.exp(-x/s), niv = [95, 170, 220]; graf(g, ox, oy, 440, 250, 'forskyvning', 'last');
    const k = []; for(let x = 0; x <= 400; x += 8) k.push([ox + x, oy - f(x)]); sti(g, k, C.sv, 3); alfa(g, ph(t, 0.5, 1.5)*(1 - ph(t, 2, 2.6)), ()=>linje(g, ox, oy, ox + 150, oy - df(0)*150, C.gra, 2, [6, 5]));
    const P = []; let x = 0; niv.forEach(L=>{ for(let i = 0; i < 3; i++){ const x1 = x + (L - f(x))/df(x); P.push([ox + x, oy - f(x)], [ox + x1, oy - L], [ox + x1, oy - f(x1)]); x = x1; } });
    niv.forEach((L, i)=>alfa(g, ph(t, 2.4 + i*2.6, 3 + i*2.6), ()=>{ linje(g, ox, oy - L, ox + 420, oy - L, C.last, 1.5, [6, 5]); txt(g, 'laststeg ' + (i + 1), ox + 426, oy - L - 10, 13, C.last, 'right', 500); }));
    const n = kl((t - 2.8)/7.4)*(P.length - 1), hele = Math.floor(n), del = P.slice(0, hele + 1); if(hele < P.length - 1) del.push([mix(P[hele][0], P[hele + 1][0], n - hele), mix(P[hele][1], P[hele + 1][1], n - hele)]); if(t > 2.8) sti(g, del, C.bl, 2.5);
    [8, 17, 26].forEach(i=>{ if(n >= i) sirkel(g, P[i][0], P[i][1], 6, C.gr); });
    return steg(t, [[0, 'Kontakt, flyt eller store forskyvninger: stivheten endrer seg'], [2.4, 'Lasten settes på i steg'], [3.4, 'Programmet itererer til likevekt i hvert steg (Newton-Raphson)']]); }};

  // ---------- Rom 6: Resultatkontroll ----------
  A['kontroll-0'] = {d:9, p:8.5, f(g, t){ linje(g, 110, 150, 490, 150, C.st, 10); ledd(g, 110, 156); rulle(g, 490, 156);
    alfa(g, ph(t, 0.8, 1.6), ()=>{ pil(g, 230, 70, 230, 140); txt(g, '4 kN', 230, 54, 17, C.last); pil(g, 370, 50, 370, 140, C.last, 5); txt(g, '6 kN', 370, 34, 17, C.last); });
    alfa(g, ph(t, 3, 3.8), ()=>{ pil(g, 110, 258, 110, 200, C.bl); txt(g, '4,6 kN', 110, 274, 17, C.bl); pil(g, 490, 266, 490, 208, C.bl); txt(g, '5,4 kN', 490, 282, 17, C.bl); });
    alfa(g, ph(t, 5.5, 6.3), ()=>{ txt(g, 'ΣR = 4,6 + 5,4 = 10 kN = ΣF', 285, 325, 20, C.sv); hake(g, 480, 322, 26); });
    return steg(t, [[0, 'Påført last: 10 kN til sammen'], [3, 'Les av reaksjonskreftene i opplagrene'], [5.5, 'Summen skal være lik lasten. Fanger feil i enheter og retning, ikke i meshet']]); }};
  A['kontroll-1'] = {d:10, p:9.5, f(g, t){ const u = ph(t, 1.2, 3.8), s = 46*u; sti(g, [[170, 280], [170, 110], [430, 110], [430, 280]], C.gra, 2.5, [7, 6]); ledd(g, 170, 280); ledd(g, 430, 280);
    g.save(); g.strokeStyle = C.st; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(170, 280); g.bezierCurveTo(170 + s*0.15, 220, 170 + s*0.8, 170, 170 + s, 110); g.bezierCurveTo(260 + s, 110 - 8*u, 340 + s, 110 + 8*u, 430 + s, 110); g.bezierCurveTo(430 + s*0.8, 170, 430 + s*0.15, 220, 430, 280); g.stroke(); g.restore();
    pil(g, 80, 110, 156 + s, 110, C.last, 4); txt(g, 'F', 96, 90, 20, C.last); alfa(g, u, ()=>txt(g, 'skala × 50', 300 + s, 84, 14, C.st, 'center', 500));
    alfa(g, ph(t, 4.5, 5.3), ()=>{ hake(g, 190, 332, 20); txt(g, 'beveger seg riktig vei', 210, 332, 15, C.sv, 'left'); }); alfa(g, ph(t, 6.5, 7.3), ()=>{ hake(g, 190, 358, 20); txt(g, 'δ stemmer med håndoverslaget', 210, 358, 15, C.sv, 'left'); });
    return steg(t, [[0, 'Se på den deformerte formen først'], [4.5, 'Beveger den seg slik du ventet?'], [6.5, 'Sammenlign størrelsen med håndoverslaget']]); }};
  A['kontroll-2'] = {d:10, p:9.5, f(g, t){ const N = Math.min(5, Math.floor(t/1.3) + 1), yS = [20, 46, 84, 136, 205], yK = [40, 92, 124, 140, 146];
    [[60, 'Skarpt hjørne', C.last, yS], [330, 'Hjørne med radius', C.gr, yK]].forEach((d, i)=>{ const x = d[0]; g.save(); g.strokeStyle = C.st; g.lineWidth = 5; g.lineJoin = 'miter'; g.beginPath(); if(i === 0){ g.moveTo(x + 30, 30); g.lineTo(x + 30, 75); g.lineTo(x + 80, 75); } else { g.moveTo(x + 30, 30); g.lineTo(x + 30, 57); g.quadraticCurveTo(x + 30, 75, x + 48, 75); g.lineTo(x + 80, 75); } g.stroke(); g.restore(); glod(g, x + (i ? 38 : 30), i ? 68 : 75, 16, 'rgba(209,68,47,.9)');
      txt(g, d[1], x + 150, 52, 16, C.sv); graf(g, x + 10, 320, 210, 230, 'finere mesh', 'σ maks'); const P = d[3].map((y, k)=>[x + 40 + 38*k, 320 - y]).slice(0, N); sti(g, P, d[2], 3); P.forEach(p=>sirkel(g, p[0], p[1], 6, d[2]));
      alfa(g, ph(t, 6.5, 7.3), ()=>{ if(i === 0){ pil(g, x + 196, 128, x + 204, 96, C.last, 3); txt(g, 'vokser uten grense', x + 100, 118, 14, C.last); } else { linje(g, x + 20, 172, x + 215, 172, C.gr, 1.5, [6, 5]); txt(g, 'endelig verdi', x + 150, 236, 14, C.gr); } }); });
    return steg(t, [[0, 'Forfin meshet og følg største spenning'], [3.9, 'Singularitet: tallet stiger og stiger og kan ikke brukes'], [6.5, 'Spenningskonsentrasjon: konvergerer mot en verdi du kan bruke']]); }};
  A['kontroll-3'] = {d:10, p:9.5, f(g, t){ const n = t < 6 ? 4 : 14, w = 420/n; txt(g, 'Unaverage', 90, 62, 16, C.sv, 'left'); txt(g, 'Averaged', 90, 192, 16, C.sv, 'left');
    for(let i = 0; i < n; i++){ g.fillStyle = varme(Math.pow((i + 0.5)/n, 1.6)); g.fillRect(90 + w*i, 78, w + 0.5, 70); } nett(g, 90, 78, 420, 70, n, 1, '#ffffff', 1.5); rekt(g, 90, 78, 420, 70, null, C.st, 2.5);
    for(let i = 0; i < 84; i++){ g.fillStyle = varme(Math.pow((i + 0.5)/84, 1.6)); g.fillRect(90 + 5*i, 208, 5.5, 70); } rekt(g, 90, 208, 420, 70, null, C.st, 2.5);
    if(t < 6) alfa(g, ph(t, 3, 3.8), ()=>{ [1, 2, 3].forEach(i=>linje(g, 90 + 105*i, 70, 90 + 105*i, 156, C.sv, 3)); txt(g, 'store sprang mellom elementene: for grovt mesh', 300, 315, 15, C.last); });
    else alfa(g, ph(t, 6.3, 7.1), ()=>{ txt(g, 'finere mesh: de to bildene blir like', 280, 315, 15, C.gr); hake(g, 470, 313, 22); });
    return steg(t, [[0, 'Unaverage viser hvert element for seg, average glatter ut, mean gir ett snitt per element'], [3, 'Stor forskjell betyr for grovt mesh eller en singularitet'], [6, 'Von Mises mot flyt. Hovedspenninger når fortegnet betyr noe']]); }};
  A['kontroll-4'] = {d:10, p:9.5, f(g, t){ const L = ['Program og versjon', 'Enheter og materiale', 'Elementtype og mesh', 'Laster og randbetingelser', 'Forenklinger og hva de koster', 'Kontroller som er gjort']; rekt(g, 150, 26, 300, 300, '#fff', C.st, 3); txt(g, 'Analyserapport', 300, 52, 18, C.sv); linje(g, 170, 70, 430, 70, C.gra, 1.5);
    L.forEach((s, i)=>{ const y = 96 + i*36; rekt(g, 172, y - 10, 20, 20, '#fff', C.st, 2); txt(g, s, 204, y, 16, C.sv, 'left', 500); alfa(g, ph(t, 0.8 + i*1.05, 1.2 + i*1.05), ()=>hake(g, 183, y, 20)); });
    alfa(g, ph(t, 7.4, 8), ()=>{ g.save(); g.translate(430, 290); g.rotate(-0.22); rekt(g, -92, -22, 184, 44, 'rgba(255,255,255,.85)', C.gr, 4); txt(g, 'KAN KONTROLLERES', 0, 1, 17, C.gr); g.restore(); });
    return steg(t, [[0, 'Hva må andre vite for å gjenta analysen?'], [4, 'Forenklingene er viktigst: størst feilkilde er idealiseringen'], [7.4, 'Analysen skal kunne gjentas og kontrolleres av andre']]); }};
  return A;
})();
