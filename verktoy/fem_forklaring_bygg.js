// Lager bank_fem_forklaring.js fra verktoy/fem_forklaringer_felles.js. Kjør fra repo-roten: node verktoy/fem_forklaring_bygg.js
// Hver forklaring får med starten av spørsmålsteksten som vakt. Flyttes eller endres et kort senere, brukes forklaringen ikke på feil kort.
const fs = require('fs'), path = require('path');
global.window = {};
require(path.resolve('bank_fem.js')); require(path.resolve('bank_fem_pugg.js'));
const F = require('./fem_forklaringer_felles.js'), Q = new Map(window.BANK_FEM.questions.map(q => [q.id, q]));
// Ny ordlyd på spørsmål som viste til lysbildenummer, figurnummer eller forelesning. Legges på ved innlasting, og bare hvis den gamle teksten står der.
// Kort fra før der også svaret skrives om (F = K · u i stedet for R = K · r). Samme vakt som for TEKST: bare hvis den gamle spørsmålsteksten står der.
const SVAR = {
  'fBjelke-9': 'For hvert element gir elementstivhetsmatrisen $k$ sammenhengen mellom kreftene $f$ og forskyvningene $u$ i elementets egne noder. Bidragene fra alle elementene summeres (assembleres) til den globale stivhetsmatrisen $K$. De ytre lastene $F$ er i likevekt med kreftene i elementene, og $F = K\\cdot u$ løses for de ukjente forskyvningene $u$ i nodene. Snittkrefter og spenninger regnes deretter ut fra forskyvningene. 3D Beam-manualen skriver det samme som $S = k\\cdot v$ og $R = K\\cdot r$.',
  'fRand-1': 'Uten nok fastholdelser kan modellen bevege seg som et stivt legeme. Da er stivhetsmatrisen singulær, og ligningssystemet $F = K\\cdot u$ har ingen entydig løsning. Analysen kan ikke kjøres (eller gir meningsløse forskyvninger).',
};
const TEKST = {
  'fBjelke-9': 'Forklar forskjellen på elementligningen $f = k\\cdot u$ og systemligningen $F = K\\cdot u$.',
  'fRep-2': 'Figuren viser symbolene for opplagertyper. Hvilket opplager kan overføre krefter i to retninger **og** et moment?',
  'fRep-4': 'En svingkran modelleres som en utkrager A–B med punktlast P i B. Hvilke opplagerkrefter får innspenningen i A, og hvor stort er momentet der? La armen ha lengde L.',
  'fFast-12': 'Hvilket dimensjoneringskriterium er det mest brukte for stål?',
  'fBjelke-6': 'Figuren viser bjelkemodellen av et fagverk der diagonalene møtes i nodene 8, 9 og 10. Hva fanger **ikke** bjelkemodellen i knutepunktene, og hvordan følger du det opp?',
  'fBjelke-7': 'Figuren viser bruddformer og kapasitetsformler for knutepunkt mellom RHS-profiler. Hvorfor er dette viktig når du regner med bjelkeelementer?',
  'fRand-4': 'Figuren viser samme ramme med og uten rotasjonsledd i starten av bjelke 2. Hva er forskjellen i momentet i hjørnet?',
  'fRand-7': 'En traverskran og en gangbro forenkles til fritt opplagte bjelker. Hva betyr «problemformulering» i denne sammenhengen?',
  'fMesh-2': 'En stav har strekklast der den eksakte spenningen varierer kvadratisk. Hva skjer med FE-løsningen med lineære 1D-elementer når antall elementer øker fra 1 til 4?',
  'fMesh-8': 'Figuren viser plott av «structural energy error» for samme modell med stadig finere mesh. Hva viser slike plott?',
};
// Generelle regler for resten: «(lysbilde 5)», «, lysbilde 5)» og «Lysbilde 10: …» fjernes.
const rens = t => { let n = t.replace(/\s*\((?:lysbilde|Lysbilde) \d+\)/g, '').replace(/, lysbilde \d+\)/g, ')').replace(/^Lysbilde \d+: (.)/, (m, c) => c.toUpperCase());
  if (/^Fritt opplagt bjelke med/.test(n)) n = n.replace(/^Fritt opplagt bjelke med jevnt fordelt last (\$q\$) over hele spennet (\$L\$)\./, 'En fritt opplagt bjelke har jevnt fordelt last $1 over hele spennet $2.');
  return n; };
const mine = new Set(['fArk', 'fPros', 'fBjelke2', 'fSkall', 'fPost', 'fSolid', 'fDok', 'fARamme', 'fOblig', 'fForst']);
const tekster = [...Q.values()].filter(q => !mine.has(q.oving)).map(q => [q.id, q.text, TEKST[q.id] || rens(q.text), SVAR[q.id] || null]).filter(r => r[1] !== r[2] || r[3]);
const rader = [], mangler = [];
for (const [id, tekst] of Object.entries(F)) { const q = Q.get(id); if (!q) { mangler.push(id); continue; } rader.push([id, String(q.text || '').slice(0, 50), tekst]); }
const uten = [...Q.values()].filter(q => !F[q.id] && !q.explain && !(q.fields[0].kind === 'mc')).map(q => q.id);
const ut = `// Utdypende forklaringer til kortene i bank_fem.js og bank_fem_pugg.js. Laget av verktoy/fem_forklaring_bygg.js, ikke rediger for hånd.
// Rent tillegg: kortene endres ikke i kildefilene. Forklaringen legges under fasiten når siden lastes,
// og bare når kortets tekst fortsatt begynner slik den gjorde da forklaringen ble skrevet.
(function(){
const B = window.BANK_FEM; if(!B) return;
const F = ${JSON.stringify(rader)};
const M = new Map(B.questions.map(q=>[q.id, q]));
F.forEach(([id, vakt, t])=>{ const q = M.get(id); if(!q || !String(q.text||'').startsWith(vakt)) return; const f = q.fields[0];
  if(f.kind==='mc' && f.why && f.why[f.ans]!=null) f.why[f.ans] = String(f.why[f.ans]).replace(/\\s*$/, '') + ' ' + t;   // vises både ved riktig og feil svar
  else q.explain = (q.explain ? q.explain + ' ' : '') + t; });
${JSON.stringify(tekster)}.forEach(([id, gammel, ny, svar])=>{ const q = M.get(id); if(q && q.text===gammel){ q.text = ny; if(svar){ const f = q.fields[0]; if(f.ref) f.ref = svar; else f.ans = svar; } } });   // ordlyd uten henvisning til lysbildenummer
})();
`;
fs.writeFileSync('bank_fem_forklaring.js', ut);
console.log(tekster.map(r => r[0] + ': ' + r[2]).join('\n'));
console.log(rader.length, 'forklaringer skrevet ·', mangler.length, 'uten kort', mangler.join(' '), '· kort uten forklaring:', uten.length, uten.join(' '));
