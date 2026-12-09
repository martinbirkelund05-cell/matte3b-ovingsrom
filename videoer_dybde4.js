// Dybdevideoer, del 4 (08.12): grunnlaget de andre videoene bygger på, og veien fra Gausspunkt til fargeplott.
// Her ligger også ny utgave av «Fra spørsmål til forenklet modell». Mønsteret er forklaring først, så et ekte eksempel.
// Tidene er sekunder i lydsporet lyd/<id>.mp3. Skissene er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, nett, hake, kryss, merke, graf, dof, illustr, visning3, S1} = VD.T;
  const {tag, kam, fl, l3, p3, boks3, nett3} = VD.D;
  const PI = Math.PI;
  const farge = v=>`hsl(${mix(215, 8, v)},70%,52%)`;
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  const fjaer = (g, x1, x2, y, c, n)=>{ n = n || 9; const pts = [[x1, y]]; for(let i = 0; i < n; i++) pts.push([x1 + (x2 - x1)*(i + 0.5)/n, y + (i%2 ? 12 : -12)]); pts.push([x2, y]); sti(g, pts, c || C.st, 3); };
  const node = (g, x, y, r, c)=>sirkel(g, x, y, r || 6, c || C.sv);
  const seg = (tider, titler, tekster)=>tekster.map((s, i)=>S1(tider[i], titler[i], s));
  const langs = (pts, u)=>{ const L = pts.slice(1).map((p, i)=>Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = L.reduce((a, b)=>a + b, 0); let d = Math.max(0, Math.min(1, u))*tot; for(let i = 0; i < L.length; i++){ if(d <= L[i] || i === L.length - 1){ const f = Math.min(1, d/L[i]); return [mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]; } d -= L[i]; } };

  // ---------- Fra Gausspunkt til fargeplott ----------
  // Ett firkantelement med hjørnenoder og Gausspunkter (n = 2 gir 4, n = 3 gir 9).
  function gelem(g, x, y, s, n, a, midt){ rekt(g, x, y, s, s, C.lys, C.st, 2.5); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(p=>node(g, x + p[0]*s, y + p[1]*s, 7));
    if(midt) [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]].forEach(p=>node(g, x + p[0]*s, y + p[1]*s, 6, C.bl));
    const pos = n === 2 ? [0.211, 0.789] : [0.113, 0.5, 0.887];
    alfa(g, a, ()=>pos.forEach(u=>pos.forEach(v=>kryss(g, x + u*s, y + v*s, 13, C.last)))); return pos; }
  const strikk = [0, 1, 2, 3, 4], flytt = [0, 14, 40, 84, 150];
  const gauss = [
    (g, t)=>{ tag(g, 'Antar', C.bl); const x = 150, y = 130, w = 500, h = 180; rekt(g, x, y, w, h, C.lys, C.st, 2.5); nett(g, x, y, w, h, 5, 2, C.gra, 1.5);
      for(let i = 0; i <= 5; i++) for(let j = 0; j <= 2; j++){ const nx = x + i*100, ny = y + j*90; node(g, nx, ny, 5); alfa(g, inn(t, 1.2 + i*0.12), ()=>{ if(i) pil(g, nx, ny, nx + 6 + i*6, ny + 4 + i*5, C.bl, 2.5); }); }
      alfa(g, inn(t, 1.6), ()=>txt(g, 'forskyvninger i nodene', 400, 96, 20, C.bl));
      alfa(g, inn(t, 4.1), ()=>txt(g, 'Men spenningen?', 400, 372, 24, C.last));
      alfa(g, inn(t, 5.9), ()=>txt(g, 'Hvor kommer den fra?', 400, 408, 19, C.st, 'center', 500)); },
    (g, t)=>{ tag(g, 'Antar', C.bl); const x0 = 120, dx = 105, y1 = 110, y2 = 200, u = ph(t, 8.2, 9.8);
      txt(g, 'gummistrikk med merker', 400, 66, 19, C.st, 'center', 500); fast(g, x0, y1 - 26, y2 + 26);
      linje(g, x0, y1, x0 + 4*dx, y1, C.gra, 7); strikk.forEach(i=>linje(g, x0 + i*dx, y1 - 12, x0 + i*dx, y1 + 12, C.st, 3)); txt(g, 'før', x0 - 22, y1, 16, C.st, 'right', 500);
      const xs = strikk.map(i=>x0 + i*dx + flytt[i]*u);
      for(let i = 0; i < 4; i++){ const str = (flytt[i + 1] - flytt[i])/70; linje(g, xs[i], y2, xs[i + 1], y2, t > 13.5 ? `hsl(${mix(215, 8, Math.min(1, str))},70%,52%)` : C.st, 7); }
      xs.forEach(x=>linje(g, x, y2 - 12, x, y2 + 12, C.sv, 3)); txt(g, 'etter', x0 - 22, y2, 16, C.st, 'right', 500);
      alfa(g, inn(t, 9.95), ()=>{ strikk.slice(1).forEach(i=>pil(g, x0 + i*dx, y1 + 20, xs[i], y2 - 20, C.bl, 2.5)); txt(g, 'forskyvning: hvor langt merket har flyttet seg', 400, 262, 19, C.bl); });
      alfa(g, inn(t, 13.55), ()=>txt(g, 'tøyning: hvor mye strikken er strukket mellom merkene', 400, 298, 19, C.or));
      alfa(g, inn(t, 17.8), ()=>txt(g, 'spenning = stivhet · tøyning', 400, 336, 21, C.last));
      alfa(g, inn(t, 22.2), ()=>merke(g, 'spenningen kommer fra forskjellen mellom nodene', 400, 392, C.sv, 19)); },
    (g, t)=>{ tag(g, 'Antar', C.bl); const en = t < 34.1, a = ph(t, 33.9, 34.5);
      alfa(g, 1 - a, ()=>{ gelem(g, 290, 105, 220, 2, inn(t, 29.6)); alfa(g, inn(t, 29.6), ()=>{ txt(g, 'Gausspunkter', 400, 365, 22, C.last); txt(g, 'faste punkter inne i elementet', 400, 395, 17, C.st, 'center', 500); }); });
      alfa(g, a, ()=>{ gelem(g, 130, 120, 190, 2, 1); txt(g, 'lineært element', 225, 345, 18, C.sv); txt(g, '4 Gausspunkter', 225, 372, 18, C.last);
        alfa(g, inn(t, 36.2), ()=>{ gelem(g, 480, 120, 190, 3, 1, true); txt(g, 'kvadratisk element', 575, 345, 18, C.sv); txt(g, '9 Gausspunkter', 575, 372, 18, C.last); }); });
      alfa(g, inn(t, 38.9), ()=>merke(g, 'her er spenningen mest nøyaktig', 400, 418, C.gr, 19)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const a = ph(t, 47.9, 48.6);
      alfa(g, 1 - a, ()=>{ const x = 290, y = 95, s = 220, pos = gelem(g, x, y, s, 2, 1);
        alfa(g, inn(t, 41.3), ()=>txt(g, 'plottet tegnes fra nodene', 400, 62, 19, C.st, 'center', 500));
        alfa(g, inn(t, 44), ()=>{ pos.forEach(u=>pos.forEach(v=>{ const cx = x + (u < 0.5 ? 0 : 1)*s, cy = y + (v < 0.5 ? 0 : 1)*s; pil(g, x + u*s, y + v*s, mix(x + u*s, cx, 0.82), mix(y + v*s, cy, 0.82), C.or, 3); })); txt(g, 'verdiene flyttes ut til hjørnene', 400, 356, 20, C.or); }); });
      alfa(g, a, ()=>{ const x = 250, y = 70, s = 150, f = [0.2, 0.45, 0.7, 0.95];
        [[0, 0], [1, 0], [0, 1], [1, 1]].forEach((p, k)=>{ rekt(g, x + p[0]*s, y + p[1]*s, s, s, C.lys, C.st, 2.5); txt(g, 'element ' + (k + 1), x + p[0]*s + s/2, y + p[1]*s + (p[1] ? s - 26 : 26), 15, C.st, 'center', 500); });
        for(let i = 0; i <= 2; i++) for(let j = 0; j <= 2; j++) node(g, x + i*s, y + j*s, 6);
        alfa(g, inn(t, 49.6), ()=>sirkel(g, x + s, y + s, 44, null, C.last, 3, [7, 5]));
        alfa(g, inn(t, 52), ()=>[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((p, k)=>alfa(g, inn(t, 52 + k*0.5), ()=>{ const cx = x + s + p[0]*20, cy = y + s + p[1]*20; pil(g, x + s + p[0]*78, y + s + p[1]*78, cx + p[0]*12, cy + p[1]*12, farge(f[k]), 3.5); sirkel(g, cx, cy, 11, farge(f[k]), C.sv, 1.5); })));
        alfa(g, inn(t, 53.6), ()=>merke(g, 'én node, fire forskjellige tall', 400, 410, C.last, 20)); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Tre måter å vise det på', 400, 70, 22, C.sv);
      visning3(g, 180, 110, 90, 54, 30, inn(t, 59.4), inn(t, 64.5), inn(t, 69.1));
      alfa(g, inn(t, 61.6), ()=>sirkel(g, 450, 137, 38, null, C.last, 3, [7, 5]));
      alfa(g, inn(t, 71.2), ()=>txt(g, 'mean = gjennomsnittet av Gausspunktene i elementet', 400, 400, 17, C.st, 'center', 500)); illustr(g); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const x = 110, y = 300, w = 420, h = 190, fn = s=>0.15 + 0.75*s*s;
      graf(g, x, y, w, h, 'langs en kant', 'spenning');
      alfa(g, inn(t, 76.1), ()=>{ sti(g, Array.from({length:41}, (_, i)=>[x + 10 + (w - 30)*i/40, y - h*fn(i/40)]), C.gr, 4); txt(g, 'virkeligheten: jevn', 330, 130, 18, C.gr); });
      alfa(g, inn(t, 81.4), ()=>{ for(let k = 0; k < 4; k++){ const a = k/4, b = (k + 1)/4, m = (fn(a) + fn(b))/2, dl = (fn(b) - fn(a))*0.28; linje(g, x + 10 + (w - 30)*a, y - h*(m - dl), x + 10 + (w - 30)*b, y - h*(m + dl), C.last, 4); if(k) linje(g, x + 10 + (w - 30)*a, y + 4, x + 10 + (w - 30)*a, y - h, C.gra, 1, [4, 5]); } txt(g, 'modellen: hopp mellom elementene', 300, 356, 17, C.last); });
      alfa(g, inn(t, 82.6), ()=>merke(g, 'hoppene = feilen, gjort synlig', 655, 120, C.last, 17));
      alfa(g, inn(t, 85), ()=>{ merke(g, 'tre plott nesten like', 655, 190, C.gr, 17); txt(g, 'meshet er fint nok der', 655, 220, 16, C.gr); });
      alfa(g, inn(t, 89), ()=>{ merke(g, 'average skjuler hoppene', 655, 280, C.or, 17); txt(g, 'glatt plott er ikke et bevis', 655, 310, 16, C.or); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: plate med hull', 400, 62, 19, C.st, 'center', 500); const fin = ph(t, 103.6, 105.2), x = 430, y = 340, w = 320, h = 200, fn = s=>0.2 + 0.7*Math.exp(-Math.pow((s - 0.5)/0.2, 2));
      rekt(g, 50, 130, 310, 190, C.lys, C.st, 2.5); const n1 = fin > 0.5 ? 12 : 6, n2 = fin > 0.5 ? 8 : 4; nett(g, 50, 130, 310, 190, n1, n2, C.gra, 1.3); glod(g, 205, 181, 26); glod(g, 205, 269, 26); sirkel(g, 205, 225, 44, C.hv, C.st, 3);
      txt(g, fin > 0.5 ? 'halvert elementstørrelse' : 'grovt mesh', 205, 348, 18, fin > 0.5 ? C.gr : C.last);
      alfa(g, inn(t, 98.7), ()=>{ graf(g, x, y, w, h, 'langs hullkanten', 'spenning'); sti(g, Array.from({length:41}, (_, i)=>[x + 10 + (w - 30)*i/40, y - h*fn(i/40)]), C.gra, 2, [6, 5]);
        const n = fin > 0.5 ? 8 : 4; for(let k = 0; k < n; k++){ const a = k/n, b = (k + 1)/n, fa = fn(a), fb = fn(b), m = (fa + fb)/2 - (fin > 0.5 ? 0.01 : 0.07), dl = (fb - fa)*(fin > 0.5 ? 0.42 : 0.22); linje(g, x + 10 + (w - 30)*a, y - h*(m - dl), x + 10 + (w - 30)*b, y - h*(m + dl), C.last, 4); }
        txt(g, 'unaverage', x + 250, y - h + 24, 17, C.last); });
      alfa(g, vis(t, 99.6, 103.5), ()=>merke(g, 'tydelige hopp, og toppen er for lav', 590, 392, C.last, 17));
      alfa(g, inn(t, 105.4), ()=>merke(g, 'hoppene krymper, plottene nærmer seg hverandre', 560, 392, C.gr, 17));
      alfa(g, inn(t, 109.1), ()=>{ hake(g, 205, 395, 26); txt(g, 'nå kan du stole på tallet', 205, 425, 17, C.gr); }); illustr(g); },
  ];
  // Tre deler lagt til 09.12: ekstrapolering til nodene, den felles noden, og et talleksempel. De gamle delene etter er forskjøvet i tid.
  const skift = (f, d)=>(g, t)=>f(g, t - d);
  const grad = (g, x, y, w, h, v1, v2)=>{ const lg = g.createLinearGradient(x, y, x + w, y + h); for(let i = 0; i <= 6; i++) lg.addColorStop(i/6, farge(mix(v1, v2, i/6))); g.save(); g.fillStyle = lg; g.fillRect(x, y, w, h); g.restore(); };
  const TA = 56.6, TB = 84.74, TC = 127.49, EV = [0.2, 0.4, 0.7, 0.9], ET = ['100', '110', '130', '140'], EP = [[0, 0], [1, 0], [0, 1], [1, 1]];
  const nyeGauss = [
    (g, T)=>{ tag(g, 'Slik gjør du det', C.st); const t = T - TA, x1 = 180, x2 = 600, y0 = 330, gx = [x1 + 0.211*(x2 - x1), x1 + 0.789*(x2 - x1)], gv = [85, 165], k = (gv[1] - gv[0])/(gx[1] - gx[0]), f = x=>gv[0] + k*(x - gx[0]);
      txt(g, 'ett element sett fra siden', 390, 62, 20, C.sv); pil(g, 60, y0, 60, 110, C.sv, 2.5); txt(g, 'spenning', 68, 100, 15, C.st, 'left', 500);
      linje(g, x1, y0, x2, y0, C.st, 7); [x1, x2].forEach(x=>{ node(g, x, y0, 8); txt(g, 'node', x, y0 + 26, 15, C.st, 'center', 500); });
      alfa(g, inn(t, 5.6), ()=>gx.forEach((x, i)=>{ kryss(g, x, y0, 14, C.last); txt(g, 'Gausspunkt', x, y0 + 26, 15, C.last, 'center', 500); alfa(g, inn(t, 6.4 + i*0.5), ()=>{ linje(g, x, y0 - 8, x, y0 - gv[i], C.last, 3, [5, 4]); sirkel(g, x, y0 - gv[i], 8, C.last); }); }));
      alfa(g, inn(t, 8.4), ()=>{ const u = ph(t, 8.4, 10.6); linje(g, gx[0], y0 - gv[0], mix(gx[0], gx[1], u), y0 - mix(gv[0], gv[1], u), C.or, 4); });
      alfa(g, inn(t, 11.3), ()=>{ const u = ph(t, 11.3, 13.2); linje(g, gx[0], y0 - gv[0], mix(gx[0], x1, u), y0 - f(mix(gx[0], x1, u)), C.or, 3, [8, 6]); linje(g, gx[1], y0 - gv[1], mix(gx[1], x2, u), y0 - f(mix(gx[1], x2, u)), C.or, 3, [8, 6]);
        alfa(g, inn(t, 13.1), ()=>[x1, x2].forEach(x=>{ sirkel(g, x, y0 - f(x), 9, C.bl, C.sv, 2); })); alfa(g, inn(t, 13.3), ()=>txt(g, 'verdi i noden', x1 - 16, y0 - f(x1), 15, C.bl, 'right')); });
      alfa(g, inn(t, 14.1), ()=>merke(g, 'ekstrapolering', 390, 105, C.or, 20));
      alfa(g, inn(t, 16.9), ()=>{ linje(g, gx[1], y0 - gv[1], x2 + 40, y0 - gv[1], C.gra, 1.5, [4, 4]); sirkel(g, x2, y0 - f(x2), 17, null, C.last, 3, [6, 4]); txt(g, 'høyere enn i noe', 700, y0 - f(x2) - 12, 16, C.last); txt(g, 'Gausspunkt', 700, y0 - f(x2) + 10, 16, C.last); });
      alfa(g, inn(t, 22), ()=>{ const x = 655, y = 235, s = 90, pos = gelem(g, x, y, s, 2, 1); pos.forEach(u=>pos.forEach(v=>pil(g, x + u*s, y + v*s, x + mix(u, 0.97, 0.8)*s, y + mix(v, 0.03, 0.8)*s, C.or, u > 0.5 && v < 0.5 ? 3 : 1.5))); sirkel(g, x + s, y, 10, null, C.or, 2.5); txt(g, 'firkantelement: en flate', x + s/2, y + s + 26, 15, C.sv); txt(g, 'gjennom alle fire', x + s/2, y + s + 46, 15, C.st, 'center', 500); }); illustr(g); },
    (g, T)=>{ tag(g, 'Slik gjør du det', C.st); const t = T - TB, x = 250, y = 50, s = 150, cx = x + s, cy = y + s, pos = [0.211, 0.789];
      EP.forEach((p, k)=>{ const ex = x + p[0]*s, ey = y + p[1]*s, a = inn(t, 6.6 + k*1.2); rekt(g, ex, ey, s, s, C.lys, C.st, 2.5); alfa(g, a*0.3, ()=>rekt(g, ex + 2, ey + 2, s - 4, s - 4, farge(EV[k])));
        pos.forEach(u=>pos.forEach(v=>kryss(g, ex + u*s, ey + v*s, 10, C.last))); txt(g, 'element ' + (k + 1), ex + s/2, ey + (p[1] ? s - 18 : 18), 15, C.st, 'center', 500); });
      for(let i = 0; i <= 2; i++) for(let j = 0; j <= 2; j++) node(g, x + i*s, y + j*s, 6);
      alfa(g, vis(t, 3.4, 7), ()=>{ sirkel(g, cx, cy, 44, null, C.last, 3, [7, 5]); txt(g, 'felles node', cx + 215, cy, 18, C.last); });
      EP.forEach((p, k)=>alfa(g, inn(t, 6.6 + k*1.2), ()=>{ const r = p[0] ? 1 : -1, q = p[1] ? 1 : -1, px = cx + r*22, py = cy + q*22; const c = farge(EV[k]), G = (u, v)=>[cx + r*u*s, cy + q*v*s], n = G(0.211, 0.211), f = G(0.789, 0.789), a1 = G(0.789, 0.211), a2 = G(0.211, 0.789);
        pil(g, f[0], f[1], mix(f[0], px, 0.8), mix(f[1], py, 0.8), c, 1.5); [a1, a2].forEach(a=>{ g.save(); g.setLineDash([5, 4]); pil(g, a[0], a[1], mix(a[0], px, 0.82), mix(a[1], py, 0.82), c, 2.5); g.restore(); }); pil(g, n[0], n[1], px + r*13, py + q*13, c, 5); sirkel(g, px, py, 13, c, C.sv, 2); }));
      alfa(g, vis(t, 7.4, 17.2), ()=>{ txt(g, 'alle fire Gausspunktene', 120, 150, 16, C.sv); txt(g, 'i elementet er med:', 120, 172, 16, C.sv); txt(g, 'det nærmeste teller mest', 120, 200, 15, C.st, 'center', 500); txt(g, 'de to på siden trekker ned', 120, 222, 15, C.st, 'center', 500); });
      alfa(g, vis(t, 12.6, 17.2), ()=>merke(g, 'én node, fire forskjellige tall', 400, 395, C.last, 20));
      alfa(g, inn(t, 17.4), ()=>{ sirkel(g, 120, 190, 13, farge(0.55), C.sv, 2); txt(g, 'virkeligheten:', 120, 228, 17, C.gr); txt(g, 'én spenning her', 120, 250, 17, C.gr); });
      alfa(g, inn(t, 20.8), ()=>merke(g, 'forskjellen mellom tallene = feilen fra meshet', 400, 395, C.sv, 19)); illustr(g); },
    (g, T)=>{ tag(g, 'Eksempel', C.or); const t = T - TC, s = 100, y = 122, xs = [50, 300, 550];
      txt(g, 'Samme node, vist på tre måter', 430, 40, 19, C.sv);
      const ramme = x=>{ EP.forEach(p=>rekt(g, x + p[0]*s, y + p[1]*s, s, s, null, C.sv, 2)); };
      // unaverage
      alfa(g, inn(t, 1.9), ()=>{ const x = xs[0]; EP.forEach((p, k)=>{ alfa(g, inn(t, 9.4), ()=>grad(g, x + p[0]*s, y + p[1]*s, s, s, EV[k] - 0.14, EV[k] + 0.1)); }); ramme(x);
        EP.forEach((p, k)=>alfa(g, inn(t, [5.1, 5.9, 6.85, 8][k]), ()=>{ const px = x + s + (p[0] ? 26 : -26), py = y + s + (p[1] ? 17 : -17); g.save(); g.fillStyle = C.hv; g.beginPath(); g.roundRect(px - 21, py - 12, 42, 24, 6); g.fill(); g.restore(); txt(g, ET[k], px, py, 16, farge(EV[k]), 'center', 700); })); node(g, x + s, y + s, 6);
        alfa(g, inn(t, 9.4), ()=>{ merke(g, 'unaverage', x + s, y - 28, C.last, 18); txt(g, 'alle fire tallene vises', x + s, y + 2*s + 26, 16, C.sv); txt(g, 'fargen hopper i grensene', x + s, y + 2*s + 48, 16, C.last); }); });
      // average
      alfa(g, inn(t, 14.7), ()=>{ const x = xs[1]; grad(g, x, y, 2*s, 2*s, 0.12, 0.98); ramme(x); node(g, x + s, y + s, 6); merke(g, 'average', x + s, y - 28, C.bl, 18);
        alfa(g, inn(t, 16.8), ()=>{ sirkel(g, x + s, y + s, 24, C.hv, C.sv, 2.5); txt(g, '120', x + s, y + s + 1, 17, C.sv, 'center', 700); txt(g, 'gjennomsnittet i noden', x + s, y + 2*s + 26, 16, C.sv); });
        alfa(g, inn(t, 19.8), ()=>txt(g, 'plottet blir glatt', x + s, y + 2*s + 48, 16, C.bl)); });
      // mean
      alfa(g, inn(t, 21.5), ()=>{ const x = xs[2]; EP.forEach((p, k)=>{ rekt(g, x + p[0]*s, y + p[1]*s, s, s, farge(EV[k] - 0.03)); alfa(g, inn(t, 26.5), ()=>[0.211, 0.789].forEach(u=>[0.211, 0.789].forEach(v=>kryss(g, x + (p[0] + u)*s, y + (p[1] + v)*s, 8, C.hv)))); }); ramme(x); merke(g, 'mean', x + s, y - 28, C.gr, 18);
        alfa(g, inn(t, 24.4), ()=>txt(g, 'én farge per element', x + s, y + 2*s + 26, 16, C.sv)); alfa(g, inn(t, 26.5), ()=>txt(g, 'snittet av Gausspunktene', x + s, y + 2*s + 48, 16, C.gr)); }); illustr(g); },
  ];
  const gauss2 = [gauss[0], gauss[1], gauss[2], gauss[3], nyeGauss[0], nyeGauss[1], skift(gauss[4], 52.75), nyeGauss[2], skift(gauss[5], 82.09), skift(gauss[6], 82.09)];
  const TG = [0, 7.34, 27.37, 41.15, TA, TB, 109.35, TC, 156.83, 176.84];
  VD.leggTil({id:'d-gauss', forelder:'kontroll', deler:[4], tittel:'Fra Gausspunkt til fargeplott: average, unaverage og mean', steg:'Dybde', d:192.97, plakat:TC + 27, scener:gauss2, seg:seg(TG,
    ['Hvor kommer spenningen fra?', 'Forskyvning, tøyning, spenning', 'Gausspunkter', 'Ut til nodene', 'Slik flyttes verdiene: ekstrapolering', 'Fire elementer, én node', 'Unaverage, average og mean', 'Eksempel med tall', 'Hvorfor bry seg?', 'Eksempel: plate med hull'], [
    'Programmet løser likningen og finner forskyvningene i nodene. Men du vil ha spenninger. Hvor kommer de fra?',
    'Tenk på en gummistrikk med merker på. Forskyvningen sier hvor langt hvert merke har flyttet seg. Tøyningen sier hvor mye strikken er strukket mellom merkene. Og spenningen er tøyningen ganger stivheten i materialet. Spenningen kommer altså fra forskjellen mellom nodene, ikke fra nodene selv.',
    'Derfor regner programmet spenningen inne i elementet, i noen faste punkter som kalles Gausspunkter. Et lineært firkantelement har fire, og et kvadratisk har ni. Der er spenningen mest nøyaktig.',
    'Men fargeplottet tegnes fra nodene. Så verdiene flyttes ut fra Gausspunktene til hjørnene. Og her er poenget: en node deles av flere elementer, og hvert element kommer med sitt eget tall til den samme noden.',
    'Hvordan kommer verdiene fra Gausspunktene ut til nodene? Se på ett element fra siden, med to Gausspunkter. Programmet trekker en rett linje gjennom de to verdiene, og forlenger den ut til nodene i hver ende. Det kalles ekstrapolering. Stiger spenningen mot den ene noden, blir verdien der høyere enn i noe Gausspunkt. I et firkantelement er det en flate i stedet for en linje, men tanken er den samme.',
    'Naboelementene gjør det samme, hver for seg. Se på en node der fire elementer møtes. Hvert element forlenger sine egne verdier ut til noden, uten å vite om naboene. Derfor ender noden med fire forskjellige tall, ett fra hvert element. I virkeligheten finnes det bare én spenning i det punktet. Forskjellen mellom tallene er feilen som meshet gir.',
    'Da kan programmet vise det på tre måter. Unaverage viser tallene som de er, så du ser hopp mellom elementene. Average tar gjennomsnittet i hver node, og plottet blir glatt. Mean gir hvert element én farge: gjennomsnittet av Gausspunktene sine.',
    'Ta et eksempel med tall. De fire elementene kommer til den felles noden med hundre, hundre og ti, hundre og tretti og hundre og førti. Unaverage viser alle fire, så fargen hopper når du krysser en elementgrense. Average tar gjennomsnittet, hundre og tjue, og gir noden ett tall. Da blir plottet glatt. Mean ser ikke på nodene i det hele tatt. Hvert element får én farge: gjennomsnittet av Gausspunktene sine.',
    'Hvorfor bry seg? Fordi virkeligheten ikke har hopp. Spenningen i stål er jevn. Hoppene er feilen i modellen, gjort synlig. Er de tre plottene nesten like, er meshet fint nok der. Og husk at average skjuler hoppene, så et glatt plott er ikke et bevis.',
    'Et eksempel. En plate med hull og grovt mesh. Ved hullkanten hopper unaverage tydelig fra element til element. Halverer du elementene, krymper hoppene, og de tre plottene nærmer seg hverandre. Da kan du stole på tallet.']),
    oppg:'Forklar veien fra forskyvninger til fargeplott: hva er et Gausspunkt, og hva er forskjellen på average, unaverage og mean?',
    stikk:['Programmet løser for forskyvningene i nodene. Tøyning og spenning regnes ut etterpå, fra forskjellen mellom nodene', 'Spenningen regnes i Gausspunktene inne i elementet: 4 i et lineært firkantelement, 9 i et kvadratisk. Der er den mest nøyaktig', 'Ekstrapolering: programmet legger en linje (i et firkantelement en flate) gjennom Gausspunktverdiene og forlenger den ut til nodene. Nodeverdien kan bli høyere enn i noe Gausspunkt', 'Alle fire Gausspunktene i elementet er med på hver nodeverdi. Det er ikke et snitt vektet med avstand: det nærmeste teller mest, de to på siden trekker litt ned, og det lengst unna teller nesten ikke', 'Hvert element gjør dette for seg. En node som deles av fire elementer, får fire tall. Forskjellen mellom dem er feilen fra meshet', 'Eksempel: 100, 110, 130 og 140 i samme node. Unaverage viser alle fire (hopp i fargene). Average viser 120 (glatt). Mean: én farge per element', 'Unaverage: tallene som de er, med hopp mellom elementene. Average: gjennomsnitt i noden, glatt plott. Mean: én verdi per element, gjennomsnittet av Gausspunktene', 'Virkeligheten har ingen hopp, så hoppene viser feilen i modellen', 'Tre plott nesten like: meshet er fint nok der. Spriker de: forfin', 'Average skjuler hoppene, så et glatt plott er ikke et bevis']});

  // ---------- Grunnbegrepene ----------
  const grunn = [
    (g, t)=>{ tag(g, 'Antar', C.bl); const x = 170, y = 120, w = 460, h = 200, a = ph(t, 1.2, 3.4);
      rekt(g, x, y, w, h, C.lys, C.st, 3); alfa(g, a, ()=>nett(g, x, y, w, h, 6, 3, C.st, 1.5));
      alfa(g, inn(t, 4.3), ()=>{ rekt(g, x + w/6*2, y + h/3, w/6, h/3, 'rgba(31,111,191,0.45)', C.bl, 3); txt(g, 'element', x + w/6*2.5, y - 22, 20, C.bl); linje(g, x + w/6*2.5, y - 10, x + w/6*2.5, y + h/3 + 8, C.bl, 2); });
      alfa(g, inn(t, 6.2), ()=>{ for(let i = 0; i <= 6; i++) for(let j = 0; j <= 3; j++) node(g, x + w*i/6, y + h*j/3, 5); txt(g, 'node', x + w + 46, y + h/3, 20, C.sv); linje(g, x + w + 18, y + h/3, x + w + 6, y + h/3, C.sv, 2); });
      alfa(g, inn(t, 8.4), ()=>{ sirkel(g, x + w/6*3, y + h/3, 15, null, C.last, 3); txt(g, 'elementene henger sammen i nodene', 400, 356, 18, C.last); });
      alfa(g, inn(t, 10.9), ()=>merke(g, 'alt til sammen: mesh', 400, 402, C.sv, 20)); },
    (g, t)=>{ tag(g, 'Antar', C.bl); txt(g, 'frihetsgrad = én måte en node kan bevege seg på', 400, 70, 20, C.sv);
      dof(g, 250, 250, t, 17.5, 20.2);
      alfa(g, inn(t, 17.5), ()=>txt(g, '3 forskyvninger', 560, 190, 22, C.bl));
      alfa(g, inn(t, 20.2), ()=>{ txt(g, '+ 3 rotasjoner', 560, 232, 22, C.or); txt(g, 'i bjelker og skall', 560, 260, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 24.1), ()=>merke(g, 'programmet finner ett tall for hver frihetsgrad', 400, 400, C.sv, 19)); },
    (g, t)=>{ tag(g, 'Antar', C.bl); const a = ph(t, 35, 35.7), d = ph(t, 29, 31);
      alfa(g, 1 - a, ()=>{ txt(g, 'stivhet = kraft som skal til for å flytte noe et lite stykke', 400, 70, 19, C.sv);
        fast(g, 150, 110, 190); fjaer(g, 150, 300 + 150*d, 150, C.bl, 9); node(g, 300 + 150*d, 150, 9); pil(g, 312 + 150*d, 150, 372 + 150*d, 150, C.last, 4); txt(g, 'myk fjær', 110, 150, 17, C.bl, 'right'); alfa(g, d, ()=>txt(g, 'flytter seg langt', 620, 190, 16, C.st, 'center', 500));
        fast(g, 150, 250, 330); fjaer(g, 150, 300 + 30*d, 290, C.or, 15); node(g, 300 + 30*d, 290, 9); pil(g, 312 + 30*d, 290, 372 + 30*d, 290, C.last, 4); txt(g, 'stiv fjær', 110, 290, 17, C.or, 'right'); alfa(g, d, ()=>txt(g, 'samme kraft, flytter seg lite', 620, 330, 16, C.st, 'center', 500));
        alfa(g, inn(t, 32.6), ()=>merke(g, 'stiv = stor kraft for liten forskyvning', 400, 400, C.sv, 19)); });
      alfa(g, a, ()=>{ txt(g, 'hvert element er som en fjær', 400, 80, 21, C.sv); const x0 = 130, dx = 135; fast(g, x0, 150, 250);
        for(let i = 0; i < 4; i++){ fjaer(g, x0 + i*dx, x0 + (i + 1)*dx, 200, [C.bl, C.or, C.gr, C.bl][i], 7); node(g, x0 + (i + 1)*dx, 200, 8); }
        alfa(g, inn(t, 38.2), ()=>{ sti(g, [[x0, 250], [x0, 268], [x0 + 4*dx, 268], [x0 + 4*dx, 250]], C.st, 2); txt(g, 'alle fjærene til sammen = stivhetsmatrisen', 400, 300, 20, C.sv); txt(g, 'K', 400, 370, 70, C.bl, 'center', 700); }); }); },
    (g, t)=>{ tag(g, 'Antar', C.bl); txt(g, 'tre ord som ofte blandes', 400, 62, 19, C.st, 'center', 500); const x = 150, y = 105, L = 300, hh = 56, u = 70*ph(t, 44.8, 46.4);
      fast(g, x, y - 16, y + hh + 16); rekt(g, x, y, L, hh, null, C.gra, 2); rekt(g, x, y, L + u, hh, 'rgba(227,233,239,0.9)', C.st, 3); pil(g, x + L + u + 8, y + hh/2, x + L + u + 62, y + hh/2, C.last, 4); txt(g, 'F', x + L + u + 78, y + hh/2, 22, C.last);
      alfa(g, inn(t, 44.8), ()=>{ pil(g, x + L, y + hh + 22, x + L + Math.max(u, 20), y + hh + 22, C.bl, 3); txt(g, 'u', x + L + 35, y + hh + 42, 20, C.bl); });
      alfa(g, inn(t, 44.8), ()=>{ txt(g, 'forskyvning  u', 60, 240, 21, C.bl, 'left'); txt(g, 'hvor langt et punkt flytter seg', 300, 240, 18, C.st, 'left', 500); });
      alfa(g, inn(t, 47.9), ()=>{ txt(g, 'tøyning  ε = ΔL / L', 60, 284, 21, C.or, 'left'); txt(g, 'hvor mye materialet strekkes', 300, 284, 18, C.st, 'left', 500); });
      alfa(g, inn(t, 52.9), ()=>{ txt(g, 'spenning  σ = F / A', 60, 328, 21, C.last, 'left'); txt(g, 'kraft per areal inne i materialet', 300, 328, 18, C.st, 'left', 500); });
      alfa(g, inn(t, 56.9), ()=>{ merke(g, 'Hookes lov:  σ = E · ε', 400, 398, C.sv, 22); }); },
    (g, t)=>{ tag(g, 'Antar', C.bl); const a = ph(t, 67.4, 68);
      alfa(g, 1 - a, ()=>{ fast(g, 180, 130, 250); linje(g, 180, 190, 560, 190, C.st, 14);
        alfa(g, inn(t, 62.2), ()=>{ sirkel(g, 180, 190, 40, null, C.bl, 3, [7, 5]); txt(g, 'randbetingelse', 180, 290, 21, C.bl); txt(g, 'her holdes modellen fast', 180, 318, 16, C.st, 'center', 500); });
        alfa(g, inn(t, 65.4), ()=>{ pil(g, 540, 90, 540, 176, C.last, 5); txt(g, 'last', 540, 290, 21, C.last); txt(g, 'det som dytter på den', 540, 318, 16, C.st, 'center', 500); }); });
      alfa(g, a, ()=>{ const s = ph(t, 68, 71), x = 200 + 330*s*s; rekt(g, x, 170, 150, 60, C.lys, C.st, 3); pil(g, x - 70, 200, x - 8, 200, C.last, 5); [0, 1, 2].forEach(i=>linje(g, x - 100 - i*30, 180 + i*20, x - 130 - i*30, 180 + i*20, C.gra, 2));
        txt(g, 'uten fastholding', 400, 90, 22, C.sv); alfa(g, inn(t, 69.2), ()=>merke(g, 'modellen flyr av gårde: ingen løsning', 400, 330, C.last, 20)); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: en hylle i veggen', 440, 54, 19, C.st, 'center', 500); const x0 = 190, L = 400, y = 200, n = 8, d = 46*ph(t, 82, 84.5), el = ph(t, 76, 77.2);
      rekt(g, 110, 80, 80, 300, '#d9dee4', C.st, 2); for(let k = 0; k < 6; k++) linje(g, 110, 110 + k*50, 190, 110 + k*50, C.gra, 1.5); txt(g, 'vegg', 150, 400, 17, C.st);
      const pkt = i=>{ const s = i/n; return [x0 + L*s, y + d*(1.5*s*s - 0.5*s*s*s)]; };
      const top = [], bun = []; for(let i = 0; i <= n; i++){ const p = pkt(i); top.push(p); bun.unshift([p[0], p[1] + 22]); } sti(g, top.concat(bun, [top[0]]), C.st, 2.5, null, '#e8d9c0');
      const b = pkt(n - 0.6); rekt(g, b[0] - 22, b[1] - 62, 44, 62, '#7a4b2a', C.sv, 2); linje(g, b[0] - 10, b[1] - 54, b[0] - 10, b[1] - 8, '#e8d9c0', 2);
      alfa(g, el, ()=>{ for(let i = 0; i <= n; i++){ const p = pkt(i); linje(g, p[0], p[1], p[0], p[1] + 22, C.bl, 1.5); node(g, p[0], p[1], 5, C.bl); node(g, p[0], p[1] + 22, 5, C.bl); } });
      alfa(g, vis(t, 76, 81.6), ()=>txt(g, 'hylla deles i elementer', 400, 300, 18, C.bl));
      alfa(g, inn(t, 78.1), ()=>{ txt(g, 'veggen = randbetingelse', 300, 130, 17, C.bl); linje(g, 215, 140, 194, 190, C.bl, 2); });
      alfa(g, inn(t, 79.8), ()=>{ txt(g, 'boka = last', 640, 110, 17, C.last); pil(g, b[0], b[1] - 110, b[0], b[1] - 68, C.last, 4); });
      alfa(g, inn(t, 82), ()=>{ linje(g, x0, y, x0 + L, y, C.gra, 1.5, [6, 5]); txt(g, 'nodene synker: forskyvning', 470, 300, 18, C.bl); });
      alfa(g, inn(t, 85), ()=>txt(g, 'derfra: tøyning og spenning', 470, 330, 18, C.or));
      alfa(g, inn(t, 87.4), ()=>{ glod(g, x0 + 6, y + 2, 34); merke(g, 'størst spenning inne ved veggen', 440, 400, C.last, 19); }); illustr(g); },
  ];
  const TR = [0, 13.44, 27.58, 41.96, 62.06, 71.22];
  VD.leggTil({id:'d-grunn', forelder:'ideal', deler:[], tittel:'Grunnbegrepene: node, element, frihetsgrad, tøyning og spenning', steg:'Start her', d:89.9, plakat:11.5, scener:grunn, seg:seg(TR,
    ['Element, node og mesh', 'Frihetsgrad', 'Stivhet', 'Forskyvning, tøyning, spenning', 'Randbetingelser og laster', 'Eksempel: en hylle'], [
    'Elementmetoden deler en konstruksjon i mange små biter. Hver bit er et element, og hjørnene heter noder. Elementene henger sammen i nodene. Til sammen kalles det et mesh.',
    'En frihetsgrad er én måte en node kan bevege seg på. En node kan flytte seg i tre retninger. I bjelker og skall kan den også rotere om tre akser. Programmet finner ett tall for hver frihetsgrad.',
    'Stivhet er hvor mye kraft som skal til for å flytte noe et lite stykke. En stiv fjær trenger stor kraft. Hvert element er som en fjær, og alle fjærene til sammen er stivhetsmatrisen, stor K.',
    'Så tre ord som ofte blandes. Forskyvning er hvor langt et punkt flytter seg. Tøyning er hvor mye materialet strekkes: forlengelsen delt på lengden. Spenning er kraft per areal inne i materialet. Hookes lov kobler dem: spenning er E-modulen ganger tøyningen.',
    'Randbetingelser er der modellen holdes fast. Laster er det som dytter på den. Uten fastholding flyr modellen bare av gårde.',
    'Et eksempel. En hylle er festet i veggen, med en bok ytterst. Hylla deles i elementer. Veggen er randbetingelsen, og boka er lasten. Programmet finner hvor langt hver node synker, og regner derfra ut tøyning og spenning. Størst spenning får du inne ved veggen.']),
    oppg:'Forklar med egne ord: element, node, frihetsgrad, stivhet, forskyvning, tøyning, spenning og randbetingelse.',
    stikk:['Element: en liten bit av konstruksjonen. Node: hjørnene, der elementene henger sammen. Mesh: alle elementene til sammen', 'Frihetsgrad: én måte en node kan bevege seg på. 3 forskyvninger, og 3 rotasjoner i tillegg for bjelker og skall', 'Stivhet: kraft som skal til for en liten forskyvning. Alle elementstivhetene samlet er K', 'Forskyvning u: hvor langt et punkt flytter seg', 'Tøyning ε = ΔL / L: hvor mye materialet strekkes', 'Spenning σ = F / A: kraft per areal. Hookes lov: σ = E · ε', 'Randbetingelse: der modellen holdes fast. Last: det som dytter. Uten fastholding finnes ingen løsning']});
  { const L = VD.liste, i = L.findIndex(v=>v.id === 'd-grunn'), j = L.findIndex(v=>v.forelder === 'ideal'); if(i > j && j >= 0) L.splice(j, 0, L.splice(i, 1)[0]); }

  // ---------- Fra spørsmål til forenklet modell (ny utgave) ----------
  // Skip sett fra siden med en søylekran på dekket.
  function kranskip(g, ox, oy, o){ o = o || {}; const fot = [ox + 40, oy], topp = [ox + 40, oy - 96], tupp = [ox + 215, oy - 205], krok = [ox + 215, oy - 78];
    linje(g, ox - 330, oy + 52, ox + 360, oy + 52, C.bl, 2); sti(g, [[ox - 290, oy], [ox + 300, oy], [ox + 262, oy + 78], [ox - 268, oy + 78], [ox - 290, oy]], C.st, 2.5, null, '#dfe5eb');
    rekt(g, ox - 270, oy - 74, 92, 74, '#eef1f4', C.st, 2.5); rekt(g, ox - 258, oy - 106, 60, 32, '#eef1f4', C.st, 2.5); [0, 1, 2].forEach(i=>rekt(g, ox - 250 + i*18, oy - 96, 11, 11, C.bl));
    alfa(g, o.kran == null ? 1 : o.kran, ()=>{ rekt(g, fot[0] - 13, topp[1], 26, 96, '#c9d1d9', C.st, 2.5); rekt(g, fot[0] - 26, topp[1] - 34, 52, 34, '#f0c040', C.st, 2.5);
      linje(g, fot[0] + 10, topp[1] - 18, tupp[0], tupp[1], C.st, 9); linje(g, fot[0] - 10, topp[1] - 34, tupp[0], tupp[1], C.st, 2); linje(g, tupp[0], tupp[1], krok[0], krok[1], C.sv, 1.5); rekt(g, krok[0] - 20, krok[1], 40, 34, '#9aa3ad', C.st, 2); });
    return {fot, topp, tupp, krok, hus:[fot[0], topp[1] - 18]}; }
  // Utsnitt av dekket i 3D med stivere under og en stubb av søylen.
  function dekkmodell(g, P, o){ o = o || {}; [-0.8, -0.4, 0, 0.4, 0.8].forEach(z=>fl(g, P, [[-1.7, 0, z], [1.7, 0, z], [1.7, -0.3, z], [-1.7, -0.3, z]], 'rgba(154,163,173,0.55)', C.st, 1.5));
    fl(g, P, [[-1.7, 0, -1.2], [1.7, 0, -1.2], [1.7, 0, 1.2], [-1.7, 0, 1.2]], 'rgba(227,233,239,0.88)', C.st, 2.5); nett3(g, P, 0, -1.7, 1.7, -1.2, 1.2, 10, 7, 'rgba(31,111,191,0.35)', 1);
    const n = 16, r = 0.42, hh = o.h == null ? 0.6 : o.h, ring = y=>Array.from({length:n}, (_, i)=>[r*Math.cos(i*2*PI/n), y, r*Math.sin(i*2*PI/n)]), a = ring(0), b = ring(hh);
    Array.from({length:n}, (_, i)=>i).map(i=>({i, d:P(a[i])[2] + P(a[(i + 1)%n])[2]})).sort((u, v)=>u.d - v.d).forEach(q=>fl(g, P, [a[q.i], a[(q.i + 1)%n], b[(q.i + 1)%n], b[q.i]], '#c9d1d9', C.st, 1));
    fl(g, P, b, '#eef1f4', C.st, 2); return hh; }
  const forenkling = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, '?', 400, 170, 130, C.bl);
      alfa(g, inn(t, 0.6), ()=>txt(g, 'start med spørsmålet, ikke med geometrien', 400, 70, 21, C.sv));
      alfa(g, inn(t, 4.4), ()=>txt(g, 'Hva skal du finne ut?', 400, 290, 26, C.sv));
      alfa(g, inn(t, 6.1), ()=>{ merke(g, 'spørsmålet', 250, 370, C.bl, 20); pil(g, 325, 370, 425, 370, C.sv, 3); merke(g, 'hva som må være med', 560, 370, C.gr, 20); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Følg lastveien', 400, 66, 23, C.sv); const xs = [110, 270, 430, 590], y = 200, navn = ['kraften inn', 'del', 'del', 'det du undersøker'];
      xs.forEach((x, i)=>{ rekt(g, x - 55, y - 34, 110, 68, i === 3 ? 'rgba(209,68,47,0.14)' : C.lys, i === 3 ? C.last : C.st, 3); if(i === 3){ txt(g, 'det du', x, y - 10, 15, C.last); txt(g, 'undersøker', x, y + 10, 15, C.last); } else txt(g, navn[i], x, y, 16, C.sv); if(i < 3) pil(g, x + 60, y, x + 100, y, C.sv, 3); });
      pil(g, 650, y, 700, y, C.gra, 3); fast(g, 720, y - 40, y + 40, 1); txt(g, 'opplager', 716, y + 64, 15, C.st, 'center', 500);
      alfa(g, inn(t, 10.5), ()=>pil(g, 110, 96, 110, 160, C.last, 5));
      const u = ph(t, 11, 15); if(u > 0 && u < 1){ const p = langs([[110, y - 48], [590, y - 48]], u); sirkel(g, p[0], p[1], 10, C.last); }
      alfa(g, inn(t, 15.4), ()=>{ sti(g, [[55, y + 46], [55, y + 60], [645, y + 60], [645, y + 46]], C.gr, 3); merke(g, 'langs lastveien: beskrives godt', 350, y + 96, C.gr, 19); }); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); txt(g, 'Alt annet kan forenkles', 400, 66, 23, C.sv);
      alfa(g, inn(t, 22.4), ()=>{ rekt(g, 70, 130, 280, 150, C.lys, C.st, 3); sirkel(g, 120, 170, 9, C.hv, C.st, 2); sirkel(g, 150, 250, 7, C.hv, C.st, 2); sirkel(g, 300, 160, 8, C.hv, C.st, 2); txt(g, 'små hull og avrundinger langt unna', 210, 310, 16, C.st, 'center', 500);
        alfa(g, inn(t, 24.6), ()=>{ kryss(g, 120, 170, 26); kryss(g, 150, 250, 24); kryss(g, 300, 160, 24); txt(g, 'fjernes', 210, 338, 19, C.last); }); });
      alfa(g, inn(t, 27.1), ()=>{ const a = ph(t, 28.6, 29.8); alfa(g, 1 - a, ()=>{ rekt(g, 520, 110, 110, 90, '#c9d1d9', C.st, 3); txt(g, 'del som bare', 575, 145, 14, C.sv); txt(g, 'overfører kraft', 575, 165, 14, C.sv); }); alfa(g, a, ()=>rekt(g, 520, 110, 110, 90, null, C.gra, 2)); rekt(g, 470, 200, 210, 60, C.lys, C.st, 3);
        alfa(g, a, ()=>{ pil(g, 575, 120, 575, 194, C.last, 6); txt(g, 'F', 600, 150, 24, C.last); }); txt(g, 'erstattes med kraften selv', 575, 310, 16, C.st, 'center', 500); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: kran på dekket av et skip', 430, 40, 19, C.st, 'center', 500); const k = kranskip(g, 370, 300);
      alfa(g, inn(t, 36.1), ()=>{ linje(g, 110, 300, 660, 300, C.last, 6); merke(g, 'tåler dekket det?', 250, 405, C.last, 20); });
      const u = ph(t, 38.6, 43.4); if(u > 0 && u < 1){ const p = langs([[k.krok[0], k.krok[1]], k.tupp, k.hus, k.fot], u); sirkel(g, p[0], p[1], 10, C.last); }
      alfa(g, inn(t, 39), ()=>txt(g, 'krok', k.krok[0] + 50, k.krok[1] + 18, 17, C.last));
      alfa(g, inn(t, 40.2), ()=>txt(g, 'bom', k.tupp[0] - 125, k.tupp[1] + 12, 17, C.last));
      alfa(g, inn(t, 41.4), ()=>txt(g, 'søyle', k.fot[0] - 48, k.fot[1] - 50, 17, C.last));
      alfa(g, inn(t, 42.6), ()=>{ pil(g, k.fot[0], k.fot[1] + 6, k.fot[0], k.fot[1] + 42, C.last, 4); merke(g, 'inn i dekket', 560, 405, C.last, 19); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const P = kam(300, 300, 110, -0.55 + 0.05*Math.sin(t*0.5), 0.5), a = inn(t, 46.2), hh = 0.6;
      alfa(g, a, ()=>dekkmodell(g, P, {h:hh}));
      alfa(g, vis(t, 43.9, 46.4), ()=>{ kranskip(g, 400, 280); kryss(g, 470, 150, 120); txt(g, 'kranen trengs ikke i modellen', 400, 410, 20, C.last); });
      alfa(g, a, ()=>{ txt(g, 'dekket med stivere under', 640, 345, 17, C.bl); txt(g, 'litt av søylen', 610, 190, 17, C.st); const q = P([0.42, hh*0.6, 0]); linje(g, 548, 190, q[0] + 6, q[1], C.st, 1.5); });
      alfa(g, inn(t, 50.1), ()=>{ p3(g, P, [0, hh + 0.95, 0], [0, hh + 0.05, 0], C.last, 5); const q = P([0, hh + 0.5, 0]); txt(g, 'F', q[0] - 22, q[1], 24, C.last); });
      alfa(g, inn(t, 52), ()=>{ const q = P([0, hh, 0]); bue(g, q[0], q[1] - 6, 62, -0.2, PI*0.85, C.or, 4); pil(g, q[0] - 50, q[1] + 22, q[0] - 56, q[1] + 4, C.or, 4); txt(g, 'M', q[0] + 84, q[1] - 30, 24, C.or); });
      alfa(g, inn(t, 54.2), ()=>merke(g, 'F og M finner du med likevekt', 600, 418, C.gr, 19)); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); g.save(); g.translate(-90, 60); g.scale(0.72, 0.72); alfa(g, 0.55, ()=>kranskip(g, 420, 300)); g.restore();
      alfa(g, inn(t, 57.5), ()=>{ kryss(g, 300, 170, 90); txt(g, 'spenningene i selve kranen', 250, 380, 19, C.last); });
      alfa(g, inn(t, 59.7), ()=>txt(g, 'Si kompromisset høyt:', 600, 120, 22, C.sv));
      [['hva du har fjernet', 62.3], ['hvorfor', 64], ['hva det koster', 65.1]].forEach((r, i)=>alfa(g, inn(t, r[1]), ()=>{ sirkel(g, 500, 180 + i*58, 16, C.or); txt(g, String(i + 1), 500, 180 + i*58, 18, C.hv); txt(g, r[0], 530, 180 + i*58, 21, C.sv, 'left'); })); },
  ];
  const TF = [0, 8.67, 20.28, 31.48, 43.85, 56.33];
  const gml = VD.liste.find(v=>v.id === 'd-forenkling');
  const nyF = {tittel:'Fra spørsmål til forenklet modell', steg:'Dybde', d:66.6, plakat:43.6, scener:forenkling, seg:seg(TF,
    ['Start med spørsmålet', 'Følg lastveien', 'Forenkle resten', 'Eksempel: kran på et skipsdekk', 'Modellen: dekket og kreftene', 'Kompromisset'], [
    'En god modell starter med et spørsmål, ikke med geometrien. Hva er det du skal finne ut? Svaret bestemmer hva som må være med.',
    'Følg så lastveien. Hvor kommer kraften inn, hvilke deler går den gjennom, og hvor ender den? Det som ligger langs lastveien, fram til det du undersøker, må beskrives godt.',
    'Alt annet kan forenkles. Små detaljer langt unna, som hull og avrundinger, kan fjernes. Og en del som bare overfører kraft, kan erstattes med kraften selv.',
    'Et eksempel. En kran står på en søyle på dekket av et skip. Spørsmålet er om dekket tåler det. Lasten går fra kroken, gjennom bommen, ned søylen og inn i dekket.',
    'Da trenger du ikke kranen i modellen. Du modellerer dekket med stiverne under, og litt av søylen. På toppen av søylen setter du kraften og momentet som kranen gir. Dem finner du med likevekt.',
    'Hva taper du? Spenningene i selve kranen. Det er kompromisset, og det må du si høyt: hva du har fjernet, hvorfor, og hva det koster.']),
    oppg:'Hvordan går du fra en virkelig konstruksjon til en forenklet modell?',
    stikk:['Start med spørsmålet analysen skal svare på. Det bestemmer hva som må være med', 'Følg lastveien: hvor kraften kommer inn, hva den går gjennom, og hvor den ender', 'Det som ligger langs lastveien fram til det du undersøker, beskrives godt', 'Små detaljer langt unna fjernes. En del som bare overfører kraft, erstattes med kraften', 'Eksempel: kran på skipsdekk. Modeller dekket med stivere og litt av søylen, og sett på F og M fra likevekt', 'Tapt: spenningene i den delen du fjernet', 'Si hva du har fjernet, hvorfor, og hva det koster']};
  if(gml) Object.assign(gml, nyF); else VD.leggTil(Object.assign({id:'d-forenkling', forelder:'ideal', deler:[0, 1, 2]}, nyF));
})();
