// Se og forstå: to modeller om mesh. Lastes etter seforsta.js og legger seg inn i listen over modeller.
//  1) Elementene på nært hold: heksaeder og tetraeder, 1. og 2. orden, med noder, bøyning og Gausspunkter.
//  2) Meshlab: en utkrager regnet med en liten, ekte elementløser i 2D (plan spenning). Du velger elementform, orden og tetthet,
//     og ser nedbøyningen mot bjelketeorien. Firkant og trekant i 2D svarer til heksaeder og tetraeder i 3D.
(function(){
  const SF = window.SeForsta; if(!SF) return;

  // ---------- En liten elementløser: plan spenning, firkant/trekant, 1. og 2. orden ----------
  const L = 1000, H = 200, TK = 40, E = 210000, NU = .3, P = 20000;
  function form(f, o, x, y){
    if(f === 'q' && o === 1){ const s = [[-1,-1],[1,-1],[1,1],[-1,1]]; return {N:s.map(c => .25 * (1 + x * c[0]) * (1 + y * c[1])), dx:s.map(c => .25 * c[0] * (1 + y * c[1])), dy:s.map(c => .25 * c[1] * (1 + x * c[0]))}; }
    if(f === 'q'){ const s = [[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[1,0],[0,1],[-1,0]], N = [], dx = [], dy = [];
      s.forEach(c => { const a = c[0], b = c[1];
        if(a && b){ N.push(.25 * (1 + x * a) * (1 + y * b) * (x * a + y * b - 1)); dx.push(.25 * a * (1 + y * b) * (2 * x * a + y * b)); dy.push(.25 * b * (1 + x * a) * (x * a + 2 * y * b)); }
        else if(!a){ N.push(.5 * (1 - x * x) * (1 + y * b)); dx.push(-x * (1 + y * b)); dy.push(.5 * (1 - x * x) * b); }
        else { N.push(.5 * (1 + x * a) * (1 - y * y)); dx.push(.5 * a * (1 - y * y)); dy.push(-y * (1 + x * a)); } });
      return {N, dx, dy}; }
    const l1 = 1 - x - y, l2 = x, l3 = y;
    if(o === 1) return {N:[l1, l2, l3], dx:[-1, 1, 0], dy:[-1, 0, 1]};
    return {N:[l1 * (2 * l1 - 1), l2 * (2 * l2 - 1), l3 * (2 * l3 - 1), 4 * l1 * l2, 4 * l2 * l3, 4 * l3 * l1], dx:[-(4 * l1 - 1), 4 * l2 - 1, 0, 4 * (l1 - l2), 4 * l3, -4 * l3], dy:[-(4 * l1 - 1), 0, 4 * l3 - 1, -4 * l2, 4 * l2, 4 * (l1 - l3)]};
  }
  const g3 = Math.sqrt(.6), g2 = 1 / Math.sqrt(3);
  const GAUSS = { q1:[[-g2,-g2,1],[g2,-g2,1],[g2,g2,1],[-g2,g2,1]], q2:[-g3, 0, g3].flatMap((a, i) => [-g3, 0, g3].map((b, j) => [a, b, [5/9, 8/9, 5/9][i] * [5/9, 8/9, 5/9][j]])), t1:[[1/3, 1/3, .5]], t2:[[1/6, 1/6, 1/6], [2/3, 1/6, 1/6], [1/6, 2/3, 1/6]] };
  const D11 = E / (1 - NU * NU), D12 = NU * D11, D33 = E / (2 * (1 + NU));
  function los(c){
    const NX = 2 * c.nx, NY = 2 * c.ny, id = (i, j) => i * (NY + 1) + j, xy = n => [Math.floor(n / (NY + 1)) * L / NX, -H / 2 + (n % (NY + 1)) * H / NY], el = [];
    for(let ex = 0; ex < c.nx; ex++) for(let ey = 0; ey < c.ny; ey++){ const n = (a, b) => id(2 * ex + a, 2 * ey + b);
      if(c.form === 'q') el.push(c.orden === 1 ? [n(0,0), n(2,0), n(2,2), n(0,2)] : [n(0,0), n(2,0), n(2,2), n(0,2), n(1,0), n(2,1), n(1,2), n(0,1)]);
      else if(c.orden === 1) el.push([n(0,0), n(2,0), n(2,2)], [n(0,0), n(2,2), n(0,2)]);
      else el.push([n(0,0), n(2,0), n(2,2), n(1,0), n(2,1), n(1,1)], [n(0,0), n(2,2), n(0,2), n(1,1), n(1,2), n(0,1)]); }
    const brukt = [...new Set(el.flat())].sort((a, b) => a - b), fri = new Map(); brukt.forEach(n => { if(xy(n)[0] > 1e-9) fri.set(n, fri.size); });
    const nd = fri.size * 2, K = new Float64Array(nd * nd), F = new Float64Array(nd), gp = GAUSS[c.form + c.orden];
    const Bmat = (e, x, y) => { const s = form(c.form, c.orden, x, y); let a = 0, b = 0, cc = 0, d = 0; e.forEach((n, k) => { const p = xy(n); a += s.dx[k] * p[0]; b += s.dx[k] * p[1]; cc += s.dy[k] * p[0]; d += s.dy[k] * p[1]; });
      const det = a * d - b * cc; return {det, bx:s.dx.map((v, k) => (d * v - b * s.dy[k]) / det), by:s.dx.map((v, k) => (-cc * v + a * s.dy[k]) / det)}; };
    el.forEach(e => gp.forEach(g => { const B = Bmat(e, g[0], g[1]), w = B.det * g[2] * TK;
      e.forEach((na, a) => { const ia = fri.get(na); if(ia === undefined) return; e.forEach((nb, b) => { const ib = fri.get(nb); if(ib === undefined) return;
        K[(2 * ia) * nd + 2 * ib] += w * (D11 * B.bx[a] * B.bx[b] + D33 * B.by[a] * B.by[b]); K[(2 * ia) * nd + 2 * ib + 1] += w * (D12 * B.bx[a] * B.by[b] + D33 * B.by[a] * B.bx[b]);
        K[(2 * ia + 1) * nd + 2 * ib] += w * (D12 * B.by[a] * B.bx[b] + D33 * B.bx[a] * B.by[b]); K[(2 * ia + 1) * nd + 2 * ib + 1] += w * (D11 * B.by[a] * B.by[b] + D33 * B.bx[a] * B.bx[b]); }); }); }));
    // Lasten fordeles på nodene i den frie enden, med vektene som hører til elementkanten
    const tipp = []; for(let j = 0; j <= NY; j += c.orden === 1 ? 2 : 1) tipp.push([id(NX, j), c.orden === 1 ? (j === 0 || j === NY ? .5 : 1) : (j % 2 ? 4/6 : (j === 0 || j === NY ? 1/6 : 2/6))]);
    if(c.punkt) F[2 * fri.get(id(NX, NY)) + 1] -= P;   // hele lasten i én node, øverst i den frie enden
    else tipp.forEach(t => { F[2 * fri.get(t[0]) + 1] -= P * t[1] / c.ny; });
    // Cholesky
    for(let j = 0; j < nd; j++){ let s = K[j * nd + j]; for(let k = 0; k < j; k++) s -= K[j * nd + k] * K[j * nd + k]; const d = Math.sqrt(s); K[j * nd + j] = d;
      for(let i = j + 1; i < nd; i++){ let t = K[i * nd + j]; for(let k = 0; k < j; k++) t -= K[i * nd + k] * K[j * nd + k]; K[i * nd + j] = t / d; } }
    for(let i = 0; i < nd; i++){ let s = F[i]; for(let k = 0; k < i; k++) s -= K[i * nd + k] * F[k]; F[i] = s / K[i * nd + i]; }
    for(let i = nd - 1; i >= 0; i--){ let s = F[i]; for(let k = i + 1; k < nd; k++) s -= K[k * nd + i] * F[k]; F[i] = s / K[i * nd + i]; }
    const U = n => { const i = fri.get(n); return i === undefined ? [0, 0] : [F[2 * i], F[2 * i + 1]]; };
    const ned = -tipp.reduce((a, t) => a + U(t[0])[1] * t[1], 0) / c.ny;
    const punkt = (e, x, y) => { const s = form(c.form, c.orden, x, y), B = Bmat(e, x, y); let px = 0, py = 0, ux = 0, uy = 0, exx = 0, eyy = 0, gxy = 0;
      e.forEach((n, k) => { const p = xy(n), u = U(n); px += s.N[k] * p[0]; py += s.N[k] * p[1]; ux += s.N[k] * u[0]; uy += s.N[k] * u[1]; exx += B.bx[k] * u[0]; eyy += B.by[k] * u[1]; gxy += B.by[k] * u[0] + B.bx[k] * u[1]; });
      const sx = D11 * exx + D12 * eyy, sy = D12 * exx + D11 * eyy, t = D33 * gxy; return {p:[px, py], u:[ux, uy], vm:Math.sqrt(sx * sx - sx * sy + sy * sy + 3 * t * t)}; };
    return {el, brukt, xy, U, ned, punkt, id, NX, NY, nNoder:brukt.length, nLign:nd};
  }
  const I = TK * H * H * H / 12, TEORI = P * L * L * L / (3 * E * I) + P * L / (5 / 6 * D33 * TK * H);   // bjelketeori med skjærdeformasjon
  const teoriKurve = x => P * x * x * (3 * L - x) / (6 * E * I) + P * x / (5 / 6 * D33 * TK * H);
  const NAVN = {q1:'Lineær firkant (heksaeder i 3D)', q2:'2. ordens firkant (heksaeder i 3D)', t1:'Lineær trekant (tetraeder i 3D)', t2:'2. ordens trekant (tetraeder i 3D)'};

  const lab = { id:'meshlab', navn:'Meshlab: elementtype og orden', kort:'Regn samme bjelke med ulike elementer og se hvem som treffer', utenModus:true,
    kam:{mal:[5, -.5, 0], r:16, az:.25, el:.2}, start:{mesh:1, noder:1, def:0, farge:0},
    steg:[
      {t:'1. Lineære firkanter, ett element over høyden', cfg:{form:'q', orden:1, nx:4, ny:1}, x:'Utkrageren er regnet med fire lineære firkantelementer. Den oransje linjen er nedbøyningen etter bjelketeorien. Modellen bøyer seg mye mindre. Elementet har rette kanter og kan ikke krumme seg, så det må skjærdeformeres for å følge bøyningen. Det koster energi som ikke finnes i virkeligheten, og modellen blir for stiv. Dette er shear locking.', si:'«Første ordens elementer klarer ikke å representere bøyning med ett element over tykkelsen. Modellen blir for stiv, og det kalles shear locking.»', v:{mesh:1, noder:1, def:1, farge:0}},
      {t:'2. Samme element, flere over høyden', cfg:{form:'q', orden:1, nx:16, ny:4}, x:'Med 16 × 4 lineære firkanter treffer nedbøyningen mye bedre. Hvert element trenger bare å beskrive en liten del av bøyningen. Det er grunnen til rådet fra forelesningen om minst 4–5 elementer over tykkelsen for første ordens elementer.', si:'«Tiltaket mot shear locking er nok elementer over tykkelsen, eller høyere ordens elementer.»', v:{mesh:1, noder:1, def:1, farge:0}},
      {t:'3. 2. ordens firkanter', cfg:{form:'q', orden:2, nx:4, ny:1}, x:'Tilbake til bare fire elementer, men nå med midtnoder på kantene. Kantene kan krumme seg, og forskyvningen varierer kvadratisk i elementet. Nedbøyningen treffer nesten helt med ett element over høyden. Prisen er flere noder per element.', si:'«Andre ordens elementer har midtnoder og kvadratisk formfunksjon. De beskriver bøyning og krumme kanter mye bedre med færre elementer.»', v:{mesh:1, noder:1, def:1, farge:0}},
      {t:'4. Lineære trekanter', cfg:{form:'t', orden:1, nx:4, ny:1}, x:'Samme grove inndeling, men med lineære trekanter. Dette er det stiveste elementet: tøyningen, og dermed spenningen, er konstant i hele elementet. Nedbøyningen blir en brøkdel av den riktige. I 3D er dette det lineære tetraederet.', si:'«Lineære trekanter og tetraedre har konstant tøyning. De er for stive og bør unngås der spenningsgradientene er høye.»', v:{mesh:1, noder:1, def:1, farge:0}},
      {t:'5. Spenningen i lineære trekanter', cfg:{form:'t', orden:1, nx:8, ny:2}, x:'Fargene viser von Mises-spenningen slik elementene faktisk beskriver den. Hver trekant har én farge. Du ser hoppene fra element til element, og de er et mål på hvor grovt meshet er.', si:'«Hopp i spenning mellom naboelementer betyr at meshet er for grovt. Det er det samme som stor forskjell mellom averaged og unaveraged.»', v:{mesh:1, noder:0, def:1, farge:1}},
      {t:'6. 2. ordens trekanter', cfg:{form:'t', orden:2, nx:8, ny:2}, x:'Med midtnoder varierer spenningen lineært inne i hver trekant, og nedbøyningen treffer. Derfor er andre ordens tetraedre et brukbart valg når geometrien er for komplisert til å meshe med heksaedre. Tetraedre er enklest å tilpasse geometrien, mens heksaedre ofte er bransjestandard.', si:'«Tetraedre er enklere å meshe nøyaktig på geometrien, heksaedre gir bedre nøyaktighet per element. Bruker jeg tetraedre, bør de være av andre orden.»', v:{mesh:1, noder:0, def:1, farge:1}},
      {t:'7. Prøv selv', cfg:{form:'q', orden:2, nx:8, ny:2}, x:'Bruk valgene under modellen. Bytt form, orden og antall elementer, og følg med på nedbøyningen i prosent av bjelketeorien og på antall ligninger. Finn den billigste modellen som treffer innenfor et par prosent. Ved innspenningen ser du at spenningen i hjørnene stiger når du forfiner: det er en singularitet.', si:'«Jeg velger elementtype og orden først, og forfiner så til forskyvningen ikke endrer seg.»', v:{mesh:1, noder:0, def:1, farge:1}},
    ],
    bygg(T, ctx){ const g = new T.Group(), SUB = 5, lager = new Map(); let cfg = {form:'q', orden:1, nx:4, ny:1}, R = null, panel = null, geo = [];
      const flate = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({vertexColors:true, side:T.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1}));
      const linjer = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({color:0x1b1f24, transparent:true})), noder = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({color:0x1b1f24, size:7, sizeAttenuation:false, transparent:true}));
      const teori = new T.Line(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(41 * 3), 3)), new T.LineBasicMaterial({color:0xe8590c})), tm = SF.merke(T, 'bjelketeori', 10.8, 0, 0, .6, '#e8590c');
      g.add(flate, linjer, noder, teori, tm, SF.boks(T, .5, 4.4, 3, 0x7b8794, -.25, 0, 0)); const last = SF.pil(T, [10, 2.9, 0], [0, -1, 0], 1.8); g.add(last); ctx.scene.add(g);
      let P0, PD, VM, L0, LD, N0, ND;
      function bygg(){ const key = cfg.form + cfg.orden + '_' + cfg.nx + '_' + cfg.ny; if(!lager.has(key)) lager.set(key, los(cfg)); R = lager.get(key);
        const p0 = [], pd = [], vm = [], l0 = [], ld = [], tri = cfg.form === 't', leggP = (e, x, y, z) => { const q = R.punkt(e, x, y); p0.push(q.p[0] / 100, q.p[1] / 100, z); pd.push(q.u[0], q.u[1], 0); vm.push(q.vm / 75); };
        const leggL = (e, a, b) => { [a, b].forEach(c => { const q = R.punkt(e, c[0], c[1]); l0.push(q.p[0] / 100, q.p[1] / 100, .201); ld.push(q.u[0], q.u[1], 0); }); };
        R.el.forEach(e => { [-.2, .2].forEach(z => { for(let i = 0; i < SUB; i++) for(let j = 0; j < (tri ? SUB - i : SUB); j++){
              const P = (a, b) => tri ? [a / SUB, b / SUB] : [-1 + 2 * a / SUB, -1 + 2 * b / SUB], t1 = [P(i, j), P(i + 1, j), P(i, j + 1)], t2 = [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
              t1.forEach(c => leggP(e, c[0], c[1], z)); if(!tri || i + j < SUB - 1) t2.forEach(c => leggP(e, c[0], c[1], z)); } });
          const kant = tri ? [[[0,0],[1,0]], [[1,0],[0,1]], [[0,1],[0,0]]] : [[[-1,-1],[1,-1]], [[1,-1],[1,1]], [[1,1],[-1,1]], [[-1,1],[-1,-1]]];
          kant.forEach(k => { for(let s = 0; s < SUB; s++){ const m = f => [k[0][0] + (k[1][0] - k[0][0]) * f, k[0][1] + (k[1][1] - k[0][1]) * f]; leggL(e, m(s / SUB), m((s + 1) / SUB)); } }); });
        P0 = new Float32Array(p0); PD = new Float32Array(pd); VM = new Float32Array(vm); L0 = new Float32Array(l0); LD = new Float32Array(ld);
        N0 = new Float32Array(R.brukt.length * 3); ND = new Float32Array(R.brukt.length * 3); R.brukt.forEach((n, k) => { const p = R.xy(n), u = R.U(n); N0.set([p[0] / 100, p[1] / 100, .21], k * 3); ND.set([u[0], u[1], 0], k * 3); });
        geo.forEach(x => x.dispose()); geo = [new T.BufferGeometry(), new T.BufferGeometry(), new T.BufferGeometry()];
        geo[0].setAttribute('position', new T.BufferAttribute(new Float32Array(P0.length), 3)); geo[0].setAttribute('color', new T.BufferAttribute(new Float32Array(P0.length), 3)); geo[1].setAttribute('position', new T.BufferAttribute(new Float32Array(L0.length), 3)); geo[2].setAttribute('position', new T.BufferAttribute(new Float32Array(N0.length), 3));
        flate.geometry = geo[0]; linjer.geometry = geo[1]; noder.geometry = geo[2];
        if(panel){ panel.querySelector('[data-k=form]').value = cfg.form; panel.querySelector('[data-k=orden]').value = cfg.orden; panel.querySelector('[data-k=nx]').value = cfg.nx; panel.querySelector('[data-k=ny]').value = cfg.ny; } }
      bygg();
      return { settCfg(c){ cfg = Object.assign({}, c); bygg(); },
        kontroller(){ const s = (k, navn, valg) => `<label>${navn} <select data-k="${k}">${valg.map(v => `<option value="${v[0]}">${v[1]}</option>`).join('')}</select></label>`;
          return s('form', 'Form', [['q', 'firkant (heks)'], ['t', 'trekant (tet)']]) + s('orden', 'Orden', [[1, '1. orden (lineær)'], [2, '2. orden']]) + s('nx', 'Langs', [[2, 2], [4, 4], [8, 8], [16, 16]]) + s('ny', 'Over høyden', [[1, 1], [2, 2], [4, 4]]); },
        bind(el, stopp){ panel = el; el.querySelectorAll('select').forEach(se => { se.value = cfg[se.dataset.k]; se.onchange = () => { stopp(); cfg = Object.assign({}, cfg, {[se.dataset.k]:se.dataset.k === 'form' ? se.value : +se.value}); bygg(); }; }); },
        tegn(v){ const f = v.def * ctx.skala * 1.06, sett = (geoI, A0, AD) => { const a = geo[geoI].attributes.position.array; for(let i = 0; i < A0.length; i++) a[i] = A0[i] + f * AD[i]; geo[geoI].attributes.position.needsUpdate = true; geo[geoI].computeBoundingSphere(); };
          sett(0, P0, PD); sett(1, L0, LD); sett(2, N0, ND); const col = geo[0].attributes.color.array; for(let i = 0; i < VM.length; i++){ const c = SF.cmap(VM[i]); for(let q = 0; q < 3; q++) col[i * 3 + q] = .79 + (c[q] - .79) * v.farge + (q === 2 ? .06 * (1 - v.farge) : 0); } geo[0].attributes.color.needsUpdate = true;
          linjer.material.opacity = v.mesh; noder.material.opacity = v.noder; noder.visible = v.noder > .02;
          const tp = teori.geometry.attributes.position.array; for(let i = 0; i <= 40; i++){ const x = L * i / 40; tp.set([x / 100, 1 - f * teoriKurve(x), .23], i * 3); } teori.geometry.attributes.position.needsUpdate = true; teori.visible = tm.visible = v.def > .05; tm.position.y = .55 - f * TEORI;
          last.position.y = 2.9 - f * R.ned; },
        info(){ const n = R.ned, pst = Math.round(100 * n / TEORI); return [['Element', NAVN[cfg.form + cfg.orden]], ['Inndeling', cfg.nx + ' × ' + cfg.ny + (cfg.form === 't' ? ' ruter, to trekanter i hver' : '')], ['Noder / ligninger', R.nNoder + ' / ' + R.nLign], ['Nedbøyning i enden', n.toFixed(2).replace('.', ',') + ' mm'], ['Bjelketeori med skjær', TEORI.toFixed(2).replace('.', ',') + ' mm'], ['Treffer', pst + ' %']]; },
        fjern(){ geo.forEach(x => x.dispose()); } }; } };

  // ---------- Elementene på nært hold ----------
  const zoo = { id:'elementer', navn:'Elementene på nært hold', kort:'Heksaeder og tetraeder, 1. og 2. orden, noder og Gausspunkter',
    kam:{mal:[0, .3, 0], r:22, az:.3, el:.3}, start:{niva:0, boy:0, gauss:0},
    steg:[
      {t:'1. Fire solidelementer', x:'Fra venstre: heksaeder av 1. orden, heksaeder av 2. orden, tetraeder av 1. orden og tetraeder av 2. orden. Svarte punkter er hjørnenoder, oransje er midtnoder. Hver node har 3 frihetsgrader i et solidelement.', si:'«Solidelementer er heksaedre eller tetraedre, av første eller andre orden. Nodene har bare tre frihetsgrader.»', v:{niva:0, boy:0, gauss:0}},
      {t:'2. Heksaeder, 1. orden', x:'8 noder, én i hvert hjørne. Forskyvningen varierer lineært mellom nodene, så kantene forblir rette uansett hvordan elementet deformeres. Regulært og nøyaktig i strekk og trykk, men for stivt i bøyning hvis det er for få over tykkelsen.', si:'«Formfunksjonen beskriver variasjonen mellom nodene. For første ordens elementer er den lineær.»', v:{niva:1, boy:0, gauss:0}},
      {t:'3. Heksaeder, 2. orden', x:'20 noder: hjørnene pluss en midtnode på hver kant. Forskyvningen kan variere kvadratisk langs kanten, så kanten kan krumme seg. Elementet kan også følge krum geometri, som en hullkant eller en radius.', si:'«Andre ordens elementer har midtnoder. De gir bedre spenninger med færre elementer, men flere ligninger per element.»', v:{niva:2, boy:0, gauss:0}},
      {t:'4. Tetraeder, 1. orden', x:'4 noder. Tøyningen er konstant i hele elementet, og derfor også spenningen. Elementet er for stivt og trenger svært fint mesh. Fordelen med tetraedre er at programmet kan meshe nesten hvilken som helst geometri automatisk.', si:'«Tetraedre er enklere å meshe nøyaktig på geometrien, men bør unngås nær høye spenningsgradienter.»', v:{niva:3, boy:0, gauss:0}},
      {t:'5. Tetraeder, 2. orden', x:'10 noder: hjørnene pluss midtnoder på de seks kantene. Nå kan tøyningen variere lineært i elementet. Dette er det vanlige valget når geometrien er for komplisert for heksaedre.', si:'«Må jeg bruke tetraedre, velger jeg andre orden.»', v:{niva:4, boy:0, gauss:0}},
      {t:'6. Bøy elementene', x:'Alle fire får samme bøyning. Se på kantene: i elementene av 1. orden er de fortsatt rette, så bøyningen blir til en skjev firkant. I elementene av 2. orden krummer kantene seg. Den skjeve formen i det lineære elementet er skjærdeformasjon som ikke finnes i ren bøyning, og det er opphavet til shear locking.', si:'«Første ordens heksaedre klarer ikke å representere rotasjonen ved bøyedeformasjon. Derfor minst 4–5 elementer over tykkelsen.»', v:{niva:0, boy:1, gauss:0}},
      {t:'7. Gausspunktene', x:'De blå punktene er integrasjonspunktene, Gausspunktene. Der regner programmet ut tøyning og spenning. Verdiene i nodene er flyttet ut fra Gausspunktene. Et lineært heksaeder har 2 × 2 × 2 punkter, et av 2. orden har 3 × 3 × 3. For et firkantet skallelement er det tilsvarende 4 og 9.', si:'«Spenningen er mest nøyaktig i Gausspunktene. Nodeverdiene er ekstrapolert, og averaged er snittet av det naboelementene gir.»', v:{niva:0, boy:0, gauss:1}},
    ],
    bygg(T, ctx){ const g = new T.Group(), h = 1.15, H8 = [[-h,-h,-h],[h,-h,-h],[h,h,-h],[-h,h,-h],[-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h]], HK = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]], HF = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
      const T4 = [[-1.4,-1,-.9],[1.4,-1,-.9],[0,-1,1.5],[0,1.4,0]], TK4 = [[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]], TF = [[0,1,2],[0,1,3],[1,2,3],[2,0,3]];
      const EL = [{c:H8, k:HK, f:HF, o:1, x:-6.3, navn:'Heks, 1. orden'}, {c:H8, k:HK, f:HF, o:2, x:-2.1, navn:'Heks, 2. orden'}, {c:T4, k:TK4, f:TF, o:1, x:2.1, navn:'Tet, 1. orden'}, {c:T4, k:TK4, f:TF, o:2, x:6.3, navn:'Tet, 2. orden'}];
      const felt = (p, b) => [p[0] + b * .22 * p[0] * p[1], p[1] - b * .11 * p[0] * p[0], p[2]], SEG = 10;
      EL.forEach(e => { e.g = new T.Group(); e.g.position.x = e.x; g.add(e.g); const nf = e.f.reduce((a, f) => a + (f.length - 2) * 3, 0);
        e.flate = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(nf * 3), 3)), new T.MeshLambertMaterial({color:0x9ec5e8, transparent:true, opacity:.35, side:T.DoubleSide, depthWrite:false}));
        e.linje = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(e.k.length * SEG * 6), 3)), new T.LineBasicMaterial({color:0x1b1f24, transparent:true}));
        e.hj = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(e.c.length * 3), 3)), new T.PointsMaterial({color:0x1b1f24, size:10, sizeAttenuation:false, transparent:true}));
        e.mid = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(e.k.length * 3), 3)), new T.PointsMaterial({color:0xe8590c, size:10, sizeAttenuation:false, transparent:true})); e.mid.visible = e.o === 2;
        e.merke = SF.merke(T, e.navn, 0, 2.7, 0, 1.25); e.g.add(e.flate, e.linje, e.hj, e.mid, e.merke);
        if(e.c === H8){ const n = e.o === 1 ? 2 : 3, a = e.o === 1 ? [-1 / Math.sqrt(3), 1 / Math.sqrt(3)] : [-Math.sqrt(.6), 0, Math.sqrt(.6)], pts = []; for(const x of a) for(const y of a) for(const z of a) pts.push(x * h, y * h, z * h);
          e.gauss = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(pts), 3)), new T.PointsMaterial({color:0x1971c2, size:9, sizeAttenuation:false, transparent:true, depthTest:false})); e.g.add(e.gauss); } });
      ctx.scene.add(g);
      return { tegn(v){ const k = Math.round(v.niva), b = v.boy * ctx.skala;
          EL.forEach((e, i) => { const dim = k === 0 || k === i + 1 ? 1 : .13, hj = e.c.map(p => felt(p, b)), mid = e.k.map(q => felt(e.c[q[0]].map((x, d) => (x + e.c[q[1]][d]) / 2), b));
            const fp = e.flate.geometry.attributes.position.array; let o = 0; e.f.forEach(f => { for(let t = 1; t < f.length - 1; t++) [f[0], f[t], f[t + 1]].forEach(n => { fp.set(hj[n], o); o += 3; }); }); e.flate.geometry.attributes.position.needsUpdate = true; e.flate.geometry.computeVertexNormals(); e.flate.material.opacity = .35 * dim;
            const lp = e.linje.geometry.attributes.position.array; o = 0; e.k.forEach((q, m) => { const A = hj[q[0]], B = hj[q[1]], M = mid[m], pt = s => e.o === 1 ? A.map((x, d) => x + (B[d] - x) * s) : A.map((x, d) => x * (1 - s) * (1 - 2 * s) + M[d] * 4 * s * (1 - s) + B[d] * s * (2 * s - 1));
              for(let s = 0; s < SEG; s++){ lp.set(pt(s / SEG), o); lp.set(pt((s + 1) / SEG), o + 3); o += 6; } }); e.linje.geometry.attributes.position.needsUpdate = true; e.linje.material.opacity = dim;
            e.hj.geometry.attributes.position.array.set(hj.flat()); e.hj.geometry.attributes.position.needsUpdate = true; e.hj.material.opacity = dim; e.mid.geometry.attributes.position.array.set(mid.flat()); e.mid.geometry.attributes.position.needsUpdate = true; e.mid.material.opacity = dim; e.merke.material.opacity = dim;
            if(e.gauss){ e.gauss.material.opacity = v.gauss; e.gauss.visible = v.gauss > .03; } }); },
        info(){ return EL.map(e => { const n = e.c.length + (e.o === 2 ? e.k.length : 0); return [e.navn, n + ' noder × 3 = ' + n * 3 + ' frihetsgrader']; }); },
        fjern(){ g.traverse(o => { if(o.geometry) o.geometry.dispose(); }); } }; } };

  SF.SCENER.splice(1, 0, zoo, lab);
  SF.__los = los; SF.__teori = TEORI;
})();
