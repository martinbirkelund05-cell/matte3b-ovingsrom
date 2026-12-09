// Dybdevideoer, del 7 (09.12): Roark, oppslagsboka med ferdige formler, brukt som kontroll av modellen.
// Tidene er sekunder i lydsporet lyd/d-roark.mp3. Skissene er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, boks, rulle, hake, merke, bjelke, illustr, S1} = VD.T;
  const {tag} = VD.D;
  const PI = Math.PI;
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  // Små ikoner for tilfellene i boka. Alle tegnes i en rute på ca. 110 x 70 rundt (x, y).
  const ikon = {
    bjelke:(g, x, y)=>{ linje(g, x - 50, y, x + 50, y, C.st, 7); boks(g, x - 46, y + 4); rulle(g, x + 46, y + 4); pil(g, x, y - 36, x, y - 6, C.last, 3); },
    utkrager:(g, x, y)=>{ linje(g, x - 50, y - 26, x - 50, y + 26, C.sv, 4); linje(g, x - 50, y, x + 50, y, C.st, 7); pil(g, x + 46, y - 36, x + 46, y - 6, C.last, 3); },
    plate:(g, x, y)=>{ sti(g, [[x - 50, y + 16], [x - 20, y - 16], [x + 50, y - 16], [x + 20, y + 16], [x - 50, y + 16]], C.st, 2.5, null, C.lys); for(let i = -1; i <= 1; i++) pil(g, x + i*24, y - 40, x + i*24, y - 8, C.last, 2.5); },
    skall:(g, x, y)=>{ const pts = []; for(let i = 0; i <= 20; i++){ const a = PI*i/20; pts.push([x - 46*Math.cos(a), y + 18 - 40*Math.sin(a)]); } sti(g, pts, C.st, 5); linje(g, x - 46, y + 18, x + 46, y + 18, C.gra, 1.5, [5, 4]); },
    hull:(g, x, y)=>{ rekt(g, x - 50, y - 22, 100, 44, C.lys, C.st, 2.5); sirkel(g, x, y, 10, C.hv, C.st, 2.5); pil(g, x - 54, y, x - 76, y, C.last, 3); pil(g, x + 54, y, x + 76, y, C.last, 3); },
  };
  const R2 = 19.04;
  const roark = [
    (g, t)=>{ tag(g, 'Antar'); const bx = 130, by = 120;
      sti(g, [[bx, by], [bx + 170, by], [bx + 170, by + 220], [bx, by + 220], [bx, by]], C.sv, 3, null, '#24507a'); rekt(g, bx + 170, by + 6, 18, 208, '#f4f1e8', C.st, 2); for(let i = 1; i < 9; i++) linje(g, bx + 172, by + 6 + i*23, bx + 186, by + 6 + i*23, C.gra, 1);
      txt(g, 'ROARK', bx + 85, by + 70, 30, '#fff', 'center', 700); txt(g, 'formler for', bx + 85, by + 120, 17, '#dfe8f2', 'center', 500); txt(g, 'spenning og', bx + 85, by + 144, 17, '#dfe8f2', 'center', 500); txt(g, 'deformasjon', bx + 85, by + 168, 17, '#dfe8f2', 'center', 500);
      alfa(g, inn(t, 0.8), ()=>txt(g, 'en oppslagsbok med ferdige formler', 215, 380, 19, C.sv));
      alfa(g, inn(t, 4.88), ()=>txt(g, 'enkle tilfeller', 580, 90, 20, C.bl));
      [['bjelke', 6.8, 490, 170, 'bjelker'], ['plate', 7.68, 680, 170, 'plater'], ['skall', 8.48, 490, 310, 'skall'], ['hull', 9.2, 680, 310, 'hull']].forEach(q=>alfa(g, inn(t, q[1]), ()=>{ ikon[q[0]](g, q[2], q[3]); txt(g, q[4], q[2], q[3] + 56, 17, C.st, 'center', 500); })); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); txt(g, 'ditt tilfelle', 170, 90, 19, C.sv); rekt(g, 60, 120, 220, 150, '#fff', C.gra, 2); linje(g, 90, 200, 250, 200, '#b08a5a', 12); boks(g, 96, 206); rulle(g, 244, 206); rekt(g, 152, 160, 36, 34, '#7a4b2a', C.sv, 2); txt(g, 'en planke med en kasse', 170, 292, 15, C.st, 'center', 500);
      txt(g, 'tilfellene i boka', 590, 90, 19, C.sv); const rader = [['utkrager', 150], ['bjelke', 240], ['plate', 330]], valgt = t >= 10.9;
      rader.forEach((r, i)=>{ rekt(g, 440, r[1] - 40, 300, 80, valgt && i === 1 ? 'rgba(46,139,87,0.14)' : '#fff', valgt && i === 1 ? C.gr : C.gra, valgt && i === 1 ? 3.5 : 1.5); ikon[r[0]](g, 520, r[1] + 6); txt(g, 'σ = …', 670, r[1], 20, C.st); });
      alfa(g, inn(t, 10.9), ()=>pil(g, 290, 200, 432, 236, C.gr, 4));
      [['form', 12.88, 60], ['opplager', 13.48, 138], ['last', 14.32, 252]].forEach(q=>alfa(g, inn(t, q[1]), ()=>{ hake(g, q[2], 340, 18); txt(g, q[0], q[2] + 16, 340, 17, C.sv, 'left', 500); }));
      alfa(g, inn(t, 15.2), ()=>txt(g, 'sett inn målene dine', 170, 384, 18, C.bl));
      alfa(g, inn(t, 16.8), ()=>merke(g, 'et svar på papiret', 170, 420, C.gr, 19)); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); alfa(g, vis(t, R2, R2 + 2.6), ()=>merke(g, 'i faget: kontroll av modellen', 400, 230, C.sv, 22));
      alfa(g, inn(t, R2 + 2.72), ()=>{ const x = 80, y = 120, w = 320, h = 170, cx = x + w/2, cy = y + h/2; rekt(g, x, y, w, h, C.lys, C.st, 2.5);
        alfa(g, inn(t, R2 + 5.36), ()=>{ glod(g, cx, cy - 30, 30); glod(g, cx, cy + 30, 30); for(let k = -3; k <= 3; k++){ if(!k) continue; const yy = cy + k*22, pts = []; for(let i = 0; i <= 40; i++){ const xx = x + 8 + (w - 16)*i/40, d = xx - cx, b = Math.sign(k)*26*Math.exp(-d*d/2600)*Math.exp(-(Math.abs(k) - 1)*0.7); pts.push([xx, yy + b]); } sti(g, pts, C.bl, 1.5); } });
        sirkel(g, cx, cy, 26, C.hv, C.st, 2.5); [-1, 1].forEach(s=>[-50, 0, 50].forEach(d=>pil(g, cx + s*(w/2 + 6), cy + d, cx + s*(w/2 + 44), cy + d, C.last, 3))); txt(g, 'plate med hull som strekkes', cx, y + h + 28, 17, C.st, 'center', 500); });
      alfa(g, inn(t, R2 + 5.36), ()=>{ txt(g, 'Roark gir en faktor', 600, 110, 19, C.sv); txt(g, 'σ ved hullkanten', 600, 150, 19, C.last); txt(g, '= faktor · σ ellers i platen', 600, 180, 19, C.last); });
      alfa(g, inn(t, R2 + 10.32), ()=>{ linje(g, 500, 380, 720, 380, C.sv, 2.5); const u = ph(t, R2 + 10.4, R2 + 11.6); rekt(g, 530, 380 - 130*u, 60, 130*u, C.gra); rekt(g, 630, 380 - 124*u, 60, 124*u, C.bl); txt(g, 'Roark', 560, 398, 16, C.st); txt(g, 'modellen', 660, 398, 16, C.st); });
      alfa(g, inn(t, R2 + 12.88), ()=>{ hake(g, 470, 300, 26); merke(g, 'nær hverandre: stol mer på modellen', 400, 432, C.gr, 19); }); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); txt(g, 'formlene gjelder enkle, rene tilfeller', 400, 70, 21, C.sv);
      rekt(g, 70, 130, 280, 190, '#fff', C.gra, 2); ikon.hull(g, 210, 215); hake(g, 210, 290, 26); txt(g, 'rent tilfelle: treffer godt', 210, 346, 17, C.gr);
      alfa(g, inn(t, R2 + 19.6), ()=>{ rekt(g, 450, 130, 280, 190, '#fff', C.gra, 2); const x = 480, y = 160; sti(g, [[x, y + 130], [x, y + 30], [x + 70, y], [x + 220, y], [x + 220, y + 60], [x + 150, y + 60], [x + 150, y + 130], [x, y + 130]], C.st, 2.5, null, C.lys);
        [[x + 40, y + 60, 12], [x + 110, y + 30, 9], [x + 185, y + 30, 9], [x + 95, y + 100, 14]].forEach(q=>sirkel(g, q[0], q[1], q[2], C.hv, C.st, 2)); linje(g, x + 70, y, x + 70, y + 130, C.st, 2); linje(g, x, y + 80, x + 150, y + 80, C.st, 2); txt(g, 'sammensatt konstruksjon', 590, 346, 17, C.or); });
      alfa(g, inn(t, R2 + 21.72), ()=>merke(g, 'da gir Roark bare størrelsesordenen', 400, 404, C.or, 20)); illustr(g); },
  ];
  const TR = [0, 9.95, R2, R2 + 16.1];
  VD.leggTil({id:'d-roark', forelder:'ideal', deler:[], tittel:'Roark: ferdige formler som kontroll', steg:'Dybde', d:43.47, plakat:30, scener:roark, seg:[
    ['En oppslagsbok med formler', 'Roark er en oppslagsbok med ferdige formler for spenning og deformasjon. Den dekker enkle tilfeller: bjelker, plater, skall og hull.'],
    ['Finn tilfellet som ligner', 'Du finner tilfellet som ligner mest på ditt, med samme form, opplager og last. Så setter du inn målene dine, og får et svar på papiret.'],
    ['Kontroll: plate med hull', 'I faget brukes den som kontroll. Ta en plate med et hull som strekkes. Roark gir en faktor som sier hvor mye høyere spenningen er ved hullkanten. Det tallet sammenligner du med modellen. Ligger de nær hverandre, kan du stole mer på modellen.'],
    ['Grensen', 'Men formlene gjelder enkle, rene tilfeller. Er konstruksjonen mer sammensatt, gir Roark bare størrelsesordenen.']].map((s, i)=>S1(TR[i], s[0], s[1])),
    oppg:'Hva er Roark, hvordan bruker du den, og hva er begrensningen?',
    stikk:['Roark: oppslagsbok med ferdige formler for spenning og deformasjon i enkle tilfeller (bjelker, plater, skall, hull)', 'Bruk: finn tilfellet med samme form, opplager og last, og sett inn egne mål', 'I faget: kontroll (validering) av modellen mot et kjent tilfelle, for eksempel spenningsfaktoren ved et hull i en strekt plate', 'Stemmer Roark og modellen omtrent, øker tilliten til modellen', 'Begrensning: gjelder rene, enkle tilfeller. For sammensatte konstruksjoner gir den bare størrelsesordenen']});
  { const L = VD.liste, i = L.findIndex(v=>v.id === 'd-roark'), j = L.findIndex(v=>v.id === 'd-hand'); if(i >= 0 && j >= 0){ const v = L.splice(i, 1)[0]; L.splice(L.findIndex(x=>x.id === 'd-hand') + 1, 0, v); } }
})();
