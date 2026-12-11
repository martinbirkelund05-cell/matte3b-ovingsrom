// Kjører hvert program i pyq.js i Python, sammenligner siste utskrift med fasiten i bank.js
// (eller exp), og limer blokken inn i index.html mellom //<PYQ> og //</PYQ> bare hvis alt stemmer.
// Bruk: node verktoy/pyq_bygg.js   (krever python3 med sympy, scipy og numpy)
const fs = require('fs'), cp = require('child_process'), path = require('path'), os = require('os');
const R = path.join(__dirname, '..') + '/';
global.window = {}; eval(fs.readFileSync(R + 'bank.js', 'utf8'));
const src = fs.readFileSync(R + 'verktoy/pyq.js', 'utf8');
const PYQ = eval(src + ';PYQ');
const QBY = {}; window.BANK.questions.forEach(q => QBY[q.id] = q);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pyq-'));
fs.writeFileSync(tmp + '/cmp.py', `
import sys, random, sympy as sp
from sympy.parsing.sympy_parser import parse_expr
loc = {n: sp.Symbol(n, positive=True) for n in 'x y z r theta rho phi a'.split()}; loc['pi'] = sp.pi
P = lambda s: parse_expr(s.replace('^', '**'), local_dict=loc)
a, b = P(sys.argv[1]), P(sys.argv[2])
ok = sp.simplify(a - b) == 0
if not ok:
    v = {s: random.uniform(0.5, 1.5) for s in (a - b).free_symbols}
    ok = abs(complex((a - b).evalf(subs=v))) < 1e-5
print('OK' if ok else 'FEIL')
`);
let n = 0, bad = 0;
for (const id in PYQ) { const e = PYQ[id], q = QBY[id];
  if (!q) { console.log('Mangler oppgave', id); bad++; continue; }
  for (const i in e.f) { const d = e.f[i], c = typeof d === 'string' ? d : d.c;
    const fld = q.fields.find(f => String(f.i) === String(i));
    if (!fld) { console.log('Mangler felt', id, i); bad++; continue; }
    fs.writeFileSync(tmp + '/p.py', e.pre + '\n' + c);
    const r = cp.spawnSync('python3', ['-I', tmp + '/p.py'], {encoding: 'utf8', timeout: 180000});
    const out = (r.stdout || '').trim().split('\n').pop(), exp = typeof d === 'string' ? String(fld.ans) : d.exp;
    const res = (cp.spawnSync('python3', ['-I', tmp + '/cmp.py', out, exp], {encoding: 'utf8'}).stdout || '').trim(); n++;
    if (res !== 'OK') { bad++; console.log('FEIL', id, 'felt', i, '| utskrift:', out, '| fasit:', exp, (r.stderr || '').trim().split('\n').pop()); }
  } }
console.log(n + ' programmer kjørt, ' + bad + ' feil');
if (bad) { console.log('Ingenting limt inn.'); process.exit(1); }
const html = fs.readFileSync(R + 'index.html', 'utf8'), a = html.indexOf('//<PYQ>'), b = html.indexOf('//</PYQ>');
if (a < 0 || b < 0) { console.log('Fant ikke //<PYQ> og //</PYQ> i index.html'); process.exit(1); }
fs.writeFileSync(R + 'index.html', html.slice(0, a) + '//<PYQ>\n' + src.trim() + '\n' + html.slice(b));
console.log('Limt inn i index.html');
