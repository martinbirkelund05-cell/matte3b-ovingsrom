// Dybdevideoer, del 3: forenkling og lastvei, håndoverslag, solidelementer, opplagre, laster, kontroll og dokumentasjon.
// Samme mal som videoer_dybde.js og videoer_dybde2.js. Etter tilbakemelding 08.12 er tallene og semesteroppgaven tatt ut:
// videoene forklarer pensum med generelle eksempler (kran på et dekk, boltet flens, plate med hull). Skissene er prinsippskisser.
(function(){
  const VD = window.Videoer; if(!VD || !VD.leggTil || !VD.D) return;
  const {C, ph, mix, inn, linje, sti, pil, txt, alfa, rekt, sirkel, bue, fast, nett, hake, kryss, merke, graf, dof, kube, illustr, S1} = VD.T;
  const {tag, kam, fl, l3, p3, boks3, nett3, helplate} = VD.D;
  const PI = Math.PI;
  const M = {"d-forenkling": ["En god modell starter med et spørsmål. I semesteroppgaven var spørsmålet: tåler dekket på lekteren kreftene fra A-rammen?", "Følg så lastveien. Lasten henger i kroken, går gjennom rammen, ned i beinbolten og sylinderfestet, og videre inn i dekket på lekteren.", "Første forsøk var å modellere hele fundamentet med alle småplatene. Det ga en spenning på over sytten hundre megapascal i et skarpt platekryss, og tallet bare steg med finere mesh.", "Løsningen var å forenkle. Fundamentet ble erstattet av et fotavtrykk på dekket, med kreftene satt rett på. Da svarer modellen på det oppgaven spør om.", "Hva tapte vi? Spenningene i selve fundamentet. Det er kompromisset, og det må du si høyt: hva du har fjernet, hvorfor, og hva det koster."], "d-hand": ["Et håndoverslag er fasiten du lager selv, før programmet får si noe.", "Ta lekteren. Bøyemomentet midtskips er hundre og tolv tusen kilonewtonmeter. Lekteren regnes som en hul bjelke, og sigma er lik M delt på W. Det gir omtrent hundre og trettitre megapascal.", "For platen med hull finnes en tabellverdi. Nominell spenning i nettotverrsnittet ganges med en formfaktor på to komma tre. Det gir fire hundre og sekstién megapascal. Elementanalysen ga fire hundre og sekstifem.", "For A-rammen er det nok med likevekt. Momentlikevekt om beinbolten ga en sylinderkraft på rundt sju hundre kilonewton. Programmet ga seks hundre og åttini.", "Overslaget trenger ikke treffe helt. Det skal gi riktig størrelsesorden. Er avviket stort, er det modellen du skal mistenke først, ikke overslaget."], "d-solid": ["Solidelementer bruker du når delen er massiv, og når spenningen varierer i alle tre retninger.", "Flensen i A-rammen er et typisk tilfelle. Tykke plater, bolter og kontaktflater som kan åpne seg. Det klarer verken bjelke eller skall å beskrive.", "Prisen er regnetid. Halverer du elementstørrelsen, får du omtrent åtte ganger så mange elementer. Derfor modellerer du bare detaljen med solid, og henter kreftene fra bjelkemodellen.", "Men pass på i skjøten. En solidnode har ingen rotasjoner. Kobler du et skall eller en bjelke rett på, blir forbindelsen et hengsel. Momentet må overføres som et kraftpar, eller fordeles over en flate.", "Og husk elementkvaliteten. Heksaedre og kvadratiske tetraedre er gode. Lineære tetraedre er altfor stive og bør unngås."], "d-opplager": ["Et legeme i rommet kan bevege seg på seks måter: tre forskyvninger og tre rotasjoner. Opplagrene dine må stoppe alle seks.", "Glemmer du én, finner ikke programmet noen løsning. I bjelkemodellen av A-rammen ble det satt et hengsel i sylinderen samtidig som noden var fri til å rotere. Da kunne sylinderen spinne fritt, og programmet meldte at likningen ikke har noen løsning.", "Men for mye er også feil. Låser du en hel kant fast, kan ikke platen trekke seg sammen på tvers. Det gir kunstige spenningstopper i hjørnene.", "Valget betyr noe for svaret. I A-rammen ble beinbolten modellert som en gaffel som holder igjen rotasjon. Med kuleledd i stedet økte momentet midt på bjelken med ti prosent. Kreftene var uendret.", "Så spør deg selv for hvert opplager: hva holder igjen i virkeligheten? Og når du er usikker, regn begge variantene og vis forskjellen."], "d-last": ["En last skal stå der den virker, med riktig størrelse og riktig retning. Det høres enkelt ut, men det er her de dyreste feilene skjer.", "I semesteroppgaven skulle kreftene fra A-rammen settes på lekteren. Kraften på lekteren er det motsatte av opplagerreaksjonen. Den vertikale kraften ble snudd, men ikke den horisontale. Momentet på dekket ble under halvparten av det riktige.", "Feilen ble funnet fordi tallene ble kontrollert mot likevekt: sylinderkraften ganger armen skulle gi åtte hundre og tjueni kilonewtonmeter.", "Så til fordelingen. En punktlast i én node gir uendelig spenning. Fordel den på en flate som ligner den virkelige kontaktflaten.", "Og et stykke unna spiller fordelingen ingen rolle. Det er Saint-Venants prinsipp: bare størrelsen og plasseringen av lasten merkes langt borte."], "d-dok": ["Tre raske kontroller avslører de fleste modellfeil, og ingen av dem krever at du ser på spenninger.", "Én: likevekt. I bjelkemodellen av A-rammen var kroklasten hundre og femtini kilonewton og egenvekten tjueto. Summen av de vertikale reaksjonene var hundre og åttién. Det stemmer.", "To: deformasjonen. Spill av den deformerte formen med overdrevet skala. Beveger noe seg som det ikke skulle, eller står noe stille som burde flytte seg? Lastpunktet på rammen sank tjueto millimeter på seks og en halv meter. Det er rimelig.", "Tre: en uavhengig beregning. A-rammen ble også regnet med en egen, enkel rammeløser. Sylinderkraften ble seks hundre og åttini kilonewton i begge.", "Til slutt skriver du ned det en annen trenger for å gjenta analysen: program og versjon, enheter, materiale, elementtype, mesh, laster og opplagre. Og forenklingene, med hva de koster."]};
  Object.assign(M, {"d-forenkling": ["En god modell starter med et spørsmål. Tenk deg en kran som står på et dekk. Spørsmålet er: tåler dekket kreftene fra kranen?", "Følg så lastveien. Lasten henger i kroken, går gjennom bommen, ned i leddet og sylinderfestet, og videre inn i dekket.", "Første innskytelse er å modellere alt, med hver lille plate i fundamentet. Men skarpe platekryss gir spenninger som bare stiger og stiger med finere mesh. De sier ingenting om dekket.", "Løsningen er å forenkle. Fundamentet erstattes av et fotavtrykk på dekket, med kreftene satt rett på. Da svarer modellen på det du faktisk spør om.", "Hva taper du? Spenningene i selve fundamentet. Det er kompromisset, og det må du si høyt: hva du har fjernet, hvorfor, og hva det koster."], "d-hand": ["Et håndoverslag er fasiten du lager selv, før programmet får si noe.", "Et skipsskrog kan du regne som en hul bjelke. Kjenner du bøyemomentet, er spenningen M delt på W. Det tar to minutter, og gir deg et tall å sammenligne med.", "For en plate med hull finnes det tabeller. Nettotverrsnittet er det som er igjen av platen ved siden av hullet. Der regner du spenningen som kraft delt på areal. Så ganger du med en formfaktor fra tabellen, som sier hvor mye hullet øker spenningen. Svaret skal ligge tett på det elementanalysen gir ved hullkanten.", "For en kran eller en ramme holder det ofte med likevekt. Ta momentlikevekt om et ledd, og du finner kraften i sylinderen uten noe program.", "Overslaget trenger ikke treffe helt. Det skal gi riktig størrelsesorden. Er avviket stort, er det modellen du skal mistenke først, ikke overslaget."], "d-solid": ["Solidelementer bruker du når delen er massiv, og når spenningen varierer i alle tre retninger.", "En boltet flens er et typisk tilfelle. Tykke plater, bolter og kontaktflater som kan åpne seg. Det klarer verken bjelke eller skall å beskrive.", "Prisen er regnetid. Halverer du elementstørrelsen, får du omtrent åtte ganger så mange elementer. Derfor modellerer du bare detaljen med solid, og henter kreftene fra en enklere modell.", "Men pass på i skjøten. En solidnode har ingen rotasjoner. Kobler du et skall eller en bjelke rett på, blir forbindelsen et hengsel. Momentet må overføres som et kraftpar, eller fordeles over en flate.", "Og husk elementkvaliteten. Et heksaeder er en kloss med seks flater. Et tetraeder er en pyramide med fire flater, og det passer i alle former. Heksaedre og kvadratiske tetraedre er gode. Lineære tetraedre, uten node midt på kantene, er altfor stive og bør unngås."], "d-opplager": ["Et legeme i rommet kan bevege seg på seks måter: tre forskyvninger og tre rotasjoner. Opplagrene dine må stoppe alle seks.", "Glemmer du én, finner ikke programmet noen løsning. Et typisk eksempel er en stav med ledd i begge ender. Den kan spinne fritt om sin egen akse. Ingenting holder igjen, og programmet melder at likningen ikke har noen løsning.", "Men for mye er også feil. Låser du en hel kant fast, kan ikke platen trekke seg sammen på tvers. Det gir kunstige spenningstopper i hjørnene.", "Valget betyr noe for svaret. Et gaffelfeste holder igjen rotasjon. Et kuleledd gjør det ikke. Bytter du det ene med det andre, kan momentene i konstruksjonen endre seg, selv om kreftene er de samme.", "Så spør deg selv for hvert opplager: hva holder igjen i virkeligheten? Og når du er usikker, regn begge variantene og vis forskjellen."], "d-last": ["En last skal stå der den virker, med riktig størrelse og riktig retning. Det høres enkelt ut, men det er her de dyreste feilene skjer.", "Et klassisk eksempel er når krefter flyttes fra én modell til en annen. Kraften på underlaget er det motsatte av opplagerreaksjonen. Snur du den vertikale kraften, men glemmer den horisontale, blir momentet på underlaget helt feil.", "Slike feil finner du med en likevektskontroll. Kraft ganger arm skal gi momentet du forventer. Stemmer det ikke, er det en fortegnsfeil et sted.", "Så til fordelingen. En punktlast i én node gir uendelig spenning. Fordel den på en flate som ligner den virkelige kontaktflaten.", "Og et stykke unna spiller fordelingen ingen rolle. Det er Saint-Venants prinsipp: bare størrelsen og plasseringen av lasten merkes langt borte."], "d-dok": ["Tre raske kontroller avslører de fleste modellfeil, og ingen av dem krever at du ser på spenninger.", "Én: likevekt. Summen av reaksjonskreftene skal være lik summen av lastene du har satt på. Husk egenvekten. Stemmer ikke summen, mangler en last, eller den står feil.", "To: deformasjonen. Spill av den deformerte formen med overdrevet skala. Beveger noe seg som det ikke skulle, eller står noe stille som burde flytte seg? Og er størrelsen rimelig i forhold til lengden?", "Tre: en uavhengig beregning. Et håndoverslag, eller et annet og enklere program. Gir to uavhengige beregninger samme svar, kan du stole på det.", "Til slutt skriver du ned det en annen trenger for å gjenta analysen: program og versjon, enheter, materiale, elementtype, mesh, laster og opplagre. Og forenklingene, med hva de koster."]});
  // Scenene er tegnet mot en eldre tidslinje. omtid spiller dem av mot den nye talen, del for del.
  const omtid = (sc, gT, gD, nT, nD)=>sc.map((f, i)=>(g, t)=>{ const a = nT[i], b = i + 1 < nT.length ? nT[i + 1] : nD, A = gT[i], B = i + 1 < gT.length ? gT[i + 1] : gD; return f(g, A + (B - A)*Math.max(0, Math.min(1.05, (t - a)/(b - a)))); });
  const glod = (g, x, y, r)=>{ const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, 'rgba(209,68,47,0.95)'); rg.addColorStop(1, 'rgba(209,68,47,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2*r, 2*r); };
  const FARGER = ['#2bd4c4', '#35d07a', '#7ddc2e', '#d8d32b', '#e59a2a', '#d1442f'];
  // Dekkskran sett fra siden: skip, bom (B til T) med ledd i B, hydraulikksylinder (S til M) og krok (K). Prinsippskisse.
  function aramme(g, ox, oy, s, o){ o = o || {}; const B = [ox, oy], T = [ox + 115*s, oy - 230*s], S = [ox - 150*s, oy], Mp = [mix(B[0], T[0], 0.55), mix(B[1], T[1], 0.55)], K = [T[0], oy - 80*s];
    // Skip sett fra siden: skrog, styrehus akter og vannlinje.
    linje(g, ox - 290*s, oy + 30*s, ox - 258*s, oy + 30*s, C.bl, 2); linje(g, ox + 84*s, oy + 30*s, ox + 220*s, oy + 30*s, C.bl, 2);
    sti(g, [[ox - 262*s, oy], [ox + 100*s, oy], [ox + 74*s, oy + 46*s], [ox - 248*s, oy + 46*s], [ox - 262*s, oy]], C.st, 2.5, null, '#dfe5eb');
    rekt(g, ox - 250*s, oy - 44*s, 52*s, 44*s, '#eef1f4', C.st, 2); [0, 1].forEach(i=>rekt(g, ox - 242*s + i*20*s, oy - 34*s, 12*s, 10*s, C.bl));
    // Fester på dekket, bom med trinse, og hydraulikksylinder (hus + stempelstang).
    [B, S].forEach(p=>sti(g, [[p[0] - 16*s, oy], [p[0] - 7*s, oy - 12*s], [p[0] + 7*s, oy - 12*s], [p[0] + 16*s, oy], [p[0] - 16*s, oy]], C.st, 2, null, '#c9d1d9'));
    const Sm = [mix(S[0], Mp[0], 0.58), mix(S[1], Mp[1], 0.58)]; linje(g, S[0], S[1] - 6*s, Mp[0], Mp[1], '#8b949e', 3.5*s); linje(g, S[0], S[1] - 6*s, Sm[0], Sm[1] - 2*s, o.syl || C.or, 9*s);
    linje(g, B[0], B[1] - 6*s, T[0], T[1], C.st, 9*s); linje(g, B[0] + 9*s, B[1] - 6*s, T[0], T[1], '#6b7680', 2); sirkel(g, T[0], T[1], 7*s, C.hv, C.st, 2.5);
    if(!o.utenKrok){ linje(g, T[0], T[1], K[0], K[1] - 12*s, C.sv, 1.5); sti(g, [[K[0], K[1] - 12*s], [K[0] - 15*s, K[1]], [K[0] + 15*s, K[1]], [K[0], K[1] - 12*s]], C.sv, 1.5); rekt(g, K[0] - 17*s, K[1], 34*s, 26*s, '#b08d57', C.st, 2); linje(g, K[0] - 17*s, K[1] + 13*s, K[0] + 17*s, K[1] + 13*s, C.st, 1.2); }
    [B, S, Mp].forEach(p=>sirkel(g, p[0], p[1] - (p === Mp ? 0 : 6*s), 6, C.hv, C.st, 2.5)); return {B, T, S, M:Mp, K}; }
  const langs = (pts, u)=>{ const L = pts.slice(1).map((p, i)=>Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = L.reduce((a, b)=>a + b, 0); let d = u*tot; for(let i = 0; i < L.length; i++){ if(d <= L[i] || i === L.length - 1){ const f = Math.min(1, d/L[i]); return [mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]; } d -= L[i]; } };
  // Fundament med småplater på et dekk, i 3D.
  function dekk3(g, P){ fl(g, P, [[-1.7, 0, -1.2], [1.7, 0, -1.2], [1.7, 0, 1.2], [-1.7, 0, 1.2]], 'rgba(227,233,239,0.95)', C.st, 2.5); nett3(g, P, 0, -1.7, 1.7, -1.2, 1.2, 8, 6, 'rgba(31,111,191,0.35)', 1); }
  function fundament3(g, P){ boks3(g, P, [-0.04, 0, -0.6], [0.04, 0.8, 0.6]); boks3(g, P, [-0.6, 0, -0.04], [0.6, 0.8, 0.04]); boks3(g, P, [-0.6, 0.8, -0.6], [0.6, 0.86, 0.6]); }

  // ---------- Fra virkelighet til modell: spørsmål, lastvei, forenkling ----------
  const forenkling = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); aramme(g, 330, 330, 1);
      alfa(g, inn(t, 1.4), ()=>txt(g, '?', 620, 200, 110, C.bl));
      alfa(g, inn(t, 3.2), ()=>txt(g, 'Tåler dekket kreftene fra kranen?', 400, 62, 23, C.sv));
      alfa(g, inn(t, 5.6), ()=>{ rekt(g, 130, 326, 250, 8, C.last); txt(g, 'dekket', 255, 405, 18, C.last); }); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const a = aramme(g, 330, 330, 1); txt(g, 'Følg lastveien', 400, 50, 22, C.sv);
      const u = ph(t, 10.6, 15.2); if(u > 0 && u < 1){ const p = langs([a.K, a.T, a.M, a.B], u); sirkel(g, p[0], p[1], 10, C.last); }
      const v = ph(t, 13.9, 16); if(v > 0 && v < 1){ const p = langs([a.M, a.S], v); sirkel(g, p[0], p[1], 10, C.last); }
      alfa(g, inn(t, 11), ()=>txt(g, '1  krok', a.K[0] + 62, a.K[1] + 14, 18, C.last));
      alfa(g, inn(t, 12.4), ()=>txt(g, '2  bom', a.T[0] + 62, a.T[1] + 20, 18, C.last));
      alfa(g, inn(t, 13.9), ()=>txt(g, '3  ledd', a.B[0] + 10, a.B[1] + 70, 18, C.last));
      alfa(g, inn(t, 15), ()=>txt(g, '3  sylinderfeste', a.S[0], a.S[1] + 70, 18, C.last));
      alfa(g, inn(t, 16.5), ()=>{ pil(g, a.B[0], a.B[1] + 8, a.B[0], a.B[1] + 40, C.last, 3.5); pil(g, a.S[0], a.S[1] + 8, a.S[0], a.S[1] + 40, C.last, 3.5); merke(g, '4  inn i dekket', 630, 345, C.last, 19); });
      illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); const P = kam(240, 300, 105, -0.6 + 0.06*Math.sin(t*0.6), 0.5); txt(g, 'Eksempel: fundamentet under en kran', 400, 50, 16, C.st, 'center', 500); dekk3(g, P); fundament3(g, P);
      alfa(g, inn(t, 21.7), ()=>txt(g, 'alle småplatene modellert', 240, 420, 18, C.st));
      alfa(g, inn(t, 23.6), ()=>{ const p = P([0, 0, 0.6]); glod(g, p[0], p[1], 34); txt(g, 'urimelig høy spenning', 610, 120, 24, C.last); txt(g, 'i et skarpt platekryss', 610, 156, 17, C.last); });
      alfa(g, inn(t, 28), ()=>{ graf(g, 500, 390, 230, 170, 'finere mesh', 'σ'); const u = ph(t, 28.2, 30.2); sti(g, [0, 0.25, 0.5, 0.75, 1].filter(s=>s <= u + 0.01).map(s=>[520 + 180*s, 380 - 30 - 120*s*s]), C.last, 3.5); if(u >= 1) txt(g, 'stiger og stiger', 585, 232, 16, C.last); }); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const P = kam(240, 300, 105, -0.6 + 0.06*Math.sin(t*0.6), 0.5), u = ph(t, 32.9, 34.4); dekk3(g, P);
      alfa(g, inn(t, 34.4), ()=>fl(g, P, [[-0.6, 0.01, -0.6], [0.6, 0.01, -0.6], [0.6, 0.01, 0.6], [-0.6, 0.01, 0.6]], 'rgba(31,111,191,0.45)', C.bl, 3));
      alfa(g, 1 - u, ()=>fundament3(g, P));
      alfa(g, inn(t, 34.4), ()=>{ txt(g, 'fotavtrykk på dekket', 610, 130, 22, C.bl); });
      alfa(g, inn(t, 36.2), ()=>{ [[-0.45, -0.45], [0.45, -0.45], [0.45, 0.45], [-0.45, 0.45]].forEach(q=>p3(g, P, [q[0], 0.85, q[1]], [q[0], 0.06, q[1]], C.last, 3.5)); txt(g, 'kreftene satt rett på', 610, 170, 19, C.last); });
      alfa(g, inn(t, 39.4), ()=>{ merke(g, 'svarer på det oppgaven spør om', 590, 260, C.gr, 18); hake(g, 590, 310, 20, C.gr); }); },
    (g, t)=>{ tag(g, 'Taper', C.last); const P = kam(200, 250, 80, -0.6, 0.5);
      alfa(g, 0.45, ()=>fundament3(g, P)); alfa(g, inn(t, 43.1), ()=>{ kryss(g, 200, 215, 60); txt(g, 'spenningene i selve fundamentet', 200, 340, 18, C.last); });
      alfa(g, inn(t, 45.2), ()=>txt(g, 'Si kompromisset høyt:', 590, 120, 22, C.sv));
      [['hva du har fjernet', 48.2], ['hvorfor', 49.5], ['hva det koster', 50.9]].forEach((r, i)=>alfa(g, inn(t, r[1]), ()=>{ sirkel(g, 480, 180 + i*58, 16, C.or); txt(g, String(i + 1), 480, 180 + i*58, 18, C.hv); txt(g, r[0], 510, 180 + i*58, 21, C.sv, 'left'); })); },
  ];

  // ---------- Håndoverslag ----------
  const hand = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); rekt(g, 110, 110, 240, 200, C.hv, C.st, 2.5); [0, 1, 2].forEach(i=>linje(g, 135, 170 + i*45, 325, 170 + i*45, C.lys, 2)); txt(g, 'σ = M / W', 230, 150, 26, C.bl); txt(g, '≈ … MPa', 230, 240, 22, C.bl);
      alfa(g, inn(t, 0.3), ()=>merke(g, '1  håndoverslaget', 230, 355, C.bl, 19));
      alfa(g, inn(t, 3.1), ()=>{ rekt(g, 450, 110, 240, 170, C.sv, C.st, 2.5); FARGER.forEach((c, i)=>rekt(g, 462 + i*36, 122, 36, 146, c)); rekt(g, 545, 280, 50, 22, C.gra); linje(g, 510, 304, 630, 304, C.st, 5); merke(g, '2  programmet', 570, 355, C.st, 19); pil(g, 362, 205, 438, 205, C.sv, 3.5); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: et skipsskrog', 400, 50, 16, C.st, 'center', 500); const P = kam(250, 235, 1, -0.55, 0.45); boks3(g, P, [-190, -26, -50], [190, 26, 50]);
      alfa(g, inn(t, 7.4), ()=>{ bue(g, 70, 250, 34, PI*0.6, PI*1.4, C.last, 4); bue(g, 430, 215, 34, -PI*0.4, PI*0.4, C.last, 4); txt(g, 'bøyemoment M', 250, 125, 24, C.last); });
      alfa(g, inn(t, 11.2), ()=>{ rekt(g, 560, 110, 170, 100, C.hv, C.st, 9); txt(g, 'hul bjelke', 645, 240, 18, C.st); });
      alfa(g, inn(t, 13.8), ()=>txt(g, 'σ = M / W', 645, 300, 28, C.bl));
      alfa(g, inn(t, 16.6), ()=>txt(g, 'et tall å sammenligne med', 645, 350, 19, C.bl)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: plate med hull', 400, 50, 16, C.st, 'center', 500); const o = x=>18.72 + x*14/20.67; helplate(g, 50, 150, 300, 120, 24, true);
      alfa(g, inn(t, o(1.3)), ()=>txt(g, 'tabellverdi', 200, 110, 19, C.st));
      alfa(g, inn(t, o(2.9)), ()=>{ linje(g, 200, 150, 200, 186, C.gr, 7); linje(g, 200, 234, 200, 270, C.gr, 7); txt(g, 'nettotverrsnittet:', 200, 305, 18, C.gr); txt(g, 'det som er igjen ved siden av hullet', 200, 330, 16, C.st, 'center', 500); });
      alfa(g, inn(t, o(7.3)), ()=>txt(g, 'σ = kraft / areal', 580, 120, 22, C.sv));
      alfa(g, inn(t, o(10.9)), ()=>{ txt(g, '× formfaktor', 580, 165, 22, C.or); alfa(g, inn(t, o(13.4)), ()=>txt(g, 'hvor mye hullet øker spenningen', 580, 195, 15, C.st, 'center', 500)); });
      alfa(g, inn(t, o(14.6)), ()=>{ linje(g, 470, 220, 690, 220, C.sv, 2); txt(g, '= spenning ved hullkanten', 580, 250, 21, C.bl); });
      alfa(g, inn(t, o(16.4)), ()=>{ txt(g, 'elementanalysen skal ligge tett på', 580, 330, 19, C.gr); hake(g, 580, 375, 22, C.gr); }); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: en kran med sylinder', 400, 50, 16, C.st, 'center', 500); const a = aramme(g, 300, 340, 1);
      alfa(g, inn(t, 34.5), ()=>{ pil(g, a.K[0], a.K[1] + 30, a.K[0], a.K[1] + 80, C.last, 4); txt(g, 'kroklast', a.K[0] + 52, a.K[1] + 60, 16, C.last); });
      alfa(g, inn(t, 36.2), ()=>{ bue(g, a.B[0], a.B[1], 30, -PI*0.9, -PI*0.1, C.bl, 3.5); txt(g, 'ΣM = 0 om leddet', 600, 120, 22, C.bl); });
      alfa(g, inn(t, 37.5), ()=>{ const dx = a.S[0] - a.M[0], dy = a.S[1] - a.M[1], n = Math.hypot(dx, dy); pil(g, a.M[0] - 14, a.M[1] - 26, a.M[0] - 14 + dx/n*70, a.M[1] - 26 + dy/n*70, C.or, 4); txt(g, 'sylinderkraft', a.M[0] - 110, a.M[1] - 40, 16, C.or); });
      alfa(g, inn(t, 39), ()=>txt(g, 'gir sylinderkraften', 600, 190, 24, C.bl));
      alfa(g, inn(t, 41.4), ()=>{ txt(g, 'uten noe program', 600, 240, 24, C.gr); hake(g, 600, 290, 22, C.gr); }); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); const sø = (x, h1, h2, c)=>{ rekt(g, x, 320 - h1, 60, h1, C.bl); rekt(g, x + 80, 320 - h2, 60, h2, c); linje(g, x - 20, 320, x + 160, 320, C.sv, 2.5); txt(g, 'overslag', x + 30, 340, 14, C.st, 'center', 500); txt(g, 'program', x + 110, 340, 14, C.st, 'center', 500); };
      sø(120, 170, 162, C.gr); alfa(g, inn(t, 46.2), ()=>{ merke(g, 'riktig størrelsesorden', 190, 110, C.gr, 18); hake(g, 190, 390, 20, C.gr); });
      alfa(g, inn(t, 48.6), ()=>{ sø(500, 170, 60, C.last); txt(g, 'stort avvik?', 570, 110, 20, C.last); });
      alfa(g, inn(t, 49.9), ()=>merke(g, 'mistenk modellen først', 570, 390, C.last, 19)); illustr(g); },
  ];

  // ---------- Solidelementer ----------
  function tetra(g, P, kvad, c){ const A = [-0.9, -0.6, 0.6], B = [0.9, -0.6, 0.5], Cc = [0, -0.6, -0.8], D = [0, 0.8, 0], k = [[A, B], [B, Cc], [Cc, A], [A, D], [B, D], [Cc, D]];
    k.forEach((e, i)=>l3(g, P, e[0], e[1], c || C.st, 2.5, i === 2 ? [5, 4] : null)); [A, B, Cc, D].forEach(p=>{ const q = P(p); sirkel(g, q[0], q[1], 6, C.sv); });
    if(kvad) k.forEach(e=>{ const q = P([(e[0][0] + e[1][0])/2, (e[0][1] + e[1][1])/2, (e[0][2] + e[1][2])/2]); sirkel(g, q[0], q[1], 5, C.bl); }); }
  const solid = [
    (g, t)=>{ tag(g, 'Antar'); const P = kam(400, 255, 105, -0.6 + 0.1*Math.sin(t*0.7), 0.45); boks3(g, P, [-1, -0.6, -0.7], [1, 0.6, 0.7]);
      alfa(g, inn(t, 1.7), ()=>txt(g, 'massiv del', 400, 60, 22, C.sv));
      [[[1, 0, 0], [1.75, 0, 0], 'σx', C.last], [[0, 0.6, 0], [0, 1.3, 0], 'σy', C.gr], [[0, 0, 0.7], [0, 0, 1.6], 'σz', C.bl]].forEach((q, i)=>alfa(g, inn(t, 3.2 + i*0.5), ()=>{ p3(g, P, q[0], q[1], q[3], 4); const p = P(q[1]); txt(g, q[2], p[0] + (i === 1 ? 26 : 10), p[1] + (i === 1 ? 0 : 24), 22, q[3]); }));
      alfa(g, inn(t, 4.8), ()=>merke(g, 'spenningen varierer i alle tre retninger', 400, 415, C.bl, 18)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: en boltet flens', 400, 50, 16, C.st, 'center', 500); const d = 9*ph(t, 12.2, 13.6), kant = (y0)=>{ const p = []; for(let i = 0; i <= 20; i++){ p.push([220 + 18*i, y0 - d*Math.sin(PI*i/20)]); } return p; };
      rekt(g, 220, 270, 360, 38, C.lys, C.st, 2.5); sti(g, kant(270).concat(kant(232).reverse()), C.st, 2.5, null, '#d5dde5'); rekt(g, 391, 110 - d, 18, 122, '#d5dde5', C.st, 2.5); rekt(g, 391, 308, 18, 90, C.lys, C.st, 2.5);
      [270, 530].forEach(x=>{ linje(g, x, 222, x, 318, C.sv, 6); linje(g, x - 11, 222, x + 11, 222, C.sv, 7); linje(g, x - 11, 318, x + 11, 318, C.sv, 7); });
      pil(g, 400, 100 - d, 400, 66 - d + 14, C.last, 4);
      alfa(g, inn(t, 9.8), ()=>{ txt(g, 'tykke plater', 110, 270, 18, C.st); linje(g, 168, 270, 214, 270, C.st, 1.5); });
      alfa(g, inn(t, 11), ()=>{ txt(g, 'bolter', 620, 222, 18, C.sv); linje(g, 548, 222, 588, 222, C.sv, 1.5); });
      alfa(g, inn(t, 12.2), ()=>{ txt(g, 'kontakt som kan åpne seg', 250, 372, 18, C.last); linje(g, 290, 358, 360, 272, C.last, 1.5); });
      alfa(g, inn(t, 13.6), ()=>{ txt(g, 'bjelke', 650, 300, 20, C.st); kryss(g, 710, 300, 18); txt(g, 'skall', 650, 340, 20, C.st); kryss(g, 710, 340, 18); txt(g, 'solid', 650, 380, 20, C.gr); hake(g, 710, 380, 18, C.gr); }); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); const b = ph(t, 24.6, 25.2);
      alfa(g, 1 - b, ()=>{ txt(g, 'Prisen er regnetid', 400, 60, 22, C.sv); kube(g, 110, 170, 130, 2, C.bl); txt(g, '8 elementer', 200, 345, 18, C.sv);
        alfa(g, inn(t, 19.9), ()=>{ pil(g, 300, 235, 380, 235, C.sv, 3.5); txt(g, 'halver', 340, 210, 17, C.st); kube(g, 430, 170, 130, 4, C.bl); });
        alfa(g, inn(t, 22.9), ()=>{ txt(g, '64 elementer', 520, 345, 18, C.sv); merke(g, '× 8 for hver halvering', 660, 130, C.last, 18); }); });
      alfa(g, b, ()=>{ const a = aramme(g, 280, 340, 1); txt(g, 'enkel modell', 150, 120, 20, C.st); rekt(g, a.B[0] - 26, a.B[1] - 40, 52, 52, null, C.last, 3);
        txt(g, 'solid bare i detaljen', 610, 150, 21, C.last); const P = kam(610, 250, 50, -0.6, 0.45); boks3(g, P, [-1, -0.25, -0.8], [1, 0.25, 0.8]); boks3(g, P, [-0.25, 0.25, -0.25], [0.25, 1.2, 0.25]); linje(g, a.B[0] + 30, a.B[1] - 20, 540, 250, C.last, 1.5, [6, 5]);
        alfa(g, inn(t, 28.2), ()=>{ pil(g, 430, 380, 560, 330, C.or, 3.5); txt(g, 'kreftene hentes fra en enklere modell', 560, 405, 17, C.or); }); illustr(g); }); },
    (g, t)=>{ tag(g, 'Taper', C.last); rekt(g, 90, 150, 200, 200, C.lys, C.st, 2.5); nett(g, 90, 150, 200, 200, 4, 4, C.bl, 1.2); for(let i = 0; i <= 4; i++) for(let j = 0; j <= 4; j++) sirkel(g, 90 + 50*i, 150 + 50*j, 4, C.sv);
      txt(g, 'solid', 190, 380, 18, C.st); const fiks = ph(t, 39.2, 39.7), th = (1 - fiks)*0.3*Math.sin((t - 34.9)*2.4)*ph(t, 34.9, 35.6), ex = 290 + 250*Math.cos(th), ey = 250 + 250*Math.sin(th);
      linje(g, 290, 250, ex, ey, C.or, 8); txt(g, 'bjelke eller skall', 470, 215, 18, C.or); sirkel(g, 290, 250, 8, C.hv, C.last, 3);
      alfa(g, inn(t, 32.9), ()=>{ txt(g, 'en solidnode har ingen rotasjoner', 400, 60, 21, C.sv); });
      alfa(g, inn(t, 32.9)*(1 - fiks), ()=>dof(g, 650, 150, t, 32.9, 33.6, true));
      alfa(g, inn(t, 37.3)*(1 - fiks), ()=>merke(g, 'forbindelsen blir et hengsel', 520, 350, C.last, 19));
      alfa(g, inn(t, 39.7), ()=>{ linje(g, 290, 196, 290, 304, C.sv, 6); pil(g, 300, 200, 370, 200, C.gr, 4); pil(g, 370, 300, 300, 300, C.gr, 4); merke(g, 'kraftpar', 440, 300, C.gr, 19); });
      alfa(g, inn(t, 42.9), ()=>txt(g, 'eller fordel momentet over en flate', 520, 390, 19, C.gr)); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Elementkvalitet', 400, 60, 22, C.sv); const o = x=>44 + x*9.28/21.27, y = 0.5 + 0.12*Math.sin(t*1.6);
      alfa(g, inn(t, o(2.3)), ()=>{ const P = kam(140, 215, 62, -y, 0.45); boks3(g, P, [-0.8, -0.8, -0.8], [0.8, 0.8, 0.8]); txt(g, 'heksaeder', 140, 325, 19, C.sv); txt(g, 'kloss med seks flater', 140, 351, 15, C.st, 'center', 500); alfa(g, inn(t, o(14.2)), ()=>hake(g, 140, 395, 20, C.gr)); });
      alfa(g, inn(t, o(5.7)), ()=>{ tetra(g, kam(400, 220, 80, -y, 0.35), t > o(12.2)); txt(g, t > o(12.2) ? 'kvadratisk tetraeder' : 'tetraeder', 400, 325, 19, C.sv); txt(g, 'pyramide med fire flater', 400, 351, 15, C.st, 'center', 500); alfa(g, inn(t, o(14.2)), ()=>hake(g, 400, 395, 20, C.gr)); });
      alfa(g, inn(t, o(15.1)), ()=>{ tetra(g, kam(660, 220, 80, -y, 0.35), false); txt(g, 'lineært tetraeder', 660, 325, 19, C.sv); alfa(g, inn(t, o(16.7)), ()=>txt(g, 'ingen node midt på kantene', 660, 351, 15, C.st, 'center', 500)); alfa(g, inn(t, o(18.7)), ()=>{ kryss(g, 660, 390, 20); txt(g, 'altfor stivt', 660, 422, 17, C.last); }); }); },
  ];

  // ---------- Opplagre ----------
  const opplager = [
    (g, t)=>{ tag(g, 'Antar'); const P = kam(250, 250, 90, -0.6 + 0.08*Math.sin(t*0.7), 0.45); boks3(g, P, [-0.9, -0.45, -0.6], [0.9, 0.45, 0.6]); txt(g, 'et legeme i rommet', 250, 60, 21, C.sv);
      dof(g, 580, 230, t, 2.2, 4.5, false);
      alfa(g, inn(t, 2.2), ()=>txt(g, '3 forskyvninger', 580, 330, 19, C.bl)); alfa(g, inn(t, 4.5), ()=>txt(g, '3 rotasjoner', 580, 360, 19, C.or));
      alfa(g, inn(t, 6.7), ()=>merke(g, 'opplagrene må stoppe alle seks', 400, 420, C.last, 19)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Eksempel: en stav med ledd i begge ender', 400, 50, 16, C.st, 'center', 500); const a = aramme(g, 300, 340, 1, {utenKrok:true}), mx = (a.S[0] + a.M[0])/2, my = (a.S[1] + a.M[1])/2;
      alfa(g, inn(t, 14.2), ()=>{ sirkel(g, a.S[0], a.S[1], 12, null, C.last, 3); sirkel(g, a.M[0], a.M[1], 12, null, C.last, 3); txt(g, 'ledd i begge ender', 150, 225, 17, C.last); });
      alfa(g, inn(t, 16.7), ()=>txt(g, 'ingenting holder igjen', 150, 250, 17, C.last));
      alfa(g, inn(t, 19), ()=>{ const a0 = t*5; bue(g, mx, my, 22, a0, a0 + 4.6, C.last, 4); txt(g, 'staven spinner fritt', 610, 180, 20, C.last); txt(g, 'om sin egen akse', 610, 208, 16, C.st, 'center', 500); });
      alfa(g, inn(t, 21.9), ()=>{ rekt(g, 470, 250, 280, 70, '#fff4f1', C.last, 2.5); txt(g, 'Feilmelding:', 610, 272, 15, C.last); txt(g, 'likningen har ingen løsning', 610, 298, 19, C.sv); }); illustr(g); },
    (g, t)=>{ tag(g, 'Taper', C.last); const u = ph(t, 27.3, 30.5), s = 16*u, x1 = 560 + 50*u, f = x=>1 - Math.exp(-(x - 180)/45), topp = [], bunn = [];
      for(let i = 0; i <= 30; i++){ const x = 180 + (x1 - 180)*i/30; topp.push([x, 150 + s*f(x)]); bunn.push([x, 310 - s*f(x)]); }
      rekt(g, 180, 150, 380, 160, null, C.gra, 1.5); sti(g, topp.concat(bunn.reverse()), C.st, 2.5, null, C.lys); fast(g, 180, 135, 325); pil(g, x1 + 8, 230, x1 + 70, 230, C.last, 4);
      alfa(g, inn(t, 25.8), ()=>txt(g, 'For mye fastholding er også feil', 400, 60, 21, C.sv));
      alfa(g, inn(t, 28.6), ()=>{ pil(g, 430, 120, 430, 150 + s - 4, C.bl, 2.5); pil(g, 430, 340, 430, 310 - s + 4, C.bl, 2.5); txt(g, 'platen vil trekke seg sammen på tvers', 430, 370, 17, C.bl); });
      alfa(g, inn(t, 31.2), ()=>{ glod(g, 184, 154, 34); glod(g, 184, 306, 34); txt(g, 'kunstige', 95, 215, 17, C.last); txt(g, 'spenningstopper', 95, 238, 17, C.last); txt(g, 'i hjørnene', 95, 261, 17, C.last); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Gaffelfeste eller kuleledd?', 400, 50, 16, C.st, 'center', 500); const sk = 0.55, y0 = 370;
      alfa(g, inn(t, 37.6), ()=>{ rekt(g, 150, y0 - 363*sk, 90, 363*sk, C.bl); txt(g, 'gaffel', 195, y0 + 22, 18, C.sv); txt(g, 'holder igjen rotasjon', 195, y0 + 46, 14, C.st, 'center', 500); });
      alfa(g, inn(t, 42.5), ()=>{ const h = 400*sk*ph(t, 42.6, 43.8); rekt(g, 330, y0 - h*1.18, 90, h*1.18, C.or); txt(g, 'kuleledd', 375, y0 + 22, 18, C.sv); txt(g, 'fri rotasjon', 375, y0 + 46, 14, C.st, 'center', 500); });
      linje(g, 120, y0, 450, y0, C.sv, 2.5); txt(g, 'moment i konstruksjonen', 285, 95, 16, C.st, 'center', 500); illustr(g);
      alfa(g, inn(t, 45.2), ()=>merke(g, 'momentene endrer seg', 620, 190, C.last, 19));
      alfa(g, inn(t, 46.4), ()=>txt(g, 'kreftene er de samme', 620, 250, 19, C.st)); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st);
      alfa(g, inn(t, 49.1), ()=>txt(g, 'For hvert opplager:', 400, 90, 20, C.st)); alfa(g, inn(t, 50.8), ()=>txt(g, 'Hva holder igjen i virkeligheten?', 400, 140, 28, C.bl));
      alfa(g, inn(t, 53.2), ()=>{ [[250, 'A', C.bl], [550, 'B', C.or]].forEach(q=>{ rekt(g, q[0] - 90, 215, 180, 100, C.hv, q[2], 3); txt(g, 'variant ' + q[1], q[0], 265, 21, q[2]); }); txt(g, 'usikker?', 400, 265, 18, C.st); });
      alfa(g, inn(t, 55.6), ()=>merke(g, 'regn begge og vis forskjellen', 400, 380, C.gr, 20)); },
  ];

  // ---------- Laster ----------
  const last = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); linje(g, 150, 300, 650, 300, C.st, 10); fast(g, 150, 250, 350); pil(g, 480, 170, 480, 290, C.last, 5);
      alfa(g, inn(t, 1.1), ()=>{ merke(g, 'riktig sted', 200, 110, C.bl, 19); linje(g, 150, 340, 480, 340, C.bl, 2); linje(g, 480, 330, 480, 350, C.bl, 2); linje(g, 150, 330, 150, 350, C.bl, 2); });
      alfa(g, inn(t, 2.5), ()=>{ merke(g, 'riktig størrelse', 400, 110, C.or, 19); txt(g, 'F', 505, 215, 26, C.last); });
      alfa(g, inn(t, 4.2), ()=>{ merke(g, 'riktig retning', 610, 110, C.gr, 19); bue(g, 480, 170, 26, -PI*0.85, -PI*0.15, C.gr, 3); });
      alfa(g, inn(t, 7.1), ()=>merke(g, 'her skjer de dyreste feilene', 400, 410, C.last, 20)); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, 'Krefter flyttes fra én modell til en annen', 400, 50, 16, C.st, 'center', 500);
      txt(g, 'opplagerreaksjon', 200, 100, 18, C.st); sirkel(g, 200, 240, 9, C.hv, C.st, 3); pil(g, 200, 320, 200, 256, C.bl, 4.5); pil(g, 120, 240, 186, 240, C.bl, 4.5);
      alfa(g, inn(t, 14.8), ()=>{ pil(g, 300, 240, 400, 240, C.sv, 3); txt(g, 'motsatt', 350, 215, 17, C.sv); txt(g, 'kraft på underlaget', 600, 100, 18, C.st); rekt(g, 480, 250, 240, 40, C.lys, C.st, 2.5); sirkel(g, 600, 250, 7, C.sv); });
      alfa(g, inn(t, 18.9), ()=>{ pil(g, 600, 170, 600, 238, C.gr, 4.5); txt(g, 'vertikal: snudd', 600, 150, 17, C.gr); hake(g, 680, 150, 14, C.gr); });
      alfa(g, inn(t, 20.6), ()=>{ pil(g, 520, 232, 586, 232, C.last, 4.5); txt(g, 'horisontal: ikke snudd', 600, 318, 17, C.last); kryss(g, 706, 318, 14); });
      alfa(g, inn(t, 22.6), ()=>merke(g, 'momentet på underlaget blir helt feil', 400, 395, C.last, 20)); illustr(g); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Kontroll mot likevekt', 400, 50, 21, C.sv); const a = aramme(g, 280, 340, 1, {utenKrok:true}), dx = a.M[0] - a.S[0], dy = a.M[1] - a.S[1], n = Math.hypot(dx, dy), k = ((a.B[0] - a.S[0])*dx + (a.B[1] - a.S[1])*dy)/(n*n), F = [a.S[0] + k*dx, a.S[1] + k*dy];
      alfa(g, inn(t, 28.5), ()=>{ pil(g, a.M[0] - 12, a.M[1] - 24, a.M[0] - 12 - dx/n*80, a.M[1] - 24 - dy/n*80, C.or, 4.5); txt(g, 'kraft F', a.M[0] - 120, a.M[1] - 60, 20, C.or); });
      alfa(g, inn(t, 30), ()=>{ linje(g, a.B[0], a.B[1], F[0], F[1], C.bl, 3, [6, 4]); txt(g, 'arm a', F[0] - 6, F[1] - 26, 17, C.bl); });
      alfa(g, inn(t, 28.5), ()=>txt(g, 'kraft × arm', 600, 150, 28, C.sv));
      alfa(g, inn(t, 31.4), ()=>{ txt(g, '= momentet du forventer', 600, 200, 21, C.gr); hake(g, 600, 250, 22, C.gr); });
      alfa(g, inn(t, 32.9), ()=>{ txt(g, 'stemmer det ikke?', 600, 320, 20, C.last); txt(g, 'da er det en fortegnsfeil et sted', 600, 352, 17, C.last); }); illustr(g); },
    (g, t)=>{ tag(g, 'Antar'); const plate = x=>{ rekt(g, x, 270, 280, 50, C.lys, C.st, 2.5); nett(g, x, 270, 280, 50, 14, 2, C.bl, 1); };
      plate(60); alfa(g, inn(t, 37.1), ()=>{ pil(g, 200, 170, 200, 264, C.last, 5); txt(g, 'punktlast i én node', 200, 140, 19, C.last); });
      alfa(g, inn(t, 38.7), ()=>{ glod(g, 200, 276, 34); txt(g, 'σ → ∞', 200, 360, 26, C.last); kryss(g, 200, 405, 18); });
      alfa(g, inn(t, 40.9), ()=>{ plate(460); for(let i = 0; i < 6; i++) pil(g, 550 + i*20, 205, 550 + i*20, 264, C.gr, 3); rekt(g, 545, 264, 110, 6, C.gr); txt(g, 'fordelt på en flate', 600, 140, 19, C.gr); });
      alfa(g, inn(t, 43.1), ()=>{ txt(g, 'som ligner den virkelige kontaktflaten', 600, 360, 17, C.gr); hake(g, 600, 405, 18, C.gr); }); illustr(g); },
    (g, t)=>{ tag(g, 'Tjener', C.gr); const stav = (y, fordelt)=>{ rekt(g, 180, y, 440, 70, '#cfe3f5', C.st, 2.5); fast(g, 620, y - 12, y + 82, 1);
        if(fordelt){ g.save(); const lg = g.createLinearGradient(180, 0, 300, 0); lg.addColorStop(0, 'rgba(46,139,87,0.5)'); lg.addColorStop(1, 'rgba(46,139,87,0)'); g.fillStyle = lg; g.fillRect(181, y + 1, 119, 68); g.restore(); for(let i = 0; i < 4; i++) pil(g, 176, y + 10 + i*17, 116, y + 10 + i*17, C.gr, 3); }
        else { glod(g, 190, y + 35, 60); rekt(g, 130, y + 1, 49, 68, '#fafbfc'); linje(g, 180, y, 180, y + 70, C.st, 2.5); pil(g, 176, y + 35, 96, y + 35, C.last, 5); } };
      stav(110, false); stav(260, true); txt(g, 'punktlast', 110, 96, 16, C.last); txt(g, 'fordelt', 110, 246, 16, C.gr);
      alfa(g, inn(t, 45.4), ()=>{ rekt(g, 350, 100, 250, 240, null, C.bl, 2.5); txt(g, 'et stykke unna: samme spenning', 475, 365, 18, C.bl); });
      alfa(g, inn(t, 47.5), ()=>merke(g, 'Saint-Venants prinsipp', 400, 60, C.bl, 20));
      alfa(g, inn(t, 49.7), ()=>txt(g, 'bare størrelsen og plasseringen merkes langt borte', 400, 415, 18, C.sv)); illustr(g); },
  ];

  // ---------- Kontroll og dokumentasjon ----------
  const dok = [
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Tre raske kontroller', 400, 70, 24, C.sv);
      [['likevekt', 0.8], ['deformasjonen', 1.6], ['en uavhengig beregning', 2.4]].forEach((r, i)=>alfa(g, inn(t, r[1]), ()=>{ sirkel(g, 250, 150 + i*70, 22, C.bl); txt(g, String(i + 1), 250, 150 + i*70, 22, C.hv); txt(g, r[0], 295, 150 + i*70, 24, C.sv, 'left'); }));
      alfa(g, inn(t, 4), ()=>merke(g, 'uten å se på en eneste spenning', 400, 400, C.gr, 19)); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, '1  Likevekt', 400, 50, 17, C.st, 'center', 500); const a = aramme(g, 280, 330, 1);
      alfa(g, inn(t, 11.6), ()=>{ pil(g, a.K[0], a.K[1] + 28, a.K[0], a.K[1] + 86, C.last, 4.5); txt(g, 'last', a.K[0] + 50, a.K[1] + 60, 19, C.last); });
      alfa(g, inn(t, 13.5), ()=>{ pil(g, a.M[0] + 26, a.M[1] - 30, a.M[0] + 26, a.M[1] + 26, C.or, 4.5); txt(g, 'egenvekt', a.M[0] - 60, a.M[1] - 40, 19, C.or); });
      alfa(g, inn(t, 15.9), ()=>{ pil(g, a.B[0], a.B[1] + 70, a.B[0], a.B[1] + 12, C.gr, 4.5); pil(g, a.S[0], a.S[1] + 70, a.S[0], a.S[1] + 12, C.gr, 4.5); txt(g, 'vertikale reaksjoner', (a.B[0] + a.S[0])/2, a.B[1] + 90, 16, C.gr); });
      alfa(g, inn(t, 13.5), ()=>txt(g, 'sum laster', 610, 150, 26, C.sv));
      alfa(g, inn(t, 17.5), ()=>{ linje(g, 520, 176, 700, 176, C.sv, 2); txt(g, '= sum reaksjoner', 610, 208, 26, C.gr); });
      alfa(g, inn(t, 19.4), ()=>{ hake(g, 610, 262, 24, C.gr); txt(g, 'da er alle lastene med', 610, 305, 18, C.gr); }); illustr(g); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, '2  Deformasjonen: spill av med overdrevet skala', 400, 50, 17, C.st, 'center', 500); const ox = 280, oy = 340, B = [ox, oy], T = [ox + 115, oy - 230], S = [ox - 150, oy];
      const u = t < 31 ? 0.5 - 0.5*Math.cos((t - 21)*1.6) : mix(0.5 - 0.5*Math.cos(16), 1, ph(t, 31, 32.3)), T2 = [T[0] + 16*u, T[1] + 34*u], bein = k=>{ const p = []; for(let i = 0; i <= 20; i++){ const s = i/20; p.push([mix(B[0], T[0], s) + k*16*u*s*s + k*10*u*Math.sin(PI*s)*0.4, mix(B[1], T[1], s) + k*34*u*s*s]); } return p; };
      rekt(g, ox - 200, oy, 250, 46, C.lys, C.st, 2.5); linje(g, B[0], B[1], T[0], T[1], C.gra, 3, [7, 5]); const Mp = bein(1)[11]; linje(g, S[0], S[1], Mp[0], Mp[1], C.or, 6); sti(g, bein(1), C.bl, 8); [B, S, Mp].forEach(p=>sirkel(g, p[0], p[1], 6, C.hv, C.st, 2.5));
      alfa(g, inn(t, 27), ()=>{ txt(g, 'Beveger noe seg som det ikke skulle?', 610, 130, 18, C.sv); });
      alfa(g, inn(t, 29.3), ()=>{ txt(g, 'Står noe stille som burde flytte seg?', 610, 162, 18, C.sv); });
      alfa(g, inn(t, 32.5), ()=>{ pil(g, T[0] - 40, T[1], T[0] - 40, T2[1], C.last, 3); txt(g, 'δ', T[0] - 60, T[1] + 18, 24, C.last); });
      alfa(g, inn(t, 34.3), ()=>{ txt(g, 'Er størrelsen rimelig mot lengden?', 610, 250, 19, C.bl); });
      alfa(g, inn(t, 35.6), ()=>{ hake(g, 610, 310, 22, C.gr); });
      txt(g, 'deformasjonen er tegnet overdrevet', 790, 438, 12, C.gra, 'right', 500); },
    (g, t)=>{ tag(g, 'Eksempel', C.or); txt(g, '3  Uavhengig beregning', 400, 50, 17, C.st, 'center', 500);
      rekt(g, 90, 140, 260, 170, C.hv, C.bl, 3); txt(g, 'programmet', 220, 175, 19, C.bl);
      alfa(g, inn(t, 39.6), ()=>{ rekt(g, 450, 140, 260, 170, C.hv, C.or, 3); txt(g, 'overslag / enklere program', 580, 175, 16, C.or); });
      alfa(g, inn(t, 45), ()=>{ txt(g, 'svar', 220, 245, 34, C.sv); txt(g, 'svar', 580, 245, 34, C.sv); });
      alfa(g, inn(t, 46.7), ()=>{ txt(g, '=', 400, 235, 44, C.gr); hake(g, 400, 370, 26, C.gr); }); },
    (g, t)=>{ tag(g, 'Slik gjør du det', C.st); txt(g, 'Skriv ned det en annen trenger for å gjenta analysen', 400, 70, 20, C.sv);
      [['program og versjon', 51.4], ['enheter', 53.7], ['materiale', 54.7], ['elementtype', 55.7], ['mesh', 56.8], ['laster', 57.9], ['opplagre', 58.8]].forEach((r, i)=>alfa(g, inn(t, r[1]), ()=>{ const x = i < 4 ? 130 : 450, y = 140 + (i < 4 ? i : i - 4)*52; hake(g, x, y, 14, C.gr); txt(g, r[0], x + 30, y, 22, C.sv, 'left'); }));
      alfa(g, inn(t, 60.2), ()=>merke(g, 'forenklingene, med hva de koster', 400, 390, C.or, 21)); },
  ];

  // ---------- Registrering ----------
  const seg = (id, tider, titler)=>M[id].map((tekst, i)=>S1(tider[i], titler[i], tekst));
  VD.leggTil({id:'d-forenkling', forelder:'ideal', deler:[0, 1, 2], tittel:'Fra spørsmål til forenklet modell', steg:'Dybde', d:51.88, plakat:38.7, scener:omtid(forenkling, [0, 8.64, 18.64, 30.64, 41.12], 51.6, [0, 9.12, 17.92, 31.56, 41.68], 51.88), seg:seg('d-forenkling', [0, 9.12, 17.92, 31.56, 41.68], ['Start med spørsmålet', 'Følg lastveien', 'Første innskytelse: alt med', 'Forenklingen: fotavtrykk', 'Kompromisset']),
    oppg:'Hvordan går du fra en virkelig konstruksjon til en forenklet modell?', stikk:['Start med spørsmålet analysen skal svare på', 'Følg lastveien fra lasten og ned til det du undersøker', 'Alle detaljer med gir skarpe platekryss der spenningen bare stiger med finere mesh', 'Forenkle: erstatt detaljen med et fotavtrykk og sett kreftene rett på', 'Tapt: spenningene i den delen du fjernet', 'Si hva du har fjernet, hvorfor, og hva det koster']});
  VD.leggTil({id:'d-hand', forelder:'ideal', deler:[4], tittel:'Håndoverslag: tre typiske eksempler', steg:'Dybde', d:54.99, plakat:33, scener:omtid(hand, [0, 4.88, 18.72, 32.72, 43.04], 52.48, [0, 4.8, 15.84, 36.51, 45.55], 54.99), seg:seg('d-hand', [0, 4.8, 15.84, 36.51, 45.55], ['Fasiten du lager selv', 'Skrog som hul bjelke', 'Plate med hull: tabellverdi', 'Kran eller ramme: likevekt', 'Hvor godt må det treffe?']),
    oppg:'Hva er et håndoverslag, og hvilke typer overslag kan du gjøre?', stikk:['Lages før programmet får si noe', 'Bjelketeori: σ = M / W, for eksempel et skrog som hul bjelke', 'Tabellverdi: spenning i nettotverrsnittet × formfaktor for en plate med hull', 'Likevekt: momentlikevekt om et ledd gir kraften i en sylinder eller stav', 'Overslaget skal gi riktig størrelsesorden', 'Stort avvik: mistenk modellen først']});
  VD.leggTil({id:'d-solid', forelder:'element', deler:[3], tittel:'Solidelementer: når, pris og fallgruver', steg:'Dybde', d:65.83, plakat:11.6, scener:omtid(solid, [0, 6.32, 17.12, 29.68, 44], 53.28, [0, 6.4, 17.2, 29.92, 44.56], 65.83), seg:seg('d-solid', [0, 6.4, 17.2, 29.92, 44.56], ['Når bruker du solid?', 'En boltet flens', 'Prisen er regnetid', 'Skjøten mot skall og bjelke', 'Elementkvalitet']),
    oppg:'Når velger du solidelementer, hva koster det, og hva må du passe på i overgangen til skall eller bjelke?', stikk:['Massive deler der spenningen varierer i alle tre retninger', 'Typisk: boltet flens med tykke plater, bolter og kontakt som kan åpne seg', 'Halvert elementstørrelse gir omtrent åtte ganger så mange elementer', 'Modeller bare detaljen med solid, hent kreftene fra en enklere modell', 'En solidnode har ingen rotasjoner: skall eller bjelke rett på blir et hengsel', 'Overfør momentet som kraftpar eller fordelt over en flate', 'Heksaedre og kvadratiske tetraedre er gode, lineære tetraedre er for stive']});
  // 09.12: to nye deler som forklarer hvorfor en fast innspent kant gir kunstige spenningstopper.
  const oppG = omtid(opplager, [0, 8.96, 24.32, 34.16, 48.24], 56.72, [0, 9.12, 23.84, 34.32, 48.16], 56.84), skiftO = (f, d)=>(g, t)=>f(g, t - d), visO = VD.T.vis, OA = 34.32, OB = 53.58;
  // Plate som dras mot høyre. laast = 1: kanten mot veggen holder full bredde. Ellers smalner hele platen.
  function dratt(g, x0, x1, yt, yb, s, laast){ const topp = [], bunn = [], f = x=>laast ? 1 - Math.exp(-(x - x0)/42) : 1; for(let i = 0; i <= 30; i++){ const x = x0 + (x1 - x0)*i/30; topp.push([x, yt + s*f(x)]); bunn.push([x, yb - s*f(x)]); }
    rekt(g, x0, yt, x1 - x0, yb - yt, null, C.gra, 1.5); sti(g, topp.concat(bunn.reverse(), [topp[0]]), C.st, 2.5, null, C.lys); }
  const oppNy = [
    (g, T)=>{ tag(g, 'Antar'); const t = T - OA, u = ph(t, 2.6, 4.4), xa = mix(250, 170, u), xb = mix(550, 630, u), h = mix(22, 11, u);
      txt(g, 'Hvorfor blir det topper?', 400, 50, 21, C.sv);
      alfa(g, inn(t, 2.1), ()=>{ rekt(g, 250, 108, 300, 44, null, C.gra, 1.5); rekt(g, xa, 130 - h, xb - xa, 2*h, '#f0c9a8', C.or, 2.5); pil(g, xa - 6, 130, xa - 50, 130, C.last, 3.5); pil(g, xb + 6, 130, xb + 50, 130, C.last, 3.5); txt(g, 'gummistrikk', 400, 84, 16, C.st, 'center', 500);
        alfa(g, inn(t, 4), ()=>txt(g, 'lengre', 690, 104, 18, C.or)); alfa(g, inn(t, 5.3), ()=>{ txt(g, 'og smalere', 400, 172, 18, C.or); pil(g, 330, 100, 330, 130 - h - 3, C.bl, 2.5); pil(g, 330, 160, 330, 130 + h + 3, C.bl, 2.5); }); });
      alfa(g, inn(t, 6.5), ()=>{ const laast = ph(t, 11.2, 12.4), s = 15*ph(t, 8.6, 10.2), x1 = 560 + 30*ph(t, 8.6, 10.2); txt(g, 'stålplate: samme oppførsel, bare mye mindre', 620, 222, 15, C.st, 'center', 500);
        if(laast > 0.5) dratt(g, 220, x1, 245, 385, s, 1); else dratt(g, 220, x1, 245, 385, s, 0); pil(g, x1 + 8, 315, x1 + 64, 315, C.last, 4);
        alfa(g, visO(t, 9.2, 11.2), ()=>{ pil(g, 400, 222, 400, 245 + s - 3, C.bl, 2.5); pil(g, 400, 408, 400, 385 - s + 3, C.bl, 2.5); txt(g, 'platen vil bli smalere', 400, 428, 17, C.bl); });
        alfa(g, inn(t, 11.2), ()=>{ fast(g, 220, 232, 398); for(let i = 0; i <= 5; i++) sirkel(g, 220, 245 + i*28, 6, C.sv); txt(g, 'fast innspent:', 110, 300, 16, C.sv); txt(g, 'hver node låst', 110, 322, 16, C.sv); });
        alfa(g, inn(t, 15.6), ()=>merke(g, 'her får platen ikke bli smalere', 430, 428, C.last, 17)); }); illustr(g); },
    (g, T)=>{ tag(g, 'Taper', C.last); const t = T - OB, x0 = 150, yt = 100, yb = 340, s = 30; dratt(g, x0, 640, yt, yb, s, 1); fast(g, x0, 84, 356); pil(g, 648, 220, 715, 220, C.last, 4.5);
      alfa(g, inn(t, 0.3), ()=>{ [300, 440, 580].forEach(x=>{ pil(g, x, yt - 26, x, yt + s - 3, C.bl, 2.5); pil(g, x, yb + 26, x, yb - s + 3, C.bl, 2.5); }); });
      alfa(g, visO(t, 0.3, 5.4), ()=>txt(g, 'rett innenfor kanten trekker platen seg sammen', 400, 402, 18, C.bl));
      alfa(g, inn(t, 3.1), ()=>{ for(let i = 0; i <= 6; i++) sirkel(g, x0, yt + i*40, 6, C.sv); txt(g, 'låst', 95, 220, 18, C.sv); });
      alfa(g, inn(t, 5.6), ()=>{ [[yt, 1], [yb, -1]].forEach(q=>{ glod(g, x0 + 6, q[0] + q[1]*4, 38); pil(g, x0 + 62, q[0] + q[1]*34, x0 + 30, q[0] + q[1]*8, C.last, 3.5); sirkel(g, x0 + 8, q[0] + q[1]*6, 30, null, C.last, 3, [6, 4]); }); });
      alfa(g, visO(t, 5.6, 10.7), ()=>{ txt(g, 'dragkamp i hjørnene', 400, 396, 19, C.last); alfa(g, inn(t, 8.4), ()=>txt(g, 'programmet regner seg til en veldig høy spenning', 400, 424, 16, C.st, 'center', 500)); });
      alfa(g, visO(t, 10.9, 15.2), ()=>{ merke(g, 'ikke ekte', 300, 400, C.last, 20); alfa(g, inn(t, 12.7), ()=>txt(g, 'i virkeligheten gir veggen litt etter', 540, 400, 17, C.gr)); });
      alfa(g, inn(t, 15.4), ()=>{ linje(g, 330, yt - 34, 330, yb + 34, C.bl, 3, [9, 6]); txt(g, 'les spenningen et stykke unna', 400, 396, 18, C.bl); });
      alfa(g, inn(t, 17.6), ()=>txt(g, 'eller la kanten få bevege seg på tvers', 400, 424, 17, C.gr)); illustr(g); },
  ];
  Object.assign(M, {'d-opplager2':[M['d-opplager'][0], M['d-opplager'][1], M['d-opplager'][2],
    'Hvorfor blir det topper? Drar du i en gummistrikk, blir den lengre, men også smalere. Slik er det med stål også. Platen vil bli smalere når du drar i den. Men en fast innspent kant holder hver node helt fast. Akkurat der får ikke platen lov til å bli smalere.',
    'Rett innenfor kanten trekker platen seg sammen, men i kanten er den låst. I hjørnene blir det en dragkamp, og programmet regner seg til en veldig høy spenning. Den er ikke ekte. I virkeligheten gir veggen litt etter. Les derfor spenningen et stykke unna, eller la kanten få bevege seg på tvers.', M['d-opplager'][3], M['d-opplager'][4]]});
  VD.leggTil({id:'d-opplager', forelder:'rand', deler:[1, 2], tittel:'Opplagre: for lite, for mye og riktig', steg:'Dybde', d:96.63, plakat:22.1, scener:[oppG[0], oppG[1], oppG[2], oppNy[0], oppNy[1], skiftO(oppG[3], 39.87), skiftO(oppG[4], 39.87)], seg:seg('d-opplager2', [0, 9.12, 23.84, OA, OB, 74.19, 88.03], ['Seks bevegelser må stoppes', 'For lite: staven som spinner', 'For mye: låst kant', 'Hvorfor blir det topper?', 'Dragkamp i hjørnene', 'Gaffel eller kuleledd', 'Spørsmålet du stiller']),
    oppg:'Hva skjer med for få og for mange fastholdinger, og hvordan velger du opplager?', stikk:['Et legeme har seks stivlegemebevegelser: tre forskyvninger og tre rotasjoner', 'Mangler én, finnes ingen løsning. Eksempel: en stav med ledd i begge ender kan spinne om egen akse', 'For mye: en helt låst kant hindrer tverrkontraksjon og gir kunstige spenningstopper i hjørnene', 'Gaffelfeste holder igjen rotasjon, kuleledd gjør det ikke: momentene kan endre seg selv om kreftene er like', 'Spør hva som holder igjen i virkeligheten', 'Usikker: regn begge variantene og vis forskjellen']});
  VD.leggTil({id:'d-last', forelder:'rand', deler:[3], tittel:'Laster: sted, størrelse og retning', steg:'Dybde', d:53.39, plakat:31.1, scener:omtid(last, [0, 9.44, 25.6, 35.2, 44.28], 53.68, [0, 9.36, 24.64, 34.64, 44.0], 53.39), seg:seg('d-last', [0, 9.36, 24.64, 34.64, 44.0], ['Tre ting må stemme', 'Fortegnsfeil mellom modeller', 'Funnet med likevekt', 'Punktlast eller fordelt', 'Saint-Venants prinsipp']),
    oppg:'Hva må du kontrollere når du setter på laster, og hva sier Saint-Venants prinsipp?', stikk:['Lasten skal ha riktig sted, størrelse og retning', 'Kraft på underlaget er det motsatte av opplagerreaksjonen: snu alle komponentene', 'Likevektskontroll: kraft × arm skal gi momentet du forventer', 'Punktlast i én node gir uendelig spenning: fordel den på en flate som ligner kontaktflaten', 'Saint-Venant: et stykke unna merkes bare størrelsen og plasseringen']});
  VD.leggTil({id:'d-dok', forelder:'kontroll', deler:[1, 2], tittel:'Tre kontroller og hva du dokumenterer', steg:'Dybde', d:58.83, plakat:18.6, scener:omtid(dok, [0, 6.72, 20.6, 37.12, 47.84], 62.48, [0, 6.64, 19.28, 33.68, 44.16], 58.83), seg:seg('d-dok', [0, 6.64, 19.28, 33.68, 44.16], ['Tre raske kontroller', 'Én: likevekt', 'To: deformasjonen', 'Tre: uavhengig beregning', 'Dokumentasjonen']),
    oppg:'Hvilke kontroller gjør du før du ser på spenningene, og hva skal dokumentasjonen inneholde?', stikk:['Likevekt: sum reaksjoner = sum laster, husk egenvekten', 'Deformasjon: spill av med overdrevet skala. Riktig form, og rimelig størrelse mot lengden?', 'Uavhengig beregning: håndoverslag eller et enklere program skal gi samme svar', 'Dokumenter program og versjon, enheter, materiale, elementtype, mesh, laster og opplagre', 'Og forenklingene, med hva de koster']});
  // Deler i oversiktsvideoene som ellers ikke ville fått en anbefalt dybdevideo.
  [['rand', 0, 'd-opplager'], ['los', 0, 'd-stivhet'], ['los', 2, 'd-spenning'], ['kontroll', 0, 'd-dok']].forEach(k=>{ const v = VD.liste.find(x=>x.id === k[0]); if(v && v.seg[k[1]] && !v.seg[k[1]].dyp) v.seg[k[1]].dyp = k[2]; });
})();
