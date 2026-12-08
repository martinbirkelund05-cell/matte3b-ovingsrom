// Dybdevideoer, del 5 (08.12): snittkrefter, bøyespenning, motstandsmoment, flytegrense og von Mises.
// Ordene brukes i flere av de andre videoene, og forklares her fra bunnen. Mønsteret er forklaring først, så et ekte eksempel.
// Tidene er sekunder i lydsporet lyd/d-snitt.mp3. Skissene er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, boks, rulle, hake, kryss, merke, illustr, S1} = VD.T;
  const {tag} = VD.D;
  const PI = Math.PI, ROD = 'hsl(8,70%,52%)', BLA = 'hsl(215,70%,52%)';
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  // Bøyd bjelke tegnet som to halvdeler (over og under midtlinjen). d = nedbøyning på midten.
  function boyd(g, x1, x2, y, h, d, topp, bunn){ const n = 30, f = s=>y + d*Math.sin(PI*s), over = [], midt = [], under = [];
    for(let i = 0; i <= n; i++){ const s = i/n, x = mix(x1, x2, s); over.push([x, f(s) - h/2]); midt.push([x, f(s)]); under.push([x, f(s) + h/2]); }
    sti(g, over.concat(midt.slice().reverse()), null, 0.01, null, topp); sti(g, midt.concat(under.slice().reverse()), null, 0.01, null, bunn);
    sti(g, over.concat(under.slice().reverse(), [over[0]]), C.st, 2.5); return midt; }
  // Utkraget brett som synker i tuppen. Gir punktene langs oversiden.
  function brett(g, x1, x2, y, tyk, d){ const n = 24, o = [], u = []; for(let i = 0; i <= n; i++){ const s = i/n, yy = y + d*s*s*(3 - s)/2; o.push([mix(x1, x2, s), yy]); u.push([mix(x1, x2, s), yy + tyk]); }
    sti(g, o.concat(u.slice().reverse(), [o[0]]), C.st, 2.5, null, C.lys); return o; }
  function person(g, x, y){ sirkel(g, x, y - 78, 11, C.hv, C.sv, 3); linje(g, x, y - 67, x, y - 30, C.sv, 3.5); linje(g, x, y - 30, x - 10, y, C.sv, 3.5); linje(g, x, y - 30, x + 10, y, C.sv, 3.5); linje(g, x, y - 56, x - 16, y - 40, C.sv, 3); linje(g, x, y - 56, x + 16, y - 40, C.sv, 3); }

  const TS = [0, 16.6, 29.9, 40.8, 59.5, 75.4];
  const snitt = [
    (g, t)=>{ tag(g, 'Grunnlag', C.bl);
      [['snittkrefter', 190, 1.9], ['bøyemoment', 400, 3.5], ['motstandsmoment', 620, 4.5]].forEach(q=>alfa(g, vis(t, q[2], 8.4), ()=>merke(g, q[0], q[1], 215, C.st, 20)));
      alfa(g, inn(t, 8.4), ()=>{ const gap = 70*ph(t, 9.6, 10.9), y = 210, h = 44;
        rekt(g, 150 - gap/2, y, 250, h, C.lys, C.st, 2.5); rekt(g, 400 + gap/2, y, 250, h, C.lys, C.st, 2.5);
        boks(g, 175 - gap/2, y + h); rulle(g, 625 + gap/2, y + h); pil(g, 300 - gap/2, 130, 300 - gap/2, y - 6);
        alfa(g, vis(t, 8.9, 10.4), ()=>linje(g, 400, y - 40, 400, y + h + 40, C.last, 3, [8, 6]));
        alfa(g, inn(t, 8.9), ()=>txt(g, 'kutt bjelken over', 400, 90, 20, C.sv));
        alfa(g, inn(t, 11.2), ()=>{ [0, 1].forEach(k=>{ const x = k ? 400 + gap/2 : 400 - gap/2, r = k ? -1 : 1; pil(g, x + r*4, y + 12, x + r*30, y + 12, C.bl, 3.5); pil(g, x + r*14, y + h - 4 + r*10, x + r*14, y + h - 4 - r*14, C.or, 3.5); });
          txt(g, 'krefter i snittet holder delene sammen', 400, 345, 19, C.st, 'center', 500); });
        alfa(g, inn(t, 14.8), ()=>merke(g, 'snittkrefter', 400, 392, C.bl, 21)); }); illustr(g); },
    (g, t)=>{ tag(g, 'Grunnlag', C.bl); const y = 200, h = 50, xs = 400; txt(g, 'tre snittkrefter', 400, 70, 21, C.sv);
      rekt(g, 110, y, xs - 110, h, C.lys, C.st, 2.5); boks(g, 135, y + h); linje(g, xs, y, xs, y + h, C.last, 4);
      const rad = (i, bok, navn, hva, c, tt)=>alfa(g, inn(t, tt), ()=>{ const yy = 150 + i*82; txt(g, bok, 560, yy, 30, c, 'left', 700); txt(g, navn, 596, yy - 2, 21, C.sv, 'left'); txt(g, hva, 560, yy + 28, 16, C.st, 'left', 500); });
      alfa(g, inn(t, 18.5), ()=>pil(g, xs + 6, y + h/2, xs + 100, y + h/2, C.bl, 4.5)); rad(0, 'N', 'normalkraft', 'drar eller trykker langs bjelken', C.bl, 18.5);
      alfa(g, inn(t, 23), ()=>pil(g, xs + 18, y - 44, xs + 18, y + h + 44, C.or, 4.5)); rad(1, 'V', 'skjærkraft', 'virker på tvers', C.or, 23);
      alfa(g, inn(t, 26.2), ()=>bue(g, xs + 6, y + h/2, 70, -0.95, 0.95, C.gr, 4.5)); rad(2, 'M', 'bøyemoment', 'prøver å bøye bjelken', C.gr, 26.2); illustr(g); },
    (g, t)=>{ tag(g, 'Grunnlag', C.bl); const u = ph(t, 30.4, 32.4), midt = boyd(g, 70, 500, 205, 84, 34*u, mix(0.8, 1, u) > 0.9 ? BLA : C.lys, u > 0.5 ? ROD : C.lys);
      txt(g, 'bjelken bøyes', 285, 80, 21, C.sv);
      alfa(g, inn(t, 33.2), ()=>{ txt(g, 'trykk', 285, 205 + 34*u - 22, 19, C.hv); pil(g, 150, 150, 225, 162, BLA, 3); pil(g, 420, 150, 345, 162, BLA, 3); });
      alfa(g, inn(t, 31.9), ()=>{ txt(g, 'strekk', 285, 205 + 34*u + 22, 19, C.hv); pil(g, 235, 318, 150, 305, ROD, 3); pil(g, 335, 318, 420, 305, ROD, 3); });
      alfa(g, inn(t, 34.9), ()=>{ sti(g, midt, C.hv, 3, [8, 6]); txt(g, 'midt imellom: spenningen er null', 285, 372, 19, C.sv); });
      alfa(g, inn(t, 37.5), ()=>{ const x = 660, y0 = 205, hh = 90; linje(g, x, y0 - hh, x, y0 + hh, C.sv, 3); [-1, -0.66, -0.33, 0.33, 0.66, 1].forEach(v=>pil(g, x + (v < 0 ? 78*-v : -78*v), y0 + v*hh, x, y0 + v*hh, v < 0 ? BLA : ROD, 3));
        sti(g, [[x + 78, y0 - hh], [x - 78, y0 + hh]], C.st, 2, [6, 5]); sirkel(g, x, y0, 5, C.sv); txt(g, 'spenning over høyden', x, 80, 17, C.st, 'center', 500); merke(g, 'størst ytterst', x, 345, C.last, 19); }); illustr(g); },
    (g, t)=>{ tag(g, 'Grunnlag', C.bl);
      alfa(g, inn(t, 41.2), ()=>txt(g, 'Hvor stor spenning? Det avhenger av tverrsnittet', 400, 82, 20, C.sv));
      alfa(g, inn(t, 44.6), ()=>{ txt(g, 'W', 150, 150, 40, C.gr, 'center', 700); txt(g, 'motstandsmomentet:', 190, 141, 20, C.sv, 'left'); txt(g, 'hvor godt tverrsnittet tåler bøyning', 190, 167, 17, C.st, 'left', 500); });
      alfa(g, inn(t, 50), ()=>{ rekt(g, 520, 118, 230, 66, C.hv, C.last, 3); txt(g, 'σ = M / W', 635, 152, 34, C.sv); });
      alfa(g, inn(t, 53.1), ()=>{ rekt(g, 215, 250, 34, 120, C.lys, C.st, 3); txt(g, 'høyt tverrsnitt', 232, 395, 17, C.sv); merke(g, 'stor W', 232, 425, C.gr, 17); });
      alfa(g, inn(t, 56.1), ()=>{ rekt(g, 480, 336, 120, 34, C.lys, C.st, 3); txt(g, 'samme planke, flatt', 540, 395, 17, C.sv); merke(g, 'liten W', 540, 425, C.last, 17);
        txt(g, 'sterk på høykant', 340, 290, 17, C.gr, 'left'); txt(g, 'svak flatt', 620, 345, 17, C.last, 'left'); }); illustr(g); },
    (g, t)=>{ tag(g, 'Grunnlag', C.bl); const y0 = 350, yf = 190;
      linje(g, 70, y0, 370, y0, C.sv, 2.5); alfa(g, inn(t, 60.2), ()=>{ linje(g, 70, yf, 370, yf, C.last, 3, [9, 6]); txt(g, 'flytegrensen', 74, yf - 18, 18, C.last, 'left'); });
      alfa(g, inn(t, 62.8), ()=>{ const h = 100*ph(t, 62.8, 63.8); rekt(g, 115, y0 - h, 60, h, C.gr); txt(g, 'under:', 145, y0 + 22, 16, C.sv); txt(g, 'fjærer tilbake', 145, y0 + 44, 16, C.gr); });
      alfa(g, inn(t, 65.2), ()=>{ const h = 205*ph(t, 65.2, 66.4); rekt(g, 265, y0 - h, 60, h, C.last); txt(g, 'over:', 295, y0 + 22, 16, C.sv); txt(g, 'varig deformasjon', 295, y0 + 44, 16, C.last); });
      alfa(g, inn(t, 68), ()=>{ const x = 470, y = 120, s = 80; rekt(g, x, y, s, s, C.lys, C.st, 2.5); pil(g, x + s, y + s/2, x + s + 40, y + s/2, C.last, 3); pil(g, x, y + s/2, x - 40, y + s/2, C.last, 3); pil(g, x + s/2, y, x + s/2, y - 36, C.or, 3); pil(g, x + s/2, y + s, x + s/2, y + s + 36, C.or, 3); pil(g, x + 10, y - 8, x + s - 10, y - 8, C.gr, 2.5); pil(g, x + s + 8, y + s - 10, x + s + 8, y + 10, C.gr, 2.5);
        txt(g, 'flere spenninger samtidig', x + s/2, 62, 17, C.st, 'center', 500); });
      alfa(g, inn(t, 70.3), ()=>{ pil(g, 600, 160, 650, 160, C.sv, 3); txt(g, 'σvM', 710, 155, 30, C.bl); txt(g, 'ett tall', 710, 190, 16, C.st, 'center', 500); merke(g, 'von Mises', 600, 262, C.bl, 19); });
      alfa(g, inn(t, 72.6), ()=>txt(g, 'sammenlignes med flytegrensen', 600, 312, 18, C.sv)); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: et stupebrett', 400, 50, 16, C.st, 'center', 500); const xv = 130, xt = 590, y = 215, d = 26*ph(t, 77.4, 78.6);
      rekt(g, 60, 150, 70, 150, C.gra); fast(g, xv, 150, 300); const o = brett(g, xv, xt, y, 14, d), tp = o[o.length - 1];
      for(let x = 470; x < 780; x += 40) bue(g, x + 20, 418, 22, PI*1.2, PI*1.8, C.bl, 2.5);
      alfa(g, inn(t, 77.1), ()=>person(g, tp[0] - 16, tp[1]));
      alfa(g, inn(t, 80), ()=>{ pil(g, tp[0] + 22, tp[1] - 70, tp[0] + 22, tp[1] - 4, C.last, 4.5); txt(g, 'vekt', tp[0] + 60, tp[1] - 45, 18, C.last); });
      alfa(g, inn(t, 80.9), ()=>{ rekt(g, xv, 300, xt - xv, 20, 'rgba(216,130,30,0.3)', C.or, 2); txt(g, 'V: lik i hele brettet', 606, 310, 16, C.or, 'left'); });
      alfa(g, inn(t, 82.9), ()=>{ sti(g, [[xv, 336], [xv, 396], [xt, 336], [xv, 336]], C.gr, 2, null, 'rgba(46,140,80,0.3)'); txt(g, 'M: størst ved festet', 606, 350, 16, C.gr, 'left'); });
      alfa(g, inn(t, 86.2), ()=>txt(g, 'strekk', 205, y - 20, 18, ROD)); alfa(g, inn(t, 87.8), ()=>txt(g, 'trykk', 205, y + 36, 18, BLA));
      alfa(g, inn(t, 89.7), ()=>{ glod(g, xv + 6, y + 2, 30); sirkel(g, xv + 6, y + 6, 26, null, C.last, 3, [6, 4]); merke(g, 'størst spenning: σ = M / W ved festet', 330, 110, C.last, 19); }); illustr(g); },
  ];
  VD.leggTil({id:'d-snitt', forelder:'element', deler:[], tittel:'Snittkrefter, bøyespenning og flytegrense', steg:'Start her', d:94.43, plakat:28.5, scener:snitt, seg:[
    S1(TS[0], 'Hva er snittkrefter?', 'Flere av videoene bruker ord som snittkrefter, bøyemoment og motstandsmoment. Her er de forklart. Tenk deg at du kutter en bjelke over. I snittet virker det krefter som holder de to delene sammen. Det er snittkreftene.'),
    S1(TS[1], 'N, V og M', 'Det er tre av dem. Normalkraften, N, drar eller trykker langs bjelken. Skjærkraften, V, virker på tvers. Og bøyemomentet, M, prøver å bøye bjelken.'),
    S1(TS[2], 'Bøyespenning', 'Når bjelken bøyes, strekkes den ene siden og trykkes den andre. Midt imellom er spenningen null. Størst spenning får du ytterst, lengst fra midten.'),
    S1(TS[3], 'Motstandsmomentet W', 'Hvor stor den blir, avhenger av tverrsnittet. Motstandsmomentet, W, sier hvor godt tverrsnittet tåler bøyning. Spenningen er M delt på W. Et høyt tverrsnitt har stor W. Derfor er en planke sterkere på høykant enn flatt.'),
    S1(TS[4], 'Flytegrense og von Mises', 'Spenningen sammenlignes med flytegrensen. Under den fjærer stålet tilbake. Over den får det varig deformasjon. Og når flere spenninger virker samtidig, slår von Mises dem sammen til ett tall, som du kan sammenligne med flytegrensen.'),
    S1(TS[5], 'Eksempel: et stupebrett', 'Et eksempel. Et stupebrett med en person ytterst. Vekten gir skjærkraft i hele brettet, og et bøyemoment som er størst inne ved festet. Oversiden strekkes, og undersiden trykkes. Den største spenningen er M delt på W, akkurat ved festet.')],
    oppg:'Forklar med egne ord: snittkrefter, bøyemoment, motstandsmoment, flytegrense og von Mises.',
    stikk:['Snittkrefter: kreftene i et tenkt snitt som holder de to delene sammen', 'N normalkraft langs bjelken, V skjærkraft på tvers, M bøyemoment', 'Bøyning: strekk på den ene siden, trykk på den andre, null i midten og størst ytterst', 'Motstandsmomentet W: hvor godt tverrsnittet tåler bøyning. σ = M / W', 'Høyt tverrsnitt gir stor W: planken er sterkere på høykant', 'Flytegrensen: under fjærer stålet tilbake, over blir deformasjonen varig', 'Von Mises: flere spenninger slått sammen til ett tall mot flytegrensen', 'Stupebrett: V lik i hele brettet, M og spenning størst ved festet']});
  { const L = VD.liste, i = L.findIndex(v=>v.id === 'd-snitt'), j = L.findIndex(v=>v.forelder === 'element'); if(i > j && j >= 0) L.splice(j, 0, L.splice(i, 1)[0]); }
})();
