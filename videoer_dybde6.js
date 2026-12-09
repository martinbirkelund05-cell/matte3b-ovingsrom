// Dybdevideoer, del 6 (09.12): hele kjeden fra ytre kraft til fargeplott, i seks steg, og det store bildet i faget.
// Tidene er sekunder i lydsporet lyd/d-kjede.mp3. Skissene er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.T) return;
  const {C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, fast, kryss, merke, S1} = VD.T;
  const farge = v=>`hsl(${mix(215, 8, Math.max(0, Math.min(1, v)))},70%,52%)`;
  const node = (g, x, y, r, c)=>sirkel(g, x, y, r || 6, c || C.sv);
  const zig = (g, x1, x2, y, c)=>{ const n = 6, pts = [[x1, y]]; for(let i = 0; i < n; i++) pts.push([x1 + (x2 - x1)*(i + 0.5)/n, y + (i%2 ? 8 : -8)]); pts.push([x2, y]); sti(g, pts, c, 2.5); };

  // Stripa øverst: de seks stegene. Det aktive er blått, de ferdige er lyse.
  const STEG = ['1  last til noder', '2  K·u = F', '3  tøyning', '4  spenning', '5  ut til nodene', '6  fargeplott'];
  function kjede(g, aktiv, antall){ const w = 120, gap = 6, x0 = (800 - 6*w - 5*gap)/2;
    STEG.forEach((s, i)=>{ if(i >= (antall == null ? 6 : antall)) return; const x = x0 + i*(w + gap), paa = i === aktiv, ferdig = i < aktiv;
      rekt(g, x, 14, w, 30, paa ? C.bl : ferdig ? C.lys : '#fff', paa ? C.bl : C.gra, 1.5); txt(g, s, x + w/2, 30, 13.5, paa ? '#fff' : ferdig ? C.sv : C.st, 'center', paa ? 700 : 500); }); }

  // Plata: 4 x 2 elementer, fast i veggen til venstre. u = 0 er før last, u = 1 er ferdig nedbøyd.
  const X0 = 210, Y0 = 130, S = 90, NX = 4, NY = 2, D = 46;
  const P = (i, j, u)=>{ const s = i/NX; return [X0 + i*S - u*(j - 1)*S*D*(3*s - 1.5*s*s)/(NX*S), Y0 + j*S + u*D*(1.5*s*s - 0.5*s*s*s)]; };
  function vegg(g){ rekt(g, X0 - 50, Y0 - 30, 50, NY*S + 60, '#d9dee4', C.st, 2); for(let k = 0; k < 5; k++) linje(g, X0 - 50, Y0 - 10 + k*50, X0, Y0 - 10 + k*50, C.gra, 1.5); }
  function plate(g, u, o){ o = o || {};
    if(o.plott){ const m = 4; for(let i = 0; i < NX*m; i++) for(let j = 0; j < NY*m; j++){ const q = (a, b)=>{ const fi = a/m, fj = b/m, i0 = Math.min(NX - 1, Math.floor(fi)), j0 = Math.min(NY - 1, Math.floor(fj)), s = fi - i0, r = fj - j0, A = P(i0, j0, u), B = P(i0 + 1, j0, u), Cc = P(i0 + 1, j0 + 1, u), Dd = P(i0, j0 + 1, u);
          return [mix(mix(A[0], B[0], s), mix(Dd[0], Cc[0], s), r), mix(mix(A[1], B[1], s), mix(Dd[1], Cc[1], s), r)]; };
        const v = (1 - (i + 0.5)/(NX*m))*Math.abs(2*(j + 0.5)/(NY*m) - 1)*1.15, c = farge(v); sti(g, [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), q(i, j)], c, 1, null, c); } }
    for(let i = 0; i < NX; i++) for(let j = 0; j < NY; j++) sti(g, [P(i, j, u), P(i + 1, j, u), P(i + 1, j + 1, u), P(i, j + 1, u), P(i, j, u)], o.plott ? 'rgba(40,50,60,0.45)' : C.st, o.plott ? 1.2 : 2, null, o.plott ? null : C.lys);
    if(o.noder !== false) for(let i = 0; i <= NX; i++) for(let j = 0; j <= NY; j++){ const p = P(i, j, u); node(g, p[0], p[1], 5, o.plott ? C.sv : C.sv); } }

  // Ett element i nærbilde: øverste rad inne ved veggen. Overkanten strekkes mest.
  function elem(g, x, y, s, u){ return [[x + 4*u, y + 14*u], [x + s + 34*u, y + 44*u], [x + s + 4*u, y + s + 50*u], [x - 2*u, y + s + 14*u]]; }
  const GP = [[0.211, 0.211], [0.789, 0.211], [0.789, 0.789], [0.211, 0.789]];
  const inne = (q, a, b)=>[mix(mix(q[0][0], q[1][0], a), mix(q[3][0], q[2][0], a), b), mix(mix(q[0][1], q[1][1], a), mix(q[3][1], q[2][1], a), b)];
  const GV = [0.78, 1, 0.3, 0.22], NV = [0.95, 1.1, 0.1, 0.05];
  function panel(g, x, y, s, tittel, c){ txt(g, tittel, x + s/2 + 10, y - 18, 18, c, 'center', 700); }

  const kjedeSc = [
    (g, t)=>{ const a = ph(t, 4.4, 5), sk = 1 - 0.0*a;
      alfa(g, 1 - a, ()=>{ txt(g, 'fra kraft …', 400, 78, 22, C.last); vegg(g); plate(g, 0.6*ph(t, 0.6, 2.2)); const p = P(NX, 0, 0.6*ph(t, 0.6, 2.2)); pil(g, p[0], p[1] - 78, p[0], p[1] - 10, C.last, 5); txt(g, 'F', p[0] + 20, p[1] - 50, 24, C.last);
        alfa(g, inn(t, 2.4), ()=>txt(g, '… til fargeplott?', 400, 390, 22, C.sv)); });
      alfa(g, a, ()=>{ const n = Math.floor(ph(t, 5.2, 7)*6.99); kjede(g, -1, Math.max(1, n)); vegg(g); plate(g, 0.6, {plott:true, noder:false}); txt(g, 'hele kjeden i seks steg', 400, 390, 22, C.sv); }); },
    (g, t)=>{ kjede(g, 0); vegg(g); plate(g, 0); const a = ph(t, 10.2, 11.2);
      alfa(g, inn(t, 8.6)*(1 - a), ()=>{ for(let k = 0; k <= 16; k++){ const x = X0 + 2*S + k*(2*S/16); pil(g, x, Y0 - 52, x, Y0 - 8, C.last, 2); } linje(g, X0 + 2*S, Y0 - 52, X0 + 4*S, Y0 - 52, C.last, 2); txt(g, 'lasten du setter på', 640, Y0 - 70, 18, C.last); });
      alfa(g, a, ()=>{ [[2, 0.5], [3, 1], [4, 0.5]].forEach(q=>{ const x = X0 + q[0]*S; pil(g, x, Y0 - 22 - 46*q[1], x, Y0 - 9, C.last, 5); }); txt(g, 'fordelt til nodene', 640, Y0 - 70, 18, C.last); });
      alfa(g, inn(t, 12), ()=>{ merke(g, 'programmet kjenner bare krefter i noder:  F', 400, 392, C.sv, 20); }); },
    (g, t)=>{ kjede(g, 1); vegg(g); const u = ph(t, 23, 25.6), uu = u*u*(3 - 2*u); plate(g, uu);
      alfa(g, vis(t, 15.75, 22.4), ()=>{ for(let i = 0; i < NX; i++) for(let j = 0; j < NY; j++) zig(g, X0 + i*S + 16, X0 + (i + 1)*S - 16, Y0 + j*S + S/2, [C.bl, C.or, C.gr, C.bl][(i + j)%4]); });
      alfa(g, vis(t, 15.75, 18.6), ()=>txt(g, 'hvert element stritter imot som en fjær', 400, 392, 20, C.sv));
      alfa(g, vis(t, 18.73, 22), ()=>txt(g, 'alle fjærene til sammen = stivheten  K', 400, 392, 20, C.bl));
      { const p = P(NX, 0, uu); pil(g, p[0], p[1] - 62, p[0], p[1] - 10, C.last, 5); txt(g, 'F', p[0] + 18, p[1] - 40, 20, C.last); }
      alfa(g, inn(t, 22.02), ()=>txt(g, 'K · u = F', 400, 88, 34, C.bl, 'center', 700));
      alfa(g, inn(t, 23), ()=>{ linje(g, X0, Y0, X0 + NX*S, Y0, C.gra, 1.5, [6, 5]); for(let i = 1; i <= NX; i++){ const a0 = P(i, NY, 0), a1 = P(i, NY, uu); if(a1[1] - a0[1] > 6) pil(g, a0[0], a0[1] + 14, a0[0], a0[1] + 14 + (a1[1] - a0[1])*1.0 + 8, C.bl, 3); } });
      alfa(g, inn(t, 24.4), ()=>txt(g, 'u: hvor langt hver node flytter seg', 400, 400, 20, C.bl)); },
    (g, t)=>{ kjede(g, 2); const x = 300, y = 110, s = 170, u = ph(t, 28.3, 30.2), q = elem(g, x, y, s, u);
      sti(g, [[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]], C.gra, 1.5, [6, 5]); sti(g, q.concat([q[0]]), C.st, 3, null, 'rgba(227,233,239,0.85)');
      [[x, y], [x + s, y], [x + s, y + s], [x, y + s]].forEach((p, i)=>{ if(Math.hypot(q[i][0] - p[0], q[i][1] - p[1]) > 8) pil(g, p[0], p[1], q[i][0], q[i][1], C.bl, 3); node(g, q[i][0], q[i][1], 7); });
      txt(g, 'ett element', 150, 150, 18, C.st, 'center', 500);
      alfa(g, vis(t, 28.3, 31), ()=>txt(g, 'nodene flytter seg ulikt', 400, 404, 20, C.bl));
      alfa(g, inn(t, 31.11), ()=>{ linje(g, q[0][0], q[0][1] - 14, q[1][0], q[1][1] - 14, C.or, 3); txt(g, 'strekkes mest her', (q[0][0] + q[1][0])/2 + 10, y - 14, 17, C.or); txt(g, 'lite her', x + s/2, y + s + 62, 17, C.st, 'center', 500); });
      alfa(g, vis(t, 31.11, 33.7), ()=>txt(g, 'elementet strekkes eller klemmes', 400, 404, 20, C.or));
      alfa(g, inn(t, 33.85), ()=>txt(g, 'tøyning  ε', 660, 190, 26, C.or, 'center', 700));
      alfa(g, inn(t, 35.3), ()=>{ GP.forEach(p=>{ const k = inne(q, p[0], p[1]); kryss(g, k[0], k[1], 13, C.last); }); txt(g, 'regnes i', 660, 232, 17, C.st, 'center', 500); txt(g, 'Gausspunktene', 660, 256, 19, C.last); }); },
    (g, t)=>{ const st = t < 43.15 ? 3 : t < 46.71 ? 4 : 5; kjede(g, st); const s = 150, y = 130, xs = [70, 325, 580];
      // 4: spenning i Gausspunktene
      { const q = elem(g, xs[0], y, s, 1); panel(g, xs[0], y, s, 'σ = E · ε', C.last); sti(g, q.concat([q[0]]), C.st, 2.5, null, C.lys); q.forEach(p=>node(g, p[0], p[1], 6));
        alfa(g, inn(t, 38.55), ()=>GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]); sirkel(g, k[0], k[1], 13, farge(GV[i]), C.sv, 1.5); }));
        alfa(g, inn(t, 40.6), ()=>txt(g, 'spenning i Gausspunktene', xs[0] + s/2 + 10, y + s + 80, 16, C.st, 'center', 500)); }
      // 5: forlenges ut til nodene
      alfa(g, inn(t, 43.3), ()=>{ pil(g, xs[0] + s + 50, y + s/2 + 30, xs[1] - 22, y + s/2 + 30, C.gra, 3); const q = elem(g, xs[1], y, s, 1), a = ph(t, 43.87, 45.6); panel(g, xs[1], y, s, 'ut til nodene', C.bl); sti(g, q.concat([q[0]]), C.st, 2.5, null, C.lys);
        GP.forEach((p, i)=>{ const k = inne(q, p[0], p[1]); sirkel(g, k[0], k[1], 9, farge(GV[i]), C.sv, 1); if(a > 0.05) pil(g, k[0], k[1], mix(k[0], q[i][0], 0.82*a), mix(k[1], q[i][1], 0.82*a), C.bl, 2.5); });
        q.forEach((p, i)=>{ if(a > 0.9) sirkel(g, p[0], p[1], 11, farge(NV[i]), C.sv, 1.5); else node(g, p[0], p[1], 6); });
        alfa(g, inn(t, 45), ()=>txt(g, 'en verdi i hver node', xs[1] + s/2 + 10, y + s + 80, 16, C.st, 'center', 500)); });
      // 6: fargene
      alfa(g, inn(t, 46.9), ()=>{ pil(g, xs[1] + s + 50, y + s/2 + 30, xs[2] - 22, y + s/2 + 30, C.gra, 3); const q = elem(g, xs[2], y, s, 1), a = ph(t, 47.52, 49.2); panel(g, xs[2], y, s, 'fargeplott', C.sv);
        const m = 10; alfa(g, a, ()=>{ for(let i = 0; i < m; i++) for(let j = 0; j < m; j++){ const fa = (i + 0.5)/m, fb = (j + 0.5)/m, v = mix(mix(NV[0], NV[1], fa), mix(NV[3], NV[2], fa), fb), c = farge(v); sti(g, [inne(q, i/m, j/m), inne(q, (i + 1)/m, j/m), inne(q, (i + 1)/m, (j + 1)/m), inne(q, i/m, (j + 1)/m)], c, 1, null, c); } });
        sti(g, q.concat([q[0]]), C.st, 2.5); q.forEach((p, i)=>sirkel(g, p[0], p[1], 8, farge(NV[i]), C.sv, 1.5));
        alfa(g, inn(t, 48.4), ()=>txt(g, 'fargene fylles mellom nodene', xs[2] + s/2 + 10, y + s + 80, 16, C.st, 'center', 500)); }); },
    (g, t)=>{ txt(g, 'Det store bildet', 400, 44, 26, C.sv, 'center', 700);
      const valg = [['geometri', 52.95, 'en forenkling som ikke stemmer', 61.53], ['opplagre', 54.5, 'et opplager som holder for mye', 63.3], ['laster', 55.1, null, 0], ['mesh', 55.8, 'et mesh som er for grovt', 65.43]];
      alfa(g, inn(t, 52.89), ()=>txt(g, 'Du bestemmer', 150, 96, 21, C.bl));
      valg.forEach((v, i)=>{ const y = 132 + i*52; alfa(g, inn(t, v[1]), ()=>{ const feil = v[2] && t >= v[3]; rekt(g, 70, y - 20, 160, 40, feil ? 'rgba(209,68,47,0.12)' : C.lys, feil ? C.last : C.bl, 2); txt(g, v[0], 150, y, 19, feil ? C.last : C.sv); });
        if(v[2]) alfa(g, inn(t, v[3]), ()=>{ txt(g, '⚠  ' + v[2], 250, y, 17, C.last, 'left', 600); }); });
      alfa(g, inn(t, 57)*(1 - ph(t, 60.9, 61.5)), ()=>{ pil(g, 245, 210, 330, 210, C.gra, 4); rekt(g, 345, 120, 400, 180, '#fff', C.gra, 2); txt(g, 'Resten er regning', 545, 152, 21, C.sv);
        ['K · u = F', 'tøyning i Gausspunktene', 'spenning = E · tøyning', 'ut til nodene, og farger'].forEach((s, i)=>txt(g, s, 545, 190 + i*28, 17, C.st, 'center', 500)); });
      alfa(g, vis(t, 58.81, 67.5), ()=>txt(g, 'Feilene kommer fra valgene dine', 400, 356, 21, C.last));
      alfa(g, inn(t, 67.72), ()=>merke(g, 'Gjør valgene godt, og kontroller svaret', 400, 392, C.sv, 22)); },
  ];
  const TK = [0, 7.5, 14.8, 27.1, 37.5, 50.5];
  VD.leggTil({id:'d-kjede', forelder:'ideal', deler:[], tittel:'Hele kjeden: fra ytre kraft til fargeplott', steg:'Rød tråd', d:72.78, plakat:49.6, scener:kjedeSc, seg:[
    ['Spørsmålet', 'Hva skjer egentlig fra du setter på en kraft, til du ser et fargeplott? Her er hele kjeden, i seks steg.'],
    ['1: Lasten til nodene', 'Én. Kraften settes på modellen og fordeles til nodene. Programmet kjenner bare krefter i noder.'],
    ['2: K · u = F', 'To. Hvert element stritter imot som en fjær. Alle fjærene til sammen er stivheten, K. Likningen K ganger u er lik F gir hvor langt hver node flytter seg.'],
    ['3: Tøyning', 'Tre. Nodene i et element flytter seg ulikt. Da strekkes eller klemmes elementet. Det er tøyningen, og den regnes i Gausspunktene.'],
    ['4 til 6: Spenning, noder, farger', 'Fire. Tøyningen ganges med E-modulen, og du har spenningen i Gausspunktene. Fem. Spenningen forlenges ut til nodene. Seks. Nodene fargelegges, og du får plottet.'],
    ['Det store bildet', 'Det store bildet er dette. Du bestemmer geometri, opplagre, laster og mesh. Resten er regning. Feilene kommer derfor fra valgene dine: en forenkling som ikke stemmer, et opplager som holder for mye, eller et mesh som er for grovt. Hele faget handler om å gjøre de valgene godt, og kontrollere svaret.']].map((s, i)=>S1(TK[i], s[0], s[1])),
    oppg:'Forklar uten notater hele veien fra en ytre kraft til et fargeplott, i seks steg. Si til slutt hvor feilene kan komme inn.',
    stikk:['1: Lasten fordeles til nodene. Programmet kjenner bare nodekrefter, F', '2: Hvert element har en stivhet. Samlet gir de K. K · u = F løses og gir forskyvningene u i nodene', '3: Nodene i et element flytter seg ulikt. Forskjellen gir tøyningen, som regnes i Gausspunktene', '4: Spenning = E · tøyning (Hookes lov), i Gausspunktene', '5: Spenningen ekstrapoleres fra Gausspunktene ut til nodene', '6: Nodeverdiene fargelegges (unaverage, average eller mean), og det er plottet du ser', 'Du velger geometri, opplagre, laster og mesh. Resten er regning, så feilene kommer fra valgene: feil forenkling, for stivt opplager, for grovt mesh', 'Derfor: gjør valgene bevisst, og kontroller svaret (likevekt, håndregning, konvergens)']});
  { const L = VD.liste, i = L.findIndex(v=>v.id === 'd-kjede'), j = L.findIndex(v=>v.id === 'd-grunn'); if(i >= 0 && j >= 0 && i !== j + 1){ const v = L.splice(i, 1)[0]; L.splice(L.findIndex(x=>x.id === 'd-grunn') + 1, 0, v); } }
})();
