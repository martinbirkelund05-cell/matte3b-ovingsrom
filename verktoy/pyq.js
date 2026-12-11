// ---------- Python i oppgaven (Matte 3B, 11.12) ----------
// Kilde for «Python»-knappen i hver deloppgave. Denne blokken limes inn i index.html av verktoy/pyq_bygg.js (node verktoy/pyq_bygg.js),
// som først kjører hver kode i Python og sammenligner utskriften med fasiten i bank.js.
// Hver deloppgave får et helt program: felles start (pre) + egen del. Kommentarlinjene er skjelettet
// som vises i trinn 2, så de sier hva som skal gjøres uten å gi tallene.
// mal = malen i Python-pugging (PM) som programmet bygger på. exp = forventet utskrift når koden
// kontrollerer et oppsett i stedet for å gi feltets svar.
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
  const tri = '(y, 0, 2*x), (x, 0, 3)';
  return {
    // ---- Dobbeltintegral ----
    o2q1: {mal:'int2', pre:XY, f:{1:INT('x**2 + y**2', [['x',-4,4],['y',-2,2]]), 2:INT('1 - (x**2 + y**2)', [['x',-4,4],['y',-2,2]]), 3:INT('x**2 + y**2', [['x',-4,4],['y',0,2]]), 4:INT('1 - (x**2 + y**2)', [['x',-4,0],['y',0,2]])}},
    o2q2: {mal:'int2', pre:XY, f:{5:{c:KTR('1', [['x','2*y/7 - 2','2 - 2*y/7'],['y',0,7]], 'arealet'), exp:'14', note:'Kontroll: arealet av trekanten er ½ · 4 · 7 = 14.'}}},
    o2q3: {mal:'sci', pre:'# Importer dblquad og numpy\nfrom scipy.integrate import dblquad\nimport numpy as np', f:{
      1:'# Definer integranden med innerste variabel først\nf = lambda x, y: np.sin(x*y)\n# Integrer: ytre grenser (y) som tall, indre grenser (x) som funksjoner\nI = dblquad(f, -3, 3, lambda y: -5, lambda y: 5)\n# Skriv ut svaret (første tall i I)\nprint(round(I[0], 6))',
      2:'# Definer integranden med innerste variabel først\nf = lambda x, y: np.sin(x**3)*np.sin(y**3)\n# Integrer: ytre grenser (y) som tall, indre grenser (x) som funksjoner\nI = dblquad(f, -3, 3, lambda y: -5, lambda y: 5)\n# Skriv ut svaret (første tall i I)\nprint(round(I[0], 6))'}},
    o2q4: {mal:'int2', pre:XY, f:{1:INT('1', [['x',0,'y**2'],['y',0,2]]), 2:INT('1', [['x','y**2',4],['y',0,2]])}},
    o2q5: {mal:'int2', pre:XY, f:{5:INT('sp.sin(x**2)', [['y',0,'x'],['x',0,1]])}},
    o2q6: {mal:'int2', pre:XY, f:{4:{c:KTR('1', [['x','y**2','2 - y'],['y',-2,1]], 'arealet'), exp:'9/2', note:'Kontroll: med riktige grenser blir arealet av S lik 9/2.'}}},
    o2q11:{mal:'int2', pre:XY, f:{5:{c:KTR('3 - x - y', [['x',0,'3 - y'],['y',0,3]], 'volumet'), exp:'9/2', note:'Kontroll: volumet av tetraederet er 3³/6 = 9/2.'}}},
    o2q13:{mal:'int2', pre:XY, f:{
      1:`# Arealet av trekanten: innerst dy, så dx\nA = sp.integrate(1, ${tri})\n# x-koordinaten: integrer x over trekanten og del på arealet\nxbar = sp.integrate(x, ${tri}) / A\n${UT('xbar')}`,
      2:`# Arealet av trekanten: innerst dy, så dx\nA = sp.integrate(1, ${tri})\n# y-koordinaten: integrer y over trekanten og del på arealet\nybar = sp.integrate(y, ${tri}) / A\n${UT('ybar')}`,
      3:`# Tettheten\nrho = x*y\n# Massen: integrer tettheten over trekanten\nm = sp.integrate(rho, ${tri})\n${UT('m')}`,
      4:`# Tettheten og massen\nrho = x*y\nm = sp.integrate(rho, ${tri})\n# x-koordinaten: integrer x ganger tettheten og del på massen\nxm = sp.integrate(x*rho, ${tri}) / m\n${UT('xm')}`,
      5:`# Tettheten og massen\nrho = x*y\nm = sp.integrate(rho, ${tri})\n# y-koordinaten: integrer y ganger tettheten og del på massen\nym = sp.integrate(y*rho, ${tri}) / m\n${UT('ym')}`}},
    // ---- Polarkoordinater ----
    o2q10:{mal:'polar', pre:SP('r theta a', 'positive=True') + '\n# Skriv x og y i polarkoordinater\nx = r*sp.cos(theta)\ny = r*sp.sin(theta)', f:{
      1:INT('x**2*y*r', [['r',0,'a'],['theta','sp.pi','2*sp.pi']], {jac:1}), 2:INT('(x + a)*r', [['r',0,'a'],['theta',0,'2*sp.pi']], {jac:1})}},
    o2q12:{mal:'polar', pre:POL, f:{
      5:{c:KTR('r', [['r',0,19],['theta','sp.pi/2','sp.pi']], 'arealet'), exp:'361*pi/4', note:'Kontroll: en kvart disk med radius 19 har areal 361π/4.'},
      10:{c:KTR('64*r - r**3', [['r',0,8],['theta',0,'sp.pi/2']], 'volumet'), exp:'512*pi', note:'Kontroll: med riktig integrand og grenser blir volumet 512π.'}}},
    o2q14:{mal:'polar', pre:POL, f:{8:'# Integranden med Jacobi: (x² + y²) · r\nf = r**3\n# Første del: theta fra 0 til pi/4, r ut til den ene sirkelen\nI1 = sp.integrate(f, (r, 0, 4*sp.sin(theta)), (theta, 0, sp.pi/4))\n# Andre del: theta fra pi/4 til pi/2, r ut til den andre sirkelen\nI2 = sp.integrate(f, (r, 0, 4*sp.cos(theta)), (theta, sp.pi/4, sp.pi/2))\n# Legg sammen og skriv ut\nprint(I1 + I2)'}},
    o2q15:{mal:'polar', pre:SP('x y r theta', 'positive=True'), f:{
      4:{c:'# Integralet slik det står, i polarkoordinater\nIp = sp.integrate(r**4*sp.cos(theta), (r, 0, 5), (theta, 0, sp.pi/4))\n# Ditt kartesiske oppsett: integrand og grenser\nIk = sp.integrate((x**2 + y**2)*x, (x, y, sp.sqrt(25 - y**2)), (y, 0, 5*sp.sqrt(2)/2))\n# Differansen skal bli 0\nprint(sp.simplify(Ip - Ik))', exp:'0', note:'Kontroll: er oppsettet ditt riktig, gir de to integralene samme verdi.'},
      9:{c:'# Integralet slik det står, i kartesiske koordinater\nIk = sp.integrate(x**2 + y**2 + x, (y, -x, x), (x, 0, 5))\n# Ditt oppsett i polarkoordinater: integrand med Jacobi og grenser\nIp = sp.integrate((r**2 + r*sp.cos(theta))*r, (r, 0, 5/sp.cos(theta)), (theta, -sp.pi/4, sp.pi/4))\n# Differansen skal bli 0\nprint(sp.simplify(Ik - Ip))', exp:'0', note:'Kontroll: er oppsettet ditt riktig, gir de to integralene samme verdi.'}}},
    o2q16:{mal:'polar', pre:POL, f:{1:INT('(r*sp.sin(theta))**2*r', [['r',0,3],['theta',0,'2*sp.pi']], {jac:1}), 2:INT('r**2*r', [['r',0,3],['theta',0,'2*sp.pi']], {jac:1})}},
    // ---- Trippelintegral, sylinder og kule ----
    o3q2: {mal:'int2', pre:XYZ, f:{1:INT('x**2 + y**2 + z**2', [['x',-4,3],['y',-2,4],['z',-3,4]]), 2:INT('1 - (x**2 + y**2 + z**2)', [['x',-4,3],['y',-2,4],['z',-3,4]]), 3:INT('1', [['z',0,'x**2'],['y',0,'x**2'],['x',0,3]])}},
    o3q5: {mal:'int2', pre:XYZ, f:{6:{c:'# Halve sidekanten i høyden z\ng = 9 - sp.Rational(9, 4)*z\n# Sett inn grensene dine: innerst dy, så dx, så dz\nV = sp.integrate(1, (y, -g, g), (x, -g, g), (z, 0, 4))\n# Skriv ut volumet og sammenlign med det du vet\nprint(V)', exp:'432', note:'Kontroll: pyramiden har volum ⅓ · 18² · 4 = 432.'}}},
    o3q6: {mal:'kule', pre:SP('x y z r theta rho phi'), f:{
      1:'# Uttrykket i sylinderkoordinater\nf = sp.cos(theta) + r\n# Sett inn r uttrykt med kulekoordinater\ng = f.subs(r, rho*sp.sin(phi))\n' + UT('g'),
      2:'# Uttrykket i kulekoordinater\nf = 1/rho**2\n# Sett inn rho uttrykt med sylinderkoordinater\ng = f.subs(rho, sp.sqrt(r**2 + z**2))\n' + UT('g'),
      3:'# Uttrykket i kartesiske koordinater\nf = -z**2 + y + x\n# Sett inn x og y uttrykt med sylinderkoordinater\ng = f.subs(x, r*sp.cos(theta)).subs(y, r*sp.sin(theta))\n' + UT('g')}},
    o3q8: {mal:'kule', pre:SP('r z rho phi theta', 'positive=True'), f:{1:INT('r', [['z','-r','r'],['r',0,1],['theta',0,'2*sp.pi']]), 2:INT('rho**2*sp.sin(phi)', [['rho',0,'1/sp.sin(phi)'],['phi','sp.pi/4','3*sp.pi/4'],['theta',0,'sp.pi/4']])}},
    o3q9: {mal:'kule', pre:KULE + '\n# Legemet i kulekoordinater: innerst rho, så phi, så theta\nG = ((rho, 0, 2), (phi, 0, sp.pi/4), (theta, 0, 2*sp.pi))\n# Jacobi i kulekoordinater\nJ = rho**2*sp.sin(phi)', f:{
      1:'# Massen: integrer tettheten 1 ganger Jacobi\nm = sp.integrate(J, *G)\n' + UT('sp.simplify(m)'),
      2:'# Massen\nm = sp.integrate(J, *G)\n# x i kulekoordinater, integrert og delt på massen\nxm = sp.integrate(rho*sp.sin(phi)*sp.cos(theta)*J, *G) / m\n' + UT('xm'),
      3:'# Massen\nm = sp.integrate(J, *G)\n# y i kulekoordinater, integrert og delt på massen\nym = sp.integrate(rho*sp.sin(phi)*sp.sin(theta)*J, *G) / m\n' + UT('ym'),
      4:'# Massen\nm = sp.integrate(J, *G)\n# z i kulekoordinater, integrert og delt på massen\nzm = sp.integrate(rho*sp.cos(phi)*J, *G) / m\n# Skriv ut svaret som desimaltall\nprint(sp.N(zm))'}},
    o3q10:{mal:'kule', pre:KULE, f:{7:{c:KTR('rho**2*sp.sin(phi)', [['rho','4/sp.cos(phi)',17],['phi',0,'sp.acos(sp.Rational(4, 17))'],['theta',0,'2*sp.pi']], 'volumet'), exp:'6422*pi/3', note:'Kontroll: kulekalotten har høyde 13 og volum π · 13² · (3 · 17 − 13)/3 = 6422π/3.'}}},
    // ---- Div, curl og gradient ----
    o4q9: {mal:'felt', pre:XY, f:{
      1:FELT('3*x/sp.sqrt(x**2 + y**2)', '-3*y/sp.sqrt(x**2 + y**2)') + '\n# Divergensen: dP/dx + dQ/dy, forenklet\ndiv = sp.simplify(sp.diff(P, x) + sp.diff(Q, y))\n' + UT('div'),
      2:FELT('3*x/sp.sqrt(x**2 + y**2)', '-3*y/sp.sqrt(x**2 + y**2)') + '\n# Curl i planet: dQ/dx - dP/dy, forenklet\ncurl = sp.simplify(sp.diff(Q, x) - sp.diff(P, y))\n' + UT('curl')}},
    o4q10:{mal:'felt', pre:XYZ, f:(() => { const F = FELT('-x', 'y', 'x*y'), G = '# Potensialet og gradienten\nf = x**2 + y**2 + z**2\nP = sp.diff(f, x)\nQ = sp.diff(f, y)\nR = sp.diff(f, z)';
      const cx = 'sp.diff(R, y) - sp.diff(Q, z)', cy = 'sp.diff(P, z) - sp.diff(R, x)', cz = 'sp.diff(Q, x) - sp.diff(P, y)';
      const en = (pre, navn, c) => `${pre}\n# ${navn}-komponenten av curl\nc = ${c}\n${UT('c')}`;
      return {1:en(F, 'x', cx), 2:en(F, 'y', cy), 3:en(F, 'z', cz),
        4:`${F}\n# De tre komponentene av curl\ncx = ${cx}\ncy = ${cy}\ncz = ${cz}\n# Divergensen av curl\nd = sp.diff(cx, x) + sp.diff(cy, y) + sp.diff(cz, z)\n${UT('d')}`,
        5:`${G}\n${DIV3}\n${UT('div')}`, 6:en(G, 'x', cx), 7:en(G, 'y', cy), 8:en(G, 'z', cz)}; })()},
    o4q11:{mal:'potens', pre:XY, f:{
      1:'# Funksjonen\nf = 1/sp.sqrt(x**2 + y**2)\n# x-komponenten av gradienten, forenklet\ngx = sp.simplify(sp.diff(f, x))\n' + UT('gx'),
      2:'# Funksjonen\nf = 1/sp.sqrt(x**2 + y**2)\n# y-komponenten av gradienten, forenklet\ngy = sp.simplify(sp.diff(f, y))\n' + UT('gy')}},
    // ---- Fluks og Gauss ----
    o4q14:{mal:'fluks', pre:XY, f:{4:'# Flaten z = f(x, y)\nf = 12 - 3*x - 4*y\n' + FELT('40*y - 32*x', '24*x - 30*y', '20') + '\n# F prikket med (-df/dx, -df/dy, 1)\ng = P*(-sp.diff(f, x)) + Q*(-sp.diff(f, y)) + R\n# Integrer over trekanten T i xy-planet: innerst dy, så dx\nI = sp.integrate(g, (y, 0, 3 - sp.Rational(3, 4)*x), (x, 0, 4))\n' + UT('I')}},
    o5q5: {mal:'fluks', pre:SP('x y z r theta'), f:{
      1:'# Toppen: z = 3 og N = (0, 0, 1), så F prikket med N er z = 3\ng = 3\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, 2), (theta, 0, 2*sp.pi))\n' + UT('I'),
      2:'# Bunnen: z = 0 og N = (0, 0, -1), så F prikket med N er -z = 0\ng = 0\n# Integrer over disken i polarkoordinater (husk Jacobi r)\nI = sp.integrate(g*r, (r, 0, 2), (theta, 0, 2*sp.pi))\n' + UT('I'),
      3:'# Veggen: x og y på sylinderen med radius 2\nxs = 2*sp.cos(theta)\nys = 2*sp.sin(theta)\n# F prikket med N = (cos(theta), sin(theta), 0)\ng = (xs + 6)*sp.cos(theta) + (ys + 6)*sp.sin(theta)\n# Integrer over veggen: dS = 2 dtheta dz\nI = sp.integrate(g*2, (theta, 0, 2*sp.pi), (z, 0, 3))\n' + UT('I'),
      7:FELT('x + 6', 'y + 6', 'z') + '\n' + DIV3 + '\n# Integrer divergensen over sylinderen i sylinderkoordinater (husk Jacobi r)\nI = sp.integrate(div*r, (z, 0, 3), (r, 0, 2), (theta, 0, 2*sp.pi))\n' + UT('I')}},
    o5q8: {mal:'fluks', pre:SP('x y z r rho phi theta'), f:{
      1:FELT('8*x*z + y', '3*y*z + 6*y', '-sp.Rational(11, 2)*z**2 - 4*x') + '\n' + DIV3 + '\n# Integrer divergensen over halvkula i kulekoordinater (husk Jacobi)\nI = sp.integrate(div*rho**2*sp.sin(phi), (rho, 0, 4), (phi, 0, sp.pi/2), (theta, 0, 2*sp.pi))\n' + UT('I'),
      2:FELT('8*x*z + y', '3*y*z + 6*y', '-sp.Rational(11, 2)*z**2 - 4*x') + '\n' + DIV3 + '\n# Integralet av divergensen over halvkula\nID = sp.integrate(div*rho**2*sp.sin(phi), (rho, 0, 4), (phi, 0, sp.pi/2), (theta, 0, 2*sp.pi))\n# Fluksen ned gjennom disken R: F prikket med (0, 0, -1) i z = 0, i polarkoordinater\ng = (-R).subs(z, 0).subs(x, r*sp.cos(theta))\nIR = sp.integrate(g*r, (r, 0, 4), (theta, 0, 2*sp.pi))\n# Fluksen gjennom T er differansen\nprint(ID - IR)'}},
    o5q9: {mal:'fluks', pre:XYZ, f:{1:FELT('sp.sin(4*y**2 + 6) + x', 'y + sp.sin(5*x**2 + 5)', 'z + sp.sin(4*y**2 + 6*x**2)') + '\n' + DIV3 + '\n# Integrer divergensen over boksen\nI = sp.integrate(div, (x, 0, 4), (y, 0, 5), (z, 0, 6))\n' + UT('I')}},
  };
})();
// Hele programmet for en deloppgave, og skjelettet (kommentarlinjene)
function pyqFor(q, i){ const e = PYQ[q.base && !PYQ[q.id] ? '' : q.id]; if(!e || !e.f[i]) return null; const d = e.f[i], c = typeof d==='string' ? d : d.c;
  return {mal:e.mal, code:e.pre + '\n' + c, note:typeof d==='string' ? '' : d.note || ''}; }
const pyqSkjelett = code => code.split('\n').filter(l=>/^\s*#/.test(l)).map(l=>l.trim());
