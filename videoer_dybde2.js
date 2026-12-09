// Dybdevideoer, del 2: singularitet, konvergens, kontakt og bolter, stivhetsmatrisen, ikke-lineær analyse og spenningstyper.
// Samme mal som videoer_dybde.js. Etter tilbakemelding 08.12 er tallene og semesteroppgaven tatt ut: videoene forklarer pensum
// med generelle eksempler, og kurver og søyler er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {W, H, C, ph, mix, inn, vis, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, boks, rulle, nett, hake, kryss, merke, graf, kurve, illustr, visning3, S1} = VD.T;
  const {tag, kam, fl, l3, kvart, helplate, elem, boyf, BL, RO, ORA} = VD.D;
  const PI = Math.PI, M = {
    'd-konv':["Hvordan viser du at meshet er fint nok? Du halverer elementstørrelsen, regner på nytt, og ser hvor mye resultatet endrer seg.","I øvingen med plate med hull gikk vi fra femti millimeter ned til tre millimeter. Deformasjonen endret seg nesten ikke: fra null komma sekstisju til null komma sekstini millimeter.","Spenningen ved hullet var en annen historie. Med femti millimeter elementer ga modellen to hundre og tjueni megapascal. Med tjuefem ga den fire hundre og ti. Så fire hundre og førtitre, fire hundre og femtini, og til slutt fire hundre og sekstifem.","Se på hoppene. De blir mindre for hver gang: hundre og åtti, trettitre, seksten, seks. Når hoppet er lite nok til at det ikke endrer konklusjonen din, har løsningen konvergert.","Det finnes to måter å forfine på. H-forfining gir mindre elementer. P-forfining gir høyere polynomgrad i de samme elementene. Og husk: sjekk konvergens der du leser av resultatet."],
    'd-sing':["To røde flekker i plottet kan se like ut, men være helt forskjellige. Den ene er en spenningskonsentrasjon. Den andre er en singularitet.","En spenningskonsentrasjon har en radius. Rundt hullet i platen fra øvingen flatet spenningen ut på fire hundre og sekstifem megapascal. Tallet er ekte, og du kan bruke det.","En singularitet har ingen radius. I T-stubben møtes to skallflater i en skarp linje. Der steg spenningen med omtrent ti megapascal for hver eneste halvering av meshet, uten å flate ut.","Testen er altså enkel. Forfin meshet og se på hoppene. Blir de mindre, er det en konsentrasjon. Holder de seg like store, er det en singularitet.","Hva gjør du med en singularitet? Du leser spenningen et par platetykkelser unna, eller du modellerer den virkelige radien eller sveisen. Tallet i selve hjørnet rapporterer du aldri."],
    'd-kontakt':["Når to deler ligger mot hverandre, må du fortelle programmet hva som skjer i flaten. Det er kontakten.","Bonded limer flatene sammen. No Separation lar dem gli, men ikke åpne seg. Begge er lineære. Frictionless og Rough kan åpne seg, og da blir analysen ikke-lineær.","Valget betyr mye i en boltet flens. Når flensen trekkes, vil den åpne seg. Med Bonded får den ikke lov. Forbindelsen blir for stiv, og boltkreftene blir for små.","Med kontakt som kan åpne seg, ser du hevarmvirkningen. Flensen vipper om kanten sin, og kanten trykker mot underlaget. Det trykket må bolten også bære, så boltkraften blir større enn lasten delt på antall bolter.","I flensen på A-rammen ga håndoverslaget tjueto kilonewton i strekk per bolt. Solidmodellen med åpen kontakt ga trettifem i den hardest belastede."],
    'd-stivhet':["La oss regne ett eksempel helt ut. To fjærer i serie, festet i veggen til venstre, med en kraft på hundre newton i enden.","Hver fjær har en stivhet, og en liten matrise som kobler de to endene sine. Den første har stivhet hundre, den andre femti newton per millimeter.","Så settes de sammen. Noden i midten deles av begge fjærene, og der legges stivhetene sammen: hundre pluss femti.","Veggen er en randbetingelse: forskyvningen der er null, så den raden strykes. Uten den kan matrisen ikke løses, fordi fjærene kunne fløyet fritt.","Nå løser vi. Midtnoden flytter seg én millimeter, og enden tre millimeter. Kraften i hver fjær er stivheten ganger forlengelsen: hundre newton i begge. Og reaksjonen i veggen er hundre newton. Akkurat slik jobber programmet, bare med millioner av frihetsgrader."],
    'd-ulin':["En lineær analyse bygger på tre antakelser: små forskyvninger, materiale som ikke flyter, og kontakt som ikke endrer seg.","Da kan du skalere og legge sammen. Dobbel last gir dobbel spenning, og to lasttilfeller kan summeres.","T-stubben fra øvingen viser hva som skjer når antakelsen ryker. Platen var sju millimeter tykk, og lineært løftet den seg åtte komma seks millimeter. Det er mer enn tykkelsen.","Med store forskyvninger slått på begynte platen å bære som et tau. Løftet falt til fem komma ni millimeter, og bøyespenningen falt med over en firedel. Til gjengjeld dukket det opp tjuetre kilonewton horisontalt i hver innspenning. Lineært var den kraften nesten null.","Prisen er at lasten må settes på i steg, og programmet itererer seg fram til likevekt. Og du kan ikke lenger skalere eller legge sammen resultater."],
    'd-spenning':["Et spenningsplott viser ikke spenningen. Det viser én av flere spenninger, og du må vite hvilken.","Von Mises slår sammen alle komponentene til ett tall, som du sammenligner med flytegrensen. Den passer for stål og andre seige materialer. Men den er alltid positiv, så den skjuler om det er strekk eller trykk.","Hovedspenningene beholder fortegnet. Dem bruker du når retningen betyr noe: trykk ved knekking, strekk ved utmatting og i sprø materialer.","Så er det midlingen. Programmet regner spenningen i hvert element for seg. Midlet plott glatter ut hoppene mellom elementene. Umidlet viser dem. Er forskjellen stor, er meshet for grovt akkurat der.","I A-rammen var tillatt spenning tre hundre og trettiåtte megapascal: flytegrensen tre hundre og femtifem delt på en materialfaktor. Bjelkene lå på åttitre. Da er det ikke meshet som avgjør konklusjonen."]};
  Object.assign(M, {"d-konv": ["Hvordan vet du at meshet er fint nok? Du halverer elementstørrelsen, regner på nytt, og ser hvor mye resultatet endrer seg.", "Ta en plate med et hull. Se først på deformasjonen. Den endrer seg nesten ikke når meshet blir finere. Deformasjon konvergerer raskt.", "Spenningen ved hullkanten er en annen historie. Med grovt mesh er den altfor lav. For hver forfining stiger den, men litt mindre for hver gang, til kurven flater ut.", "Se på hoppene mellom hver beregning. De blir mindre og mindre. Når hoppet er så lite at det ikke endrer konklusjonen din, har løsningen konvergert.", "Det finnes to måter å forfine på. H-forfining gir mindre elementer. P-forfining gir høyere polynomgrad i de samme elementene. Og husk: sjekk konvergens der du leser av resultatet."], "d-sing": ["To røde flekker i plottet kan se like ut, men være helt forskjellige. Den ene er en spenningskonsentrasjon. Den andre er en singularitet.", "En spenningskonsentrasjon har en radius. Tenk på kanten av et hull. Når du forfiner meshet, stiger spenningen først, og så flater den ut. Det tallet er ekte, og du kan bruke det.", "En singularitet har ingen radius. Tenk på to plater som møtes i et skarpt hjørne. Der stiger spenningen like mye for hver eneste forfining, og den flater aldri ut.", "Testen er altså enkel. Forfin meshet og se på hoppene. Blir de mindre, er det en konsentrasjon. Holder de seg like store, er det en singularitet.", "Hva gjør du med en singularitet? Du leser spenningen et par platetykkelser unna, eller du modellerer den virkelige radien eller sveisen. Tallet i selve hjørnet rapporterer du aldri."], "d-kontakt": ["Når to deler ligger mot hverandre, må du fortelle programmet hva som skjer i flaten. Det er kontakten.", "Bonded limer flatene sammen. No Separation lar dem gli, men ikke åpne seg. Begge er lineære. Frictionless og Rough kan åpne seg, og da blir analysen ikke-lineær.", "Valget betyr mye i en boltet flens. Når flensen trekkes, vil den åpne seg. Med Bonded får den ikke lov. Forbindelsen blir for stiv, og boltkreftene blir for små.", "Med kontakt som kan åpne seg, ser du hevarmvirkningen. Flensen vipper om kanten sin, og kanten trykker mot underlaget. Det trykket må bolten også bære, så boltkraften blir større enn lasten delt på antall bolter.", "Derfor gir et enkelt håndoverslag, der lasten bare deles på antall bolter, for lav boltkraft. En modell med kontakt som kan åpne seg, viser den ekstra kraften."], "d-stivhet": ["La oss se hvordan programmet bygger opp likningene, med det enkleste eksempelet som finnes. To fjærer i serie, festet i en vegg, med en kraft i enden.", "Hver fjær har en stivhet, k. Og hver fjær har en liten matrise som kobler sammen de to endene sine.", "Så settes de sammen til én stor matrise. Noden i midten deles av begge fjærene. Der legges stivhetene sammen.", "Veggen er en randbetingelse. Forskyvningen der er null, så den raden og kolonnen strykes. Uten veggen kan ikke matrisen løses, fordi fjærene kunne fløyet fritt.", "Nå kan likningene løses for forskyvningene. Fra forskyvningene finner vi forlengelsen i hver fjær, og fra den kraften. Til slutt gir veggen reaksjonskraften. Akkurat slik jobber programmet, bare med millioner av frihetsgrader."], "d-ulin": ["En lineær analyse bygger på tre antakelser: små forskyvninger, materiale som ikke flyter, og kontakt som ikke endrer seg.", "Da kan du skalere og legge sammen. Dobbel last gir dobbel spenning, og to lasttilfeller kan summeres.", "Tenk på en tynn plate som er holdt fast i begge ender og løftes på midten. Regner du lineært, kan løftet bli større enn selve platetykkelsen. Da er ikke forskyvningene små lenger.", "Slår du på store forskyvninger, begynner platen å bære som et tau. Den strekkes, og blir stivere. Løftet blir mindre, og bøyespenningen faller. Til gjengjeld dukker det opp store horisontale krefter i innspenningene. Dem ser du ikke i en lineær analyse.", "Prisen er at lasten må settes på i steg, og programmet itererer seg fram til likevekt. Og du kan ikke lenger skalere eller legge sammen resultater."], "d-spenning": ["Et spenningsplott viser ikke spenningen. Det viser én av flere spenninger, og du må vite hvilken.", "Von Mises slår sammen alle komponentene til ett tall, som du sammenligner med flytegrensen. Den passer for stål og andre seige materialer. Men den er alltid positiv, så den skjuler om det er strekk eller trykk.", "Hovedspenningene er strekket og trykket i de retningene der materialet bare dras eller klemmes, uten skjær. De beholder fortegnet: pluss er strekk, og minus er trykk. Dem bruker du når retningen betyr noe: trykk ved knekking, strekk ved utmatting og i sprø materialer.", "Så er det tre måter å vise spenningen på. Programmet regner spenningen i hvert element for seg, så i en node som deles av flere elementer, finnes det flere verdier. Unaverage viser hvert element sine egne verdier, med hopp mellom naboene. Average tar gjennomsnittet i noden, og gir et glatt plott. Mean viser ett gjennomsnitt for hvert element. Viser de tre omtrent det samme, er meshet fint nok. Spriker de, er meshet for grovt akkurat der.", "Til slutt sammenligner du med tillatt spenning: flytegrensen delt på en materialfaktor. Ligger spenningen langt under, er det ikke meshet som avgjør konklusjonen. Ligger den tett opptil, må du være nøye."]});
  // Scenene er tegnet mot en eldre tidslinje. omtid spiller dem av mot den nye talen, del for del.
  const omtid = (sc, gT, gD, nT, nD)=>sc.map((f, i)=>(g, t)=>{ const a = nT[i], b = i + 1 < nT.length ? nT[i + 1] : nD, A = gT[i], B = i + 1 < gT.length ? gT[i + 1] : gD; return f(g, A + (B - A)*Math.max(0, Math.min(1.05, (t - a)/(b - a)))); });
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  // Søyler med tall over. v = verdier, tider = når hver søyle kommer.
  function soyler(g, t, x, y0, v, sk, tider, c, b, enhet){ v.forEach((a, i)=>alfa(g, inn(t, tider[i], 0.35), ()=>{ const h = Math.max(3, a*sk); rekt(g, x + i*(b + 16), y0 - h, b, h, c); if(enhet !== false) txt(g, String(a).replace('.', ',') + (enhet || ''), x + i*(b + 16) + b/2, y0 - h - 14, 17, C.sv); })); linje(g, x - 12, y0, x + v.length*(b + 16), y0, C.sv, 2.5); }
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
      alfa(g, inn(t, 13.5), ()=>{ graf(g, 440, 360, 320, 270, 'finere mesh', 'spenning ved hullkanten'); txt(g, 'Eksempel: kanten av et hull', 600, 62, 15, C.st, 'center', 500); });
      punkter(g, t, 440, 360, 300, 240, [229, 410, 443, 459, 465], 500, [14, 14.5, 15, 15.5, 16], C.gr);
      alfa(g, inn(t, 16.9), ()=>{ linje(g, 440, 360 - 240*465/500, 750, 360 - 240*465/500, C.gr, 2, [8, 6]); txt(g, 'flater ut', 690, 110, 22, C.gr); });
      alfa(g, inn(t, 19.6), ()=>{ hake(g, 560, 250, 30); txt(g, 'ekte tall', 584, 250, 21, C.gr, 'left'); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const P = kam(205, 250, 110, -0.6 + 0.08*Math.sin(t*0.7), 0.55);
      fl(g, P, [[-1.5, 0, -0.5], [1.5, 0, -0.5], [1.5, 0, 0.5], [-1.5, 0, 0.5]], C.lys, C.st, 2.5); fl(g, P, [[0, 0, -0.5], [0, 0, 0.5], [0, 1, 0.5], [0, 1, -0.5]], 'rgba(213,221,229,0.92)', C.st, 2.5); l3(g, P, [0, 0, -0.5], [0, 0, 0.5], C.last, 6);
      txt(g, 'Eksempel: to plater i et skarpt hjørne', 205, 62, 15, C.st, 'center', 500);
      alfa(g, inn(t, 24), ()=>{ const p = P([0, 0, 0.5]); txt(g, 'skarp linje: r = 0', p[0] + 20, p[1] + 84, 20, C.last); });
      alfa(g, inn(t, 29), ()=>graf(g, 440, 360, 320, 270, 'finere mesh', 'spenning i hjørnet'));
      const pts = punkter(g, t, 440, 360, 280, 240, [7.9, 16.7, 28.8, 41.2, 52.1], 70, [29.5, 30.1, 30.7, 31.3, 31.9], C.last);
      alfa(g, inn(t, 30.8), ()=>txt(g, 'like stort hopp for hver forfining', 560, 408, 17, C.last));
      alfa(g, inn(t, 34.8), ()=>{ const p = pts[4]; pil(g, p[0] + 8, p[1] - 10, p[0] + 46, p[1] - 56, C.last, 3.5); txt(g, 'flater aldri ut', 640, 110, 19, C.last); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Hopp per forfining', 400, 80, 18, C.sv); illustr(g);
      alfa(g, inn(t, 38.56), ()=>{ txt(g, 'ved et hull (har radius)', 200, 120, 15, C.st, 'center', 500); txt(g, 'i et skarpt hjørne (ingen radius)', 600, 120, 15, C.st, 'center', 500); });
      soyler(g, t, 90, 330, [11.4, 6.6, 3.5, 1.8], 14, [39, 39.4, 39.8, 40.2], C.gr, 40, false); soyler(g, t, 490, 330, [11, 11, 11, 11], 14, [39.2, 39.6, 40, 40.4], C.last, 40, false);
      alfa(g, inn(t, 41.04), ()=>{ merke(g, 'blir mindre: konsentrasjon', 200, 392, C.gr, 18); pil(g, 150, 150, 320, 285, C.gr, 2.5); });
      alfa(g, inn(t, 43.6), ()=>{ merke(g, 'like store: singularitet', 600, 392, C.last, 18); pil(g, 490, 350, 700, 350, C.last, 2.5); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); tlinjer(g, 200, 300, 150, 150); glod(g, 200, 298, 34); linje(g, 170, 300, 230, 300, C.st, 8); linje(g, 200, 300, 200, 270, C.st, 8); glod(g, 200, 298, 22);
      alfa(g, inn(t, 49.36), ()=>{ sirkel(g, 290, 300, 13, null, C.bl, 3.5); linje(g, 200, 330, 290, 330, C.bl, 2); linje(g, 200, 322, 200, 338, C.bl, 2); linje(g, 290, 322, 290, 338, C.bl, 2); txt(g, '2–3 t unna', 245, 352, 18, C.bl); txt(g, 'les her', 300, 262, 19, C.bl); });
      alfa(g, inn(t, 52.5), ()=>{ tlinjer(g, 590, 300, 130, 150); rekt(g, 460, 291, 260, 18, C.lys, C.st, 2); rekt(g, 581, 150, 18, 142, C.lys, C.st, 2); txt(g, 'eller modeller detaljen', 590, 110, 19, C.sv); });
      alfa(g, inn(t, 53.6), ()=>{ g.save(); g.fillStyle = C.gr; g.beginPath(); g.moveTo(599, 291); g.lineTo(625, 291); g.arc(625, 265, 26, PI/2, PI, false); g.closePath(); g.fill(); g.restore(); txt(g, 'radius', 668, 258, 17, C.gr); });
      alfa(g, inn(t, 55), ()=>{ sti(g, [[581, 291], [555, 291], [581, 265]], C.or, 0, null, C.or); txt(g, 'sveis', 520, 258, 17, C.or); });
      alfa(g, inn(t, 56), ()=>{ merke(g, 'tallet i selve hjørnet rapporteres aldri', 400, 410, C.last, 18); }); },
  ];

  // ---------- Konvergens ----------
  const konv = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); [[70, 4, 3, 0.3], [310, 8, 6, 3.04], [550, 16, 12, 5.12]].forEach((q, i)=>alfa(g, inn(t, q[3]), ()=>{ rekt(g, q[0], 130, 180, 135, C.lys, C.st, 2.5); nett(g, q[0], 130, 180, 135, q[1], q[2], C.bl, 1.2); if(i){ pil(g, q[0] - 50, 197, q[0] - 12, 197, C.sv, 3); txt(g, 'halver', q[0] - 31, 172, 16, C.st, 'center', 500); } }));
      alfa(g, inn(t, 6.5), ()=>{ txt(g, 'Hvor mye endrer resultatet seg?', 400, 340, 22, C.bl); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: plate med hull', 400, 62, 15, C.st, 'center', 500); helplate(g, 60, 120, 300, 100, 17); illustr(g);
      alfa(g, inn(t, 11.3), ()=>{ txt(g, 'grovt mesh', 105, 262, 17, C.st); pil(g, 165, 262, 265, 262, C.st, 2.5); txt(g, 'fint mesh', 315, 262, 17, C.bl); });
      alfa(g, inn(t, 14.44), ()=>{ graf(g, 450, 360, 310, 250, 'finere mesh', 'deformasjon'); });
      alfa(g, inn(t, 17), ()=>{ sirkel(g, 480, 360 - 250*0.672/0.8, 7, C.bl); });
      alfa(g, inn(t, 18.5), ()=>{ linje(g, 480, 360 - 250*0.672/0.8, 720, 360 - 250*0.69/0.8, C.bl, 3); sirkel(g, 720, 360 - 250*0.69/0.8, 7, C.bl); });
      alfa(g, inn(t, 19.4), ()=>txt(g, 'nesten uendret', 600, 250, 20, C.gr)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); graf(g, 110, 370, 600, 300, 'finere mesh', 'spenning ved hullkanten'); illustr(g);
      const pts = punkter(g, t, 110, 370, 580, 270, [229, 410, 443, 459, 465], 500, [26.2, 29.9, 31.7, 33.3, 35.5], C.last);
      alfa(g, inn(t, 26.2), ()=>txt(g, 'altfor lav med grovt mesh', pts[0][0] + 24, pts[0][1] + 4, 17, C.last, 'left')); alfa(g, inn(t, 35.5), ()=>txt(g, 'flater ut', pts[4][0] - 30, pts[4][1] + 34, 19, C.gr));
      alfa(g, inn(t, 21), ()=>txt(g, 'Spenningen trenger mye finere mesh enn deformasjonen', 440, 28, 17, C.sv)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Hopp mellom hver beregning', 300, 90, 18, C.sv); soyler(g, t, 150, 350, [181, 60, 22, 7], 1.2, [40.4, 41.5, 42.7, 43.7], C.last, 56, false); illustr(g);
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
  // Én bolt: mutter fast nederst, hodet følger flensen (H = punkt på flensens overside, fi = flensens helning). Skaftet tegnes som en kurve, så bøyingen synes.
  function boltkurve(g, xb, yb, H, fi, c, w, hw, k){ k = k || 0.45; const L = Math.hypot(H[0] - xb, H[1] - yb), nx = -Math.sin(fi), ny = Math.cos(fi);
    g.save(); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath(); g.moveTo(xb, yb); g.bezierCurveTo(xb, yb - L*k, H[0] + nx*L*k, H[1] + ny*L*k, H[0], H[1]); g.stroke();
    g.translate(H[0], H[1]); g.rotate(fi); g.fillStyle = c; g.fillRect(-hw, -hw*0.8, 2*hw, hw*0.8); g.restore(); rekt(g, xb - hw, yb, 2*hw, hw*0.8, c); }
  // T-stub med flens som kan løfte seg. loft = løft på midten (px), a = halv flensbredde. Kantene blir liggende, og boltene strekkes og bøyes.
  function tstub(g, cx, cy, loft, a, bolt){ rekt(g, cx - a - 20, cy, 2*a + 40, 26, '#cfd8e1', C.st, 2.5); const th = 18, w = s=>loft*(1 - Math.pow(Math.abs(s), 1.6)), dw = s=>-loft*1.6*Math.pow(Math.abs(s), 0.6)*Math.sign(s)/a;
    const top = [], bun = []; for(let i = 0; i <= 40; i++){ const s = -1 + 2*i/40, d = dw(s), n = Math.hypot(1, d), x = cx + a*s, y = cy - w(s); bun.push([x, y]); top.unshift([x - d*th/n, y - th/n]); }
    if(loft > 2) sti(g, bun.concat([[cx + a, cy], [cx - a, cy]]), 'rgba(209,68,47,0.0)', 0.1, null, 'rgba(209,68,47,0.13)');
    sti(g, bun.concat(top, [bun[0]]), C.st, 2.5, null, C.lys); rekt(g, cx - 9, cy - loft - th - 95, 18, 96, C.lys, C.st, 2.5);
    [-1, 1].forEach(k=>{ const s = k*0.55, d = dw(s), n = Math.hypot(1, d), x = cx + a*s, y = cy - w(s), fi = Math.atan(-d*1.5); boltkurve(g, x, cy + 28, [x - d*th/n, y - th/n], fi, bolt || C.sv, 5, 10, 0.33); }); }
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
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Boltkraften i en boltet flens', 400, 62, 16, C.st, 'center', 500); illustr(g);
      rekt(g, 70, 150, 250, 170, C.lys, C.st, 2.5); for(let i = 0; i < 7; i++) [172, 298].forEach(y=>sirkel(g, 95 + i*200/6, y, 6, C.hv, C.sv, 2)); for(let k = 1; k <= 3; k++) [95, 295].forEach(x=>sirkel(g, x, 172 + k*31.5, 6, C.hv, C.sv, 2)); txt(g, 'strekk i hardest belastede bolt', 195, 350, 15, C.st, 'center', 500);
      linje(g, 420, 350, 740, 350, C.sv, 2.5);
      alfa(g, inn(t, 48.56), ()=>{ rekt(g, 460, 350 - 22*5, 80, 22*5, C.gra); txt(g, 'håndoverslag', 500, 372, 16, C.st); alfa(g, inn(t, 49.44), ()=>txt(g, 'last / antall bolter', 500, 350 - 22*5 - 18, 17, C.sv)); });
      alfa(g, inn(t, 52.48), ()=>{ const h = 35*5*ph(t, 53.4, 54.8); rekt(g, 620, 350 - h, 80, h, C.last); txt(g, 'kontakt som kan åpne seg', 660, 372, 16, C.st); alfa(g, inn(t, 54.7), ()=>txt(g, '+ hevarmkraft', 660, 350 - 35*5 - 18, 19, C.last)); }); },
  ];

  // ---------- Stivhetsmatrisen ----------
  function fjaer(g, x1, x2, y, c){ const n = 8, pts = [[x1, y], [x1 + 14, y]]; for(let i = 0; i < n; i++) pts.push([x1 + 14 + (x2 - x1 - 28)*(i + 0.5)/n, y + (i%2 ? 13 : -13)]); pts.push([x2 - 14, y], [x2, y]); sti(g, pts, c || C.st, 3); }
  function system(g, t, y, u2, u3, vis1){ const x1 = 130, x2 = 330 + u2, x3 = 530 + u3; fast(g, x1, y - 44, y + 44); fjaer(g, x1, x2, y, C.bl); fjaer(g, x2, x3, y, C.or); [[x1, '1'], [x2, '2'], [x3, '3']].forEach(q=>{ sirkel(g, q[0], y, 10, C.sv); txt(g, q[1], q[0], y + 30, 17, C.st); }); if(vis1){ txt(g, 'k₁', (x1 + x2)/2, y - 32, 20, C.bl); txt(g, 'k₂', (x2 + x3)/2, y - 32, 20, C.or); } return [x1, x2, x3]; }
  function matrise(g, x, y, rader, cw, ch, farge, px){ const n = rader.length, m = rader[0].length, w = m*cw, h = n*ch; sti(g, [[x + 10, y], [x, y], [x, y + h], [x + 10, y + h]], C.sv, 2.5); sti(g, [[x + w - 10, y], [x + w, y], [x + w, y + h], [x + w - 10, y + h]], C.sv, 2.5); rader.forEach((r, i)=>r.forEach((v, j)=>{ const c = farge ? farge(i, j) : null; if(c && c.bak) rekt(g, x + j*cw + 4, y + i*ch + 4, cw - 8, ch - 8, c.bak); txt(g, String(v).replace('-', '−'), x + j*cw + cw/2, y + i*ch + ch/2, px || 22, (c && c.c) || C.sv); })); }
  const stivhet = [
    (g, t)=>{ tag(g, 'Eksempel', C.or); alfa(g, inn(t, 2.6), ()=>{ const x = system(g, t, 200, 0, 0, false); alfa(g, inn(t, 6), ()=>{ pil(g, x[2] + 14, 200, x[2] + 100, 200); txt(g, 'F', x[2] + 60, 168, 24, C.last); }); });
      alfa(g, inn(t, 4.3), ()=>txt(g, 'vegg', 110, 268, 17, C.st)); alfa(g, inn(t, 2.8), ()=>txt(g, 'to fjærer i serie', 400, 340, 22, C.sv)); },
    (g, t)=>{ tag(g, 'Antar'); const x = system(g, t, 130, 0, 0, t > 13.9); pil(g, x[2] + 14, 130, x[2] + 100, 130); txt(g, 'F', x[2] + 64, 100, 22, C.last);
      alfa(g, inn(t, 10.7), ()=>{ txt(g, 'k₁ ·', 150, 300, 24, C.bl); matrise(g, 190, 255, [[1, -1], [-1, 1]], 60, 45, null, 22); txt(g, 'k₂ ·', 470, 300, 24, C.or); matrise(g, 510, 255, [[1, -1], [-1, 1]], 60, 45, null, 22); txt(g, 'nodene 1 og 2', 250, 370, 16, C.st, 'center', 500); txt(g, 'nodene 2 og 3', 570, 370, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 16), ()=>txt(g, 'kobler de to endene av fjæren', 410, 410, 18, C.st)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const x = system(g, t, 110, 0, 0, true); alfa(g, inn(t, 20.56), ()=>sirkel(g, x[1], 110, 18, null, C.last, 3.5, [6, 4]));
      txt(g, 'K =', 190, 300, 26, C.sv); const u = inn(t, 19.2);
      alfa(g, u, ()=>matrise(g, 240, 210, [['k₁', '-k₁', 0], ['-k₁', 'k₁ + k₂', '-k₂'], [0, '-k₂', 'k₂']], 110, 60, (i, j)=>i < 2 && j < 2 && !(i === 1 && j === 1) ? {c:C.bl} : i > 0 && j > 0 && !(i === 1 && j === 1) ? {c:C.or} : i === 1 && j === 1 ? {c:C.last, bak:t > 20.56 ? 'rgba(209,68,47,0.14)' : null} : {c:C.gra}, 22));
      alfa(g, inn(t, 23.4), ()=>txt(g, 'node 2 deles: stivhetene legges sammen', 405, 420, 17, C.last)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const x = system(g, t, 110, 0, 0, true); alfa(g, inn(t, 29.36), ()=>txt(g, 'u₁ = 0', x[0] + 6, 178, 20, C.last));
      txt(g, 'K =', 190, 300, 26, C.sv); matrise(g, 240, 210, [['k₁', '-k₁', 0], ['-k₁', 'k₁ + k₂', '-k₂'], [0, '-k₂', 'k₂']], 110, 60, (i, j)=>i === 0 || j === 0 ? {c:t > 31.1 ? C.gra : C.sv} : {c:C.sv}, 22);
      alfa(g, inn(t, 31.1), ()=>{ linje(g, 236, 240, 574, 240, C.last, 4); linje(g, 295, 206, 295, 394, C.last, 4); });
      alfa(g, inn(t, 32.88), ()=>{ txt(g, 'uten veggen:', 680, 250, 17, C.st, 'center', 500); const d = 20*Math.sin(t*2.2); fjaer(g, 620 + d, 680 + d, 300, C.gra); fjaer(g, 680 + d, 740 + d, 300, C.gra); pil(g, 660, 340, 700, 340, C.gra, 2.5); pil(g, 700, 356, 660, 356, C.gra, 2.5); txt(g, 'singulær K', 680, 390, 18, C.last); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const u2 = 30*ph(t, 38.96, 40.6), u3 = 30*ph(t, 38.96, 40.6) + 60*ph(t, 41.4, 42.8), x = system(g, t, 150, u2, u3, true); pil(g, x[2] + 14, 150, x[2] + 90, 150); txt(g, 'F', x[2] + 56, 120, 22, C.last);
      [330, 530].forEach(xx=>linje(g, xx, 190, xx, 215, C.gra, 2, [4, 4]));
      alfa(g, inn(t, 39.6), ()=>{ pil(g, 330, 222, 330 + Math.max(u2, 12), 222, C.sv, 2.5); txt(g, 'u₂', 345, 246, 21, C.sv); }); alfa(g, inn(t, 41.8), ()=>{ pil(g, 530, 222, 530 + Math.max(u3, 12), 222, C.sv, 2.5); txt(g, 'u₃', 575, 246, 21, C.sv); });
      alfa(g, inn(t, 43.28), ()=>{ txt(g, 'kraft = k · forlengelse', 400, 300, 19, C.st, 'center', 500); }); alfa(g, inn(t, 45.9), ()=>{ txt(g, 'k₁ · u₂', 250, 336, 22, C.bl); txt(g, 'k₂ · (u₃ − u₂)', 550, 336, 22, C.or); });
      alfa(g, inn(t, 48.7), ()=>{ pil(g, 118, 150, 50, 150, C.gr, 4); txt(g, 'R = F', 78, 110, 20, C.gr); });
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
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: tynn plate, holdt fast i begge ender, løftet på midten', 400, 62, 15, C.st, 'center', 500); const u = ph(t, 22.9, 24.6), L = 86*u;
      fast(g, 110, 250, 330); fast(g, 690, 250, 330, 1); linje(g, 110, 290, 690, 290, C.gra, 1.5, [6, 5]); klemt(g, 110, 690, 290, L, C.st, 7); linje(g, 400, 290 - L, 400, 290 - L - 60, C.st, 7); pil(g, 400, 290 - L - 64, 400, 290 - L - 110); txt(g, 'F', 426, 290 - L - 92, 22, C.last, 'left');
      alfa(g, inn(t, 20.64), ()=>{ txt(g, 'tykkelse t', 200, 330, 20, C.sv); });
      alfa(g, inn(t, 24.5), ()=>{ linje(g, 330, 290, 330, 290 - L, C.bl, 2.5); linje(g, 322, 290 - L, 338, 290 - L, C.bl, 2.5); txt(g, 'løft', 290, 250 - L/2, 20, C.bl); });
      alfa(g, inn(t, 26.4), ()=>merke(g, 'løftet er større enn tykkelsen', 400, 390, C.last, 19)); txt(g, 'løftet er tegnet overdrevet', W - 16, H - 14, 13, C.gra, 'right', 500); },
    (g, t)=>{ tag(g, 'Taper', C.last); const u = ph(t, 33, 34.6), L = mix(86, 59, u); fast(g, 110, 210, 290); fast(g, 690, 210, 290, 1); klemt(g, 110, 690, 250, 86, C.gra, 4, [8, 6]); klemt(g, 110, 690, 250, L, C.bl, 7); linje(g, 400, 250 - L, 400, 250 - L - 50, C.bl, 7);
      txt(g, 'lineær', 560, 150, 17, C.gra); alfa(g, inn(t, 28.7), ()=>txt(g, 'store forskyvninger på', 180, 80, 18, C.bl, 'left'));
      alfa(g, inn(t, 30.6), ()=>{ [[200, 1], [600, -1]].forEach(q=>{ const y = 250 - L*0.32; pil(g, q[0] + 26*q[1], y + 2, q[0] - 26*q[1], y + 12*1.2, C.or, 3.5); }); txt(g, 'strekk i platen, som et tau', 400, 318, 18, C.or); });
      alfa(g, inn(t, 33), ()=>txt(g, 'mindre løft', 170, 368, 20, C.bl)); alfa(g, inn(t, 36), ()=>txt(g, 'lavere bøyespenning', 170, 400, 20, C.bl));
      alfa(g, inn(t, 39.5), ()=>{ pil(g, 100, 250, 40, 250, C.last, 4); pil(g, 700, 250, 760, 250, C.last, 4); txt(g, 'store horisontale krefter', 600, 368, 20, C.last); });
      alfa(g, inn(t, 43.84), ()=>txt(g, 'usynlige i en lineær analyse', 600, 400, 18, C.st)); },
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
    (g, t)=>{ tag(g, 'Tjener', C.gr); const o = x=>22.32 + x*10.4/19.47, a = 1 - ph(t, o(6.9), o(7.4)), u = ph(t, o(7.4), o(8.6));
      alfa(g, a, ()=>{ merke(g, 'hovedspenninger', 400, 70, C.gr, 20); g.save(); g.translate(400, 215); g.rotate(-0.5); rekt(g, -45, -45, 90, 90, C.lys, C.st, 2.5);
        alfa(g, inn(t, o(1.1)), ()=>{ pil(g, 45, 0, 120, 0, farge(0.95), 4); pil(g, -45, 0, -120, 0, farge(0.95), 4); }); alfa(g, inn(t, o(2)), ()=>{ pil(g, 0, -120, 0, -50, farge(0.05), 4); pil(g, 0, 120, 0, 50, farge(0.05), 4); }); g.restore();
        alfa(g, inn(t, o(1.1)), ()=>txt(g, 'strekk', 560, 150, 19, farge(0.95))); alfa(g, inn(t, o(2)), ()=>txt(g, 'trykk', 290, 100, 19, farge(0.05)));
        alfa(g, inn(t, o(2.9)), ()=>txt(g, 'elementet dreid slik at det bare dras eller klemmes', 400, 365, 18, C.sv)); alfa(g, inn(t, o(6)), ()=>merke(g, 'uten skjær', 400, 405, C.st, 18)); });
      alfa(g, 1 - a, ()=>{ boybjelke(g, 60, 150, 300, 90, u < 0.5 ? farge(0.95) : farge(0.05), farge(0.95)); merke(g, u < 0.5 ? 'von Mises' : 'hovedspenning', 210, 70, u < 0.5 ? C.bl : C.gr, 19);
        alfa(g, inn(t, o(10.3)), ()=>txt(g, '−  trykk', 210, 172, 19, C.hv)); alfa(g, inn(t, o(8.9)), ()=>txt(g, '+  strekk', 210, 218, 19, C.hv));
        alfa(g, inn(t, o(7.5)), ()=>txt(g, 'beholder fortegnet', 210, 310, 19, C.gr));
        alfa(g, inn(t, o(12.1)), ()=>txt(g, 'når retningen betyr noe:', 590, 130, 19, C.sv));
        [['trykk', 'knekking', 14.6, farge(0.05)], ['strekk', 'utmatting', 16, farge(0.95)], ['strekk', 'sprø materialer', 17.5, farge(0.95)]].forEach((q, i)=>alfa(g, inn(t, o(q[2])), ()=>{ merke(g, q[0], 500, 185 + i*52, q[3], 18); pil(g, 548, 185 + i*52, 580, 185 + i*52, C.sv, 2.5); txt(g, q[1], 594, 185 + i*52, 20, C.sv, 'left'); })); }); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const o = x=>32.72 + (x - 32.4)*14.56/30.5, x0 = 180, w = 90, h = 50, gap = 26, y0 = 100;
      alfa(g, vis(t, o(32.6), o(42.4)), ()=>{ txt(g, 'tre måter å vise spenningen på', 400, 150, 22, C.sv); });
      alfa(g, vis(t, o(36.3), o(42.4)), ()=>{ rekt(g, 250, 220, 150, 90, C.lys, C.sv, 2); rekt(g, 400, 220, 150, 90, C.lys, C.sv, 2); sirkel(g, 400, 220, 8, C.sv); txt(g, 'én node, flere verdier', 400, 190, 18, C.last); txt(g, 'σ fra element 1', 325, 265, 16, C.bl); txt(g, 'σ fra element 2', 475, 265, 16, C.or); });
      visning3(g, x0, y0, w, h, gap, inn(t, o(43)), inn(t, o(48.1)), inn(t, o(52.3)));
      alfa(g, vis(t, o(55.8), o(59.2)), ()=>merke(g, 'omtrent like: meshet er fint nok', 400, 385, C.gr, 19));
      alfa(g, inn(t, o(59.4)), ()=>{ sirkel(g, x0 + 3*w, y0 + h/2, 38, null, C.last, 3.5, [7, 5]); merke(g, 'spriker de: for grovt mesh akkurat der', 400, 385, C.last, 19); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Sammenlign med tillatt spenning', 400, 62, 16, C.st, 'center', 500); illustr(g); const y0 = 370, sk = 0.72, x = 150;
      linje(g, x - 30, y0, x + 300, y0, C.sv, 2.5);
      alfa(g, inn(t, 49.2), ()=>{ linje(g, x - 30, y0 - 338*sk, x + 300, y0 - 338*sk, C.last, 3, [9, 6]); txt(g, 'tillatt spenning', x + 310, y0 - 338*sk, 20, C.last, 'left'); });
      alfa(g, inn(t, 51.9), ()=>{ linje(g, x - 30, y0 - 355*sk, x + 300, y0 - 355*sk, C.gra, 2, [5, 5]); txt(g, 'flytegrense', x + 310, y0 - 355*sk - 22, 16, C.st, 'left', 500); txt(g, 'flytegrense / materialfaktor', x + 310, y0 - 338*sk + 28, 18, C.sv, 'left'); });
      alfa(g, inn(t, 56.2), ()=>{ const h = 83*sk*ph(t, 56.3, 57.4); rekt(g, x + 90, y0 - h, 90, h, C.bl); txt(g, 'største spenning', x + 135, y0 + 22, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 57.6), ()=>txt(g, 'god margin', x + 310, y0 - 83*sk, 20, C.bl, 'left'));
      alfa(g, inn(t, 58.5), ()=>merke(g, 'her avgjør ikke meshet konklusjonen', 400, 425, C.gr, 18)); },
  ];

  // ---------- Registrering ----------
  const seg = (id, tider, titler)=>M[id].map((tekst, i)=>S1(tider[i], titler[i], tekst));
  VD.leggTil({id:'d-konv', forelder:'mesh', deler:[1, 2], tittel:'Konvergens: når er meshet fint nok?', steg:'Dybde', d:52.61, plakat:29.0, scener:omtid(konv, [0, 9.04, 20.88, 37.44, 49.84], 62.9, [0, 8.48, 18.32, 29.6, 39.44], 52.61), seg:seg('d-konv', [0, 8.48, 18.32, 29.6, 39.44], ['Halver og regn på nytt', 'Deformasjonen konvergerer raskt', 'Spenningen trenger finere mesh', 'Se på hoppene', 'h- og p-forfining']),
    oppg:'Hvordan gjør du en konvergensstudie, og hvordan avgjør du at løsningen har konvergert?', stikk:['Halver elementstørrelsen, regn på nytt og se hvor mye resultatet endrer seg', 'Deformasjon konvergerer raskt', 'Spenning trenger finere mesh: den stiger for hver forfining, men mindre og mindre, til kurven flater ut', 'Konvergert når hoppet ikke endrer konklusjonen', 'h-forfining: mindre elementer. p-forfining: høyere polynomgrad', 'Kontroller konvergens der du leser av resultatet']});
  VD.leggTil({id:'d-sing', forelder:'mesh', deler:[3], tittel:'Singularitet eller spenningskonsentrasjon?', steg:'Dybde', d:59.4, plakat:35.6, scener:omtid(sing, [0, 10.4, 22.4, 36.64, 47.04], 58.88, [0, 10.56, 23.92, 36.64, 47.2], 59.4), seg:seg('d-sing', [0, 10.56, 23.92, 36.64, 47.2], ['To røde flekker', 'Spenningskonsentrasjon', 'Singularitet', 'Testen', 'Hva gjør du med den?']),
    oppg:'Du ser en rød flekk i et hjørne. Hvordan avgjør du om tallet kan brukes, og hva gjør du hvis det ikke kan det?', stikk:['Spenningskonsentrasjon: har en radius (hull, avrunding). Spenningen flater ut når meshet forfines, og tallet er ekte', 'Singularitet: ingen radius (skarpt hjørne, platekryss, punktlast, fast kant). Øker uten grense', 'Test: blir hoppene mindre, er det konsentrasjon. Like store: singularitet', 'Les spenningen et par platetykkelser unna, eller modeller radien eller sveisen', 'Tallet i selve hjørnet rapporteres aldri']});
  // Ny del (09.12): én bolt i nærbilde. Først nøtteknekkeren (hvorfor bolten får mer kraft), så bolten som strekkes og bøyes. Lokal tid fra KB.
  const KB = 45.45, KD = 21.0, skiftK = (f, d)=>(g, t)=>f(g, t - d);
  const boltNy = (g, T)=>{ const t = T - KB, a = ph(t, 13.5, 14.1); tag(g, 'Eksempel', C.or);
    alfa(g, 1 - a, ()=>{ const xl = 170, xb = 380, xh = 560;
      alfa(g, inn(t, 2.4), ()=>{ txt(g, 'flensen virker som en nøtteknekker', 400, 40, 20, C.sv);
        linje(g, xl, 125, xh + 40, 99, C.st, 9); linje(g, xl, 125, xh + 40, 151, C.st, 9); sirkel(g, xl, 125, 9, C.sv); sirkel(g, xb, 125, 14, '#a9713d', '#6e4521', 2.5);
        pil(g, xh + 11, 64, xh + 11, 94, C.last, 4); pil(g, xh + 11, 188, xh + 11, 158, C.last, 4); });
      // halve flensen som vektstang
      rekt(g, 130, 360, 500, 22, '#cfd8e1', C.st, 2.5); const yf = x=>360 - (x - xl)*0.1; sti(g, [[xl, 360], [xh + 20, yf(xh + 20)], [xh + 20, yf(xh + 20) - 18], [xl - 2, 342], [xl, 360]], C.st, 2.5, null, C.lys);
      rekt(g, xh + 2, yf(xh) - 18 - 30, 18, 30, C.lys, C.st, 2.5); boltkurve(g, xb, 384, [xb + 2, yf(xb) - 18], -0.1, C.bl, 6, 11);
      alfa(g, inn(t, 5.12), ()=>{ sirkel(g, xl, 360, 7, C.last); txt(g, 'kanten = leddet', xl, 222, 17, C.sv); linje(g, xl, 142, xl, 208, C.gra, 1.5, [5, 5]); linje(g, xl, 236, xl, 336, C.gra, 1.5, [5, 5]); });
      alfa(g, inn(t, 6.72), ()=>{ pil(g, xh + 11, yf(xh) - 52, xh + 11, 240, C.last, 5); txt(g, 'lasten = hånda', xh + 11, 222, 17, C.last); });
      alfa(g, inn(t, 8.24), ()=>{ txt(g, 'bolten = nøtta', xb, 222, 17, C.bl); linje(g, xb, 144, xb, 208, C.gra, 1.5, [5, 5]); linje(g, xb, 236, xb, 300, C.gra, 1.5, [5, 5]); });
      alfa(g, inn(t, 10.24), ()=>{ const h = 78*ph(t, 10.3, 11.6); pil(g, xb + 34, yf(xb) - 30, xb + 34, yf(xb) - 30 + Math.max(14, h), C.bl, 6); merke(g, 'bolten får mer kraft enn lasten alene gir', 400, 422, C.bl, 19); }); });
    alfa(g, a, ()=>{ const u0 = ph(t, 14.3, 16.8), u = u0*u0*(3 - 2*u0), x1 = 200, x2 = 600, th = 46, yL = 290 - 6*u, yR = 290 - 110*u, v = Math.atan((yL - yR)/(x2 - x1)), nx = -Math.sin(v), ny = -Math.cos(v);
      txt(g, 'én bolt i nærbilde', 400, 64, 20, C.sv); rekt(g, x1, 290, x2 - x1, 70, '#cfd8e1', C.st, 2.5); txt(g, 'underlag', 250, 330, 15, C.st, 'center', 500);
      if(u > 0.03) sti(g, [[x1, yL], [x2, yR], [x2, 290], [x1, 290]], 'rgba(0,0,0,0)', 0.1, null, 'rgba(209,68,47,0.13)');
      sti(g, [[x1, yL], [x2, yR], [x2 + nx*th, yR + ny*th], [x1 + nx*th, yL + ny*th], [x1, yL]], C.st, 2.5, null, C.lys); txt(g, 'flens', 250 + nx*th/2, mix(yL, yR, 0.125) + ny*th/2, 15, C.st, 'center', 500);
      alfa(g, inn(t, 15.2), ()=>{ linje(g, 400, 362, 400, 244, C.gra, 2, [6, 5]); rekt(g, 378, 228, 44, 16, null, C.gra, 1.5); });
      const ym = mix(yL, yR, 0.5); boltkurve(g, 400, 362, [400 + nx*th, ym + ny*th], -v, '#3d4852', 13, 22);
      alfa(g, inn(t, 14.3), ()=>{ pil(g, 640, yR - 10, 640, yR - 70, C.last, 5); txt(g, 'lasten drar her', 700, yR - 84, 16, C.last); txt(g, 'kanten', 150, 280, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 16), ()=>txt(g, 'boltehodet følger flensen', 400, 98, 18, C.st, 'center', 500));
      alfa(g, inn(t, 18.88), ()=>{ merke(g, 'strukket', 300, 408, C.bl, 20); });
      alfa(g, inn(t, 19.84), ()=>{ merke(g, 'og bøyd', 500, 408, C.last, 20); });
      txt(g, 'bevegelsen er forstørret', 690, 430, 13, C.gra, 'center', 500); }); };
  M['d-kontakt'].splice(4, 0, 'Se nærmere på én bolt. Flensen virker som en nøtteknekker. Kanten er leddet, lasten er hånda, og bolten er nøtta imellom. Derfor får bolten mer kraft enn lasten alene gir. Samtidig vipper flensen, og boltehodet følger med. Bolten blir da både strukket og bøyd.');
  { const om = omtid(kontakt, [0, 6.96, 20.08, 31.84, 46.88], 56.88, [0, 7.04, 20, 31.68, 45.72], 55.8);
  VD.leggTil({id:'d-kontakt', forelder:'rand', deler:[], tittel:'Kontakt, bolter og hevarm', steg:'Dybde', d:76.77, plakat:38.8, scener:[om[0], om[1], om[2], om[3], boltNy, skiftK(om[4], KD)], seg:seg('d-kontakt', [0, 7.04, 20, 31.68, KB, 45.72 + KD], ['Hva er kontakt?', 'De fire kontakttypene', 'Bonded i en boltet flens', 'Hevarmvirkning', 'Én bolt: nøtteknekkeren', 'Overslag mot modell']),
    oppg:'Hvilke kontakttyper finnes, hvilke er ikke-lineære, og hva er hevarmvirkning? Hvorfor blir bolten både strukket og bøyd?', stikk:['Bonded: limt. No Separation: kan gli, ikke åpne seg. Begge lineære', 'Frictionless og Rough kan åpne seg: ikke-lineær analyse', 'Bonded der flensen egentlig åpner seg: for stiv forbindelse, for små boltkrefter', 'Hevarm (prying): flensen vipper om kanten, og kanttrykket kommer i tillegg i bolten', 'Som en nøtteknekker: kanten er leddet, lasten er hånda, bolten sitter imellom og får mer kraft enn lasten alene', 'Flensen vipper og boltehodet følger med: bolten får strekk og bøying samtidig', 'Boltkraften blir større enn last delt på antall bolter, så et enkelt overslag gir for lav boltkraft']}); }
  VD.leggTil({id:'d-stivhet', forelder:'los', deler:[1], tittel:'Stivhetsmatrisen: to fjærer i serie', steg:'Dybde', d:51.96, plakat:25.0, scener:omtid(stivhet, [0, 8.72, 18.96, 27.2, 37.68], 55.92, [0, 9.92, 17.2, 25.6, 37.04], 51.96), seg:seg('d-stivhet', [0, 9.92, 17.2, 25.6, 37.04], ['To fjærer i serie', 'Elementmatrisene', 'Sett sammen til K', 'Randbetingelsen', 'Løs og regn tilbake']),
    oppg:'Forklar hvordan to fjærer i serie settes sammen til en stivhetsmatrise og løses.', stikk:['Hver fjær: k · [[1, −1], [−1, 1]] mellom sine to noder', 'Sammensetting: den delte noden får k₁ + k₂', 'Randbetingelse u₁ = 0: rad og kolonne 1 strykes. Uten den er K singulær', 'Løs for forskyvningene, så forlengelse og kraft i hver fjær, til slutt reaksjonen i veggen', 'Programmet gjør det samme med millioner av frihetsgrader']});
  // 09.12: fjær, klessnor, binders og stige erstatter eksempelet med den tynne platen. Bare de nye delene er lest inn.
  const ulinG = omtid(ulin, [0, 8.96, 16.4, 28.56, 47.12], 56.16, [0, 9.36, 17.44, 30, 48], 57.31), skiftU = (f, d)=>(g, t)=>f(g, t - d);
  const zig = (g, x1, x2, y, c)=>{ const n = 10, pts = [[x1, y], [x1 + 12, y]]; for(let i = 0; i < n; i++) pts.push([x1 + 12 + (x2 - x1 - 24)*(i + 0.5)/n, y + (i%2 ? 13 : -13)]); pts.push([x2 - 12, y], [x2, y]); sti(g, pts, c || C.st, 3); };
  const UA = 9.36, UB = 27.11, UC = 44.93;
  const ulinNy = [
    (g, T)=>{ tag(g, 'Antar'); const t = T - UA; txt(g, 'lineært: stivheten er den samme hele tiden', 400, 70, 20, C.sv);
      alfa(g, inn(t, 4.2), ()=>{ [[160, 1, 'F', 'u', 5.7], [285, 2, '2F', '2u', 7.2]].forEach(q=>{ const e = 60*q[1]*ph(t, q[4], q[4] + 1), x2 = 250 + e; fast(g, 90, q[0] - 34, q[0] + 34); zig(g, 90, x2, q[0], C.bl); rekt(g, x2, q[0] - 22, 44, 44, C.lys, C.st, 2.5); linje(g, 272, q[0] + 34, 272, q[0] + 52, C.gra, 1.5, [4, 4]);
          alfa(g, inn(t, q[4]), ()=>{ pil(g, x2 + 48, q[0], x2 + 48 + 38*q[1], q[0], C.last, 4); txt(g, q[2], x2 + 60 + 38*q[1], q[0] - 18, 19, C.last); });
          alfa(g, inn(t, q[4] + 1), ()=>{ linje(g, 272, q[0] + 44, 272 + e, q[0] + 44, C.gr, 3); txt(g, q[3], 272 + e/2, q[0] + 62, 18, C.gr); }); }); });
      alfa(g, inn(t, 7.6), ()=>{ graf(g, 560, 330, 190, 190, 'forskyvning', 'last'); linje(g, 560, 330, 720, 170, C.bl, 3.5); merke(g, 'rett linje', 655, 120, C.bl, 18); }); illustr(g); },
    (g, T)=>{ tag(g, 'Taper', C.last); const t = T - UB, u = ph(t, 13.5, 15.6), sag = mix(46, 78, u), xa = 150, xb = 650, yt = 175, f = s=>yt + sag*4*s*(1 - s);
      txt(g, 'ikke-lineært: stivheten endrer seg mens lasten øker', 400, 62, 20, C.sv);
      alfa(g, vis(t, 4.8, 9.4), ()=>['1  store forskyvninger', '2  materialet flyter', '3  kontakt som endrer seg'].forEach((q, i)=>txt(g, q, 290, 170 + i*48, 21, i ? C.st : C.last, 'left')));
      alfa(g, inn(t, 9.6), ()=>{ merke(g, '1  store forskyvninger', 400, 108, C.last, 18); [xa, xb].forEach(x=>linje(g, x, yt - 22, x, 360, C.st, 7)); linje(g, xa - 40, 360, xb + 40, 360, C.sv, 2.5);
        sti(g, Array.from({length:31}, (_, i)=>[mix(xa, xb, i/30), f(i/30)]), u > 0.5 ? C.last : C.bl, mix(3, 4.5, u));
        const plagg = (s, c)=>{ const x = mix(xa, xb, s), y = f(s); rekt(g, x - 20, y + 3, 40, 48, c, C.st, 2); linje(g, x - 12, y - 4, x - 12, y + 8, C.sv, 2.5); linje(g, x + 12, y - 4, x + 12, y + 8, C.sv, 2.5); };
        plagg(0.5, '#cfe1f3'); alfa(g, u, ()=>{ plagg(0.2, '#f6d9c9'); plagg(0.35, '#d9ecd0'); plagg(0.65, '#f3e6b8'); plagg(0.8, '#e3d5f0'); });
        alfa(g, vis(t, 11.3, 13.6), ()=>txt(g, 'slapp og myk i starten', 400, 400, 19, C.bl));
        alfa(g, inn(t, 15.3), ()=>{ pil(g, xa + 44, f(0.085) , xa + 6, f(0.012), C.last, 3.5); pil(g, xb - 44, f(0.915), xb - 6, f(0.988), C.last, 3.5); txt(g, 'mer last: snora blir strammere og stivere', 400, 400, 19, C.last); }); });
      txt(g, 'Prinsippskisse', W - 16, H - 14, 13, C.gra, 'right', 500); },
    (g, T)=>{ tag(g, 'Taper', C.last); const t = T - UC;
      const a = t < 3 ? 0 : t < 4.7 ? 0.22*ph(t, 3, 3.9) : t < 6.2 ? 0.22*(1 - ph(t, 4.7, 5.4)) : t < 7.7 ? 0.95*ph(t, 6.2, 7.2) : mix(0.95, 0.6, ph(t, 7.7, 8.4)), xk = 150, yk = 190, L = 130;
      merke(g, '2  materialet flyter', 200, 70, C.last, 18); txt(g, 'en binders', 200, 108, 17, C.st, 'center', 500); rekt(g, 40, yk - 26, 50, 52, C.gra); fast(g, 90, yk - 30, yk + 30); linje(g, 90, yk, xk, yk, C.st, 6);
      linje(g, xk, yk, xk + L*Math.cos(a), yk + L*Math.sin(a), C.st, 6); if(a > 0.02) linje(g, xk, yk, xk + L, yk, C.gra, 1.5, [5, 5]);
      alfa(g, vis(t, 3, 6.1), ()=>{ txt(g, 'bøyd litt', 200, 330, 18, C.sv); alfa(g, inn(t, 4.8), ()=>{ txt(g, 'fjærer tilbake', 200, 358, 18, C.gr); hake(g, 200, 392, 20, C.gr); }); });
      alfa(g, inn(t, 6.2), ()=>{ txt(g, 'bøyd mye', 200, 330, 18, C.sv); alfa(g, inn(t, 7.8), ()=>{ txt(g, 'blir stående bøyd', 200, 358, 18, C.last); txt(g, 'stivheten har endret seg', 200, 384, 15, C.st, 'center', 500); }); });
      alfa(g, inn(t, 9.4), ()=>{ linje(g, 400, 60, 400, 410, C.gra, 1.5, [6, 6]); merke(g, '3  kontakt som endrer seg', 600, 70, C.last, 18); });
      alfa(g, inn(t, 12.5), ()=>{ const v = ph(t, 14.5, 15.6), fx = 520, fy = 340, tx = mix(700, 668, v), ty = mix(140, 128, v); txt(g, 'en stige mot en vegg', 590, 108, 17, C.st, 'center', 500);
        rekt(g, 704, 110, 46, 230, C.gra); linje(g, 702, 110, 702, 340, C.sv, 4); linje(g, 440, 340, 760, 340, C.sv, 3);
        [-9, 9].forEach(o=>linje(g, fx + o, fy, tx + o, ty, C.st, 4)); for(let i = 1; i < 7; i++){ const s = i/7; linje(g, mix(fx, tx, s) - 9, mix(fy, ty, s), mix(fx, tx, s) + 9, mix(fy, ty, s), C.st, 3); }
        alfa(g, 1 - v, ()=>{ pil(g, 660, 140, 692, 140, C.gr, 3.5); txt(g, 'støtte', 632, 140, 16, C.gr); });
        alfa(g, inn(t, 14.6), ()=>{ sirkel(g, 690, 130, 22, null, C.last, 3, [6, 4]); txt(g, 'løfter seg fra veggen', 590, 372, 18, C.last); });
        alfa(g, inn(t, 16.2), ()=>txt(g, 'støtten forsvinner: stivheten blir en annen', 590, 398, 15, C.st, 'center', 500)); });
      txt(g, 'Prinsippskisse', W - 16, H - 14, 13, C.gra, 'right', 500); },
  ];
  Object.assign(M, {'d-ulin2':[M['d-ulin'][0], 'Lineært betyr at stivheten er den samme hele tiden. Tenk på en fjær. Drar du dobbelt så hardt, strekker den seg dobbelt så langt.', M['d-ulin'][1],
    'Ikke-lineært betyr at stivheten endrer seg mens lasten øker. Det skjer på tre måter. Den første er store forskyvninger. Tenk på en klessnor. Den er slapp og myk i starten. Men jo mer du henger på den, jo strammere og stivere blir den.',
    'Den andre er at materialet flyter. Bøy en binders litt, og den fjærer tilbake. Bøy den mye, og den blir stående bøyd. Den tredje er kontakt som endrer seg. En stige som står mot en vegg, kan løfte seg fra veggen. Da forsvinner støtten, og stivheten blir en annen.', M['d-ulin'][4]]});
  VD.leggTil({id:'d-ulin', forelder:'los', deler:[3], tittel:'Lineært eller ikke-lineært?', steg:'Dybde', d:73.93, plakat:43, scener:[ulinG[0], ulinNy[0], skiftU(ulinG[1], 9.67), ulinNy[1], ulinNy[2], skiftU(ulinG[4], 16.76)], seg:seg('d-ulin2', [0, UA, 19.03, UB, UC, 64.76], ['Tre antakelser', 'Lineært: en fjær', 'Skalering og superposisjon', 'Ikke-lineært: klessnora', 'Bindersen og stigen', 'Prisen']),
    oppg:'Hva betyr lineært og ikke-lineært, og hvilke tre ting gjør en analyse ikke-lineær? Gi et eksempel på hver.', stikk:['Lineært: stivheten er konstant (som en fjær). Krever små forskyvninger, materiale som ikke flyter, og kontakt som ikke endrer seg', 'Da kan resultater skaleres og lasttilfeller summeres', 'Ikke-lineært: stivheten endrer seg mens lasten øker', 'Store forskyvninger: en klessnor blir strammere og stivere jo mer du henger på. En tynn plate bærer på samme måte som et tau når den løftes mye (membranvirkning)', 'Materialet flyter: bindersen blir stående bøyd', 'Kontakt som endrer seg: stigen løfter seg fra veggen, og støtten forsvinner', 'Ikke-lineært: last i steg, iterasjon til likevekt (Newton-Raphson)', 'Resultatene kan ikke skaleres eller summeres']});
  VD.leggTil({id:'d-spenning', forelder:'kontroll', deler:[4], tittel:'Hvilken spenning leser du?', steg:'Dybde', d:85.03, plakat:69.5, scener:omtid(spenning, [0, 7.68, 22.32, 32.72, 47.28], 61.04, [0, 7.68, 22, 41.47, 71.97], 85.03), seg:seg('d-spenning', [0, 7.68, 22, 41.47, 71.97], ['Flere spenninger', 'Von Mises', 'Hovedspenninger', 'Average, unaverage og mean', 'Mot tillatt spenning']),
    oppg:'Når bruker du von Mises, når bruker du hovedspenninger, og hva er forskjellen på average, unaverage og mean?', stikk:['Von Mises: ett tall mot flytegrensen, for seige materialer. Alltid positiv', 'Hovedspenninger: strekk og trykk i de retningene der det ikke er skjær. De beholder fortegnet (+ strekk, − trykk): trykk (knekking), strekk (utmatting, sprø materialer)', 'Unaverage: hvert element sine egne verdier, med hopp mellom naboene. Average: gjennomsnitt i noden, glatt plott. Mean: ett gjennomsnitt per element', 'Viser de tre omtrent det samme, er meshet fint nok. Spriker de, er meshet for grovt der', 'Tillatt spenning = flytegrense / materialfaktor. God margin: meshet avgjør ikke. Tett opptil: vær nøye']});
  const ktr = VD.liste.find(v=>v.id === 'kontroll'); if(ktr && ktr.seg[3]) ktr.seg[3].dyp = 'd-sing';
})();
