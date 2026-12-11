// ---------- Python i oppgaven (Matte 3B, 11.12) ----------
// Kilde for «Løs med Python» i hver deloppgave. Denne blokken limes inn i index.html av
// verktoy/pyq_bygg.js (node verktoy/pyq_bygg.js), som først kjører hver kode i Python og
// sammenligner utskriften med fasiten i bank.js og bank_var.js.
// Hver deloppgave får et helt program: felles start (pre) + egen del. Kommentarlinjene er skjelettet
// som vises før koden, så de sier hva som skal gjøres uten å gi tallene.
// mal = malen i Python-pugging (PM) som programmet bygger på. exp = forventet utskrift når koden
// kontrollerer et oppsett i stedet for å gi feltets svar.
// PYQ: håndskrevet per oppgave (øvingene og repetisjonsøvingene). pyqAuto: bygges fra oppgaveteksten
// for de korte eksamensoppgavene og variantsettene (samme oppsett, ulike tall).
const PYQ = (() => {
  const SP = (sym, extra) => `# Importer sympy og lag symbolene\nimport sympy as sp\n${sym.split(' ').join(', ')} = sp.symbols("${sym}"${extra ? ', ' + extra : ''})`;
  const LIM = L => L.map(l => `(${l.join(', ')})`).join(', ');
  const D = L => L.map(l => 'd' + l[0]).join(', så ');
  // Integral med sympy: integranden, så én parentes per integral med innerste først
  const INT = (f, L, o) => `# Definer integranden${o && o.jac ? ' (husk Jacobi)' : ''}\nf = ${f}\n# Integrer: innerst ${D(L)} (én parentes per integral)\nI = sp.integrate(f, ${LIM(L)})\n# Skriv ut svaret\nprint(I)`;
  const KTR = (f, L, hva) => `# Definer integranden\nf = ${f}\n# Sett inn grensene dine: innerst ${D(L)}\nI = sp.integrate(f, ${LIM(L)})\n# Skriv ut ${hva} og sammenlign med det du vet\nprint(I)`;
  const FELT = (P, Q, R) => `# Skriv komponentene i vektorfeltet\nP = ${P}\nQ = ${Q}${R != null ? '\nR = ' + R : ''}`;
  const DIV3 = '# Divergensen: dP/dx + dQ/dy + dR/dz\ndiv = sp.diff(P, x) + sp.diff(Q, y) + sp.diff(R, z)';
  const UT = s => `# Skriv ut svaret\nprint(${s})`;
  const POL = SP('r theta', 'positive=True'), KULE = SP('rho phi theta', 'positive=True'), XY = SP('x y'), XYZ = SP('x y z');
  const T1 = SP('t', 'real=True');
  // ---- Dobbeltintegral ----
  const rekt = (a, b) => ({mal:'int2', pre:XY, f:{1:INT('x**2 + y**2', [['x',-a,a],['y',-b,b]]), 2:INT('1 - (x**2 + y**2)', [['x',-a,a],['y',-b,b]]), 3:INT('x**2 + y**2', [['x',-a,a],['y',0,b]]), 4:INT('1 - (x**2 + y**2)', [['x',-a,0],['y',0,b]])}});
  const trek = (b, h) => ({mal:'int2', pre:XY, f:{5:{c:KTR('1', [['x',`${b}*y/${h} - ${b}`,`${b} - ${b}*y/${h}`],['y',0,h]], 'arealet'), exp:String(b*h), note:`Kontroll: arealet av trekanten er ½ · ${2*b} · ${h} = ${b*h}.`}}});
  const odde = {mal:'sci', pre:'# Importer dblquad og numpy\nfrom scipy.integrate import dblquad\nimport numpy as np', f:{
      1:'# Definer integranden med innerste variabel først\nf = lambda x, y: np.sin(x*y)\n# Integrer: ytre grenser (y) som tall, indre grenser (x) som funksjoner\nI = dblquad(f, -3, 3, lambda y: -5, lambda y: 5)\n# Skriv ut svaret (første tall i I)\nprint(round(I[0], 6))',
      2:'# Definer integranden med innerste variabel først\nf = lambda x, y: np.sin(x**3)*np.sin(y**3)\n# Integrer: ytre grenser (y) som tall, indre grenser (x) som funksjoner\nI = dblquad(f, -3, 3, lambda y: -5, lambda y: 5)\n# Skriv ut svaret (første tall i I)\nprint(round(I[0], 6))'}};
  const parab = a => ({mal:'int2', pre:XY, f:{1:INT('1', [['x',0,'y**2'],['y',0,a]]), 2:INT('1', [['x','y**2',a*a],['y',0,a]])}});
  const bytt = {mal:'int2', pre:XY, f:{5:INT('sp.sin(x**2)', [['y',0,'x'],['x',0,1]])}};
  const tetra = c => ({mal:'int2', pre:XY, f:{5:{c:KTR(`${c} - x - y`, [['x',0,`${c} - y`],['y',0,c]], 'volumet'), exp:`${c}**3/6`, note:`Kontroll: volumet av tetraederet er ${c}³/6.`}}});
  const tri = '(y, 0, 2*x), (x, 0, 3)';
  const tyngde = {mal:'int2', pre:XY, f:{
      1:`# Arealet av trekanten: innerst dy, så dx\nA = sp.integrate(1, ${tri})\n# x-koordinaten: integrer x over trekanten og del på arealet\nxbar = sp.integrate(x, ${tri}) / A\n${UT('xbar')}`,
      2:`# Arealet av trekanten: innerst dy, så dx\nA = sp.integrate(1, ${tri})\n# y-koordinaten: integrer y over trekanten og del på arealet\nybar = sp.integrate(y, ${tri}) / A\n${UT('ybar')}`,
      3:`# Tettheten\nrho = x*y\n# Massen: integrer tettheten over trekanten\nm = sp.integrate(rho, ${tri})\n${UT('m')}`,
      4:`# Tettheten og massen\nrho = x*y\nm = sp.integrate(rho, ${tri})\n# x-koordinaten: integrer x ganger tettheten og del på massen\nxm = sp.integrate(x*rho, ${tri}) / m\n${UT('xm')}`,
      5:`# Tettheten og massen\nrho = x*y\nm = sp.integrate(rho, ${tri})\n# y-koordinaten: integrer y ganger tettheten og del på massen\nym = sp.integrate(y*rho, ${tri}) / m\n${UT('ym')}`}};
  // ---- Polarkoordinater ----
  const halvdisk = {mal:'polar', pre:SP('r theta a', 'positive=True') + '\n# Skriv x og y i polarkoordinater\nx = r*sp.cos(theta)\ny = r*sp.sin(theta)', f:{
      1:INT('x**2*y*r', [['r',0,'a'],['theta','sp.pi','2*sp.pi']], {jac:1}), 2:INT('(x + a)*r', [['r',0,'a'],['theta',0,'2*sp.pi']], {jac:1})}};
  const polgr = (R, c) => { const s = Math.sqrt(c); return {mal:'polar', pre:POL, f:{
      5:{c:KTR('r', [['r',0,R],['theta','sp.pi/2','sp.pi']], 'arealet'), exp:`${R*R}*pi/4`, note:`Kontroll: en kvart disk med radius ${R} har areal ${R*R}π/4.`},
      10:{c:KTR(`${c}*r - r**3`, [['r',0,s],['theta',0,'sp.pi/2']], 'volumet'), exp:`${c*c}*pi/8`, note:`Kontroll: med riktig integrand og grenser blir volumet ${c*c/8}π.`}}}; };
  const tosirk = a => ({mal:'polar', pre:POL, f:{8:`# Integranden med Jacobi: (x² + y²) · r\nf = r**3\n# Første del: theta fra 0 til pi/4, r ut til den ene sirkelen\nI1 = sp.integrate(f, (r, 0, ${2*a}*sp.sin(theta)), (theta, 0, sp.pi/4))\n# Andre del: theta fra pi/4 til pi/2, r ut til den andre sirkelen\nI2 = sp.integrate(f, (r, 0, ${2*a}*sp.cos(theta)), (theta, sp.pi/4, sp.pi/2))\n# Legg sammen og skriv ut\nprint(I1 + I2)`}});
  const konv = (R, c) => ({mal:'polar', pre:SP('x y r theta', 'positive=True'), f:{
      4:{c:`# Integralet slik det står, i polarkoordinater\nIp = sp.integrate(r**4*sp.cos(theta), (r, 0, ${R}), (theta, 0, sp.pi/4))\n# Ditt kartesiske oppsett: integrand og grenser\nIk = sp.integrate((x**2 + y**2)*x, (x, y, sp.sqrt(${R*R} - y**2)), (y, 0, ${R}*sp.sqrt(2)/2))\n# Differansen skal bli 0\nprint(sp.simplify(Ip - Ik))`, exp:'0', note:'Kontroll: er oppsettet ditt riktig, gir de to integralene samme verdi.'},
      9:{c:`# Integralet slik det står, i kartesiske koordinater\nIk = sp.integrate(x**2 + y**2 + x, (y, -x, x), (x, 0, ${c}))\n# Ditt oppsett i polarkoordinater: integrand med Jacobi og grenser\nIp = sp.integrate((r**2 + r*sp.cos(theta))*r, (r, 0, ${c}/sp.cos(theta)), (theta, -sp.pi/4, sp.pi/4))\n# Differansen skal bli 0\nprint(sp.simplify(Ik - Ip))`, exp:'0', note:'Kontroll: er oppsettet ditt riktig, gir de to integralene samme verdi.'}}});
  const treghet = {mal:'polar', pre:POL, f:{1:INT('(r*sp.sin(theta))**2*r', [['r',0,3],['theta',0,'2*sp.pi']], {jac:1}), 2:INT('r**2*r', [['r',0,3],['theta',0,'2*sp.pi']], {jac:1})}};
  // ---- Trippelintegral, sylinder og kule ----
  const boks = (x, y, z, c) => { const L = [['x',...x],['y',...y],['z',...z]]; return {mal:'int2', pre:XYZ, f:{1:INT('x**2 + y**2 + z**2', L), 2:INT('1 - (x**2 + y**2 + z**2)', L), 3:INT('1', [['z',0,'x**2'],['y',0,'x**2'],['x',0,c]])}}; };
  const telt = {c:'# Under duken z = 1 - x**2 ligger området der |y| <= |x|. Ta delen med x > 0: innerst dy, så dx\nV1 = sp.integrate(1 - x**2, (y, -x, x), (x, 0, 1))\n# Teltet består av fire like deler\nV = 4*V1\n# Skriv ut volumet\nprint(V)', exp:'2'};
  const pyr = (a, h) => ({mal:'int2', pre:XYZ, f:{6:{c:`# Halve sidekanten i høyden z\ng = ${a} - sp.Rational(${a}, ${h})*z\n# Sett inn grensene dine: innerst dy, så dx, så dz\nV = sp.integrate(1, (y, -g, g), (x, -g, g), (z, 0, ${h}))\n# Skriv ut volumet og sammenlign med det du vet\nprint(V)`, exp:String(4*a*a*h/3), note:`Kontroll: pyramiden har volum ⅓ · ${2*a}² · ${h} = ${4*a*a*h/3}.`}}});
  const SUB = SP('x y z r theta rho phi');
  const kjegle = {mal:'kule', pre:SP('r z rho phi theta', 'positive=True'), f:{1:INT('r', [['z','-r','r'],['r',0,1],['theta',0,'2*sp.pi']]), 2:INT('rho**2*sp.sin(phi)', [['rho',0,'1/sp.sin(phi)'],['phi','sp.pi/4','3*sp.pi/4'],['theta',0,'sp.pi/4']])}};
  const iskrem = R => ({mal:'kule', pre:KULE + `\n# Legemet i kulekoordinater: innerst rho, så phi, så theta\nG = ((rho, 0, ${R}), (phi, 0, sp.pi/4), (theta, 0, 2*sp.pi))\n# Jacobi i kulekoordinater\nJ = rho**2*sp.sin(phi)`, f:{
      1:'# Massen: integrer tettheten 1 ganger Jacobi\nm = sp.integrate(J, *G)\n' + UT('sp.simplify(m)'),
      2:'# Massen\nm = sp.integrate(J, *G)\n# x i kulekoordinater, integrert og delt på massen\nxm = sp.integrate(rho*sp.sin(phi)*sp.cos(theta)*J, *G) / m\n' + UT('xm'),
      3:'# Massen\nm = sp.integrate(J, *G)\n# y i kulekoordinater, integrert og delt på massen\nym = sp.integrate(rho*sp.sin(phi)*sp.sin(theta)*J, *G) / m\n' + UT('ym'),
      4:'# Massen\nm = sp.integrate(J, *G)\n# z i kulekoordinater, integrert og delt på massen\nzm = sp.integrate(rho*sp.cos(phi)*J, *G) / m\n# Skriv ut svaret som desimaltall\nprint(sp.N(zm))'}});
  const kalott = (R, c) => { const h = R - c; return {mal:'kule', pre:KULE, f:{7:{c:KTR('rho**2*sp.sin(phi)', [['rho',`${c}/sp.cos(phi)`,R],['phi',0,`sp.acos(sp.Rational(${c}, ${R}))`],['theta',0,'2*sp.pi']], 'volumet'), exp:`pi*${h}**2*(3*${R} - ${h})/3`, note:`Kontroll: kulekalotten har høyde ${h} og volum π · ${h}² · (3 · ${R} − ${h})/3.`}}}; };
  // ---- Kurve og flate ----
  const heliks = {mal:'kurve', pre:T1, f:{
      1:'# Kurven\nx = 3*sp.sin(t)\ny = 3*sp.cos(t)\nz = 5*t\n# Kurveelementet: roten av summen av de deriverte i andre, forenklet\nds = sp.sqrt(sp.simplify(sp.diff(x, t)**2 + sp.diff(y, t)**2 + sp.diff(z, t)**2))\n' + UT('ds'),
      2:'# Kurven\nx = 3*sp.sin(t)\ny = 3*sp.cos(t)\nz = 5*t\n# Kurveelementet\nds = sp.sqrt(sp.simplify(sp.diff(x, t)**2 + sp.diff(y, t)**2 + sp.diff(z, t)**2))\n# Buelengden: integrer ds fra start til slutt\nL = sp.integrate(ds, (t, 0, 3))\n' + UT('L')}};
  const bezier = {mal:'kurve', pre:'# Importer sympy og quad, og lag symbolet\nimport sympy as sp\nfrom scipy.integrate import quad\nt = sp.symbols("t")', f:{
      1:'# Kurven fra oppgaven\na = 1.00005507808\nb = 0.55342925736\nc = 0.99873327689\nx = 1 - (c*(1 - t)**3 + 3*b*t*(1 - t)**2)\ny = 1 - (a*t**3 + 3*b*t**2*(1 - t))\n# Kurveelementet med sympy\nds = sp.sqrt(sp.diff(x, t)**2 + sp.diff(y, t)**2)\n# Gjør ds om til en vanlig funksjon av et tall, og integrer numerisk\nf = lambda s: float(ds.subs(t, s))\nL = quad(f, 0, 1)\n# Skriv ut lengden (første tall i L)\nprint(round(L[0], 5))'}};
  const UV = SP('u v', 'positive=True') + '\n# Flaten som en vektor\nr = sp.Matrix([sp.cos(u)*v, sp.sin(u)*v, v**2/2])';
  const pflate = up => ({mal:'flate', pre:UV, f:{
      1:'# Deriver hver komponent med hensyn på u\nru = r.diff(u)\n# Skriv ut som en liste\nprint(list(ru))',
      2:'# Deriver hver komponent med hensyn på v\nrv = r.diff(v)\n# Skriv ut som en liste\nprint(list(rv))',
      3:`# Kryssproduktet av de partiellderiverte\nN = r.diff(u).cross(r.diff(v))\n# Sett inn u og v for punktet\nNp = N.subs(u, ${up}).subs(v, 2)\n# Del på lengden, og snu fortegnet hvis z-komponenten er negativ\nn = -Np/Np.norm()\n# Skriv ut som en liste\nprint(list(sp.simplify(n)))`,
      4:'# Kryssproduktet av de partiellderiverte\nN = r.diff(u).cross(r.diff(v))\n# Arealet: integrer lengden av N over parameterområdet\nA = sp.integrate(sp.simplify(N.norm()), (v, sp.sqrt(3), 2*sp.sqrt(2)), (u, 0, sp.pi))\n' + UT('A')}});
  const parabA = c => { const s = Math.sqrt(c); return {mal:'polar', pre:POL, f:{5:{c:KTR('r*sp.sqrt(1 + 4*r**2)', [['r',0,s],['theta',0,'sp.pi/2']], 'arealet'), exp:`pi*((1 + 4*${c})**(3/2) - 1)/24`, note:`Kontroll: med riktig oppsett blir arealet π · (${1+4*c}^(3/2) − 1)/24.`}}}; };
  const colorado = {mal:'kule', pre:'# Importer sympy og lag symbolene\nimport sympy as sp\nphi, theta = sp.symbols("phi theta")\n# En grad i radianer\ngrad = sp.pi/180', f:{
      1:'# Radius\nrho = 6365\n# phi regnes fra nordpolen: 41 og 37 grader nord\nphi1 = (90 - 41)*grad\nphi2 = (90 - 37)*grad\n# Bredden i lengdegrader er 7 grader (minuttene og sekundene er like)\ndtheta = 7*grad\n# Arealet: integrer flateelementet\nA = sp.integrate(rho**2*sp.sin(phi), (phi, phi1, phi2), (theta, 0, dtheta))\n# Skriv ut avrundet til hele kvadratkilometer\nprint(round(sp.N(A)))',
      2:'# Arealet for radius 1: samme integral uten rho\nA1 = sp.integrate(sp.sin(phi), (phi, (90 - 41)*grad, (90 - 37)*grad), (theta, 0, 7*grad))\n# Arealet er rho**2 * A1, så rho er roten av arealet delt på A1\nrho = sp.sqrt(269837/A1)\n# Skriv ut avrundet til hele kilometer\nprint(round(sp.N(rho)))'}};
  const helparab = {mal:'polar', pre:POL, f:{1:'# Flateelementet for z = 4 - x**2 - y**2 i polarkoordinater, med Jacobi\nf = r*sp.sqrt(1 + 4*r**2)\n# Integrer over hele disken der z >= 0: innerst dr, så dtheta\nA = sp.integrate(f, (r, 0, 2), (theta, 0, 2*sp.pi))\n# Skriv ut eksakt og som desimaltall\nprint(sp.N(A))'}};
  // ---- Div, curl og gradient ----
  const dc2 = {mal:'felt', pre:XY, f:{
      1:FELT('3*x/sp.sqrt(x**2 + y**2)', '-3*y/sp.sqrt(x**2 + y**2)') + '\n# Divergensen: dP/dx + dQ/dy, forenklet\ndiv = sp.simplify(sp.diff(P, x) + sp.diff(Q, y))\n' + UT('div'),
      2:FELT('3*x/sp.sqrt(x**2 + y**2)', '-3*y/sp.sqrt(x**2 + y**2)') + '\n# Curl i planet: dQ/dx - dP/dy, forenklet\ncurl = sp.simplify(sp.diff(Q, x) - sp.diff(P, y))\n' + UT('curl')}};
  const CX = 'sp.diff(R, y) - sp.diff(Q, z)', CY = 'sp.diff(P, z) - sp.diff(R, x)', CZ = 'sp.diff(Q, x) - sp.diff(P, y)';
  const ident = {mal:'felt', pre:XYZ, f:(() => { const F = FELT('-x', 'y', 'x*y'), G = '# Potensialet og gradienten\nf = x**2 + y**2 + z**2\nP = sp.diff(f, x)\nQ = sp.diff(f, y)\nR = sp.diff(f, z)';
      const en = (pre, navn, c) => `${pre}\n# ${navn}-komponenten av curl\nc = ${c}\n${UT('c')}`;
      return {1:en(F, 'x', CX), 2:en(F, 'y', CY), 3:en(F, 'z', CZ),
        4:`${F}\n# De tre komponentene av curl\ncx = ${CX}\ncy = ${CY}\ncz = ${CZ}\n# Divergensen av curl\nd = sp.diff(cx, x) + sp.diff(cy, y) + sp.diff(cz, z)\n${UT('d')}`,
        5:`${G}\n${DIV3}\n${UT('div')}`, 6:en(G, 'x', CX), 7:en(G, 'y', CY), 8:en(G, 'z', CZ)}; })()};
  const grad1r = {mal:'potens', pre:XY, f:{
      1:'# Funksjonen\nf = 1/sp.sqrt(x**2 + y**2)\n# x-komponenten av gradienten, forenklet\ngx = sp.simplify(sp.diff(f, x))\n' + UT('gx'),
      2:'# Funksjonen\nf = 1/sp.sqrt(x**2 + y**2)\n# y-komponenten av gradienten, forenklet\ngy = sp.simplify(sp.diff(f, y))\n' + UT('gy')}};
  const kilde = {mal:'potens', pre:SP('x y L M'), f:(() => { const V = '# Hastighetsfeltet skrevet ut med x og y\nP = L*(x - 1)/((x - 1)**2 + y**2) - M*(x + 1)/((x + 1)**2 + y**2)\nQ = L*y/((x - 1)**2 + y**2) - M*y/((x + 1)**2 + y**2)';
      return {1:{c:V + '\n# Forslaget ditt til potensial\nphi = L/2*sp.log((x - 1)**2 + y**2) - M/2*sp.log((x + 1)**2 + y**2)\n# Gradienten minus feltet skal bli [0, 0]\nprint([sp.simplify(sp.diff(phi, x) - P), sp.simplify(sp.diff(phi, y) - Q)])', exp:'[0, 0]', note:'Kontroll: er potensialet ditt riktig, blir begge komponentene 0.'},
        2:V + '\n# Divergensen: dP/dx + dQ/dy, forenklet\ndiv = sp.simplify(sp.diff(P, x) + sp.diff(Q, y))\n' + UT('div')}; })()};
  // ---- Arbeid, Green og Stokes ----
  const sirk = {mal:'linje', pre:SP('t x y'), f:{
      1:'# Sirkelen mot klokka, og den deriverte\nxs = 5*sp.cos(t)\nys = 5*sp.sin(t)\ndx = sp.diff(xs, t)\ndy = sp.diff(ys, t)\n# F = (-y, x) langs kurven, prikket med (dx, dy)\ng = -ys*dx + xs*dy\n# Integrer en hel runde\nW = sp.integrate(g, (t, 0, 2*sp.pi))\n# Skriv ut som desimaltall\nprint(sp.N(W))',
      2:'# F = (-y, x). På hver side er N konstant, så F prikket med N er én komponent\n# Høyre side x = 2, N = (1, 0): F·N = -y\nI1 = sp.integrate(-y, (y, -2, 2))\n# Venstre side x = -2, N = (-1, 0): F·N = y\nI2 = sp.integrate(y, (y, -2, 2))\n# Toppen y = 2, N = (0, 1): F·N = x\nI3 = sp.integrate(x, (x, -2, 2))\n# Bunnen y = -2, N = (0, -1): F·N = -x\nI4 = sp.integrate(-x, (x, -2, 2))\n# Legg sammen og skriv ut\nprint(I1 + I2 + I3 + I4)'}};
  const green = (a, b) => ({mal:'linje', pre:SP('t'), f:{1:`# Kurven\nx = ${a}*sp.cos(t)**3\ny = ${b}*sp.sin(t)**3\n# Med F = (0, x) er arealet lik integralet av x * dy/dt\ng = x*sp.diff(y, t)\n# Integrer en hel runde\nA = sp.integrate(g, (t, 0, 2*sp.pi))\n` + UT('A')}});
  const stokesP = (k, R) => ({mal:'linje', pre:SP('t'), f:{1:`# Stokes: fluksen av curl H er lik arbeidet til H rundt sirkelen i bunnen (z = 0, radius ${R})\nx = ${R}*sp.cos(t)\ny = ${R}*sp.sin(t)\nz = 0\n# H langs kurven\nP = sp.sin(z**3) - y/${k}\nQ = sp.cos(z**3) + x/${k}\nR = sp.exp(x + y)\n# H prikket med den deriverte av kurven\ng = P*sp.diff(x, t) + Q*sp.diff(y, t) + R*sp.diff(z, t)\n# Integrer en hel runde mot klokka\nW = sp.integrate(g, (t, 0, 2*sp.pi))\n` + UT('W')}});
  const stokesPar = {mal:'fluks', pre:SP('x y z s t'), f:{1:'# Vektorfeltet og curl\nP = x*y\nQ = x**2 + y**2 + z**2\nR = y*z\ncurl = sp.Matrix([' + CX + ', ' + CY + ', ' + CZ + '])\n# Parallellogrammet: hjørne A pluss s ganger den ene kanten pluss t ganger den andre\nA = sp.Matrix([0, 0, 1])\na = sp.Matrix([2, 0, -1]) - A\nb = sp.Matrix([0, 1, 0]) - A\nr = A + s*a + t*b\n# Normalen a x b (z-komponenten skal være positiv)\nN = a.cross(b)\n# Curl på flaten, prikket med N\ng = curl.subs(x, r[0]).subs(y, r[1]).subs(z, r[2]).dot(N)\n# Integrer over 0 <= s <= 1 og 0 <= t <= 1\nW = sp.integrate(g, (s, 0, 1), (t, 0, 1))\n' + UT('W')}};
  // ---- Fluks og Gauss ----
  const plan = (f, yo, xo, P, Q, R) => ({mal:'fluks', pre:XY, f:{4:`# Flaten z = f(x, y)\nf = ${f}\n` + FELT(P, Q, R) + `\n# F prikket med (-df/dx, -df/dy, 1)\ng = P*(-sp.diff(f, x)) + Q*(-sp.diff(f, y)) + R\n# Integrer over trekanten T i xy-planet: innerst dy, så dx\nI = sp.integrate(g, (y, 0, ${yo}), (x, 0, ${xo}))\n` + UT('I')}});
  const syl = (R, h, p, q) => ({mal:'fluks', pre:SP('x y z r theta'), f:{
      1:`# Toppen: z = ${h} og N = (0, 0, 1), så F prikket med N er z = ${h}\ng = ${h}\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, ${R}), (theta, 0, 2*sp.pi))\n` + UT('I'),
      2:`# Bunnen: z = 0 og N = (0, 0, -1), så F prikket med N er -z = 0\ng = 0\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, ${R}), (theta, 0, 2*sp.pi))\n` + UT('I'),
      3:`# Veggen: x og y på sylinderen med radius ${R}\nxs = ${R}*sp.cos(theta)\nys = ${R}*sp.sin(theta)\n# F prikket med N = (cos(theta), sin(theta), 0)\ng = (xs + ${p})*sp.cos(theta) + (ys + ${q})*sp.sin(theta)\n# Integrer over veggen: dS = ${R} dtheta dz\nI = sp.integrate(g*${R}, (theta, 0, 2*sp.pi), (z, 0, ${h}))\n` + UT('I'),
      7:FELT(`x + ${p}`, `y + ${q}`, 'z') + '\n' + DIV3 + `\n# Integrer divergensen over sylinderen i sylinderkoordinater (husk Jacobi r)\nI = sp.integrate(div*r, (z, 0, ${h}), (r, 0, ${R}), (theta, 0, 2*sp.pi))\n` + UT('I')}});
  const halvk = (R, P, Q, R3) => { const F = FELT(P, Q, R3), ID = `sp.integrate(div*rho**2*sp.sin(phi), (rho, 0, ${R}), (phi, 0, sp.pi/2), (theta, 0, 2*sp.pi))`; return {mal:'fluks', pre:SP('x y z r rho phi theta'), f:{
      1:F + '\n' + DIV3 + `\n# Integrer divergensen over halvkula i kulekoordinater (husk Jacobi)\nI = ${ID}\n` + UT('I'),
      2:F + '\n' + DIV3 + `\n# Integralet av divergensen over halvkula\nID = ${ID}\n# Fluksen ned gjennom disken R: F prikket med (0, 0, -1) i z = 0, i polarkoordinater\ng = (-R).subs(z, 0).subs(x, r*sp.cos(theta))\nIR = sp.integrate(g*r, (r, 0, ${R}), (theta, 0, 2*sp.pi))\n# Fluksen gjennom T er differansen\nprint(ID - IR)`}}; };
  const gboks = (a, b, c, P, Q, R) => ({mal:'fluks', pre:XYZ, f:{1:FELT(P, Q, R) + '\n' + DIV3 + `\n# Integrer divergensen over boksen\nI = sp.integrate(div, (x, 0, ${a}), (y, 0, ${b}), (z, 0, ${c}))\n` + UT('I')}});
  // ---- PDE ved innsetting ----
  const bolge = {mal:'pde', pre:SP('x t k c'), f:(() => { const en = (u, v, navn) => `# Funksjonen\nu = ${u}\n# Deriver to ganger med hensyn på ${v}\nd = sp.diff(u, ${v}, 2)\n# Skriv ut ${navn}\nprint(d)`;
      const U = 'sp.cos(k*c*t)*sp.cos(k*x)', V = 'sp.cos(k*c*t)*sp.sin(k*x)'; return {1:en(U, 'x', 'u_xx'), 2:en(U, 't', 'u_tt'), 3:en(V, 'x', 'u_xx'), 4:en(V, 't', 'u_tt')}; })()};
  const varmeL = {mal:'pde', pre:SP('x y t k l c'), f:{
      1:'# Funksjonen\nu = sp.exp(-(k**2 + l**2)*c**2*t)*sp.sin(k*x)*sp.sin(l*y)\n# Deriver med hensyn på t\nut = sp.diff(u, t)\n' + UT('ut'),
      2:'# Funksjonen\nu = sp.exp(-(k**2 + l**2)*c**2*t)*sp.sin(k*x)*sp.sin(l*y)\n# Laplace: u_xx + u_yy, ganget med c**2\nlap = c**2*(sp.diff(u, x, 2) + sp.diff(u, y, 2))\n# Skriv ut forenklet\nprint(sp.simplify(lap))',
      3:'# sinh skrevet med eksponentialfunksjoner\nf = (sp.exp(y) - sp.exp(-y))/2\n# Deriver med hensyn på y\nd = sp.diff(f, y)\n' + UT('d')}};
  const hk1 = ['8*x*z + y', '3*y*z + 6*y', '-sp.Rational(11, 2)*z**2 - 4*x'], hk2 = ['4*x*z + y', '2*y*z + 6*y', '-3*z**2 - 3*x'];
  return {
    o2q1:rekt(4, 2), r2q4:rekt(3, 2), o2q2:trek(2, 7), r2q5:trek(2, 9), o2q3:odde, r2q6:odde, o2q4:parab(2), r2q7:parab(3), o2q5:bytt, r2q8:bytt,
    o2q6:{mal:'int2', pre:XY, f:{4:{c:KTR('1', [['x','y**2','2 - y'],['y',-2,1]], 'arealet'), exp:'9/2', note:'Kontroll: med riktige grenser blir arealet av S lik 9/2.'}}},
    r2q9:{mal:'int2', pre:XY, f:{4:{c:KTR('1', [['y','x**3','sp.sqrt(x)'],['x',0,1]], 'arealet'), exp:'5/12', note:'Kontroll: med riktige grenser blir arealet av S lik 5/12.'}}},
    o2q11:tetra(3), r2q11:tetra(8), o2q13:tyngde, r2q13:tyngde, o2q10:halvdisk, r2q10:halvdisk, o2q12:polgr(19, 64), r2q12:polgr(16, 36),
    o2q14:tosirk(2), r2q14:tosirk(8), o2q15:konv(5, 5), r2q15:konv(3, 2), o2q16:treghet, r2q16:treghet,
    o3q2:boks([-4,3], [-2,4], [-3,4], 3), r3q2:boks([-4,4], [-3,2], [-3,4], 4), o3q4:{mal:'int2', pre:XY, f:{1:telt}}, r3q4:{mal:'int2', pre:XY, f:{1:telt}},
    o3q5:pyr(9, 4), r3q5:pyr(3, 10),
    o3q6:{mal:'kule', pre:SUB, f:{
      1:'# Uttrykket i sylinderkoordinater\nf = sp.cos(theta) + r\n# Sett inn r uttrykt med kulekoordinater\ng = f.subs(r, rho*sp.sin(phi))\n' + UT('g'),
      2:'# Uttrykket i kulekoordinater\nf = 1/rho**2\n# Sett inn rho uttrykt med sylinderkoordinater\ng = f.subs(rho, sp.sqrt(r**2 + z**2))\n' + UT('g'),
      3:'# Uttrykket i kartesiske koordinater\nf = -z**2 + y + x\n# Sett inn x og y uttrykt med sylinderkoordinater\ng = f.subs(x, r*sp.cos(theta)).subs(y, r*sp.sin(theta))\n' + UT('g')}},
    r3q6:{mal:'kule', pre:SUB, f:{
      1:'# Uttrykket i sylinderkoordinater\nf = r**2\n# Sett inn r uttrykt med kulekoordinater\ng = f.subs(r, rho*sp.sin(phi))\n' + UT('g'),
      2:'# Uttrykket i kulekoordinater\nf = sp.sin(theta) + rho**2\n# Sett inn rho uttrykt med sylinderkoordinater\ng = f.subs(rho, sp.sqrt(r**2 + z**2))\n' + UT('g'),
      3:'# Uttrykket i kartesiske koordinater\nf = 1/(y + x)\n# Sett inn x og y uttrykt med sylinderkoordinater\ng = f.subs(x, r*sp.cos(theta)).subs(y, r*sp.sin(theta))\n' + UT('g')}},
    o3q8:kjegle, r3q8:kjegle, o3q9:iskrem(2), r3q9:iskrem(3), o3q10:kalott(17, 4), r3q10:kalott(17, 2),
    o4q2:heliks, o4q3:bezier, r4q3:bezier, o4q5:pflate('sp.pi/4'), r4q5:pflate('sp.pi/6'), o4q6:parabA(4), r4q6:parabA(100), o4q7:colorado, r4q7:colorado,
    o4q9:dc2, r4q9:dc2, o4q10:ident, r4q10:ident, o4q11:grad1r, r4q11:grad1r, o4q12:sirk, r4q12:sirk,
    o4q14:plan('12 - 3*x - 4*y', '3 - sp.Rational(3, 4)*x', 4, '40*y - 32*x', '24*x - 30*y', '20'), r4q14:plan('6 - 2*x - 3*y', '2 - sp.Rational(2, 3)*x', 3, '63*y - 36*x', '24*x - 42*y', '20'),
    o5q1:helparab, r5q1:helparab, o5q2:kilde, r5q2:kilde, o5q5:syl(2, 3, 6, 6), r5q5:syl(6, 5, 5, 5), o5q6:green(2, 10), r5q6:green(6, 10),
    o5q8:halvk(4, ...hk1), r5q8:halvk(2, ...hk2),
    o5q9:gboks(4, 5, 6, 'sp.sin(4*y**2 + 6) + x', 'y + sp.sin(5*x**2 + 5)', 'z + sp.sin(4*y**2 + 6*x**2)'), r5q9:gboks(2, 7, 6, 'sp.sin(2*y**2 + 6) + x', 'y + sp.sin(7*x**2 + 7)', 'z + sp.sin(2*y**2 + 6*x**2)'),
    o5q12:stokesP(9, 9), r5q12:stokesP(15, 6), o5q13:stokesPar, r5q13:stokesPar, o6q1:bolge, o6q2:varmeL,
  };
})();

