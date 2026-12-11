// Kjører hvert program fra pyq.js (håndskrevne og de som bygges fra oppgaveteksten) i Python,
// sammenligner siste utskrift med fasiten i bank.js og bank_var.js (eller exp), og limer blokken
// inn i index.html mellom //<PYQ> og //</PYQ> bare hvis alt stemmer.
// Bruk: node verktoy/pyq_bygg.js   (krever python3 med sympy, scipy og numpy)
const fs = require('fs'), cp = require('child_process'), path = require('path'), os = require('os');
const R = path.join(__dirname, '..') + '/';
global.window = {}; eval(fs.readFileSync(R + 'bank.js', 'utf8')); eval(fs.readFileSync(R + 'bank_var.js', 'utf8'));
const src = fs.readFileSync(R + 'verktoy/pyq.js', 'utf8');
const M = new Function(src + ";return {PYQ, pyqFor};")(), PYQ = M.PYQ, pyqFor = M.pyqFor;
const alle = window.BANK.questions.concat(window.BVAR.questions), QBY = {}; alle.forEach(q => QBY[q.id] = q);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pyq-'));
const jobber = [];
for (const id in PYQ) { if (!QBY[id]) { console.log('Mangler oppgave', id); process.exit(1); }
  for (const i in PYQ[id].f) if (!QBY[id].fields.find(f => String(f.i) === String(i))) { console.log('Mangler felt', id, i); process.exit(1); } }
const valg = o => String(o).replace(/^u = /, '').replace(/−/g, '-').replace(/·/g, '*').replace(/e\^\(/g, 'exp(');
for (const q of alle) for (const f of q.fields) { const p = pyqFor(q, f.i); if (!p) continue;
  const n = jobber.length; fs.writeFileSync(`${tmp}/p${n}.py`, p.code);
  jobber.push({id: q.id, i: f.i, mal: p.mal, exp: p.exp || (f.kind === 'choice' ? valg(f.ans) : String(f.ans)), tol: f.tol || 0}); }
fs.writeFileSync(tmp + '/kjor.sh', 'python3 -I "$1" > "$1.ut" 2> "$1.feil"\n');
cp.execSync(`ls ${tmp}/p*.py | xargs -P 6 -n 1 timeout 300 sh ${tmp}/kjor.sh || true`, {stdio: 'ignore'});
jobber.forEach((j, n) => { let u = ''; try { u = fs.readFileSync(`${tmp}/p${n}.py.ut`, 'utf8'); } catch (e) {} j.ut = u.trim().split('\n').pop();
  if (!j.ut) { try { j.feil = fs.readFileSync(`${tmp}/p${n}.py.feil`, 'utf8').trim().split('\n').pop(); } catch (e) {} } });
fs.writeFileSync(tmp + '/jobber.json', JSON.stringify(jobber));
fs.writeFileSync(tmp + '/cmp.py', `
import sys, json, random, sympy as sp
from sympy.parsing.sympy_parser import parse_expr
loc = {n: sp.Symbol(n, positive=True) for n in 'x y z r t u v k l c L M a theta rho phi'.split()}; loc.update(pi=sp.pi, ln=sp.log, e=sp.E)
P = lambda s: parse_expr(s.replace('^', '**'), local_dict=loc)
def lik(a, b, tol):
    if isinstance(a, (list, tuple)) or isinstance(b, (list, tuple)):
        return isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)) and len(a) == len(b) and all(lik(x, y, tol) for x, y in zip(a, b))
    d = sp.sympify(a) - sp.sympify(b)
    if sp.simplify(d) == 0: return True
    for _ in range(3):
        v = {s: random.uniform(0.5, 1.5) for s in d.free_symbols}
        if abs(complex(d.evalf(subs=v))) > max(tol, 1e-5): return False
    return True
ut = []
for j in json.load(open(sys.argv[1])):
    try: ut.append(bool(j['ut']) and lik(P(j['ut']), P(j['exp']), j['tol']))
    except Exception as e: ut.append(False)
print(json.dumps(ut))
`);
const res = JSON.parse(cp.execSync(`python3 -I ${tmp}/cmp.py ${tmp}/jobber.json`, {encoding: 'utf8'}));
let bad = 0; const tell = {};
jobber.forEach((j, n) => { const k = j.id.replace(/q\d+$/, ''); tell[k] = (tell[k] || 0) + 1;
  if (!res[n]) { bad++; console.log('FEIL', j.id, 'felt', j.i, '| utskrift:', j.ut, '| fasit:', j.exp, j.feil || ''); } });
console.log(Object.entries(tell).map(([k, v]) => k + ':' + v).join(' '));
console.log(jobber.length + ' programmer kjørt, ' + bad + ' feil');
if (process.argv[2] === '--dump') fs.writeFileSync(process.argv[3], jobber.map(j => j.id + ' ' + j.i).join('\n'));
if (bad) { console.log('Ingenting limt inn.'); process.exit(1); }
const html = fs.readFileSync(R + 'index.html', 'utf8'), a = html.indexOf('//<PYQ>'), b = html.indexOf('//</PYQ>');
if (a < 0 || b < 0) { console.log('Fant ikke //<PYQ> og //</PYQ> i index.html'); process.exit(1); }
fs.writeFileSync(R + 'index.html', html.slice(0, a) + '//<PYQ>\n' + src.trim() + '\n' + html.slice(b));
console.log('Limt inn i index.html');
