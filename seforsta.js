// Se og forstå (Elementmetoden): 3D-modeller som kan spilles av steg for steg, med mesh, last, deformasjon og spenning.
// Bygd med three.js (vendor/three.min.js). Brukes fra index.html: SeForsta.render(main).
// Fargene og tallene er regnet med håndformler (bjelkeformelen og Kirsch-løsningen for hull i plate). Det er illustrasjoner av
// hvordan en elementanalyse oppfører seg, ikke en ekte FE-løser.
window.SeForsta = (function(){
  const FARGER = [[0x2b,0x4f,0xd8],[0x23,0xb5,0xd3],[0x4f,0xc4,0x5a],[0xf2,0xd1,0x3c],[0xe0,0x45,0x2b]], GRAA = [0xc9,0xd3,0xdd];
  const cmap = t => { t = Math.max(0, Math.min(1, t)) * 4; const i = Math.min(3, Math.floor(t)), f = t - i; return FARGER[i].map((c, k) => (c + (FARGER[i+1][k] - c) * f) / 255); };
  const glatt = t => t * t * (3 - 2 * t);

  // ---------- Et strukturert mesh som kan deformeres og fargelegges ----------
  // dims [nx, ny, nz]: 0 betyr at retningen ikke er delt opp (bjelke: én aktiv retning, skall: to, solid: tre)
  function lagGrid(T, s){
    const dims = s.dims, per = !!s.periodisk, akt = dims.map(n => n > 0), nAkt = akt.filter(Boolean).length;
    const nn = dims.map((n, d) => n === 0 ? 1 : (d === 0 && per ? n : n + 1)), idx = (i, j, k) => ((per ? (i % nn[0] + nn[0]) % nn[0] : i) * nn[1] + j) * nn[2] + k;
    const N = nn[0] * nn[1] * nn[2], P0 = new Float32Array(N * 3), PD = new Float32Array(N * 3), Vn = new Float32Array(N);
    for(let i = 0; i < nn[0]; i++) for(let j = 0; j < nn[1]; j++) for(let k = 0; k < nn[2]; k++){
      const p = s.pos(akt[0] ? i / dims[0] : .5, akt[1] ? j / dims[1] : .5, akt[2] ? k / dims[2] : .5), d = s.disp(p[0], p[1], p[2]), n = idx(i, j, k);
      P0.set(p, n * 3); PD.set(d, n * 3); Vn[n] = s.val(p[0], p[1], p[2]); }
    const ne = dims.map(n => Math.max(n, 1)), tri = [], triE = [], Ve = [], kant = new Map();
    const leggKant = (a, b) => { const key = a < b ? a + '_' + b : b + '_' + a; if(!kant.has(key)) kant.set(key, [a, b]); };
    let e = 0;
    for(let ei = 0; ei < ne[0]; ei++) for(let ej = 0; ej < ne[1]; ej++) for(let ek = 0; ek < ne[2]; ek++, e++){
      const E = [ei, ej, ek], hj = (a, b, c) => idx(ei + (akt[0] ? a : 0), ej + (akt[1] ? b : 0), ek + (akt[2] ? c : 0));
      const alle = []; for(let a = 0; a < 2; a++) for(let b = 0; b < 2; b++) for(let c = 0; c < 2; c++) alle.push(hj(a, b, c));
      const unike = [...new Set(alle)], cx = [0, 0, 0]; unike.forEach(n => { for(let q = 0; q < 3; q++) cx[q] += P0[n * 3 + q] / unike.length; });
      Ve.push(s.val(cx[0], cx[1], cx[2]));
      const flate = (d, side) => { const o = [0, 1, 2].filter(q => q !== d), h = (u, v) => { const abc = [0, 0, 0]; abc[d] = side; abc[o[0]] = u; abc[o[1]] = v; return hj(abc[0], abc[1], abc[2]); };
        const q = [h(0, 0), h(1, 0), h(1, 1), h(0, 1)]; tri.push(q[0], q[1], q[2], q[0], q[2], q[3]); for(let m = 0; m < 6; m++) triE.push(e); for(let m = 0; m < 4; m++) leggKant(q[m], q[(m + 1) % 4]); };
      if(nAkt === 3){ for(let d = 0; d < 3; d++){ if(d === 0 && per) continue; if(E[d] === 0) flate(d, 0); if(E[d] === dims[d] - 1) flate(d, 1); } }
      else if(nAkt === 2) flate(akt.indexOf(false), 0);
      else { const d = akt.indexOf(true), abc = [0, 0, 0], a = hj(0, 0, 0); abc[d] = 1; leggKant(a, hj(abc[0], abc[1], abc[2])); }
    }
    const kanter = [...kant.values()], g = new T.Group();
    const gm = new T.BufferGeometry(); gm.setAttribute('position', new T.BufferAttribute(new Float32Array(tri.length * 3), 3)); gm.setAttribute('color', new T.BufferAttribute(new Float32Array(tri.length * 3), 3));
    const flater = new T.Mesh(gm, new T.MeshLambertMaterial({vertexColors:true, side:T.DoubleSide, flatShading:true, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1}));
    const gl = new T.BufferGeometry(); gl.setAttribute('position', new T.BufferAttribute(new Float32Array(kanter.length * 6), 3));
    const linjer = new T.LineSegments(gl, new T.LineBasicMaterial({color:s.linjefarge || 0x1b1f24, transparent:true}));
    const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3));
    const noder = new T.Points(gp, new T.PointsMaterial({color:0x1b1f24, size:s.nodestr || 7, sizeAttenuation:false, transparent:true}));
    if(tri.length) g.add(flater); g.add(linjer, noder);
    const maksE = Ve.reduce((a, b) => Math.max(a, b), 0), maksN = Vn.reduce((a, b) => Math.max(a, b), 0);
    function oppdater(amp, farge, modus, mesh, nod){
      const X = n => [P0[n*3] + amp * PD[n*3], P0[n*3+1] + amp * PD[n*3+1], P0[n*3+2] + amp * PD[n*3+2]];
      const pm = gm.attributes.position.array, cm = gm.attributes.color.array;
      for(let t = 0; t < tri.length; t++){ const n = tri[t], x = X(n); pm.set(x, t * 3);
        const c = s.fast ? s.fast : cmap(modus === 'node' ? Vn[n] : Ve[triE[t]]); for(let q = 0; q < 3; q++) cm[t*3+q] = s.fast ? c[q] : GRAA[q] / 255 + (c[q] - GRAA[q] / 255) * farge; }
      gm.attributes.position.needsUpdate = true; gm.attributes.color.needsUpdate = true; gm.computeBoundingSphere();
      const pl = gl.attributes.position.array; kanter.forEach((k, m) => { pl.set(X(k[0]), m * 6); pl.set(X(k[1]), m * 6 + 3); }); gl.attributes.position.needsUpdate = true; gl.computeBoundingSphere();
      const pp = gp.attributes.position.array; for(let n = 0; n < N; n++) pp.set(X(n), n * 3); gp.attributes.position.needsUpdate = true; gp.computeBoundingSphere();
      linjer.material.opacity = mesh; linjer.visible = mesh > .02; noder.material.opacity = nod; noder.visible = nod > .02; }
    return {gruppe:g, oppdater, maksE, maksN, nNoder:N, nElem:e, fjern(){ gm.dispose(); gl.dispose(); gp.dispose(); }};
  }

  // ---------- Felles hjelpere for scenene ----------
  function pil(T, fra, retning, lengde, farge){ const a = new T.ArrowHelper(new T.Vector3(...retning).normalize(), new T.Vector3(...fra), lengde, farge || 0xd9480f, lengde * .32, lengde * .16); return a; }
  function merke(T, tekst, x, y, z, skala, farge){ const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
    g.font = '600 54px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.strokeText(tekst, 256, 64); g.fillStyle = farge || '#1b1f24'; g.fillText(tekst, 256, 64);
    const t = new T.CanvasTexture(c); if(T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthTest:false})); sp.scale.set(4 * (skala || 1), 1 * (skala || 1), 1); sp.position.set(x, y, z); return sp; }
  function boks(T, w, h, d, farge, x, y, z){ const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({color:farge})); m.position.set(x, y, z); return m; }

  // Utkrager regnet med bjelkeformelen: L = 1000, h = 200, b = 40 mm, P = 20 kN. Koordinater i 100 mm.
  const UTK = { L:10, disp:(x, y) => { const L = 10, s = x * x * (3 * L - x) / (2 * L * L * L), sp = (6 * L * x - 3 * x * x) / (2 * L * L * L); return [y * sp, -s, 0]; }, val:(x, y) => (1 - x / 10) * Math.abs(y) };
  // Hull i plate, Kirsch-løsningen for uendelig plate i strekk langs x. R = 50 mm, plate 600 × 300 mm. Koordinater i 100 mm.
  const R = .5;
  function kirsch(x, y){ const r = Math.max(Math.hypot(x, y), R), th = Math.atan2(y, x), a2 = R * R / (r * r), a4 = a2 * a2, c = Math.cos(2 * th), s = Math.sin(2 * th);
    const rr = .5 * (1 - a2) + .5 * (1 - 4 * a2 + 3 * a4) * c, tt = .5 * (1 + a2) - .5 * (1 + 3 * a4) * c, rt = -.5 * (1 + 2 * a2 - 3 * a4) * s;
    return Math.sqrt(rr * rr - rr * tt + tt * tt + 3 * rt * rt) / 3; }
  function hullPos(u, v, w){ let d = u * 18, x, y; if(d < 3){ x = 3; y = -1.5 + d; } else if(d < 9){ x = 3 - (d - 3); y = 1.5; } else if(d < 12){ x = -3; y = 1.5 - (d - 9); } else { x = -3 + (d - 12); y = -1.5; }
    const th = Math.atan2(y, x), xi = R * Math.cos(th), yi = R * Math.sin(th), f = Math.pow(v, 1.7); return [xi + (x - xi) * f, yi + (y - yi) * f, (w - .5) * .12]; }
  function hullDisp(x, y){ const r2 = Math.max(x * x + y * y, R * R), a2 = R * R / r2; return [.5 * (x + 3) / 6 + .1 * x * a2, -.07 * y / 1.5 - .12 * y * a2, 0]; }

  // ---------- Scenene ----------
  // Hver scene: bygg(T, ctx) lager innholdet og returnerer {tegn(v), info(v), fjern()}. v er de animerte verdiene for steget.
  const SCENER = [
  { id:'utkrager', navn:'Fra konstruksjon til resultat', kort:'En utkrager fra geometri til spenningsplott',
    kam:{mal:[5, -.4, 0], r:16, az:.45, el:.28}, start:{mesh:0, noder:0, last:0, def:0, farge:0, niva:0},
    steg:[
      {t:'1. Problemet', x:'En plate er innspent i veggen til venstre og får en kraft ned i den frie enden. Før du åpner programmet skal du vite hva du leter etter: nedbøyningen i enden og spenningen ved innspenningen. Skissen sier også hvor du venter strekk (oversiden) og trykk (undersiden).', si:'«Først: hva skal jeg løse? Skisse, kraftretning og forventet deformasjon.»', v:{mesh:0, noder:0, last:1, def:0, farge:0, niva:0}},
      {t:'2. Diskretisering', x:'Geometrien deles i elementer. Her er det 4 × 2. Programmet regner ikke på platen, men på dette nettet. Alt som er mindre enn et element, ser det ikke.', si:'«Diskretisering er å dele geometrien i et endelig antall elementer som henger sammen i nodene.»', v:{mesh:1, noder:0, last:1, def:0, farge:0, niva:0}},
      {t:'3. Noder og frihetsgrader', x:'Punktene er nodene. Forskyvningene i nodene er de ukjente i ligningen [K] × [u] = [F]. En solidnode har 3 frihetsgrader, så antall ligninger er 3 ganger antall noder. Nodene i veggen er låst, og det er grensebetingelsen.', si:'«Programmet løser forskyvningene i nodene. Alt annet regnes ut etterpå.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:0}},
      {t:'4. Løsningen: forskyvninger', x:'Ligningssettet er løst, og nodene har flyttet seg. Deformasjonen er forstørret. Sjekk formen mot skissen din: null bevegelse ved veggen, størst i enden. Håndregning med PL³/3EI gir 1,19 mm.', si:'«Jeg ser på deformasjonsformen og reaksjonskreftene før jeg ser på spenninger.»', v:{mesh:1, noder:1, last:1, def:1, farge:0, niva:0}},
      {t:'5. Spenning med grovt mesh', x:'Spenningen regnes fra hvor mye hvert element er tøyd. Med få elementer blir det én farge per element, altså trappetrinn. Høyeste elementverdi er langt under håndregningen M/W = 75 MPa, fordi elementet dekker både området med høy og lav spenning.', si:'«Et grovt mesh gir for lav toppspenning, selv om forskyvningen er omtrent riktig.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:0}},
      {t:'6. Forfining', x:'Samme modell med 8 × 4 elementer. Trinnene blir mindre, og høyeste elementverdi nærmer seg håndregningen. Forskyvningen endret seg nesten ikke. Det er derfor forskyvningen konvergerer før spenningen.', si:'«Konvergens: jeg forfiner til resultatet ikke lenger endrer seg.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:1}},
      {t:'7. Konvergert', x:'Med 20 × 8 elementer ligger spenningen tett på håndregningen. Bytt mellom «per element» og «glattet i nodene» under modellen: når de to viser omtrent det samme, er meshet fint nok. Det er sammenligningen av averaged og unaveraged.', si:'«Stor forskjell mellom averaged og unaveraged betyr at meshet er for grovt der.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:2}},
    ],
    bygg(T, ctx){ const NIV = [[4, 2], [8, 4], [20, 8]], grid = NIV.map(n => lagGrid(T, {dims:[n[0], n[1], 1], pos:(u, v, w) => [u * 10, (v - .5) * 2, (w - .5) * .4], disp:UTK.disp, val:UTK.val}));
      const g = new T.Group(); grid.forEach(x => g.add(x.gruppe)); g.add(boks(T, .5, 4.4, 3, 0x7b8794, -.25, 0, 0));
      const last = pil(T, [10, 2.9, 0], [0, -1, 0], 1.8); g.add(last); const lm = merke(T, 'P = 20 kN', 10, 3.3, 0, .6, '#d9480f'); g.add(lm); ctx.scene.add(g);
      return { tegn(v){ const k = Math.round(v.niva); grid.forEach((x, i) => { x.gruppe.visible = i === k; if(i === k) x.oppdater(v.def * 1.3 * ctx.skala, v.farge, ctx.modus, v.mesh, v.noder); });
          last.visible = lm.visible = v.last > .5; const dy = -v.def * 1.3 * ctx.skala; last.position.y = 2.9 + dy; lm.position.y = 3.3 + dy; },
        info(v){ const k = Math.round(v.niva), x = grid[k]; return [['Elementer', NIV[k][0] + ' × ' + NIV[k][1]], ['Noder', x.nNoder], ['Ligninger', x.nNoder * 3], ['Høyeste spenning (' + (ctx.modus === 'node' ? 'noder' : 'element') + ')', v.farge > .5 ? Math.round(75 * (ctx.modus === 'node' ? x.maksN : x.maksE)) + ' MPa' : '–'], ['Håndregning M/W', '75 MPa']]; },
        fjern(){ grid.forEach(x => x.fjern()); } }; } },

  { id:'hull', navn:'Plate med hull', kort:'Spenningskonsentrasjon og hvorfor meshet må være fint ved hullet',
    kam:{mal:[0, 0, 0], r:9.5, az:.25, el:.5}, start:{mesh:1, noder:0, last:1, def:0, farge:0, niva:0, roark:0},
    steg:[
      {t:'1. Platen fra oblig skall', x:'En plate med hull strekkes mot høyre og holdes igjen til venstre. Kraften må rundt hullet, så den trenges sammen på oversiden og undersiden av hullet. Der venter du høyest spenning.', si:'«Kraftlinjene må rundt hullet, og da får jeg en spenningskonsentrasjon ved hullkanten, på tvers av lastretningen.»', v:{mesh:0, noder:0, last:1, def:0, farge:0, niva:2}},
      {t:'2. Grovt mesh', x:'Med 12 elementer rundt hullet er hullet ikke lenger rundt. Det er en tolvkant. Meshet må først kunne beskrive geometrien før det kan gi riktig spenning.', si:'«Geometrien modellen regner på, er meshet. Et hull med få rette kanter er et annet hull.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:0}},
      {t:'3. Resultat med grovt mesh', x:'Fargene viser von Mises-spenning. Toppen ligger der du ventet, men verdien er for lav: elementene ved hullet er så store at toppen jevnes ut.', si:'«Stedet er riktig, tallet er for lavt. Jeg må forfine der spenningen endrer seg raskt.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:0}},
      {t:'4. Forfining', x:'24 elementer rundt hullet og flere i radiell retning. Legg merke til at elementene er små ved hullet og store ute ved kanten. Det er lokal forfining: fint der gradienten er stor, grovt ellers.', si:'«Jeg forfiner lokalt, ikke globalt. Ellers får jeg bare flere ligninger uten bedre svar.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:1}},
      {t:'5. Konvergert spenning', x:'Med 48 elementer rundt hullet flater toppverdien ut mot 3 ganger den nominelle spenningen, som er den teoretiske verdien for et lite hull i en stor plate. Hullet har radius, så dette er en reell spenningskonsentrasjon, ikke en singularitet.', si:'«Spenningen konvergerer mot en endelig verdi, og den stemmer med håndregning: nominell spenning ganger spenningskonsentrasjonsfaktor.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:2}},
      {t:'6. Rundt hullkanten', x:'Stolpene viser spenningen langs hullkanten, slik Roark gir den for et lite hull i en stor plate: σ rundt kanten delt på nominell spenning er 1 − 2·cos 2θ. Røde stolper er strekk, lilla er trykk. Størst er den på tvers av lasten, 3 ganger nominell. Rett foran og bak hullet, i lastretningen, er det trykk, like stort som den nominelle spenningen. I en smal plate regnes nominell spenning i nettosnittet, og faktoren blir lavere enn 3.', si:'«Spenningskonsentrasjonsfaktoren er største spenning delt på nominell. For et lite hull i en stor plate er den 3, og toppen ligger på tvers av lastretningen.»', v:{mesh:0, noder:0, last:1, def:0, farge:1, niva:2, roark:1}},
      {t:'7. Kontrollen', x:'Tre ting gjør at du kan stole på tallet: verdien flater ut når du forfiner, den stemmer med faktoren fra Roark, og summen av reaksjonskreftene til venstre er lik lasten til høyre. I obligen, med hull på en tredjedel av bredden, var faktoren ca. 2,3 på nettotverrsnittet.', si:'«Validering mot et sammenlignbart tilfelle: Roark gir toppspenningen uavhengig av elementmodellen.»', v:{mesh:0, noder:0, last:1, def:1, farge:1, niva:2}},
    ],
    bygg(T, ctx){ const NIV = [[12, 2], [24, 4], [48, 8]], grid = NIV.map(n => lagGrid(T, {dims:[n[0], n[1], 1], periodisk:true, pos:hullPos, disp:hullDisp, val:kirsch, nodestr:6}));
      const g = new T.Group(); grid.forEach(x => g.add(x.gruppe)); g.add(boks(T, .18, 3.4, .5, 0x7b8794, -3.1, 0, 0));
      const piler = [-1.1, 0, 1.1].map(y => pil(T, [3.15, y, 0], [1, 0, 0], 1.1)); piler.forEach(p => g.add(p));
      const stolper = new T.Group(); for(let i = 0; i < 48; i++){ const th = i / 48 * 2 * Math.PI, vd = 1 - 2 * Math.cos(2 * th), l = .42 * Math.abs(vd), m = new T.Mesh(new T.BoxGeometry(l, .05, .05), new T.MeshBasicMaterial({color:vd >= 0 ? 0xe03131 : 0x7048e8})); m.position.set((R + l / 2) * Math.cos(th), (R + l / 2) * Math.sin(th), .16); m.rotation.z = th; stolper.add(m); }
      stolper.add(merke(T, '3σ', 0, 2.05, .2, .6, '#e03131'), merke(T, '−σ (trykk)', 1.75, .1, .2, .55, '#7048e8')); g.add(stolper); ctx.scene.add(g);
      return { tegn(v){ const k = Math.round(v.niva); grid.forEach((x, i) => { x.gruppe.visible = i === k; if(i === k) x.oppdater(v.def * .9 * ctx.skala, v.farge, ctx.modus, v.mesh, v.noder); });
          piler.forEach(p => { p.visible = v.last > .5; p.position.x = 3.15 + v.def * .9 * ctx.skala * .55; }); stolper.visible = (v.roark || 0) > .5; },
        info(v){ const k = Math.round(v.niva), x = grid[k]; return [['Elementer rundt hullet', NIV[k][0]], ['Elementer i alt', x.nElem], ['Høyeste spenning (' + (ctx.modus === 'node' ? 'noder' : 'element') + ')', v.farge > .5 ? (3 * (ctx.modus === 'node' ? x.maksN : x.maksE)).toFixed(2).replace('.', ',') + ' × nominell' : '–'], ['Teori, lite hull i stor plate', '3,00 × nominell']]; },
        fjern(){ grid.forEach(x => x.fjern()); } }; } },

  { id:'typer', navn:'Bjelke, skall og solid', kort:'Samme plate modellert på tre måter',
    kam:{mal:[5.5, -.6, 0], r:19.5, az:1.15, el:.48}, start:{mesh:1, noder:1, last:1, def:0, farge:0, niva:0},
    steg:[
      {t:'1. Tre modeller av samme del', x:'En utkraget platestripe, modellert som bjelke (bakerst), skall (midten) og solid (foran). Geometrien er den samme, men modellene er en linje, en flate og et volum.', si:'«Elementtype velges etter geometrien og etter hva jeg skal finne.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:0}},
      {t:'2. Bjelke: en linje', x:'Bjelken er bare systemlinjen. Tverrsnittet finnes ikke i geometrien. Det er tall du skriver inn: areal, annet arealmoment og motstandsmoment. Hver node har 6 frihetsgrader, 3 forskyvninger og 3 rotasjoner. Få ligninger, raskt svar, men ingen lokale detaljer.', si:'«Bjelkeelementet gir snittkrefter og nominell spenning, men ser ikke hull, utkapp, sveiser og knutepunkter.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:1}},
      {t:'3. Skall: en flate', x:'Skallet er midtflaten. Tykkelsen er et tall, ikke geometri. Nodene har 6 frihetsgrader, og rotasjonene gjør at ett lag elementer kan beskrive bøyning. Godt på membran og bøyning i tynne plater, svakt på skjær gjennom tykkelsen og i skjøter.', si:'«Skall brukes der én dimensjon er mye mindre enn de to andre.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:2}},
      {t:'4. Solid: et volum', x:'Soliden beskriver geometrien slik den er bygd. Nodene har bare 3 frihetsgrader og ingen rotasjon. Bøyning må derfor beskrives ved at nodene over tykkelsen flytter seg ulikt, og da trengs flere elementer over tykkelsen, minst 4–5 for første ordens elementer.', si:'«For få solidelementer over tykkelsen gir shear locking: platen blir for stiv.»', v:{mesh:1, noder:1, last:1, def:0, farge:0, niva:3}},
      {t:'5. Samme deformasjon, ulik pris', x:'Alle tre gir omtrent samme nedbøyning for denne enkle delen. Se på antall ligninger i tabellen. Forskjellen blir enorm for en hel konstruksjon, og det er grunnen til at solid bare brukes på detaljer.', si:'«Jeg begynner med den enkleste modellen som svarer på spørsmålet, og bruker den til å kontrollere de detaljerte.»', v:{mesh:1, noder:1, last:1, def:1, farge:0, niva:0}},
      {t:'6. Hva ser hver modell?', x:'Fargene viser bøyespenning. Bjelken har ingen flate å vise den på, og gir deg et tall i hvert snitt. Skallet viser spenningen i overflaten av platen. Soliden viser også hvordan spenningen varierer gjennom tykkelsen, fra strekk øverst til trykk nederst.', si:'«Skall gir spenning på topp, bunn og i midtflaten. Solid gir hele fordelingen gjennom tykkelsen.»', v:{mesh:1, noder:0, last:1, def:1, farge:1, niva:0}},
    ],
    bygg(T, ctx){ const Z = [-4.2, 0, 4.2], pos = z0 => (u, v, w) => [u * 10, (v - .5) * .6, (w - .5) * 3 + z0], val = (x, y) => (1 - x / 10) * Math.abs(y) / .3, valSkall = x => 1 - x / 10;
      const bjelke = lagGrid(T, {dims:[4, 0, 0], pos:pos(Z[0]), disp:UTK.disp, val, nodestr:10}), stang = lagGrid(T, {dims:[16, 1, 1], pos:(u, v, w) => [u * 10, (v - .5) * .12, (w - .5) * .12 + Z[0]], disp:UTK.disp, val, fast:[.11, .12, .14]});
      const skall = lagGrid(T, {dims:[8, 0, 3], pos:pos(Z[1]), disp:UTK.disp, val:valSkall, nodestr:7}), solid = lagGrid(T, {dims:[8, 4, 3], pos:pos(Z[2]), disp:UTK.disp, val, nodestr:6});
      const alle = [bjelke, stang, skall, solid], g = new T.Group(); alle.forEach(x => g.add(x.gruppe)); g.add(boks(T, .5, 3, 12.6, 0x7b8794, -.25, 0, 0));
      const piler = Z.map(z => pil(T, [10, 2, z], [0, -1, 0], 1.5)), navn = ['Bjelke', 'Skall', 'Solid'].map((n, i) => merke(T, n, 12.6, .2, Z[i], 1.15)); piler.concat(navn).forEach(o => g.add(o)); ctx.scene.add(g);
      const frihet = [[bjelke, 6], [skall, 6], [solid, 3]];
      return { tegn(v){ const a = v.def * 1.2 * ctx.skala, k = Math.round(v.niva), dim = i => k === 0 || k === i + 1 ? 1 : .12;
          bjelke.oppdater(a, 0, 'node', v.mesh * dim(0), v.noder * dim(0)); stang.oppdater(a, 0, 'node', 0, 0); stang.gruppe.visible = dim(0) > .5;
          skall.oppdater(a, v.farge, ctx.modus, v.mesh * dim(1), v.noder * dim(1)); solid.oppdater(a, v.farge, ctx.modus, v.mesh * dim(2), v.noder * dim(2));
          skall.gruppe.children[0].material.opacity = dim(1); skall.gruppe.children[0].material.transparent = true; solid.gruppe.children[0].material.opacity = dim(2); solid.gruppe.children[0].material.transparent = true;
          piler.forEach(p => { p.position.y = 2 - a; }); navn.forEach((n, i) => { n.material.opacity = dim(i); }); },
        info(){ return frihet.map((f, i) => [['Bjelke', 'Skall', 'Solid'][i], f[0].nNoder + ' noder × ' + f[1] + ' = ' + f[0].nNoder * f[1] + ' ligninger']); },
        fjern(){ alle.forEach(x => x.fjern()); } }; } },

  { id:'aramme', navn:'A-ramma: kraftgang og to posisjoner', kort:'Hvor lasten går, og hvorfor den tiltede posisjonen gir størst sylinderkraft',
    kam:{mal:[0, 2.6, 2.2], r:20.5, az:.95, el:.3}, start:{tilt:0, last:0, kraft:0, def:0, arm:0, syl:0},
    steg:[
      {t:'1. Ramma som bjelkemodell', x:'Toppbjelke, to bein og to sylindre, tegnet som systemlinjer med noder. Fotboltene nederst er ledd: de tar krefter, men ikke moment om bolteaksen. Det er derfor ramma trenger sylindrene for ikke å velte.', si:'«Fotboltene er ledd. Uten sylinderen er ramma en mekanisme, og analysen stopper med stivlegemebevegelse.»', v:{tilt:0, last:0, kraft:0, def:0, arm:0, syl:1}},
      {t:'2. Lasten', x:'SWL 25 tonn med dynamisk faktor 1,3 gir 25 × 9,81 × 1,3 = 319 kN, midt på toppbjelken. Egenvekten av ramma, ca. 51 kN, kommer i tillegg som akselerasjon.', si:'«Dimensjonerende last er 319 kN, og tillatt spenning er 355/1,05 = 338 MPa.»', v:{tilt:0, last:1, kraft:0, def:0, arm:0, syl:1}},
      {t:'3. Kraftgangen i vertikal posisjon', x:'Følg fargen: lasten bøyer toppbjelken mellom beina, hjørnene fører kraft og moment over i beina, og beina tar trykk ned til fotboltene. Lasten står nesten rett over fotboltene, så sylindrene får lite å gjøre.', si:'«Lasten går fra løfteøret, gjennom toppbjelken i bøyning, ned beina i trykk og ut i fotboltene.»', v:{tilt:0, last:1, kraft:1, def:1, arm:0, syl:1}},
      {t:'4. Håndkontroll av toppbjelken', x:'Toppbjelken bøyes mellom beina (forstørret). Regnet som fritt opplagt er momentet PL/4 ≈ 438 kNm og spenningen 96 MPa. Regnet som innspent er det PL/8 ≈ 219 kNm og 48 MPa. Hjørnene er verken ledd eller helt stive, så analysen skal ligge mellom.', si:'«Jeg trenger ikke et eksakt svar for hånd. To ytterpunkter er nok til å avsløre en feil i modellen.»', v:{tilt:0, last:1, kraft:0, def:1, arm:0, syl:1}},
      {t:'5. Tiltet posisjon', x:'Ramma tiltes ut til beina står 35° fra horisontalen. Lasten henger fortsatt rett ned, men nå langt utenfor fotboltene.', si:'«To posisjoner er to ytterpunkter for lasten. Begge må kontrolleres.»', v:{tilt:1, last:1, kraft:0, def:1, arm:0, syl:1}},
      {t:'6. Momentarmen', x:'Den vannrette avstanden fra fotboltene til lasten er 6,5 × cos 35° ≈ 5,3 m. Momentet om fotboltene blir 319 × 5,3 ≈ 1700 kNm. Det er sylindrene som må holde det, og derfor gir denne posisjonen største sylinderkraft. Beina får bøyning i tillegg til trykk.', si:'«Sylinderkraften er momentet om fotboltene delt på sylinderens arm. Den finner jeg med likevekt, før jeg kjører noen analyse.»', v:{tilt:1, last:1, kraft:0, def:1, arm:1, syl:2}},
    ],
    bygg(T, ctx){ const g = new T.Group(), mat = () => new T.MeshLambertMaterial({color:0x33506b}), opp = new T.Vector3(0, 1, 0);
      const ror = r => { const m = new T.Mesh(new T.CylinderGeometry(r, r, 1, 14), mat()); g.add(m); return m; }, sett = (m, a, b) => { const d = b.clone().sub(a), l = d.length(); m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(opp, d.normalize()); };
      const NS = 14, topp = Array.from({length:NS}, () => ror(.2)), bein = [ror(.2), ror(.2)], syl = [ror(.11), ror(.11)], kule = Array.from({length:8}, () => { const m = new T.Mesh(new T.SphereGeometry(.3, 16, 12), new T.MeshLambertMaterial({color:0x1b1f24})); g.add(m); return m; });
      const dekk = new T.Mesh(new T.BoxGeometry(12, .2, 16), new T.MeshLambertMaterial({color:0xb8c4cf})); dekk.position.set(0, -.1, 2); g.add(dekk);
      const last = pil(T, [0, 0, 0], [0, -1, 0], 2.4), lm = merke(T, '319 kN', 0, 0, 0, 1.1, '#d9480f'); g.add(last, lm);
      const armGeo = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(12), 3)), arm = new T.LineSegments(armGeo, new T.LineBasicMaterial({color:0xd9480f})), am = merke(T, 'arm ≈ 5,3 m', 0, .6, 2.6, 1.25, '#d9480f'); g.add(arm, am); ctx.scene.add(g);
      const bla = new T.Color(0x33506b), ora = new T.Color(0xe8590c), fargelegg = (m, t) => m.material.color.copy(bla).lerp(ora, Math.max(0, Math.min(1, t)));
      return { tegn(v){ const fi = v.tilt * 55 * Math.PI / 180, c = Math.cos(fi), s = Math.sin(fi), P = (x, l, sag) => new T.Vector3(x, l * c - (sag || 0), l * s), A = v.def * .28 * ctx.skala;
          const sagAt = x => A * Math.max(0, 1 - (x / 2.75) * (x / 2.75));
          topp.forEach((m, i) => { const x0 = -4.2 + 8.4 * i / NS, x1 = -4.2 + 8.4 * (i + 1) / NS; sett(m, P(x0, 6.5, sagAt(x0)), P(x1, 6.5, sagAt(x1))); fargelegg(m, v.kraft * 3 - Math.abs((x0 + x1) / 2) / 2.75); });
          [-2.75, 2.75].forEach((x, i) => { sett(bein[i], new T.Vector3(x, 0, 0), P(x, 6.5)); fargelegg(bein[i], v.kraft * 3 - 1.4); sett(syl[i], new T.Vector3(x, 0, -3), P(x, 3)); fargelegg(syl[i], v.syl - 1); syl[i].visible = v.syl > .02;
            kule[i].position.set(x, 0, 0); kule[i + 2].position.copy(P(x, 6.5)); kule[i + 4].position.copy(P(x, 3)); kule[i + 6].position.set(x, 0, -3); kule[i].material.color.copy(new T.Color(0x1b1f24)).lerp(ora, Math.max(0, Math.min(1, v.kraft * 3 - 2))); });
          const lp = P(0, 6.5, A); last.position.set(lp.x, lp.y - .25, lp.z); last.visible = lm.visible = v.last > .5; lm.position.set(0, lp.y + 1.1, lp.z);
          const p = armGeo.attributes.position.array; p.set([0, .05, 0, 0, .05, lp.z, 0, .05, lp.z, 0, lp.y - 2.7, lp.z]); armGeo.attributes.position.needsUpdate = true; arm.visible = am.visible = v.arm > .5; am.position.set(1.6, .9, lp.z / 2); },
        info(v){ const fi = v.tilt * 55, armM = 6.5 * Math.sin(fi * Math.PI / 180); return [['Bein fra horisontalen', Math.round(90 - fi) + '°'], ['Last', '319 kN'], ['Vannrett arm om fotboltene', armM.toFixed(1).replace('.', ',') + ' m'], ['Moment om fotboltene', Math.round(319 * armM / 10) * 10 + ' kNm'], ['Toppbjelken, håndregning', '48–96 MPa']]; },
        fjern(){ g.traverse(o => { if(o.geometry) o.geometry.dispose(); }); } }; } },
  ];

  // ---------- Siden ----------
  const CSS = `.sf-topp{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.sf-topp button{border:1px solid var(--line,#d5dbe1);background:#fff;border-radius:10px;padding:8px 12px;text-align:left;cursor:pointer;font:inherit;max-width:240px}
.sf-topp button strong{display:block;font-size:14px}.sf-topp button span{display:none}.sf-topp button{padding:6px 11px !important}.sf-topp button.on{border-color:#1971c2;box-shadow:0 0 0 2px #d0ebff}
.sf-tema{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.sf-tema button{position:relative;text-align:left;font:inherit;background:#fff;border:1px solid var(--line,#d5dbe1);border-radius:12px;padding:14px 14px 12px;cursor:pointer;display:flex;flex-direction:column;gap:6px}
.sf-tema button:hover{box-shadow:0 2px 10px rgba(0,0,0,.08)}.sf-tema strong{font-size:17px;padding-right:30px}.sf-tema span{font-size:13.5px;color:#3b444d;line-height:1.4}.sf-tema em{font-style:normal;font-size:12.5px;color:#5b6570;margin-top:auto}.sf-tema .sf-nr{position:absolute;right:12px;top:10px;font-size:13px;color:#868e96;font-weight:600}
.sf-lenke{font:inherit;background:none;border:0;color:#1971c2;cursor:pointer;padding:0}.sf-lenke:hover{text-decoration:underline}
.sf-lerret{border-radius:12px;overflow:hidden;border:1px solid var(--line,#d5dbe1);background:#fff}.sf-lerret canvas{display:block;width:100%;height:auto}.sf-bildetekst{margin:8px 2px 0;min-height:2.8em;font-size:14.5px;line-height:1.4}
.sf-flate{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(260px,1fr);gap:14px;align-items:start}@media(max-width:900px){.sf-flate{grid-template-columns:1fr}}
@media(max-width:600px){.sf-topp button span{display:none}.sf-topp button{padding:6px 10px}.sf-3d{height:340px !important}}
.sf-3d{position:relative;height:460px;border-radius:12px;overflow:hidden;border:1px solid var(--line,#d5dbe1);background:#eef2f6}.sf-3d canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}
.sf-skala{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:8px;padding:6px 8px;font-size:12px}.sf-skala i{display:block;width:150px;height:10px;border-radius:3px;background:linear-gradient(90deg,#2b4fd8,#23b5d3,#4fc45a,#f2d13c,#e0452b);margin:3px 0}
.sf-skala div{display:flex;justify-content:space-between}.sf-visk{position:absolute;right:10px;bottom:10px;display:flex;gap:6px;z-index:2}.sf-visk button{font:inherit;font-size:13.5px;min-width:34px;height:34px;padding:0 10px;border:1px solid var(--line,#d5dbe1);background:rgba(255,255,255,.94);border-radius:8px;cursor:pointer;color:#1b1f24}.sf-visk button:hover{background:#fff;border-color:#1971c2}.sf-visk button.on{background:#1971c2;border-color:#1971c2;color:#fff}@media(max-width:600px){.sf-hint{display:none}}
.sf-hint{position:absolute;right:10px;top:8px;font-size:12px;color:#5b6570;background:rgba(255,255,255,.85);border-radius:6px;padding:2px 7px}
.sf-styr{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}.sf-styr button{font:inherit;border:1px solid var(--line,#d5dbe1);background:#fff;border-radius:8px;padding:7px 12px;cursor:pointer}.sf-styr button.pri{background:#1971c2;border-color:#1971c2;color:#fff;font-weight:600;min-width:104px}
.sf-styr select{font:inherit;font-size:13px;padding:3px 4px;border-radius:6px;border:1px solid var(--line,#d5dbe1);background:#fff}.sf-styr label{font-size:13px;color:#3b444d;display:flex;gap:5px;align-items:center}.sf-prikker{display:flex;gap:5px;margin-left:auto}.sf-prikker button{width:26px;height:26px;padding:0;border-radius:50%;font-size:12px}.sf-prikker button.on{background:#1b1f24;color:#fff;border-color:#1b1f24}
.sf-tekst h3{margin:0 0 6px}.sf-tekst p{margin:0 0 10px;line-height:1.5}.sf-si{background:#fff9db;border-left:4px solid #f08c00;padding:8px 10px;border-radius:6px;font-size:14.5px}
.sf-tall{width:100%;border-collapse:collapse;margin-top:12px;font-size:14px}.sf-tall td{padding:5px 0;border-top:1px solid var(--line,#e3e8ed)}.sf-tall td:last-child{text-align:right;font-weight:600}`;
  // Temaene følger de seks rommene i Huskerommet. modeller = id-ene til 3D-modellene som hører til, rom = rommet animasjonene hentes fra.
  const TEMAER = [
    {id:'ideal', navn:'Idealisering', ing:'Fra virkelig konstruksjon til modell: problemformulering, kraftgang, forenkling, symmetri og håndoverslag.', modeller:['aramme', 'bjelke']},
    {id:'element', navn:'Elementvalg', ing:'Bjelke, skall og solid, frihetsgrader, bjelketeori og kobling mellom elementtyper.', modeller:['typer', 'elementer']},
    {id:'mesh', navn:'Mesh', ing:'Elementstørrelse, 1. og 2. orden, heksaeder og tetraeder, konvergens og låsing.', modeller:['utkrager', 'meshlab', 'elementer', 'hull']},
    {id:'rand', navn:'Laster og randbetingelser', ing:'Opplager, stivlegemebevegelse, lastpåføring, kontakt og bolter.', modeller:['bjelke', 'aramme']},
    {id:'los', navn:'Løsning: K · u = F', ing:'Stivhetsmatrisen, forskyvning, tøyning og spenning, lineær og ikke-lineær løsning.', modeller:['fjaerer', 'utkrager']},
    {id:'kontroll', navn:'Resultatkontroll', ing:'Reaksjonskrefter, deformasjonsfigur, singularitet, hvilken spenning du leser, og håndkontroll.', modeller:['singularitet', 'hull', 'bjelke']},
  ];
  let aktiv = null, tema = null;   // tema: null = oversikten, 'alle' = alle modellene, ellers id-en til et tema
  function oversikt(main){ const H = window.HUSKEROM, A = window.HUSK_ANIM || {};
    main.innerHTML = `<h1 style="margin-bottom:4px">Se og forstå</h1><p class="muted" style="margin:0 0 16px">Velg et tema. Da får du 3D-modellene og animasjonene som handler om akkurat det temaet. Begynn med det du er minst sikker på.</p>
      <div class="sf-tema">${TEMAER.map((t, i) => { const rom = H && H.rom.find(r => r.id === t.id), nA = rom ? rom.ting.filter((_, k) => A[t.id + '-' + k]).length : 0, nM = SCENER.filter(s => t.modeller.includes(s.id)).length;
        return `<button data-t="${t.id}" style="border-top:4px solid ${rom ? rom.farge : '#1971c2'}"><span class="sf-nr">${i + 1}</span><strong>${t.navn}</strong><span>${t.ing}</span><em>${nM} 3D-modeller${nA ? ' · ' + nA + ' animasjoner' : ''}</em></button>`; }).join('')}</div>
      <p style="margin:14px 0 0"><button class="sf-lenke" data-t="alle">Vis alle ${SCENER.length} 3D-modellene samlet</button></p>`;
    main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tema = b.dataset.t; render(main); window.scrollTo(0, 0); }); }
  // Animasjonene fra Huskerommet for ett rom: fem poster, lerret som går i sløyfe, og teksten som hører til
  function animasjoner(main, rom){ const A = window.HUSK_ANIM || {}, poster = rom.ting.map((t, k) => ({t, k, an:A[rom.id + '-' + k]})).filter(p => p.an); if(!poster.length) return;
    const boks = document.createElement('div'); boks.innerHTML = `<h2 style="margin:26px 0 4px">Animasjoner: ${rom.steg}</h2><p class="muted small" style="margin:0 0 10px">De samme små filmene som står på tavlene i Huskerommet (${rom.navn}). Én for hver post i rommet.</p>
      <div class="sf-topp" id="sh-poster">${poster.map((p, i) => `<button data-p="${i}"><strong>${p.t.ikon || ''} ${p.t.tittel}</strong></button>`).join('')}</div>
      <div class="sf-flate"><div><div class="sf-lerret"><canvas id="sh-c" width="1200" height="760"></canvas></div><p class="sf-bildetekst" id="sh-tekst"></p><div class="sf-styr"><button class="pri" id="sh-spill">❚❚ Pause</button><button id="sh-forr">‹ Forrige</button><button id="sh-neste">Neste ›</button><button id="sh-start">↺ Fra start</button></div></div>
        <div class="card sf-tekst" style="margin:0"><h3 id="sh-t"></h3><ul id="sh-punkter" style="margin:0 0 10px;padding-left:20px;line-height:1.5"></ul><div class="sf-si"><span class="small muted">Huskeknagg fra Huskerommet</span><div id="sh-knagg"></div></div></div></div>`;
    main.appendChild(boks); const c = boks.querySelector('#sh-c'), g = c.getContext('2d'), q = id => boks.querySelector(id); let i = 0, t = 0, gaar = true, forrige = 0;
    const velgPost = n => { i = (n + poster.length) % poster.length; t = 0; const p = poster[i]; q('#sh-t').textContent = p.t.tittel; q('#sh-punkter').innerHTML = p.t.punkter.map(x => `<li>${x}</li>`).join(''); q('#sh-knagg').textContent = (p.t.bilde ? p.t.bilde + ' ' : '') + (p.t.knagg || ''); boks.querySelectorAll('#sh-poster button').forEach((b, k) => b.classList.toggle('on', k === i)); };
    boks.querySelectorAll('#sh-poster button').forEach(b => b.onclick = () => velgPost(+b.dataset.p)); q('#sh-forr').onclick = () => velgPost(i - 1); q('#sh-neste').onclick = () => velgPost(i + 1); q('#sh-start').onclick = () => { t = 0; };
    q('#sh-spill').onclick = () => { gaar = !gaar; q('#sh-spill').textContent = gaar ? '❚❚ Pause' : '▶ Spill av'; };
    const bilde = naa => { if(!document.body.contains(c)) return; const dt = Math.min(.1, (naa - forrige) / 1000 || 0); forrige = naa; const an = poster[i].an; if(gaar) t = (t + dt) % an.d;
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.setTransform(2, 0, 0, 2, 0, 0); let tekst = ''; g.save(); try{ tekst = an.f(g, t) || ''; }catch(_){ } g.restore(); if(q('#sh-tekst').textContent !== tekst) q('#sh-tekst').textContent = tekst; requestAnimationFrame(bilde); };
    velgPost(0); requestAnimationFrame(bilde); window.__seAnim = {velgPost, tid(x){ t = x; }}; }
  function render(main){
    const T = window.THREE; if(aktiv){ aktiv.stopp(); aktiv = null; }
    if(!T){ main.innerHTML = '<div class="card"><p class="muted">Laster 3D-visningen …</p></div>';   // biblioteket hentes først når siden åpnes
      const sk = document.createElement('script'); sk.src = 'vendor/three.min.js'; sk.onload = () => { if(location.hash === '#seforsta') render(main); };
      sk.onerror = () => { main.innerHTML = '<div class="card"><p>3D-visningen ble ikke lastet (vendor/three.min.js mangler).</p></div>'; }; document.head.appendChild(sk); return; }
    if(!document.getElementById('sf-css')){ const st = document.createElement('style'); st.id = 'sf-css'; st.textContent = CSS; document.head.appendChild(st); }
    if(!tema){ oversikt(main); return; }
    const T0 = TEMAER.find(t => t.id === tema), LISTE = T0 ? T0.modeller.map(id => SCENER.find(s => s.id === id)).filter(Boolean) : SCENER, rom = T0 && window.HUSKEROM ? window.HUSKEROM.rom.find(r => r.id === T0.id) : null;
    main.innerHTML = `<p style="margin:0 0 6px"><button class="sf-lenke" id="sf-tilbake">‹ Alle temaer</button></p><h1 style="margin-bottom:4px">${T0 ? T0.navn : 'Alle 3D-modellene'}</h1><p class="muted" style="margin:0 0 14px">${T0 ? T0.ing + ' ' : ''}3D-modellene spilles av steg for steg. Dra i modellen for å snu den, og rull for å zoome. Noen bruker håndformler, andre regnes med en liten elementløser her i nettleseren. Ingen av tallene er hentet fra Ansys.</p>
      <div class="sf-topp">${LISTE.map((s, i) => `<button data-s="${i}"><strong>${s.navn}</strong><span>${s.kort}</span></button>`).join('')}</div>
      <p class="muted small" id="sf-kort" style="margin:-4px 0 10px"></p><div class="sf-flate"><div><div class="sf-3d" id="sf-3d"><div class="sf-hint">dra: snu · høyreklikk eller shift + dra: flytt · rull: zoom · dobbeltklikk: nullstill</div><div class="sf-visk" id="sf-visk"><button data-k="flytt" title="Dra snur figuren. Trykk for å flytte i stedet.">⟳ Snur</button><button data-k="inn" title="Zoom inn">+</button><button data-k="ut" title="Zoom ut">−</button><button data-k="null" title="Tilbake til utgangsvisningen">Nullstill</button></div><div class="sf-skala" id="sf-skala"><div><span>lav</span><span>spenning</span><span>høy</span></div><i></i></div></div>
        <div class="sf-styr"><button class="pri" id="sf-spill">▶ Spill av</button><button id="sf-forr">‹ Forrige</button><button id="sf-neste">Neste ›</button><div class="sf-prikker" id="sf-prikker"></div></div>
        <div class="sf-styr"><label>Deformasjon <input type="range" id="sf-skalering" min="0" max="2" step="0.1" value="1"></label><label id="sf-modusl">Spenning vist <select id="sf-modus"><option value="elem">per element</option><option value="node">glattet i nodene</option></select></label></div><div class="sf-styr" id="sf-ekstra"></div></div>
        <div class="card sf-tekst" style="margin:0"><h3 id="sf-t"></h3><p id="sf-x"></p><div class="sf-si"><span class="small muted">Slik kan du si det på muntlig</span><div id="sf-si"></div></div><table class="sf-tall" id="sf-tall"></table></div></div>`;
    const el = main.querySelector('#sf-3d'), q = id => main.querySelector(id); q('#sf-tilbake').onclick = () => { tema = null; render(main); window.scrollTo(0, 0); }; if(rom) animasjoner(main, rom);
    let renderer; try{ renderer = new T.WebGLRenderer({antialias:true}); }catch(_){ el.innerHTML = '<p style="padding:20px">Nettleseren får ikke startet 3D-visning (WebGL).</p>'; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); el.insertBefore(renderer.domElement, el.firstChild);
    const scene = new T.Scene(); scene.background = new T.Color(0xeef2f6); scene.add(new T.HemisphereLight(0xffffff, 0xc4ccd4, 2.1)); const sol = new T.DirectionalLight(0xffffff, 1.1); sol.position.set(4, 9, 7); scene.add(sol);
    const kamera = new T.PerspectiveCamera(40, 1, .1, 200), ctx = {scene, skala:1, modus:'elem'}, kam = {mal:new T.Vector3(), r:15, az:.5, el:.3}, naa = {mal:new T.Vector3(), r:15, az:.5, el:.3}, hjem = {mal:[0, 0, 0], r:15, az:.5, el:.3};   // kam er dit kameraet skal, naa er der det er (glir etter)
    let sc = null, inn = null, si = -1, steg = 0, v = {}, mal = {}, spiller = false, ventet = 0, forrige = 0, lever = true, tallTid = 0, sistInfo = '', stegKam = false;
    const settKam = dt => { const u = dt == null ? 1 : 1 - Math.exp(-dt * 14); naa.mal.lerp(kam.mal, u); naa.r += (kam.r - naa.r) * u; naa.az += (kam.az - naa.az) * u; naa.el += (kam.el - naa.el) * u;
      const ce = Math.cos(naa.el); kamera.position.set(naa.mal.x + naa.r * Math.sin(naa.az) * ce, naa.mal.y + naa.r * Math.sin(naa.el), naa.mal.z + naa.r * Math.cos(naa.az) * ce); kamera.lookAt(naa.mal); };
    const tilKam = (k, straks) => { hjem.mal = k.mal.slice(); hjem.r = k.r; hjem.az = k.az; hjem.el = k.el; kam.mal.set(...k.mal); kam.r = k.r; kam.el = k.el; kam.az = k.az + Math.round((naa.az - k.az) / (2 * Math.PI)) * 2 * Math.PI; if(straks){ naa.az = kam.az = k.az; settKam(); } };
    const str = () => { const w = el.clientWidth, h = el.clientHeight; if(!w || !h) return; renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix(); };
    function visSteg(){ const s = sc.steg[steg]; mal = Object.assign({}, s.v); q('#sf-t').textContent = s.t; q('#sf-x').textContent = s.x; q('#sf-si').textContent = s.si;
      q('#sf-prikker').innerHTML = sc.steg.map((_, i) => `<button data-i="${i}" class="${i === steg ? 'on' : ''}" title="${sc.steg[i].t}">${i + 1}</button>`).join(''); q('#sf-prikker').querySelectorAll('button').forEach(b => b.onclick = () => { stoppSpill(); steg = +b.dataset.i; visSteg(); });
      if(s.cfg && inn.settCfg) inn.settCfg(s.cfg); if(s.kam || stegKam){ tilKam(s.kam || sc.kam); stegKam = !!s.kam; } q('#sf-forr').disabled = steg === 0; q('#sf-neste').disabled = steg === sc.steg.length - 1; ventet = 0; }
    function velg(i){ if(inn){ inn.fjern(); } for(let k = scene.children.length - 1; k >= 0; k--){ const o = scene.children[k]; if(!o.isLight) scene.remove(o); }
      si = i; sc = LISTE[i]; steg = 0; v = Object.assign({}, sc.start); inn = sc.bygg(T, ctx); tilKam(sc.kam, true);
      main.querySelectorAll('.sf-topp button[data-s]').forEach((b, k) => b.classList.toggle('on', k === i)); q('#sf-kort').textContent = sc.kort + '.'; const farger = sc.steg.some(s => s.v.farge); q('#sf-skala').style.display = farger ? '' : 'none'; q('#sf-modusl').style.display = farger && !sc.utenModus ? '' : 'none';
      q('#sf-ekstra').innerHTML = inn.kontroller ? inn.kontroller() : ''; if(inn.bind) inn.bind(q('#sf-ekstra'), stoppSpill); visSteg(); }
    const stoppSpill = () => { spiller = false; q('#sf-spill').textContent = '▶ Spill av'; };
    q('#sf-spill').onclick = () => { if(spiller) return stoppSpill(); if(steg === sc.steg.length - 1){ steg = 0; v = Object.assign({}, sc.start); visSteg(); } spiller = true; ventet = 0; q('#sf-spill').textContent = '❚❚ Pause'; };
    q('#sf-forr').onclick = () => { stoppSpill(); if(steg > 0){ steg--; visSteg(); } }; q('#sf-neste').onclick = () => { stoppSpill(); if(steg < sc.steg.length - 1){ steg++; visSteg(); } };
    q('#sf-skalering').oninput = e => { ctx.skala = +e.target.value; }; q('#sf-modus').onchange = e => { ctx.modus = e.target.value; };
    main.querySelectorAll('.sf-topp button[data-s]').forEach(b => b.onclick = () => { stoppSpill(); velg(+b.dataset.s); });
    // Styring: dra snur, høyre museknapp / shift + dra / to fingre flytter, rull eller knip zoomer, dobbeltklikk nullstiller
    const c = renderer.domElement, pek = new Map(); let flytt = false, knip = null;
    const rMin = () => Math.max(1.2, hjem.r * .15), rMaks = () => Math.max(60, hjem.r * 4), zoom = f => { kam.r = Math.max(rMin(), Math.min(rMaks(), kam.r * f)); };
    const panorer = (dx, dy) => { const m = 2 * naa.r * Math.tan(kamera.fov * Math.PI / 360) / (c.clientHeight || 400), h = new T.Vector3().setFromMatrixColumn(kamera.matrixWorld, 0), o = new T.Vector3().setFromMatrixColumn(kamera.matrixWorld, 1); kam.mal.addScaledVector(h, -dx * m).addScaledVector(o, dy * m); };
    const snu = (dx, dy) => { kam.az -= dx * .006; kam.el = Math.max(-1.45, Math.min(1.45, kam.el + dy * .006)); };
    const nullstill = () => { kam.mal.set(...hjem.mal); kam.r = hjem.r; kam.el = hjem.el; kam.az = hjem.az + Math.round((naa.az - hjem.az) / (2 * Math.PI)) * 2 * Math.PI; };
    c.addEventListener('contextmenu', e => e.preventDefault());
    c.addEventListener('pointerdown', e => { pek.set(e.pointerId, {x:e.clientX, y:e.clientY, pan:flytt || e.button === 2 || e.button === 1 || e.shiftKey}); try{ c.setPointerCapture(e.pointerId); }catch(_){} c.style.cursor = 'grabbing'; knip = null; if(e.button === 1) e.preventDefault(); });
    c.addEventListener('pointermove', e => { const p = pek.get(e.pointerId); if(!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if(pek.size >= 2){ const [a, b] = [...pek.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; if(knip){ if(d > 0 && knip.d > 0) zoom(knip.d / d); panorer(mx - knip.x, my - knip.y); } knip = {d, x:mx, y:my}; return; }
      if(p.pan) panorer(dx, dy); else snu(dx, dy); });
    const slipp = e => { pek.delete(e.pointerId); knip = null; if(!pek.size) c.style.cursor = flytt ? 'move' : 'grab'; }; c.addEventListener('pointerup', slipp); c.addEventListener('pointercancel', slipp);
    c.addEventListener('wheel', e => { e.preventDefault(); const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY; zoom(Math.exp(Math.max(-120, Math.min(120, d)) * (e.ctrlKey ? .008 : .0016))); }, {passive:false});
    c.addEventListener('dblclick', nullstill);
    const vk = q('#sf-visk'); if(vk){ vk.querySelector('[data-k=inn]').onclick = () => zoom(.8); vk.querySelector('[data-k=ut]').onclick = () => zoom(1.25); vk.querySelector('[data-k=null]').onclick = nullstill;
      const fb = vk.querySelector('[data-k=flytt]'); fb.onclick = () => { flytt = !flytt; fb.classList.toggle('on', flytt); fb.textContent = flytt ? '✥ Flytter' : '⟳ Snur'; fb.title = flytt ? 'Dra flytter figuren. Trykk for å snu i stedet.' : 'Dra snur figuren. Trykk for å flytte i stedet.'; c.style.cursor = flytt ? 'move' : 'grab'; }; }
    const ro = window.ResizeObserver ? new ResizeObserver(str) : null; if(ro) ro.observe(el); str();
    function bilde(t){ if(!lever) return; if(!document.body.contains(el)){ stopp(); return; } const dt = Math.min(.1, (t - forrige) / 1000 || 0); forrige = t;
      let ferdig = true; for(const k in mal){ const d = mal[k] - (v[k] ?? mal[k]); if(v[k] === undefined) v[k] = mal[k]; if(Math.abs(d) > .002){ ferdig = false; v[k] += Math.sign(d) * Math.min(Math.abs(d), dt * (k === 'niva' ? 40 : 1.1)); } else v[k] = mal[k]; }
      const vis = {}; for(const k in v) vis[k] = k === 'niva' || k === 'syl' ? v[k] : glatt(Math.max(0, Math.min(1, v[k])));
      inn.tegn(vis); if(t - tallTid > 150){ tallTid = t; const inf = inn.info(vis), html = typeof inf === 'string' ? inf : inf.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join(''); if(html !== sistInfo){ sistInfo = html; q('#sf-tall').innerHTML = html; } }
      if(spiller && ferdig){ ventet += dt; if(ventet > 3.2){ if(steg < sc.steg.length - 1){ steg++; visSteg(); } else stoppSpill(); } }
      settKam(dt); renderer.render(scene, kamera); requestAnimationFrame(bilde); }
    function stopp(){ lever = false; if(ro) ro.disconnect(); if(inn) inn.fjern(); renderer.dispose(); }
    aktiv = {stopp}; velg(0); requestAnimationFrame(bilde);
    window.__seForsta = {tema(x){ tema = x; render(main); }, velg, tilSteg(i){ steg = i; visSteg(); for(const k in mal) v[k] = mal[k]; }, sett(k, x){ ctx[k] = x; }};   // brukes av testene
  }
  return {render, SCENER, TEMAER, lagGrid, hullPos, hullDisp, kirsch, settTema(x){ tema = x; }, cmap, merke, pil, boks, get scener(){ return SCENER.map(s => s.navn); }};
})();
