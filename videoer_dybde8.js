// Dybdevideoer, del 8 (09.12): hva som skjer i Gausspunktene. To besøk: først stivheten, så tøyning og spenning.
// Forskyvningen finnes i mellom, og den hører til i nodene. Tidene er sekunder i lydsporet lyd/d-gauss2.mp3.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, fast, kryss, hake, merke, illustr, S1} = VD.T;
  const {tag} = VD.D;
  const farge = v=>`hsl(${mix(215, 8, Math.max(0, Math.min(1, v)))},70%,52%)`;
  const zig = (g, x1, x2, y, c, amp)=>{ const n = 8, pts = [[x1, y], [x1 + 8, y]]; for(let i = 0; i < n; i++) pts.push([x1 + 8 + (x2 - x1 - 16)*(i + 0.5)/n, y + (i%2 ? 1 : -1)*(amp || 9)]); pts.push([x2 - 8, y], [x2, y]); sti(g, pts, c || C.st, 2.5); };
  const GP = [[0.211, 0.211], [0.789, 0.211], [0.789, 0.789], [0.211, 0.789]];
  const inne = (q, a, b)=>[mix(mix(q[0][0], q[1][0], a), mix(q[3][0], q[2][0], a), b), mix(mix(q[0][1], q[1][1], a), mix(q[3][1], q[2][1], a), b)];
  const firk = (x, y, s, u)=>[[x + 4*u, y + 10*u], [x + s + 30*u, y + 34*u], [x + s + 6*u, y + s + 40*u], [x - 2*u, y + s + 12*u]];
  function elem(g, q, o){ o = o || {}; sti(g, q.concat([q[0]]), C.st, 2.5, null, o.fyll || C.lys); q.forEach(p=>sirkel(g, p[0], p[1], o.nr || 7, o.nc || C.sv)); }
  // Stripa øverst: tre stasjoner. Den aktive er farget.
  const ST = [['1. besøk i Gausspunktene', 'stivhet'], ['i nodene', 'K · u = F'], ['2. besøk i Gausspunktene', 'tøyning og spenning']];
  function stripe(g, aktiv, a){ alfa(g, a == null ? 1 : a, ()=>{ const w = 236, gap = 14, x0 = (800 - 3*w - 2*gap)/2; ST.forEach((s, i)=>{ const x = x0 + i*(w + gap), paa = i === aktiv, c = i === 1 ? C.bl : C.last;
      rekt(g, x, 12, w, 46, paa ? c : i < aktiv ? C.lys : '#fff', paa ? c : C.gra, 1.5); txt(g, s[0], x + w/2, 27, 13, paa ? '#fff' : C.st, 'center', 500); txt(g, s[1], x + w/2, 45, 15.5, paa ? '#fff' : C.sv, 'center', 700); if(i < 2) pil(g, x + w + 1, 35, x + w + gap - 1, 35, C.gra, 2); }); }); }

  // Tidene under er satt etter lydsporet (start på hver setning).
  const T = {s0:0, punkt:0.3, stikk:4.2, to:8.4,
    s1:10.5, ingen:13.2, hvert:16.2, biter:21.2, K:23.8,
    s2:26.5, svar:29.6, deles:32.6,
    s3:37.5, tilbake:39.8, toy:42.3, spen:45.6,
    s4:48.5, f1:50.2, f2:52.2, f3:54.0, husk:56.2, eier1:57.6, eier2:59.6,
    s5:61.5, skall:67.0, d:73};

  const sc = [
    (g, t)=>{ const x = 300, y = 110, s = 200, q = firk(x, y, s, 0); alfa(g, 1 - 0.0, ()=>{ elem(g, q);
        alfa(g, inn(t, T.punkt), ()=>{ GP.forEach(p=>{ const k = inne(q, p[0], p[1]); kryss(g, k[0], k[1], 14, C.last); }); txt(g, 'Gausspunkter: regnepunktene inne i elementet', 400, 350, 19, C.last); });
        alfa(g, inn(t, T.stikk), ()=>{ GP.forEach(p=>{ const k = inne(q, p[0], p[1]); sirkel(g, k[0], k[1], 44, 'rgba(209,68,47,0.10)', C.last, 1.5, [5, 5]); }); txt(g, 'stikkprøver: hvert punkt står for området rundt seg', 400, 380, 17, C.st, 'center', 500); });
        txt(g, 'node', x - 44, y - 6, 15, C.st, 'center', 500); });
      stripe(g, -1, inn(t, T.to)); alfa(g, inn(t, T.to), ()=>merke(g, 'de brukes to ganger', 400, 422, C.sv, 20)); illustr(g); },
    (g, t)=>{ stripe(g, 0); const x = 90, y = 130, s = 180, q = firk(x, y, s, 0); elem(g, q); txt(g, 'før løsningen', x + s/2, 100, 18, C.sv);
      alfa(g, inn(t, T.ingen), ()=>txt(g, 'ingen forskyvning ennå', x + s/2, y + s + 34, 17, C.st, 'center', 500));
      GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]), a = inn(t, T.hvert + i*0.7); kryss(g, k[0], k[1], 13, C.last); alfa(g, a, ()=>{ sirkel(g, k[0], k[1], 26, 'rgba(209,68,47,0.14)'); zig(g, k[0] - 22, k[0] + 22, k[1] + 22, C.or, 6); }); });
      alfa(g, inn(t, T.hvert), ()=>txt(g, 'hvor stivt er det her?', x + s/2, y + s + 62, 18, C.or));
      alfa(g, inn(t, T.biter), ()=>{ GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]); pil(g, k[0] + 30, k[1], 396, 190 + (i === 0 || i === 1 ? -8 : 8), C.or, 2); }); rekt(g, 400, 150, 130, 80, '#fff', C.or, 3); txt(g, 'k', 465, 182, 34, C.or, 'center', 700); txt(g, 'elementets stivhet', 465, 214, 13.5, C.st, 'center', 500); });
      alfa(g, inn(t, T.K), ()=>{ [0, 1, 2].forEach(i=>{ rekt(g, 400 + i*46, 262 , 38, 30, '#fff', C.or, 2); txt(g, 'k', 419 + i*46, 277, 17, C.or); }); txt(g, 'alle elementene', 465, 312, 14, C.st, 'center', 500); pil(g, 545, 230, 616, 230, C.gra, 4); rekt(g, 624, 170, 120, 120, C.bl, C.bl, 2); txt(g, 'K', 684, 230, 64, '#fff', 'center', 700); txt(g, 'hele modellen', 684, 312, 14, C.st, 'center', 500); }); illustr(g); },
    (g, t)=>{ stripe(g, 1); const u0 = ph(t, T.svar - 0.4, T.svar + 1.6), u = u0*u0*(3 - 2*u0), X = 190, Y = 150, S = 130, P = (i, j)=>{ const s = i/3; return [X + i*S - u*(j - 0.5)*2*S*0.16*(2*s - s*s), Y + j*S + u*44*(1.5*s*s - 0.5*s*s*s)]; };
      fast(g, X, Y - 20, Y + S + 20); for(let i = 0; i < 3; i++) sti(g, [P(i, 0), P(i + 1, 0), P(i + 1, 1), P(i, 1), P(i, 0)], C.st, 2.5, null, C.lys);
      for(let i = 0; i <= 3; i++) for(let j = 0; j <= 1; j++){ const p = P(i, j), p0 = [X + i*S, Y + j*S]; if(u > 0.5 && i) pil(g, p0[0], p0[1], p[0], p[1], C.bl, 3); sirkel(g, p[0], p[1], 9, C.bl); }
      { const p = P(3, 0); pil(g, p[0], p[1] - 64, p[0], p[1] - 14, C.last, 5); txt(g, 'F', p[0] + 18, p[1] - 44, 20, C.last); }
      txt(g, 'K · u = F', 400, 96, 30, C.bl, 'center', 700);
      alfa(g, inn(t, T.svar), ()=>txt(g, 'svaret er forskyvningen u, og den hører til i nodene', 400, 372, 19, C.bl));
      alfa(g, inn(t, T.deles), ()=>{ const p = P(1, 0), q = P(2, 1); sirkel(g, p[0], p[1], 20, null, C.or, 3, [6, 5]); sirkel(g, q[0], q[1], 20, null, C.or, 3, [6, 5]); merke(g, 'nodene deles med naboene: det holder modellen sammen', 400, 414, C.or, 17); }); illustr(g); },
    (g, t)=>{ stripe(g, 2); const x = 110, y = 120, s = 180, q = firk(x, y, s, 1), q0 = firk(x, y, s, 0); txt(g, 'etter løsningen', x + s/2 + 10, 96, 18, C.sv);
      sti(g, q0.concat([q0[0]]), C.gra, 1.5, [6, 5]); elem(g, q, {nc:C.bl, nr:8}); q.forEach((p, i)=>{ if(Math.hypot(p[0] - q0[i][0], p[1] - q0[i][1]) > 9) pil(g, q0[i][0], q0[i][1], p[0], p[1], C.bl, 3); });
      const v = [0.75, 1, 0.3, 0.2], aT = ph(t, T.toy, T.toy + 1.4), aS = inn(t, T.spen);
      GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]); if(aT > 0.02 && aS < 0.5) pil(g, mix(q[i][0], k[0], 0.22), mix(q[i][1], k[1], 0.22), mix(q[i][0], k[0], 0.22 + 0.6*aT), mix(q[i][1], k[1], 0.22 + 0.6*aT), C.bl, 2.5); if(aS > 0.02) alfa(g, aS, ()=>sirkel(g, k[0], k[1], 14, farge(v[i]), C.sv, 1.5)); if(aS < 0.98) alfa(g, 1 - aS, ()=>kryss(g, k[0], k[1], 13, C.last)); });
      alfa(g, inn(t, T.tilbake), ()=>txt(g, 'tilbake til de samme punktene', x + s/2 + 10, y + s + 78, 17, C.st, 'center', 500));
      alfa(g, inn(t, T.toy), ()=>{ rekt(g, 420, 130, 320, 78, '#fff', C.or, 2.5); txt(g, 'tøyning', 440, 156, 20, C.or, 'left', 700); txt(g, 'fra nodeforskyvningene', 440, 186, 16, C.st, 'left', 500); txt(g, 'ε = B · u', 660, 168, 21, C.or); });
      alfa(g, inn(t, T.spen), ()=>{ pil(g, 580, 212, 580, 240, C.gra, 3); rekt(g, 420, 246, 320, 78, '#fff', C.last, 2.5); txt(g, 'spenning', 440, 272, 20, C.last, 'left', 700); txt(g, 'fra tøyningen', 440, 302, 16, C.st, 'left', 500); txt(g, 'σ = E · ε', 660, 284, 21, C.last); }); illustr(g); },
    (g, t)=>{ const a = ph(t, T.husk - 0.3, T.husk + 0.3); alfa(g, 1 - a, ()=>{ txt(g, 'tenk på en fjær', 400, 60, 22, C.sv);
        [[T.f1, '1  stivheten', 'k', C.or, 0], [T.f2, '2  forlengelsen', 'u = F / k', C.bl, 1], [T.f3, '3  kraften i fjæren', 'k · u', C.last, 1]].forEach((r, i)=>alfa(g, inn(t, r[0]), ()=>{ const y = 140 + i*96, e = r[4]*70*ph(t, r[0], r[0] + 1); fast(g, 110, y - 28, y + 28); zig(g, 110, 250 + e, y, i === 2 ? C.last : C.st, 13); rekt(g, 250 + e, y - 20, 40, 40, '#cfd8e1', C.st, 2.5); if(r[4]) pil(g, 294 + e, y, 344 + e, y, C.last, 4);
          txt(g, r[1], 450, y, 21, C.sv, 'left'); txt(g, r[2], 690, y, 22, r[3]); })); });
      alfa(g, a, ()=>{ stripe(g, -1); txt(g, 'husk det slik', 400, 110, 20, C.st, 'center', 500);
        alfa(g, inn(t, T.eier1), ()=>{ sirkel(g, 150, 200, 14, C.bl); merke(g, 'nodene eier forskyvningen', 420, 200, C.bl, 23); });
        alfa(g, inn(t, T.eier2), ()=>{ kryss(g, 150, 290, 22, C.last); merke(g, 'Gausspunktene eier tøyning og spenning', 440, 290, C.last, 23); }); }); illustr(g); },
    (g, t)=>{ tag(g, 'I tillegg', C.st); const x = 80, y = 130, s = 170, q = firk(x, y, s, 0); txt(g, 'ikke-lineært', x + s/2, 96, 19, C.sv); elem(g, q); const v = [0.5, 1, 0.3, 0.2];
      GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]); sirkel(g, k[0], k[1], 14, farge(v[i]), C.sv, 1.5); if(i === 1){ const pu = 0.5 + 0.5*Math.sin(t*5); sirkel(g, k[0], k[1], 20 + 4*pu, null, C.last, 3); } });
      txt(g, 'flyter materialet her?', x + s/2, y + s + 34, 18, C.last); txt(g, 'sjekkes i hvert Gausspunkt', x + s/2, y + s + 62, 16, C.st, 'center', 500);
      alfa(g, inn(t, T.skall), ()=>{ linje(g, 400, 90, 400, 400, C.gra, 1.5, [6, 6]); txt(g, 'skall: punkter gjennom tykkelsen', 600, 96, 19, C.sv); const sx = 470, sy = 150, w = 220, h = 110; rekt(g, sx, sy, w, h, C.lys, C.st, 2.5); linje(g, sx - 14, sy + h/2, sx + w + 12, sy + h/2, C.bl, 2, [8, 5]);
        [['topp', 0.1, 1], ['midt', 0.5, 0.5], ['bunn', 0.9, 0.05]].forEach(r=>{ const yy = sy + h*r[1]; sirkel(g, sx + w/2, yy, 11, farge(r[2]), C.sv, 1.5); txt(g, r[0], sx + w + 22, yy, 17, C.sv, 'left'); });
        linje(g, sx - 30, sy, sx - 30, sy + h, C.st, 2); linje(g, sx - 38, sy, sx - 22, sy, C.st, 2); linje(g, sx - 38, sy + h, sx - 22, sy + h, C.st, 2); txt(g, 't', sx - 46, sy + h/2, 18, C.st);
        txt(g, 'gir spenning i topp, midt og bunn', 600, sy + h + 44, 17, C.st, 'center', 500); }); illustr(g); },
  ];
  const TS = [T.s0, T.s1, T.s2, T.s3, T.s4, T.s5];
  VD.leggTil({id:'d-gauss2', forelder:'kontroll', deler:[], tittel:'Hva skjer i Gausspunktene? To besøk', steg:'Dybde', d:T.d, plakat:T.eier2 + 1.2, scener:sc, seg:[
    ['Regnepunktene i elementet', 'Gausspunktene er regnepunktene inne i elementet. Programmet kan ikke sjekke hvert eneste punkt, så det tar stikkprøver i noen få. De brukes to ganger.'],
    ['Første besøk: stivheten', 'Første gang er før løsningen. Da finnes det ingen forskyvning ennå. I hvert Gausspunkt regner programmet ut hvor stivt elementet er akkurat der. Bitene legges sammen til elementets stivhet, og alle elementene settes sammen til K.'],
    ['I mellom: forskyvningen i nodene', 'Så løses K ganger u er lik F. Svaret er forskyvningene, og de hører til i nodene. Nodene deles med naboelementene, og det er det som holder modellen sammen.'],
    ['Andre besøk: tøyning og spenning', 'Andre gang er etter løsningen. Programmet går tilbake til Gausspunktene. Der regner det ut tøyningen fra nodeforskyvningene, og så spenningen fra tøyningen.'],
    ['Huskeregel: fjæren', 'Tenk på en fjær. Først må du kjenne stivheten. Så finner du forlengelsen. Til slutt kraften i fjæren. Husk det slik: nodene eier forskyvningen. Gausspunktene eier tøyningen og spenningen.'],
    ['Flyting og skall', 'I ikke-lineære analyser er det også i Gausspunktene programmet sjekker om materialet flyter. Og i skall ligger det punkter gjennom tykkelsen, som gir topp, midt og bunn.']].map((s, i)=>S1(TS[i], s[0], s[1])),
    oppg:'Forklar hva som skjer i Gausspunktene, i riktig rekkefølge. Hvor finnes forskyvningen?',
    stikk:['Gausspunktene er integrasjonspunktene (regnepunktene) inne i elementet. De besøkes to ganger', '1. besøk, før løsningen: elementstivheten k integreres, k = Σ w · Bᵀ·D·B · det J. Ingen forskyvning finnes ennå', 'Alle k settes sammen til K, og K · u = F løses. Forskyvningene u er svaret, og de hører til i nodene', 'Nodene deles med naboelementene, og det holder modellen sammen. Gausspunktene deles ikke med noen', '2. besøk, etter løsningen: tøyning ε = B · u og spenning σ = D · ε (E · ε i én retning)', 'Huskeregel: fjæren. Stivhet først, så forlengelse, til slutt kraft. Nodene eier forskyvningen, Gausspunktene eier tøyning og spenning', 'Ikke-lineært: flyting sjekkes og huskes i hvert Gausspunkt. Skall: punkter gjennom tykkelsen gir topp, midt og bunn']});
  { const L = VD.liste, i = L.findIndex(v=>v.id === 'd-gauss2'), j = L.findIndex(v=>v.id === 'd-gauss'); if(i >= 0 && j >= 0 && i > j) L.splice(j, 0, L.splice(i, 1)[0]); }
})();
