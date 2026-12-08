// Dybdevideoer, del 2: singularitet, konvergens, kontakt og bolter, stivhetsmatrisen, ikke-lineær analyse og spenningstyper.
// Samme mal som videoer_dybde.js. Tallene er hentet fra Martins egne øvinger og semesteroppgave:
//  - Øving 3 del 1, plate med hull: σx maks 228,67 / 409,99 / 442,99 / 459,27 / 465,38 MPa for 50 / 25 / 12,5 / 6,25 / 3,125 mm, deformasjon 0,672 → 0,690 mm.
//  - Øving 3 del 2, T-stub (t = 7 mm, 2 kN): normalspenning i skjøten 7,9 / 16,7 / 28,8 / 41,2 / 52,1 MPa (singularitet),
//    bøyespenning ved innspenning øker med 11,4 / 6,6 / 3,5 / 1,8 MPa per forfining. Large Deflection: løft 8,62 → 5,85 mm,
//    bøyespenning −27,5 %, horisontal reaksjon 27,6 N → 22 946 N.
//  - Semesteroppgaven: flensen (22 bolter M24, håndoverslag 22 kN, solidmodell 34,8 kN i POS 1), A-rammen (tillatt 355/1,05 = 338 MPa, maks 83 MPa),
//    lekteren (1716 MPa i et skallkryss som ikke konvergerte).
// Det som ikke er tall fra disse kildene, er merket «Prinsippskisse».
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {W, H, C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, boks, rulle, nett, hake, kryss, merke, graf, kurve, illustr, S1} = VD.T;
  const {tag, kam, fl, l3, kvart, helplate, elem, boyf, BL, RO, ORA} = VD.D;
  const PI = Math.PI, M = {
    'd-konv':["Hvordan viser du at meshet er fint nok? Du halverer elementstørrelsen, regner på nytt, og ser hvor mye resultatet endrer seg.","I øvingen med plate med hull gikk vi fra femti millimeter ned til tre millimeter. Deformasjonen endret seg nesten ikke: fra null komma sekstisju til null komma sekstini millimeter.","Spenningen ved hullet var en annen historie. Med femti millimeter elementer ga modellen to hundre og tjueni megapascal. Med tjuefem ga den fire hundre og ti. Så fire hundre og førtitre, fire hundre og femtini, og til slutt fire hundre og sekstifem.","Se på hoppene. De blir mindre for hver gang: hundre og åtti, trettitre, seksten, seks. Når hoppet er lite nok til at det ikke endrer konklusjonen din, har løsningen konvergert.","Det finnes to måter å forfine på. H-forfining gir mindre elementer. P-forfining gir høyere polynomgrad i de samme elementene. Og husk: sjekk konvergens der du leser av resultatet."],
    'd-sing':["To røde flekker i plottet kan se like ut, men være helt forskjellige. Den ene er en spenningskonsentrasjon. Den andre er en singularitet.","En spenningskonsentrasjon har en radius. Rundt hullet i platen fra øvingen flatet spenningen ut på fire hundre og sekstifem megapascal. Tallet er ekte, og du kan bruke det.","En singularitet har ingen radius. I T-stubben møtes to skallflater i en skarp linje. Der steg spenningen med omtrent ti megapascal for hver eneste halvering av meshet, uten å flate ut.","Testen er altså enkel. Forfin meshet og se på hoppene. Blir de mindre, er det en konsentrasjon. Holder de seg like store, er det en singularitet.","Hva gjør du med en singularitet? Du leser spenningen et par platetykkelser unna, eller du modellerer den virkelige radien eller sveisen. Tallet i selve hjørnet rapporterer du aldri."],
    'd-kontakt':["Når to deler ligger mot hverandre, må du fortelle programmet hva som skjer i flaten. Det er kontakten.","Bonded limer flatene sammen. No Separation lar dem gli, men ikke åpne seg. Begge er lineære. Frictionless og Rough kan åpne seg, og da blir analysen ikke-lineær.","Valget betyr mye i en boltet flens. Når flensen trekkes, vil den åpne seg. Med Bonded får den ikke lov. Forbindelsen blir for stiv, og boltkreftene blir for små.","Med kontakt som kan åpne seg, ser du hevarmvirkningen. Flensen vipper om kanten sin, og kanten trykker mot underlaget. Det trykket må bolten også bære, så boltkraften blir større enn lasten delt på antall bolter.","I flensen på A-rammen ga håndoverslaget tjueto kilonewton i strekk per bolt. Solidmodellen med åpen kontakt ga trettifem i den hardest belastede."],
    'd-stivhet':["La oss regne ett eksempel helt ut. To fjærer i serie, festet i veggen til venstre, med en kraft på hundre newton i enden.","Hver fjær har en stivhet, og en liten matrise som kobler de to endene sine. Den første har stivhet hundre, den andre femti newton per millimeter.","Så settes de sammen. Noden i midten deles av begge fjærene, og der legges stivhetene sammen: hundre pluss femti.","Veggen er en randbetingelse: forskyvningen der er null, så den raden strykes. Uten den kan matrisen ikke løses, fordi fjærene kunne fløyet fritt.","Nå løser vi. Midtnoden flytter seg én millimeter, og enden tre millimeter. Kraften i hver fjær er stivheten ganger forlengelsen: hundre newton i begge. Og reaksjonen i veggen er hundre newton. Akkurat slik jobber programmet, bare med millioner av frihetsgrader."],
    'd-ulin':["En lineær analyse bygger på tre antakelser: små forskyvninger, materiale som ikke flyter, og kontakt som ikke endrer seg.","Da kan du skalere og legge sammen. Dobbel last gir dobbel spenning, og to lasttilfeller kan summeres.","T-stubben fra øvingen viser hva som skjer når antakelsen ryker. Platen var sju millimeter tykk, og lineært løftet den seg åtte komma seks millimeter. Det er mer enn tykkelsen.","Med store forskyvninger slått på begynte platen å bære som et tau. Løftet falt til fem komma ni millimeter, og bøyespenningen falt med over en firedel. Til gjengjeld dukket det opp tjuetre kilonewton horisontalt i hver innspenning. Lineært var den kraften nesten null.","Prisen er at lasten må settes på i steg, og programmet itererer seg fram til likevekt. Og du kan ikke lenger skalere eller legge sammen resultater."],
    'd-spenning':["Et spenningsplott viser ikke spenningen. Det viser én av flere spenninger, og du må vite hvilken.","Von Mises slår sammen alle komponentene til ett tall, som du sammenligner med flytegrensen. Den passer for stål og andre seige materialer. Men den er alltid positiv, så den skjuler om det er strekk eller trykk.","Hovedspenningene beholder fortegnet. Dem bruker du når retningen betyr noe: trykk ved knekking, strekk ved utmatting og i sprø materialer.","Så er det midlingen. Programmet regner spenningen i hvert element for seg. Midlet plott glatter ut hoppene mellom elementene. Umidlet viser dem. Er forskjellen stor, er meshet for grovt akkurat der.","I A-rammen var tillatt spenning tre hundre og trettiåtte megapascal: flytegrensen tre hundre og femtifem delt på en materialfaktor. Bjelkene lå på åttitre. Da er det ikke meshet som avgjør konklusjonen."]};
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  // Søyler med tall over. v = verdier, tider = når hver søyle kommer.
  function soyler(g, t, x, y0, v, sk, tider, c, b, enhet){ v.forEach((a, i)=>alfa(g, inn(t, tider[i], 0.35), ()=>{ const h = Math.max(3, a*sk); rekt(g, x + i*(b + 16), y0 - h, b, h, c); txt(g, String(a).replace('.', ',') + (enhet || ''), x + i*(b + 16) + b/2, y0 - h - 14, 17, C.sv); })); linje(g, x - 12, y0, x + v.length*(b + 16), y0, C.sv, 2.5); }
  // Punktgraf med ekte verdier.
  function punkter(g, t, x, y, w, h, v, maks, tider, c, navn){ const pts = v.map((a, i)=>[x + 24 + (w - 48)*i/(v.length - 1), y - h*a/maks]); pts.forEach((p, i)=>{ const a = inn(t, tider[i], 0.3); if(i && a > 0.01) alfa(g, a, ()=>linje(g, pts[i - 1][0], pts[i - 1][1], p[0], p[1], c, 3)); }); pts.forEach((p, i)=>alfa(g, inn(t, tider[i], 0.3), ()=>{ sirkel(g, p[0], p[1], 6, c); if(navn) txt(g, navn[i], p[0] + (navn.dx || 0), p[1] + (navn.dy || -18), 16, C.sv); })); return pts; }
  // T-stub sett fra siden som skall: to linjer som møtes.
  function tlinjer(g, cx, y, a, hh){ linje(g, cx - a, y, cx + a, y, C.st, 8); linje(g, cx, y, cx, y - hh, C.st, 8); }

  // ---------- Singularitet eller spenningskonsentrasjon ----------
  const sing = [
    (g, t)=>{ tag(g, 'Antar'); helplate(g, 60, 150, 290, 110, 22, true); tlinjer(g, 590, 260, 150, 120); glod(g, 590, 260, 46); linje(g, 590 - 30, 260, 590 + 30, 260, C.st, 8); linje(g, 590, 260, 590, 230, C.st, 8); glod(g, 590, 258, 30);
      alfa(g, inn(t, 0.4), ()=>txt(g, 'to røde flekker', 400, 80, 22, C.sv));
      alfa(g, inn(t, 4.88), ()=>merke(g, 'spenningskonsentrasjon', 205, 320, C.gr, 19)); alfa(g, inn(t, 7.76), ()=>merke(g, 'singularitet', 590, 320, C.last, 19)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); rekt(g, 50, 110, 300, 240, C.lys, C.st, 2.5); glod(g, 200, 150, 60); glod(g, 200, 310, 60); sirkel(g, 200, 230, 80, C.hv, C.st, 3);
      alfa(g, inn(t, 12.2), ()=>{ pil(g, 200, 230, 256, 173, C.bl, 3); txt(g, 'r', 240, 215, 26, C.bl); txt(g, 'har en radius', 200, 380, 20, C.bl); });
      alfa(g, inn(t, 13.5), ()=>{ graf(g, 440, 360, 320, 270, 'finere mesh', 'σ ved hullet (MPa)'); txt(g, 'Øving 3: plate med hull', 600, 62, 15, C.st, 'center', 500); });
      punkter(g, t, 440, 360, 300, 240, [229, 410, 443, 459, 465], 500, [14, 14.5, 15, 15.5, 16], C.gr);
      alfa(g, inn(t, 16.9), ()=>{ linje(g, 440, 360 - 240*465/500, 750, 360 - 240*465/500, C.gr, 2, [8, 6]); txt(g, '465 MPa', 690, 110, 22, C.gr); });
      alfa(g, inn(t, 19.6), ()=>{ hake(g, 560, 250, 30); txt(g, 'ekte tall', 584, 250, 21, C.gr, 'left'); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const P = kam(205, 250, 110, -0.6 + 0.08*Math.sin(t*0.7), 0.55);
      fl(g, P, [[-1.5, 0, -0.5], [1.5, 0, -0.5], [1.5, 0, 0.5], [-1.5, 0, 0.5]], C.lys, C.st, 2.5); fl(g, P, [[0, 0, -0.5], [0, 0, 0.5], [0, 1, 0.5], [0, 1, -0.5]], 'rgba(213,221,229,0.92)', C.st, 2.5); l3(g, P, [0, 0, -0.5], [0, 0, 0.5], C.last, 6);
      txt(g, 'Øving 3: T-stub som skall', 205, 62, 15, C.st, 'center', 500);
      alfa(g, inn(t, 24), ()=>{ const p = P([0, 0, 0.5]); txt(g, 'skarp linje: r = 0', p[0] + 20, p[1] + 84, 20, C.last); });
      alfa(g, inn(t, 29), ()=>graf(g, 440, 360, 320, 270, 'finere mesh', 'σ i skjøten (MPa)'));
      const pts = punkter(g, t, 440, 360, 280, 240, [7.9, 16.7, 28.8, 41.2, 52.1], 70, [29.5, 30.1, 30.7, 31.3, 31.9], C.last, ['8', '17', '29', '41', '52']);
      alfa(g, inn(t, 30.8), ()=>txt(g, '+ ca. 10 MPa per halvering', 560, 392, 17, C.last));
      alfa(g, inn(t, 34.8), ()=>{ const p = pts[4]; pil(g, p[0] + 8, p[1] - 10, p[0] + 46, p[1] - 56, C.last, 3.5); txt(g, 'flater aldri ut', 640, 110, 19, C.last); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Hopp per forfining i T-stubben (MPa)', 400, 80, 18, C.sv);
      alfa(g, inn(t, 38.56), ()=>{ txt(g, 'bøyespenning ved innspenningen', 200, 120, 15, C.st, 'center', 500); txt(g, 'normalspenning i skjøten', 600, 120, 15, C.st, 'center', 500); });
      soyler(g, t, 90, 330, [11.4, 6.6, 3.5, 1.8], 14, [39, 39.4, 39.8, 40.2], C.gr, 40); soyler(g, t, 490, 330, [8.8, 12.1, 12.4, 10.9], 14, [39.2, 39.6, 40, 40.4], C.last, 40);
      alfa(g, inn(t, 41.04), ()=>{ merke(g, 'blir mindre: konsentrasjon', 200, 392, C.gr, 18); pil(g, 150, 150, 320, 285, C.gr, 2.5); });
      alfa(g, inn(t, 43.6), ()=>{ merke(g, 'like store: singularitet', 600, 392, C.last, 18); pil(g, 490, 350, 700, 350, C.last, 2.5); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); tlinjer(g, 200, 300, 150, 150); glod(g, 200, 298, 34); linje(g, 170, 300, 230, 300, C.st, 8); linje(g, 200, 300, 200, 270, C.st, 8); glod(g, 200, 298, 22);
      alfa(g, inn(t, 49.36), ()=>{ sirkel(g, 290, 300, 13, null, C.bl, 3.5); linje(g, 200, 330, 290, 330, C.bl, 2); linje(g, 200, 322, 200, 338, C.bl, 2); linje(g, 290, 322, 290, 338, C.bl, 2); txt(g, '2–3 t unna', 245, 352, 18, C.bl); txt(g, 'les her', 300, 262, 19, C.bl); });
      alfa(g, inn(t, 52.5), ()=>{ tlinjer(g, 590, 300, 130, 150); rekt(g, 460, 291, 260, 18, C.lys, C.st, 2); rekt(g, 581, 150, 18, 142, C.lys, C.st, 2); txt(g, 'eller modeller detaljen', 590, 110, 19, C.sv); });
      alfa(g, inn(t, 53.6), ()=>{ g.save(); g.fillStyle = C.gr; g.beginPath(); g.moveTo(599, 291); g.lineTo(625, 291); g.arc(625, 265, 26, PI/2, PI, false); g.closePath(); g.fill(); g.restore(); txt(g, 'radius', 668, 258, 17, C.gr); });
      alfa(g, inn(t, 55), ()=>{ sti(g, [[581, 291], [555, 291], [581, 265]], C.or, 0, null, C.or); txt(g, 'sveis', 520, 258, 17, C.or); });
      alfa(g, inn(t, 56), ()=>{ txt(g, '1716 MPa', 200, 105, 26, C.last); linje(g, 125, 105, 275, 105, C.last, 4); txt(g, 'lekteren: skallkryss som ikke konvergerte', 200, 400, 14, C.st, 'center', 500); }); },
  ];

  // ---------- Konvergens ----------
  const konv = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); [[70, 4, 3, 0.3], [310, 8, 6, 3.04], [550, 16, 12, 5.12]].forEach((q, i)=>alfa(g, inn(t, q[3]), ()=>{ rekt(g, q[0], 130, 180, 135, C.lys, C.st, 2.5); nett(g, q[0], 130, 180, 135, q[1], q[2], C.bl, 1.2); if(i){ pil(g, q[0] - 50, 197, q[0] - 12, 197, C.sv, 3); txt(g, 'halver', q[0] - 31, 172, 16, C.st, 'center', 500); } }));
      alfa(g, inn(t, 6.5), ()=>{ txt(g, 'Hvor mye endrer resultatet seg?', 400, 340, 22, C.bl); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Øving 3: plate med hull', 400, 62, 15, C.st, 'center', 500); helplate(g, 60, 120, 300, 100, 17);
      ['50', '25', '12,5', '6,25', '3,125'].forEach((s, i)=>alfa(g, inn(t, 11.3 + i*0.45), ()=>{ merke(g, s, 80 + i*64, 262, i === 4 ? C.bl : C.st, 16); })); alfa(g, inn(t, 11.3), ()=>txt(g, 'elementstørrelse (mm)', 208, 296, 15, C.st, 'center', 500));
      alfa(g, inn(t, 14.44), ()=>{ graf(g, 450, 360, 310, 250, 'finere mesh', 'deformasjon (mm)'); txt(g, '0', 438, 360, 15, C.st, 'right', 500); });
      alfa(g, inn(t, 17), ()=>{ sirkel(g, 480, 360 - 250*0.672/0.8, 7, C.bl); txt(g, '0,67', 480, 360 - 250*0.672/0.8 + 26, 19, C.bl); });
      alfa(g, inn(t, 18.5), ()=>{ linje(g, 480, 360 - 250*0.672/0.8, 720, 360 - 250*0.69/0.8, C.bl, 3); sirkel(g, 720, 360 - 250*0.69/0.8, 7, C.bl); txt(g, '0,69', 720, 360 - 250*0.69/0.8 + 26, 19, C.bl); });
      alfa(g, inn(t, 19.4), ()=>txt(g, 'nesten uendret', 600, 250, 20, C.gr)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); graf(g, 110, 370, 600, 300, '', 'σx ved hullet (MPa)'); txt(g, 'elementstørrelse (mm)', 400, 412, 15, C.st, 'center', 500);
      const pts = punkter(g, t, 110, 370, 580, 270, [229, 410, 443, 459, 465], 500, [26.2, 29.9, 31.7, 33.3, 35.5], C.last);
      [['229', 26.2, 30, 6], ['410', 29.9, 0, 28], ['443', 31.7, 0, 28], ['459', 33.3, 0, 28], ['465', 35.5, 0, 28]].forEach((q, i)=>alfa(g, inn(t, q[1], 0.3), ()=>txt(g, q[0], pts[i][0] + q[2], pts[i][1] + q[3], 20, C.last, q[2] ? 'left' : 'center')));
      ['50', '25', '12,5', '6,25', '3,125'].forEach((s, i)=>txt(g, s, pts[i][0], 388, 15, C.st, 'center', 500));
      alfa(g, inn(t, 21), ()=>txt(g, 'Spenningen trenger mye finere mesh enn deformasjonen', 440, 28, 17, C.sv)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Hopp per halvering (MPa)', 300, 90, 18, C.sv); soyler(g, t, 150, 350, [181, 33, 16, 6], 1.2, [40.4, 41.5, 42.7, 43.7], C.last, 56);
      alfa(g, inn(t, 44.5), ()=>{ linje(g, 130, 335, 470, 335, C.gr, 2.5, [8, 6]); txt(g, 'lite nok', 520, 335, 18, C.gr); });
      alfa(g, inn(t, 48.6), ()=>{ merke(g, 'konvergert', 630, 220, C.gr, 22); hake(g, 630, 275, 36); });
      alfa(g, inn(t, 45.5), ()=>txt(g, 'når hoppet ikke endrer konklusjonen din', 400, 410, 17, C.st, 'center', 500)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st);
      alfa(g, inn(t, 52.36), ()=>{ merke(g, 'h-forfining', 150, 100, C.bl, 19); const u = ph(t, 52.8, 53.8); rekt(g, 80, 140, 140, 140, C.lys, C.st, 3); alfa(g, u, ()=>nett(g, 80, 140, 140, 140, 2, 2, C.st, 2.5)); const n = u > 0.5 ? 2 : 1; for(let i = 0; i <= n; i++) for(let j = 0; j <= n; j++) sirkel(g, 80 + 140*i/n, 140 + 140*j/n, 7, C.sv); txt(g, 'mindre elementer', 150, 312, 18, C.sv); });
      alfa(g, inn(t, 54.92), ()=>{ merke(g, 'p-forfining', 400, 100, C.or, 19); elem(g, (x, e)=>[400 + 70*x, 210 + 70*e], ph(t, 55.6, 56.4)); txt(g, 'høyere polynomgrad', 400, 312, 18, C.sv); });
      alfa(g, inn(t, 59), ()=>{ helplate(g, 540, 150, 220, 110, 20, true); sirkel(g, 650, 181, 15, null, C.bl, 3.5); pil(g, 720, 120, 668, 170, C.bl, 3); txt(g, 'sjekk der du leser av', 650, 312, 18, C.bl); }); },
  ];

  // ---------- Kontakt, bolter og hevarm ----------
  function toblokker(g, cx, cy, glid, aapn, c){ rekt(g, cx - 55, cy, 110, 44, C.lys, C.st, 2.5); rekt(g, cx - 55 + glid, cy - 44 - aapn, 110, 44, c || '#d5dde5', C.st, 2.5); }
  // T-stub med flens som kan løfte seg. loft = løft på midten (px), a = halv flensbredde.
  function tstub(g, cx, cy, loft, a, bolt){ rekt(g, cx - a - 20, cy, 2*a + 40, 26, '#cfd8e1', C.st, 2.5); const top = [], bun = []; for(let i = 0; i <= 30; i++){ const s = -1 + 2*i/30, y = cy - loft*(1 - Math.pow(Math.abs(s), 1.6)); top.push([cx + a*s, y - 18]); bun.unshift([cx + a*s, y]); } sti(g, top.concat(bun), C.st, 2.5, null, C.lys);
    rekt(g, cx - 9, cy - loft - 18 - 95, 18, 95, C.lys, C.st, 2.5); [-1, 1].forEach(s=>{ const x = cx + s*a*0.55, y = cy - loft*(1 - Math.pow(0.55, 1.6)); linje(g, x, y - 24, x, cy + 30, bolt || C.sv, 5); rekt(g, x - 10, y - 30, 20, 9, bolt || C.sv); rekt(g, x - 10, cy + 26, 20, 9, bolt || C.sv); }); }
  const kontakt = [
    (g, t)=>{ tag(g, 'Antar'); rekt(g, 250, 230, 300, 90, C.lys, C.st, 3); rekt(g, 290, 140, 220, 90, '#d5dde5', C.st, 3);
      alfa(g, inn(t, 2.3), ()=>{ linje(g, 290, 230, 510, 230, C.last, 6); txt(g, '?', 400, 190, 60, C.last); });
      alfa(g, inn(t, 3.4), ()=>txt(g, 'gli?   åpne seg?   limt?', 400, 370, 21, C.sv)); alfa(g, inn(t, 5.36), ()=>merke(g, 'kontakt', 610, 230, C.last, 20)); },
    (g, t)=>{ tag(g, 'Antar'); const kol = [[110, 'Bonded', 6.96, 0, 0], [300, 'No Separation', 9.44, 1, 0], [500, 'Frictionless', 14.8, 1, 1], [690, 'Rough', 15.7, 0, 1]], sv = 0.5 + 0.5*Math.sin(t*2.4);
      kol.forEach(k=>alfa(g, inn(t, k[2]), ()=>{ toblokker(g, k[0], 190, k[3]*16*sv, k[4]*14*sv); txt(g, k[1], k[0], 100, 19, C.sv);
        txt(g, 'gli', k[0] - 26, 268, 16, C.st, 'right', 500); (k[3] ? hake : kryss)(g, k[0] - 6, 268, 16); txt(g, 'åpne', k[0] - 26, 298, 16, C.st, 'right', 500); (k[4] ? hake : kryss)(g, k[0] - 6, 298, 16); }));
      alfa(g, inn(t, 13), ()=>{ linje(g, 40, 335, 380, 335, C.gr, 3); merke(g, 'lineære', 210, 362, C.gr, 19); });
      alfa(g, inn(t, 18.2), ()=>{ linje(g, 430, 335, 760, 335, C.last, 3); merke(g, 'ikke-lineære', 595, 362, C.last, 19); txt(g, 'kan åpne seg: stivheten endrer seg underveis', 595, 400, 15, C.st, 'center', 500); }); },
    (g, t)=>{ tag(g, 'Taper', C.last); const u = ph(t, 23, 25.2);
      alfa(g, inn(t, 20.4), ()=>{ tstub(g, 590, 300, 26*u, 140); pil(g, 590, 150 - 26*u, 590, 95 - 26*u); txt(g, 'F', 612, 110 - 26*u, 22, C.last); txt(g, 'virkeligheten', 590, 62, 18, C.st); });
      alfa(g, inn(t, 24.7), ()=>txt(g, 'flensen åpner seg', 590, 372, 19, C.gr));
      alfa(g, inn(t, 25.76), ()=>{ tstub(g, 210, 300, 0, 140); pil(g, 210, 150, 210, 95); txt(g, 'F', 232, 110, 22, C.last); merke(g, 'Bonded', 210, 62, C.st, 19); for(let x = 80; x <= 340; x += 20) sirkel(g, x, 300, 4, C.or); });
      alfa(g, inn(t, 27.84), ()=>txt(g, 'for stiv forbindelse', 210, 372, 19, C.last)); alfa(g, inn(t, 29.6), ()=>txt(g, 'for små boltkrefter', 210, 402, 19, C.last)); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); const u = ph(t, 35.6, 37.2); tstub(g, 300, 290, 30*u, 190, t > 40.16 ? C.bl : C.sv); pil(g, 300, 130 - 30*u, 300, 70 - 30*u); txt(g, 'F', 324, 88 - 30*u, 24, C.last);
      alfa(g, inn(t, 34.16), ()=>merke(g, 'hevarmvirkning (prying)', 600, 80, C.or, 19));
      alfa(g, inn(t, 37.8), ()=>[-1, 1].forEach(s=>{ pil(g, 300 + s*186, 350, 300 + s*186, 296, C.last, 4); txt(g, 'Q', 300 + s*186, 372, 22, C.last); }));
      alfa(g, inn(t, 40.16), ()=>[-1, 1].forEach(s=>{ const x = 300 + s*190*0.55; pil(g, x, 256, x, 320, C.bl, 4); txt(g, 'B', x + s*24, 345, 22, C.bl); }));
      alfa(g, inn(t, 42.6), ()=>{ txt(g, 'B = F/2 + Q', 620, 200, 30, C.sv); txt(g, 'større enn', 620, 250, 18, C.st, 'center', 500); txt(g, 'F / antall bolter', 620, 285, 22, C.last); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Semesteroppgaven: flensen på A-rammen', 400, 62, 16, C.st, 'center', 500); txt(g, '22 bolter M24, POS 1', 400, 86, 14, C.st, 'center', 500);
      rekt(g, 70, 150, 250, 170, C.lys, C.st, 2.5); for(let i = 0; i < 22; i++){ const u = i/22*4, k = Math.floor(u), f = u - k, p = [[90 + 210*f, 170], [300, 170 + 130*f], [300 - 210*f, 300], [90, 300 - 130*f]][k]; sirkel(g, p[0], p[1], 6, C.hv, C.sv, 2); } txt(g, 'strekk i hardest belastede bolt', 195, 350, 15, C.st, 'center', 500);
      linje(g, 420, 350, 740, 350, C.sv, 2.5);
      alfa(g, inn(t, 48.56), ()=>{ rekt(g, 460, 350 - 22*5, 80, 22*5, C.gra); txt(g, 'håndoverslag', 500, 372, 16, C.st); alfa(g, inn(t, 49.44), ()=>txt(g, '22 kN', 500, 350 - 22*5 - 18, 24, C.sv)); });
      alfa(g, inn(t, 52.48), ()=>{ const h = 35*5*ph(t, 53.4, 54.8); rekt(g, 620, 350 - h, 80, h, C.last); txt(g, 'solid, åpen kontakt', 660, 372, 16, C.st); alfa(g, inn(t, 54.7), ()=>txt(g, '35 kN', 660, 350 - 35*5 - 18, 24, C.last)); }); },
  ];

  // ---------- Stivhetsmatrisen ----------
  function fjaer(g, x1, x2, y, c){ const n = 8, pts = [[x1, y], [x1 + 14, y]]; for(let i = 0; i < n; i++) pts.push([x1 + 14 + (x2 - x1 - 28)*(i + 0.5)/n, y + (i%2 ? 13 : -13)]); pts.push([x2 - 14, y], [x2, y]); sti(g, pts, c || C.st, 3); }
  function system(g, t, y, u2, u3, vis1){ const x1 = 130, x2 = 330 + u2, x3 = 530 + u3; fast(g, x1, y - 44, y + 44); fjaer(g, x1, x2, y, C.bl); fjaer(g, x2, x3, y, C.or); [[x1, '1'], [x2, '2'], [x3, '3']].forEach(q=>{ sirkel(g, q[0], y, 10, C.sv); txt(g, q[1], q[0], y + 30, 17, C.st); }); if(vis1){ txt(g, 'k₁ = 100', (x1 + x2)/2, y - 32, 18, C.bl); txt(g, 'k₂ = 50', (x2 + x3)/2, y - 32, 18, C.or); } return [x1, x2, x3]; }
  function matrise(g, x, y, rader, cw, ch, farge, px){ const n = rader.length, m = rader[0].length, w = m*cw, h = n*ch; sti(g, [[x + 10, y], [x, y], [x, y + h], [x + 10, y + h]], C.sv, 2.5); sti(g, [[x + w - 10, y], [x + w, y], [x + w, y + h], [x + w - 10, y + h]], C.sv, 2.5); rader.forEach((r, i)=>r.forEach((v, j)=>{ const c = farge ? farge(i, j) : null; if(c && c.bak) rekt(g, x + j*cw + 4, y + i*ch + 4, cw - 8, ch - 8, c.bak); txt(g, String(v).replace('-', '−'), x + j*cw + cw/2, y + i*ch + ch/2, px || 22, (c && c.c) || C.sv); })); }
  const stivhet = [
    (g, t)=>{ tag(g, 'Eksempel', C.or); alfa(g, inn(t, 2.6), ()=>{ const x = system(g, t, 200, 0, 0, false); alfa(g, inn(t, 6), ()=>{ pil(g, x[2] + 14, 200, x[2] + 100, 200); txt(g, 'F = 100 N', x[2] + 70, 168, 20, C.last); }); });
      alfa(g, inn(t, 4.3), ()=>txt(g, 'vegg', 110, 268, 17, C.st)); alfa(g, inn(t, 2.8), ()=>txt(g, 'to fjærer i serie', 400, 340, 22, C.sv)); },
    (g, t)=>{ tag(g, 'Antar'); const x = system(g, t, 130, 0, 0, t > 13.9); pil(g, x[2] + 14, 130, x[2] + 100, 130); txt(g, '100 N', x[2] + 64, 100, 18, C.last);
      alfa(g, inn(t, 10.7), ()=>{ txt(g, 'k₁ ·', 150, 300, 24, C.bl); matrise(g, 190, 255, [[1, -1], [-1, 1]], 60, 45, null, 22); txt(g, 'k₂ ·', 470, 300, 24, C.or); matrise(g, 510, 255, [[1, -1], [-1, 1]], 60, 45, null, 22); txt(g, 'nodene 1 og 2', 250, 370, 16, C.st, 'center', 500); txt(g, 'nodene 2 og 3', 570, 370, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 13.9), ()=>txt(g, '100 N/mm', 250, 398, 19, C.bl)); alfa(g, inn(t, 16), ()=>txt(g, '50 N/mm', 570, 398, 19, C.or)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const x = system(g, t, 110, 0, 0, true); alfa(g, inn(t, 20.56), ()=>sirkel(g, x[1], 110, 18, null, C.last, 3.5, [6, 4]));
      txt(g, 'K =', 190, 300, 26, C.sv); const u = inn(t, 19.2);
      alfa(g, u, ()=>matrise(g, 240, 210, [[100, -100, 0], [-100, t > 26.3 ? 150 : '100+50', -50], [0, -50, 50]], 110, 60, (i, j)=>i < 2 && j < 2 && !(i === 1 && j === 1) ? {c:C.bl} : i > 0 && j > 0 && !(i === 1 && j === 1) ? {c:C.or} : i === 1 && j === 1 ? {c:C.last, bak:t > 20.56 ? 'rgba(209,68,47,0.14)' : null} : {c:C.gra}, 22));
      alfa(g, inn(t, 23.4), ()=>txt(g, 'node 2 deles: stivhetene legges sammen', 405, 420, 17, C.last)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const x = system(g, t, 110, 0, 0, true); alfa(g, inn(t, 29.36), ()=>txt(g, 'u₁ = 0', x[0] + 6, 178, 20, C.last));
      txt(g, 'K =', 190, 300, 26, C.sv); matrise(g, 240, 210, [[100, -100, 0], [-100, 150, -50], [0, -50, 50]], 110, 60, (i, j)=>i === 0 || j === 0 ? {c:t > 31.1 ? C.gra : C.sv} : {c:C.sv}, 22);
      alfa(g, inn(t, 31.1), ()=>{ linje(g, 236, 240, 574, 240, C.last, 4); linje(g, 295, 206, 295, 394, C.last, 4); });
      alfa(g, inn(t, 32.88), ()=>{ txt(g, 'uten veggen:', 680, 250, 17, C.st, 'center', 500); const d = 20*Math.sin(t*2.2); fjaer(g, 620 + d, 680 + d, 300, C.gra); fjaer(g, 680 + d, 740 + d, 300, C.gra); pil(g, 660, 340, 700, 340, C.gra, 2.5); pil(g, 700, 356, 660, 356, C.gra, 2.5); txt(g, 'singulær K', 680, 390, 18, C.last); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const u2 = 30*ph(t, 38.96, 40.6), u3 = 30*ph(t, 38.96, 40.6) + 60*ph(t, 41.4, 42.8), x = system(g, t, 150, u2, u3, true); pil(g, x[2] + 14, 150, x[2] + 90, 150); txt(g, '100 N', x[2] + 56, 120, 18, C.last);
      [330, 530].forEach(xx=>linje(g, xx, 190, xx, 215, C.gra, 2, [4, 4]));
      alfa(g, inn(t, 39.6), ()=>{ pil(g, 330, 222, 330 + Math.max(u2, 12), 222, C.sv, 2.5); txt(g, 'u₂ = 1 mm', 345, 246, 19, C.sv); }); alfa(g, inn(t, 41.8), ()=>{ pil(g, 530, 222, 530 + Math.max(u3, 12), 222, C.sv, 2.5); txt(g, 'u₃ = 3 mm', 575, 246, 19, C.sv); });
      alfa(g, inn(t, 43.28), ()=>{ txt(g, 'kraft = k · forlengelse', 400, 300, 19, C.st, 'center', 500); }); alfa(g, inn(t, 45.9), ()=>{ txt(g, '100 · 1 = 100 N', 250, 336, 21, C.bl); txt(g, '50 · 2 = 100 N', 550, 336, 21, C.or); });
      alfa(g, inn(t, 48.7), ()=>{ pil(g, 118, 150, 50, 150, C.gr, 4); txt(g, 'R = 100 N', 78, 110, 18, C.gr); });
      alfa(g, inn(t, 51.6), ()=>merke(g, 'samme oppskrift, millioner av frihetsgrader', 400, 400, C.sv, 19)); },
  ];

  // ---------- Lineært eller ikke-lineært ----------
  function klemt(g, x1, x2, y, loft, c, lw, dash){ const pts = []; for(let i = 0; i <= 40; i++){ const s = i/40, u = s < 0.5 ? s*2 : (1 - s)*2; pts.push([x1 + (x2 - x1)*s, y - loft*(3*u*u - 2*u*u*u)]); } sti(g, pts, c, lw, dash); }
  const ulin = [
    (g, t)=>{ tag(g, 'Antar'); const kort = (x, s, tt, tegn)=>alfa(g, inn(t, tt), ()=>{ rekt(g, x - 105, 120, 210, 190, '#f6f8fa', C.gra, 2); tegn(x, 215); txt(g, s[0], x, 340, 19, C.sv); if(s[1]) txt(g, s[1], x, 364, 19, C.sv); });
      kort(140, ['små forskyvninger'], 3.44, (x, y)=>{ linje(g, x - 80, y, x + 80, y, C.gra, 2, [5, 4]); klemt(g, x - 80, x + 80, y, -7, C.st, 6); });
      kort(400, ['materiale som', 'ikke flyter'], 4.8, (x, y)=>{ graf(g, x - 70, y + 60, 150, 120, 'ε', 'σ'); linje(g, x - 70, y + 60, x + 50, y - 40, C.bl, 3.5); });
      kort(660, ['kontakt som', 'ikke endrer seg'], 6.8, (x, y)=>toblokker(g, x, y + 10, 0, 0)); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); graf(g, 90, 360, 300, 260, 'last', 'respons'); linje(g, 90, 360, 350, 130, C.bl, 3.5);
      alfa(g, inn(t, 11.44), ()=>{ [[0.45, 'F', 'δ'], [0.9, '2F', '2δ']].forEach(q=>{ const x = 90 + 260*q[0], y = 360 - 230*q[0]; linje(g, x, 360, x, y, C.gra, 1.5, [5, 4]); linje(g, 90, y, x, y, C.gra, 1.5, [5, 4]); sirkel(g, x, y, 6, C.bl); txt(g, q[1], x, 380, 17, C.last); txt(g, q[2], 70, y, 17, C.bl); }); });
      alfa(g, inn(t, 13.5), ()=>{ merke(g, 'superposisjon', 600, 130, C.gr, 19); txt(g, 'lasttilfelle 1', 600, 190, 19, C.sv); txt(g, '+', 600, 222, 24, C.sv); txt(g, 'lasttilfelle 2', 600, 254, 19, C.sv); linje(g, 520, 280, 680, 280, C.sv, 2.5); txt(g, 'summen', 600, 308, 21, C.gr); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Øving 3: T-stub, plate 1000 × 200 × 7 mm, 2 kN', 400, 62, 15, C.st, 'center', 500); const u = ph(t, 22.9, 24.6), L = 86*u;
      fast(g, 110, 250, 330); fast(g, 690, 250, 330, 1); linje(g, 110, 290, 690, 290, C.gra, 1.5, [6, 5]); klemt(g, 110, 690, 290, L, C.st, 7); linje(g, 400, 290 - L, 400, 290 - L - 60, C.st, 7); pil(g, 400, 290 - L - 64, 400, 290 - L - 110); txt(g, '2 kN', 436, 290 - L - 92, 18, C.last, 'left');
      alfa(g, inn(t, 20.64), ()=>{ txt(g, 't = 7 mm', 200, 330, 20, C.sv); });
      alfa(g, inn(t, 24.5), ()=>{ linje(g, 330, 290, 330, 290 - L, C.bl, 2.5); linje(g, 322, 290 - L, 338, 290 - L, C.bl, 2.5); txt(g, 'løft 8,6 mm', 262, 250 - L/2, 20, C.bl); });
      alfa(g, inn(t, 26.4), ()=>merke(g, 'løftet er større enn tykkelsen', 400, 390, C.last, 19)); txt(g, 'løftet er tegnet overdrevet', W - 16, H - 14, 13, C.gra, 'right', 500); },
    (g, t)=>{ tag(g, 'Taper', C.last); const u = ph(t, 33, 34.6), L = mix(86, 59, u); fast(g, 110, 210, 290); fast(g, 690, 210, 290, 1); klemt(g, 110, 690, 250, 86, C.gra, 4, [8, 6]); klemt(g, 110, 690, 250, L, C.bl, 7); linje(g, 400, 250 - L, 400, 250 - L - 50, C.bl, 7);
      txt(g, 'lineær', 560, 150, 17, C.gra); alfa(g, inn(t, 28.7), ()=>txt(g, 'store forskyvninger på', 180, 80, 18, C.bl, 'left'));
      alfa(g, inn(t, 30.6), ()=>{ [[200, 1], [600, -1]].forEach(q=>{ const y = 250 - L*0.32; pil(g, q[0] + 26*q[1], y + 2, q[0] - 26*q[1], y + 12*1.2, C.or, 3.5); }); txt(g, 'strekk i platen, som et tau', 400, 318, 18, C.or); });
      alfa(g, inn(t, 33), ()=>txt(g, 'løft 8,6 → 5,9 mm', 170, 368, 20, C.bl)); alfa(g, inn(t, 36), ()=>txt(g, 'bøyespenning −27 %', 170, 400, 20, C.bl));
      alfa(g, inn(t, 39.5), ()=>{ pil(g, 100, 250, 40, 250, C.last, 4); pil(g, 700, 250, 760, 250, C.last, 4); txt(g, '23 kN', 62, 222, 19, C.last); txt(g, '23 kN', 738, 222, 19, C.last); txt(g, 'horisontal reaksjon: 23 kN', 600, 368, 20, C.last); });
      alfa(g, inn(t, 43.84), ()=>txt(g, 'lineært: 0,03 kN', 600, 400, 20, C.gra)); },
    (g, t)=>{ tag(g, 'Taper', C.last); graf(g, 90, 370, 360, 280, 'forskyvning', 'last'); const f = s=>1 - Math.pow(1 - s, 2.2), X = s=>90 + 320*s, Y = s=>370 - 240*f(s); kurve(g, 90, 370, 320, 240, f, 1, C.bl, 3.5);
      [0.25, 0.5, 0.75, 1].forEach((v, i)=>alfa(g, inn(t, 47.9 + i*0.35), ()=>{ let s = 0; for(let k = 0; k < 40; k++){ s += (v - f(s))*0.3; } linje(g, 90, 370 - 240*v, X(s), 370 - 240*v, C.gra, 1.5, [5, 4]); sirkel(g, X(s), 370 - 240*v, 6, C.last); }));
      alfa(g, inn(t, 48), ()=>txt(g, 'last i steg', 340, 250, 17, C.last, 'center')); alfa(g, inn(t, 50), ()=>{ const y = 370 - 240*0.5; sti(g, [[X(0.12), Y(0.12)], [X(0.2), y], [X(0.2), Y(0.2)], [X(0.26), y], [X(0.26), Y(0.26)], [X(0.285), y]], C.or, 2.5); txt(g, 'iterasjon til likevekt', 340, 300, 17, C.or); });
      alfa(g, inn(t, 52.7), ()=>{ txt(g, '× 2', 590, 180, 34, C.sv); kryss(g, 670, 180, 36); txt(g, 'LT1 + LT2', 600, 290, 26, C.sv); kryss(g, 710, 290, 36); txt(g, 'kan ikke skaleres eller summeres', 620, 380, 17, C.last); }); illustr(g); },
  ];

  // ---------- Hvilken spenning leser du? ----------
  const farge = v=>`hsl(${mix(215, 8, v)},70%,52%)`;
  function plott(g, x, y, w, h, fn){ const n = 12; for(let i = 0; i < n; i++) for(let j = 0; j < 5; j++) rekt(g, x + w*i/n, y + h*j/5, w/n + 0.6, h/5 + 0.6, farge(fn((i + 0.5)/n, (j + 0.5)/5))); rekt(g, x, y, w, h, null, C.st, 2.5); }
  function boybjelke(g, x, y, w, h, topp, bunn){ rekt(g, x, y, w, h/2, topp); rekt(g, x, y + h/2, w, h/2, bunn); rekt(g, x, y, w, h, null, C.st, 2.5); linje(g, x, y + h/2, x + w, y + h/2, C.hv, 1.5, [6, 5]); boks(g, x + 10, y + h); rulle(g, x + w - 10, y + h); pil(g, x + w/2, y - 50, x + w/2, y - 6); }
  const spenning = [
    (g, t)=>{ tag(g, 'Antar'); const navn = ['von Mises', 'σ₁', 'σx'], fn = [(a, b)=>0.25 + 0.7*Math.abs(b - 0.5)*2*(1 - 0.5*a), (a, b)=>0.15 + 0.8*b*(1 - 0.4*a), (a, b)=>0.5 + 0.45*(b - 0.5)*2*(1 - 0.5*a)];
      navn.forEach((s, i)=>alfa(g, inn(t, 0.4 + i*0.9), ()=>{ plott(g, 50 + i*250, 150, 200, 90, fn[i]); alfa(g, inn(t, 3.2 + i*0.5), ()=>txt(g, s, 150 + i*250, 275, 21, C.sv)); }));
      alfa(g, inn(t, 5.8), ()=>txt(g, 'samme modell, tre forskjellige plott', 400, 350, 21, C.bl)); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); merke(g, 'von Mises', 150, 80, C.bl, 20); rekt(g, 80, 150, 90, 90, C.lys, C.st, 2.5); pil(g, 170, 195, 215, 195, C.last, 3); pil(g, 80, 195, 35, 195, C.last, 3); pil(g, 125, 150, 125, 112, C.or, 3); pil(g, 125, 240, 125, 278, C.or, 3); pil(g, 92, 142, 158, 142, C.gr, 2.5); pil(g, 178, 228, 178, 162, C.gr, 2.5);
      alfa(g, inn(t, 9.2), ()=>{ pil(g, 235, 195, 300, 195, C.sv, 3); });
      alfa(g, inn(t, 10.5), ()=>{ txt(g, 'σvM', 350, 195, 30, C.bl); txt(g, 'ett tall', 350, 232, 17, C.st, 'center', 500); });
      alfa(g, inn(t, 12.4), ()=>{ linje(g, 460, 330, 720, 330, C.sv, 2.5); rekt(g, 500, 330 - 110, 70, 110, C.bl); txt(g, 'σvM', 535, 350, 17, C.st); linje(g, 470, 330 - 180, 720, 330 - 180, C.last, 3, [9, 6]); txt(g, 'flytegrensen', 655, 330 - 198, 18, C.last); });
      alfa(g, inn(t, 14), ()=>txt(g, 'stål og andre seige materialer', 590, 392, 17, C.st, 'center', 500));
      alfa(g, inn(t, 17.3), ()=>merke(g, 'alltid positiv', 170, 330, C.last, 19)); alfa(g, inn(t, 19.5), ()=>txt(g, 'strekk eller trykk? Det ser du ikke', 200, 372, 17, C.sv)); illustr(g); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const u = ph(t, 22.4, 23.6); boybjelke(g, 60, 150, 300, 90, u < 0.5 ? farge(0.95) : farge(0.05), farge(0.95)); merke(g, u < 0.5 ? 'von Mises' : 'hovedspenning', 210, 70, u < 0.5 ? C.bl : C.gr, 19);
      alfa(g, u, ()=>{ txt(g, '−  trykk', 210, 172, 19, C.hv); txt(g, '+  strekk', 210, 218, 19, C.hv); });
      alfa(g, inn(t, 25), ()=>txt(g, 'når retningen betyr noe:', 590, 130, 19, C.sv));
      [['trykk', 'knekking', 27.6, farge(0.05)], ['strekk', 'utmatting', 29, farge(0.95)], ['strekk', 'sprø materialer', 30.6, farge(0.95)]].forEach((q, i)=>alfa(g, inn(t, q[2]), ()=>{ merke(g, q[0], 500, 185 + i*52, q[3], 18); pil(g, 548, 185 + i*52, 580, 185 + i*52, C.sv, 2.5); txt(g, q[1], 594, 185 + i*52, 20, C.sv, 'left'); })); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const ver = [0.2, 0.34, 0.55, 1], x0 = 170, w = 110;
      alfa(g, inn(t, 34.4), ()=>{ txt(g, 'umidlet', 150, 135, 19, C.sv, 'right'); ver.forEach((v, i)=>{ rekt(g, x0 + i*w, 100, w, 70, farge(v), C.sv, 2); }); txt(g, 'én verdi per element', 390, 78, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 37.84), ()=>{ txt(g, 'midlet', 150, 255, 19, C.sv, 'right'); const gr = g.createLinearGradient(x0, 0, x0 + 4*w, 0); ver.forEach((v, i)=>gr.addColorStop(i/3, farge(v))); g.fillStyle = gr; g.fillRect(x0, 220, 4*w, 70); rekt(g, x0, 220, 4*w, 70, null, C.sv, 2); [1, 2, 3].forEach(i=>linje(g, x0 + i*w, 220, x0 + i*w, 290, C.sv, 1.5)); txt(g, 'hoppene er glattet ut', 390, 312, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 41.28), ()=>{ sirkel(g, x0 + 3*w, 135, 46, null, C.last, 3.5, [7, 5]); });
      alfa(g, inn(t, 43.1), ()=>{ txt(g, 'stort hopp', 700, 110, 19, C.last); pil(g, 660, 124, x0 + 3*w + 50, 135, C.last, 3); merke(g, 'for grovt mesh akkurat her', 590, 390, C.last, 19); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Semesteroppgaven: A-rammen, bjelkemodellen', 400, 62, 16, C.st, 'center', 500); const y0 = 370, sk = 0.72, x = 150;
      linje(g, x - 30, y0, x + 300, y0, C.sv, 2.5);
      alfa(g, inn(t, 49.2), ()=>{ linje(g, x - 30, y0 - 338*sk, x + 300, y0 - 338*sk, C.last, 3, [9, 6]); txt(g, 'tillatt 338 MPa', x + 310, y0 - 338*sk, 20, C.last, 'left'); });
      alfa(g, inn(t, 51.9), ()=>{ linje(g, x - 30, y0 - 355*sk, x + 300, y0 - 355*sk, C.gra, 2, [5, 5]); txt(g, 'flytegrense 355 MPa', x + 310, y0 - 355*sk - 22, 16, C.st, 'left', 500); txt(g, '355 / 1,05 = 338', x + 310, y0 - 338*sk + 28, 18, C.sv, 'left'); });
      alfa(g, inn(t, 56.2), ()=>{ const h = 83*sk*ph(t, 56.3, 57.4); rekt(g, x + 90, y0 - h, 90, h, C.bl); txt(g, '83 MPa', x + 135, y0 - 83*sk - 20, 24, C.bl); txt(g, 'største spenning i bjelkene', x + 135, y0 + 22, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 57.6), ()=>txt(g, '25 % utnyttelse', x + 310, y0 - 83*sk, 20, C.bl, 'left'));
      alfa(g, inn(t, 58.5), ()=>merke(g, 'her avgjør ikke meshet konklusjonen', 400, 425, C.gr, 18)); },
  ];

  // ---------- Registrering ----------
  const seg = (id, tider, titler)=>M[id].map((tekst, i)=>S1(tider[i], titler[i], tekst));
  VD.leggTil({id:'d-konv', forelder:'mesh', deler:[1, 2], tittel:'Konvergens: når er meshet fint nok?', steg:'Dybde', d:62.9, plakat:36.5, scener:konv, seg:seg('d-konv', [0, 9.04, 20.88, 37.44, 49.84], ['Halver og regn på nytt', 'Deformasjonen i øving 3', 'Spenningen ved hullet', 'Se på hoppene', 'h- og p-forfining']),
    oppg:'Hvordan gjør du en konvergensstudie, og hvordan avgjør du at løsningen har konvergert?', stikk:['Halver elementstørrelsen, regn på nytt og se hvor mye resultatet endrer seg', 'Deformasjon konvergerer raskt: 0,67 → 0,69 mm i øving 3', 'Spenningen ved hullet: 229, 410, 443, 459, 465 MPa', 'Hoppene blir mindre: 181, 33, 16, 6 MPa', 'Konvergert når hoppet ikke endrer konklusjonen', 'h-forfining: mindre elementer. p-forfining: høyere polynomgrad', 'Kontroller konvergens der du leser av resultatet']});
  VD.leggTil({id:'d-sing', forelder:'mesh', deler:[3], tittel:'Singularitet eller spenningskonsentrasjon?', steg:'Dybde', d:58.88, plakat:35.5, scener:sing, seg:seg('d-sing', [0, 10.4, 22.4, 36.64, 47.04], ['To røde flekker', 'Spenningskonsentrasjon', 'Singularitet', 'Testen', 'Hva gjør du med den?']),
    oppg:'Du ser en rød flekk i et hjørne. Hvordan avgjør du om tallet kan brukes, og hva gjør du hvis det ikke kan det?', stikk:['Spenningskonsentrasjon: har en radius (hull, avrunding) og konvergerer. Hullet i øving 3: 465 MPa', 'Singularitet: ingen radius (skarpt hjørne, skallkryss, punktlast, fast kant). Øker uten grense', 'T-stubben: ca. 10 MPa opp for hver halvering, flater aldri ut', 'Test: blir hoppene mindre, er det konsentrasjon. Like store: singularitet', 'Les spenningen et par platetykkelser unna, eller modeller radien eller sveisen', 'Tallet i selve hjørnet rapporteres aldri']});
  VD.leggTil({id:'d-kontakt', forelder:'rand', deler:[], tittel:'Kontakt, bolter og hevarm', steg:'Dybde', d:56.88, plakat:39.5, scener:kontakt, seg:seg('d-kontakt', [0, 6.96, 20.08, 31.84, 46.88], ['Hva er kontakt?', 'De fire kontakttypene', 'Bonded i en boltet flens', 'Hevarmvirkning', 'Flensen på A-rammen']),
    oppg:'Hvilke kontakttyper finnes, hvilke er ikke-lineære, og hva er hevarmvirkning?', stikk:['Bonded: limt. No Separation: kan gli, ikke åpne seg. Begge lineære', 'Frictionless og Rough kan åpne seg: ikke-lineær analyse', 'Bonded der flensen egentlig åpner seg: for stiv forbindelse, for små boltkrefter', 'Hevarm (prying): flensen vipper om kanten, og kanttrykket Q kommer i tillegg i bolten', 'Boltkraften blir større enn last delt på antall bolter', 'Flensen på A-rammen: håndoverslag 22 kN, solid med åpen kontakt 35 kN']});
  VD.leggTil({id:'d-stivhet', forelder:'los', deler:[1], tittel:'Stivhetsmatrisen: to fjærer regnet for hånd', steg:'Dybde', d:55.92, plakat:26.6, scener:stivhet, seg:seg('d-stivhet', [0, 8.72, 18.96, 27.2, 37.68], ['To fjærer i serie', 'Elementmatrisene', 'Sett sammen til K', 'Randbetingelsen', 'Løs og regn tilbake']),
    oppg:'Vis hvordan to fjærer i serie settes sammen til en stivhetsmatrise og løses.', stikk:['Hver fjær: k · [[1, −1], [−1, 1]] mellom sine to noder', 'Sammensetting: den delte noden får k₁ + k₂ = 150', 'Randbetingelse u₁ = 0: rad og kolonne 1 strykes. Uten den er K singulær', 'Løsning: u₂ = 1 mm, u₃ = 3 mm', 'Fjærkraft = k · forlengelse = 100 N i begge. Reaksjon i veggen 100 N', 'Programmet gjør det samme med millioner av frihetsgrader']});
  VD.leggTil({id:'d-ulin', forelder:'los', deler:[3], tittel:'Lineært eller ikke-lineært?', steg:'Dybde', d:56.16, plakat:42.5, scener:ulin, seg:seg('d-ulin', [0, 8.96, 16.4, 28.56, 47.12], ['Tre antakelser', 'Skalering og superposisjon', 'T-stubben: løft større enn tykkelsen', 'Store forskyvninger slått på', 'Prisen']),
    oppg:'Hva forutsetter en lineær analyse, og hva skjedde i T-stubben da store forskyvninger ble slått på?', stikk:['Lineært: små forskyvninger, lineært materiale, kontakt som ikke endrer seg', 'Da kan resultater skaleres og lasttilfeller summeres', 'T-stubben: løft 8,6 mm på en 7 mm plate', 'Med store forskyvninger: løft 5,9 mm, bøyespenning −27 %, 23 kN horisontal reaksjon (membranvirkning)', 'Ikke-lineært: last i steg, iterasjon til likevekt (Newton-Raphson)', 'Resultatene kan ikke skaleres eller summeres']});
  VD.leggTil({id:'d-spenning', forelder:'kontroll', deler:[4], tittel:'Hvilken spenning leser du?', steg:'Dybde', d:61.04, plakat:31.5, scener:spenning, seg:seg('d-spenning', [0, 7.68, 22.32, 32.72, 47.28], ['Flere spenninger', 'Von Mises', 'Hovedspenninger', 'Midlet og umidlet', 'A-rammen mot tillatt spenning']),
    oppg:'Når bruker du von Mises, når bruker du hovedspenninger, og hva forteller forskjellen mellom midlet og umidlet spenning?', stikk:['Von Mises: ett tall mot flytegrensen, for seige materialer. Alltid positiv', 'Hovedspenninger beholder fortegnet: trykk (knekking), strekk (utmatting, sprø materialer)', 'Umidlet: én verdi per element. Midlet: glattet over nodene', 'Stor forskjell mellom midlet og umidlet: for grovt mesh der', 'A-rammen: tillatt 355 / 1,05 = 338 MPa, største spenning 83 MPa (25 %)']});
  const ktr = VD.liste.find(v=>v.id === 'kontroll'); if(ktr && ktr.seg[3]) ktr.seg[3].dyp = 'd-sing';
})();
