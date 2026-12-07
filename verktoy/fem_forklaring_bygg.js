// Lager bank_fem_forklaring.js fra verktoy/fem_forklaringer_felles.js. Kjør fra repo-roten: node verktoy/fem_forklaring_bygg.js
// Hver forklaring får med starten av spørsmålsteksten som vakt. Flyttes eller endres et kort senere, brukes forklaringen ikke på feil kort.
const fs = require('fs'), path = require('path');
global.window = {};
require(path.resolve('bank_fem.js')); require(path.resolve('bank_fem_pugg.js'));
const F = require('./fem_forklaringer_felles.js'), Q = new Map(window.BANK_FEM.questions.map(q => [q.id, q]));
// Kort der spørsmålet viser til en figur som ikke røper svaret: figuren vises sammen med spørsmålet.
const FIG_FOR = ['fRep-4', 'fRep-6', 'fRand-7', 'fMesh-8'].filter(id => Q.get(id) && (Q.get(id).segs || []).some(s => s.img));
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
${JSON.stringify(FIG_FOR)}.forEach(id=>{ const q = M.get(id); if(q) q.figFor = true; });
})();
`;
fs.writeFileSync('bank_fem_forklaring.js', ut);
console.log(rader.length, 'forklaringer skrevet ·', mangler.length, 'uten kort', mangler.join(' '), '· kort uten forklaring:', uten.length, uten.join(' '));