// ---- Bygd fra oppgaveteksten: korte eksamensoppgaver og variantsett ----
// LaTeX fra oppgaveteksten til Python. lib = 'sp' (sympy) eller 'np' (numpy, rene tall).
function pyqTex(s, lib){
  lib = lib || 'sp';
  s = String(s).replace(/\\[,;! ]/g, ' ').replace(/\\left|\\right|\\displaystyle/g, '').trim();
  s = s.replace(/\^\{([^{}]*)\}/g, '**($1)').replace(/\^(\w)/g, '**$1');
  for(let n = 0; n < 6 && /\\frac/.test(s); n++) s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/, (m, a, b) => /^\d+$/.test(a.trim()) && /^\d+$/.test(b.trim()) ? (lib==='sp' ? `RAT<${a.trim()},${b.trim()}>` : `(${a.trim()}/${b.trim()})`) : `(${a})/(${b})`);
  for(let n = 0; n < 6 && /\\sqrt/.test(s); n++) s = s.replace(/\\sqrt\{([^{}]*)\}/, 'sqrt($1)');
  s = s.replace(/\\(sin|cos)\s*([a-z])/g, '$1($2)').replace(/\\pi/g, ' pi ').replace(/\\cdot/g, '*');
  const tok = s.match(/RAT<\d+,\d+>|sqrt|sin|cos|pi|\d+(?:\.\d+)?|[a-z]|\*\*|[-+*/()]/g) || [];
  const verdi = t => /^(RAT<|pi$|\d|[a-z]$|\))/.test(t) && !/^(sqrt|sin|cos)$/.test(t), start = t => /^(RAT<|pi$|sqrt$|sin$|cos$|\d|[a-z]$|\()/.test(t);
  let ut = '';
  tok.forEach((t, i) => { const f = tok[i-1];
    if(f && verdi(f) && start(t)) ut += '*';
    if((t==='+' || t==='-') && f && f!=='(' && !/^[-+*/]$|^\*\*$/.test(f)) ut += ' ' + t + ' ';
    else ut += /^(sqrt|sin|cos|pi)$/.test(t) ? lib + '.' + t : t.replace(/^RAT<(\d+),(\d+)>$/, 'sp.Rational($1, $2)'); });
  return ut.replace(/\*\*\((\d+)\)/g, '**$1').replace(/^\(([\w.*]+)\)\/\((\d+)\)$/, '$1/$2').replace(/\(([a-z](?:\*\*\d+)?)\)\/\((\d+)\)/g, '$1/$2').replace(/\((sp\.pi|np\.pi)\)\/\((\d+)\)/g, '$1/$2');
}
function pyqAuto(q, i){
  const t = String(q.text || ''), X = pyqTex, f1 = q.fields.length, I = +i;
  const SPI = (sym, extra) => `# Importer sympy og lag symbolene\nimport sympy as sp\n${sym.split(' ').join(', ')} = sp.symbols("${sym}"${extra ? ', ' + extra : ''})`;
  const ut = (mal, code, note) => ({mal, code, note:note || ''});
  let m;
  try {
    // Divergens og curl av et felt (P, Q, R)
    if((m = t.match(/\\mathbf F = \(([^$]*?),\\ ([^$]*?),\\ ([^$]*?)\)\$\. Regn ut \$\\nabla\\(cdot|times)\\mathbf F\$/)) && f1===1){
      const F = `# Skriv komponentene i vektorfeltet\nP = ${X(m[1])}\nQ = ${X(m[2])}\nR = ${X(m[3])}`;
      return m[4]==='cdot' ? ut('felt', `${SPI('x y z')}\n${F}\n# Divergensen: dP/dx + dQ/dy + dR/dz\ndiv = sp.diff(P, x) + sp.diff(Q, y) + sp.diff(R, z)\n# Skriv ut svaret\nprint(div)`)
        : ut('felt', `${SPI('x y z')}\n${F}\n# De tre komponentene av curl\ncx = sp.diff(R, y) - sp.diff(Q, z)\ncy = sp.diff(P, z) - sp.diff(R, x)\ncz = sp.diff(Q, x) - sp.diff(P, y)\n# Skriv ut som en liste\nprint([cx, cy, cz])`); }
    // Trippel- og dobbeltintegral med grenser fra 0
    if((m = t.match(/\\int_0\^\{(.+?)\}\\!\\int_0\^\{(.+?)\}\\!\\int_0\^\{(.+?)\} (.+?)\\,dz\\,dy\\,dx/)) && f1===1)
      return ut('int2', `${SPI('x y z')}\n# Definer integranden\nf = ${X(m[4])}\n# Integrer: innerst dz, så dy, så dx (én parentes per integral)\nI = sp.integrate(f, (z, 0, ${X(m[3])}), (y, 0, ${X(m[2])}), (x, 0, ${X(m[1])}))\n# Skriv ut svaret\nprint(I)`);
    if((m = t.match(/\\int_0\^\{(.+?)\}\\!\\int_0\^\{(.+?)\} (.+?)\\,dy\\,dx/)) && f1===1)
      return ut('int2', `${SPI('x y')}\n# Definer integranden\nf = ${X(m[3])}\n# Integrer: innerst dy, så dx (én parentes per integral)\nI = sp.integrate(f, (y, 0, ${X(m[2])}), (x, 0, ${X(m[1])}))\n# Skriv ut svaret\nprint(I)`);
    // Polarkoordinater over disk, halvdisk eller kvartdisk
    if((m = t.match(/La \$D\$ være (hele disken|den øvre halvdisken|kvartdisken)[^]*?radius \$(\d+)\$[^]*?\\iint_D (.+?)\\,dA/)) && f1===1){
      const th = m[1]==='hele disken' ? '2*sp.pi' : m[1]==='kvartdisken' ? 'sp.pi/2' : 'sp.pi';
      return ut('polar', `${SPI('r theta', 'positive=True')}\n# Skriv x og y i polarkoordinater\nx = r*sp.cos(theta)\ny = r*sp.sin(theta)\n# Integranden, forenklet\nf = sp.simplify(${X(m[3])})\n# Integrer med Jacobi r: innerst dr, så dtheta\nI = sp.integrate(f*r, (r, 0, ${m[2]}), (theta, 0, ${th}))\n# Skriv ut svaret\nprint(I)`); }
    // Arbeid rundt en sirkel
    if((m = t.match(/\\mathbf F = \(([^$]*?),\\ ([^$]*?)\)\$ og la \$C\$ være sirkelen \$x\^2\+y\^2=(\d+)\^2\$/)) && f1===1)
      return ut('linje', `${SPI('t')}\n# Sirkelen mot klokka\nx = ${m[3]}*sp.cos(t)\ny = ${m[3]}*sp.sin(t)\n# F langs kurven\nP = ${X(m[1])}\nQ = ${X(m[2])}\n# F prikket med den deriverte av kurven\ng = P*sp.diff(x, t) + Q*sp.diff(y, t)\n# Integrer en hel runde\nW = sp.integrate(g, (t, 0, 2*sp.pi))\n# Skriv ut svaret\nprint(W)`);
    // Kurvelengde
    if((m = t.match(/\\mathbf r\(t\) = \(([^$]*?),\\ ([^$]*?),\\ ([^$]*?)\)\$ for \$0\\le t\\le ([^$]+?)\$/)) && f1===1)
      return ut('kurve', `${SPI('t', 'real=True')}\n# Kurven\nx = ${X(m[1])}\ny = ${X(m[2])}\nz = ${X(m[3])}\n# Kurveelementet: roten av summen av de deriverte i andre, forenklet\nds = sp.sqrt(sp.simplify(sp.diff(x, t)**2 + sp.diff(y, t)**2 + sp.diff(z, t)**2))\n# Integrer ds fra start til slutt\nL = sp.integrate(ds, (t, 0, ${X(m[4])}))\n# Skriv ut svaret\nprint(L)`);
    // Hvilken funksjon løser varme- eller bølgelikningen
    if((m = t.match(/\$u_(t|\{tt\}) = (\d*)\\?,?\s*u_\{xx\}\$\. Hvilken funksjon er en løsning/)) && q.fields[0].kind==='choice' && q.fields[0].options){
      const py = o => String(o).replace(/^u = /, '').replace(/−/g, '-').replace(/·/g, '*').replace(/e\^\(/g, 'sp.exp(').replace(/\b(sin|cos)\(/g, 'sp.$1(');
      const c = m[2] || '1', n = m[1]==='t' ? 1 : 2;
      return ut('pde', `${SPI('x t')}\n# Skriv inn alternativene\nalt = [${q.fields[0].options.map(py).join(',\n       ')}]\n# Sett hvert alternativ inn i likningen: venstre side minus høyre side\nfor u in alt:\n    rest = sp.simplify(sp.diff(u, t${n===2 ? ', 2' : ''}) - ${c==='1' ? '' : c + '*'}sp.diff(u, x, 2))\n    # Løsningen er den som gir rest lik 0\n    if rest == 0:\n        print(u)`); }
    // Varmelikningskode: steg, indekser og stabilitet
    if((m = t.match(/u_t = ([\d.]+)\\,u_\{xx\}\$ for \$0\\le x\\le (\d+)\$,? (?:og )?\$0\\le t\\le (\d+)\$/)) && f1===5){
      const ms = [...t.matchAll(/m\s*=\s*(\d+)/g)].map(a => a[1]), N = (t.match(/N\s*=\s*(\d+)/) || [])[1], p = t.match(/\$x\s*=\s*([^$]+?)\$,\s*\$t\s*=\s*([^$]+?)\$/);
      if(ms.length < 2 || !N || !p) return null;
      const c2 = m[1], L = m[2], T = m[3], G = `# Importer numpy og lag gitteret som i oppgaven\nimport numpy as np\nm = ${ms[0]}\nN = ${N}\nx = np.linspace(0, ${L}, m + 2)\nt = np.linspace(0, ${T}, N)`;
      const DX = '# Steget i x: avstanden mellom to nabopunkter\ndx = x[1] - x[0]', DT = '# Steget i t: avstanden mellom to nabotider\ndt = t[1] - t[0]';
      if(I===1) return ut('varme', `${G}\n${DX}\n# Skriv ut svaret\nprint(dx)`);
      if(I===2) return ut('varme', `${G}\n${DT}\n# Skriv ut svaret\nprint(dt)`);
      if(I===3) return ut('varme', `${G}\n${DX}\n# Indeksen er posisjonen delt på steget\np = round(${X(p[1], 'np')}/dx)\n# Skriv ut svaret\nprint(p)`);
      if(I===4) return ut('varme', `${G}\n${DT}\n# Indeksen er tiden delt på steget\nq = round(${X(p[2], 'np')}/dt)\n# Skriv ut svaret\nprint(q)`);
      if(I===5) return ut('varme', `# Lengde, sluttid og c**2 fra oppgaven\nL, T, c2 = ${L}, ${T}, ${c2}\n# Nytt antall indre punkter, og steget i x\nm = ${ms[ms.length-1]}\ndx = L/(m + 1)\n# Øk N til c2*dt/dx**2 er under 0.5 (dt = T/(N - 1))\nN = 2\nwhile c2*(T/(N - 1))/dx**2 >= 0.5:\n    N = N + 1\n# Skriv ut svaret\nprint(N)`);
      return null; }
    // Fluks ut av lukket sylinder
    if((m = t.match(/sylinder[^]*?radius \$(\d+)\$[^]*?høyde \$(\d+)\$[^]*?\\mathbf F = (?:\\begin\{pmatrix\} (.+?) \\\\ (.+?) \\\\ (.+?) \\end\{pmatrix\}|\(([^$]*?),\\ ([^$]*?),\\ ([^$]*?)\))\$/)) && (f1===5 || f1===1)){
      const Rr = m[1], H = m[2], F = `# Skriv komponentene i vektorfeltet\nP = ${X(m[3] || m[6])}\nQ = ${X(m[4] || m[7])}\nR = ${X(m[5] || m[8])}`, pre = SPI('x y z r theta') + '\n' + F;
      const DIV = '# Divergensen: dP/dx + dQ/dy + dR/dz\ndiv = sp.diff(P, x) + sp.diff(Q, y) + sp.diff(R, z)';
      const rolle = f1===1 ? 'vegg' : ['topp', 'bunn', 'div', 'total', 'vegg'][I-1];
      if(rolle==='topp') return ut('fluks', `${pre}\n# Toppen: N = (0, 0, 1), så F prikket med N er R i z = ${H}\ng = R.subs(z, ${H})\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, ${Rr}), (theta, 0, 2*sp.pi))\n# Skriv ut svaret\nprint(I)`);
      if(rolle==='bunn') return ut('fluks', `${pre}\n# Bunnen: N = (0, 0, -1), så F prikket med N er -R i z = 0\ng = -R.subs(z, 0)\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, ${Rr}), (theta, 0, 2*sp.pi))\n# Skriv ut svaret\nprint(I)`);
      if(rolle==='div') return ut('felt', `${pre}\n${DIV}\n# Skriv ut svaret\nprint(div)`);
      if(rolle==='total') return ut('fluks', `${pre}\n${DIV}\n# Gauss: integrer divergensen over sylinderen i sylinderkoordinater (husk Jacobi r)\nI = sp.integrate(div*r, (z, 0, ${H}), (r, 0, ${Rr}), (theta, 0, 2*sp.pi))\n# Skriv ut svaret\nprint(I)`);
      return ut('fluks', `${pre}\n# Veggen: x og y på sylinderen med radius ${Rr}\nxs = ${Rr}*sp.cos(theta)\nys = ${Rr}*sp.sin(theta)\n# F prikket med N = (cos(theta), sin(theta), 0), med x og y satt inn\ng = (P*sp.cos(theta) + Q*sp.sin(theta)).subs(x, xs).subs(y, ys)\n# Integrer over veggen: dS = ${Rr} dtheta dz\nI = sp.integrate(g*${Rr}, (theta, 0, 2*sp.pi), (z, 0, ${H}))\n# Skriv ut svaret\nprint(I)`); }
    // Fluks gjennom paraboloide med Gauss
    if((m = t.match(/paraboloiden \$z = (\d+) - r\^2\$[^]*?\\mathbf F = \\begin\{pmatrix\} (.+?) \\\\ (.+?) \\\\ (.+?) \\end\{pmatrix\}\$/)) && f1===4){
      const c = m[1], F = `# Skriv komponentene i vektorfeltet\nP = ${X(m[2])}\nQ = ${X(m[3])}\nR = ${X(m[4])}`, pre = SPI('x y z r theta') + '\n' + F;
      const DIV = '# Divergensen: dP/dx + dQ/dy + dR/dz\ndiv = sp.diff(P, x) + sp.diff(Q, y) + sp.diff(R, z)', pol = '.subs(x, r*sp.cos(theta)).subs(y, r*sp.sin(theta))';
      const S1 = `# Bunnen S1: N = (0, 0, -1), så F prikket med N er -R i z = 0, i polarkoordinater\ng = (-R).subs(z, 0)${pol}\n# Integrer over disken med radius sqrt(${c}) (husk Jacobi r)\nF1 = sp.integrate(g*r, (r, 0, sp.sqrt(${c})), (theta, 0, 2*sp.pi))`;
      const G = `(z, 0, ${c} - r**2), (r, 0, sp.sqrt(${c})), (theta, 0, 2*sp.pi)`;
      if(I===1) return ut('felt', `${pre}\n${DIV}\n# Skriv ut svaret\nprint(div)`);
      if(I===2) return ut('fluks', `${pre}\n${S1}\n# Skriv ut svaret\nprint(F1)`);
      if(I===3) return ut('kule', `${pre}\n# Volumet i sylinderkoordinater: innerst dz opp til paraboloiden, så dr, så dtheta (husk Jacobi r)\nV = sp.integrate(r, ${G})\n# Skriv ut svaret\nprint(V)`);
      return ut('fluks', `${pre}\n${DIV}\n# Gauss: integrer divergensen over legemet i sylinderkoordinater\nID = sp.integrate(div${pol}*r, ${G})\n${S1}\n# Fluksen gjennom S2 er totalen minus fluksen gjennom S1\nprint(ID - F1)`); }
    // Parametrisk flate r(u, v) = (v cos u, v sin u, v²/k)
    if((m = t.match(/\\big\(v\\cos u,\\ v\\sin u,\\ (.+?)\\big\),\\quad 0\\le u\\le (.+?),\\ (.+?)\\le v\\le (.+?)\.\$\$/)) && (f1===7 || f1===4 || f1===1)){
      const Z = X(m[1]), k = (m[1].match(/\\frac\{v\^\{2\}\}\{(\d+)\}/) || [0, 1])[1], U = X(m[2]), a = X(m[3]), b = X(m[4]), Un = X(m[2], 'np'), an = X(m[3], 'np'), bn = X(m[4], 'np');
      if(!/^v\*\*2(\/\d+)?$/.test(Z)) return null;
      const pre = `${SPI('u v', 'positive=True')}\n# Flaten som en vektor\nr = sp.Matrix([v*sp.cos(u), v*sp.sin(u), ${Z}])`, N = '# Kryssproduktet av de partiellderiverte\nN = r.diff(u).cross(r.diff(v))';
      const rolle = f1===7 ? ['ru', 'rv', 'N', 'abs', 'A', 'zbar', 'V'][I-1] : f1===4 ? ['abs', 'A', 'zbar', 'V'][I-1] : 'A';
      const dz = k==1 ? '2*v' : k==2 ? 'v' : `2*v/${k}`, absN = `v*np.sqrt((${dz})**2 + 1)`, zn = k==1 ? 'v**2' : `v**2/${k}`, zr = k==1 ? 'r**2' : `r**2/${k}`;
      const NUM = '# Importer numpy og integrasjon fra scipy\nimport numpy as np\nfrom scipy.integrate import dblquad, tplquad';
      if(rolle==='ru') return ut('flate', `${pre}\n# Deriver hver komponent med hensyn på u\nru = r.diff(u)\n# Skriv ut som en liste\nprint(list(ru))`);
      if(rolle==='rv') return ut('flate', `${pre}\n# Deriver hver komponent med hensyn på v\nrv = r.diff(v)\n# Skriv ut som en liste\nprint(list(rv))`);
      if(rolle==='N') return ut('flate', `${pre}\n${N}\n# Skriv ut forenklet, som en liste\nprint(list(sp.simplify(N)))`);
      if(rolle==='abs') return ut('flate', `${pre}\n${N}\n# Lengden av N, forenklet\nlengde = sp.simplify(N.norm())\n# Skriv ut svaret\nprint(lengde)`);
      if(rolle==='A') return ut('flate', `${pre}\n${N}\n# Arealet: integrer lengden av N over parameterområdet, innerst dv, så du\nA = sp.integrate(sp.simplify(N.norm()), (v, ${a}, ${b}), (u, 0, ${U}))\n# Skriv ut svaret\nprint(sp.simplify(A))`);
      if(rolle==='zbar') return ut('sci', `${NUM}\n# Lengden av N som funksjon, med innerste variabel (v) først\nabsN = lambda v, u: ${absN}\n# Arealet: ytre grenser (u) som tall, indre grenser (v) som funksjoner\nA = dblquad(absN, 0, ${Un}, lambda u: ${an}, lambda u: ${bn})[0]\n# Integralet av z ganger lengden av N\nIz = dblquad(lambda v, u: ${zn}*absN(v, u), 0, ${Un}, lambda u: ${an}, lambda u: ${bn})[0]\n# z-koordinaten er integralet delt på arealet\nprint(round(Iz/A, 4))`);
      return ut('sci', `${NUM}\n# Sylinderkoordinater: integranden er Jacobi r, med innerste variabel (z) først\nf = lambda z, r, theta: r\n# Grenser: theta som tall, r som funksjoner av theta, z fra 0 opp til flaten\nV = tplquad(f, 0, ${Un}, lambda theta: ${an}, lambda theta: ${bn}, lambda theta, r: 0, lambda theta, r: ${zr})\n# Skriv ut volumet (første tall i V)\nprint(round(V[0], 4))`); }
  } catch(e) {}
  return null;
}
// Hele programmet for en deloppgave, og skjelettet (kommentarlinjene)
function pyqFor(q, i){ const e = PYQ[q.id];
  if(e && e.f[i]){ const d = e.f[i], c = typeof d==='string' ? d : d.c; return {mal:e.mal, code:e.pre + '\n' + c, note:typeof d==='string' ? '' : d.note || '', exp:typeof d==='string' ? null : d.exp || null}; }
  return e ? null : pyqAuto(q, i); }
const pyqSkjelett = code => code.split('\n').filter(l=>/^\s*#/.test(l)).map(l=>l.trim());
