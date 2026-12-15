# Lager bank_o9.js: oppgave 9-typene fra konteksamenene 2026 (flervalg, 4 poeng).
#  A) Poisson: finn f slik at u løser u_xx + u_yy = f     (kont. februar 2026, oppgave 9)
#  B) Identiteter: div(g v) + div(curl(grad g)) = v·grad g  (kont. mai 2026, oppgave 9)
# Alle svar regnes ut og kontrolleres med sympy. Kjør: python3 verktoy/gen_o9.py
import json, sympy as sp
x, y, z = sp.symbols('x y z')
SUP = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')

def txt(e):
    """Sympy-uttrykk som ren tekst til nedtrekkslista."""
    s = sp.sstr(e, order='lex')
    import re
    s = re.sub(r'\*\*(\d+)', lambda m: m.group(1).translate(SUP), s)
    s = s.replace('exp(', 'e^(').replace('*', '·').replace('-', '−')
    return s

def tex(e): return sp.latex(e)

def grad(g): return sp.Matrix([sp.diff(g, v) for v in (x, y, z)])
def div(F): return sum(sp.diff(F[i], v) for i, v in enumerate((x, y, z)))
def curl(F): return sp.Matrix([sp.diff(F[2], y)-sp.diff(F[1], z), sp.diff(F[0], z)-sp.diff(F[2], x), sp.diff(F[1], x)-sp.diff(F[0], y)])

Q = []
def legg(nr, topic, title, kilde, nye, text, opts, ans, hints, explain, komp, refs, steg):
    assert opts.count(ans) == 1 and len(set(opts)) == len(opts), (nr, opts)
    Q.append(dict(id=f'vVNq{nr}', oving='VN', nr=nr, status='ny', maxp=4, topic=topic, title=title, kilde=kilde, nye=nye, text=text,
                  fields=[dict(i=1, kind='choice', bland=True, options=opts, ans=ans)], hints=hints, explain=explain, komp=komp, forel='', sitat=None,
                  refs=refs, steg=steg, fig=None, base=None, variant=True))

R335 = dict(key='3.3.5', title='RVP i 2D: Laplace- og Poisson-ligningen', start=148, end=149, focus=148, side=0)
R31 = dict(key='3.1', title='§3.1 PDE: løsning ved innsetting', start=0, end=0, focus=0, side=0)

# ---------- A) Poisson ----------
def par(c, u):
    """(tekst, latex) for c skrevet som k·u når k = c/u er et polynom."""
    k = sp.simplify(c/u)
    if not k.is_polynomial(x, y) or u.is_polynomial(x, y): c = sp.factor(c); return txt(c), tex(c)
    if k == 1: return txt(u), tex(u)
    k = sp.factor_terms(sp.expand(k))
    kt, kx = (f'({txt(k)})', f'\\left({tex(k)}\\right)') if k.is_Add else (txt(k), tex(k))
    if k == -1: kt, kx = '−', '-'
    return (kt + ('' if k == -1 else '·') + txt(u)), kx + ' ' + tex(u)

def poisson(nr, u, kilde, nye, feil):
    f = sp.diff(u, x, 2) + sp.diff(u, y, 2)
    cand = [f] + feil
    for i, a in enumerate(cand):
        for b in cand[i+1:]:
            assert sp.simplify(a - b) != 0, (nr, a, b)   # ingen av alternativene er like
    opts = ['f = ' + par(c, u)[0] for c in cand]
    rek = sorted(opts, key=lambda s: (len(s), s))
    ux, uy = sp.diff(u, x), sp.diff(u, y)
    uxx, uyy, ft = par(sp.diff(u, x, 2), u)[1], par(sp.diff(u, y, 2), u)[1], par(f, u)[1]
    legg(nr, 'pde', 'Poissonligningen: finn f', kilde, nye,
         f"Vi ser på Poissonligningen i 2D:\n\\[ \\frac{{\\partial^2 u}}{{\\partial x^2}} + \\frac{{\\partial^2 u}}{{\\partial y^2}} = f(x,y) \\]\nVelg inhomogeniteten $f$ slik at $u(x,y) = {tex(u)}$ løser Poissonligningen over.\n\n{{{{f1}}}}",
         rek, opts[0],
         ['Sett $u$ inn i venstresiden: regn ut $u_{xx}$ og $u_{yy}$ og legg dem sammen.',
          'Deriver to ganger med hensyn på samme variabel. Husk produktregelen når du deriverer andre gang.'],
         f"$u_x = {tex(ux)}$, $u_y = {tex(uy)}$. $u_{{xx}} = {uxx}$ og $u_{{yy}} = {uyy}$. Summen er $f = {ft}$. Kontrollert med sympy.",
         '§3.3.5 Poisson-ligningen; §3.1 løsning ved innsetting', [R335, R31],
         [dict(t='Sett inn', s=f"$u_{{xx}} = {uxx}$, $u_{{yy}} = {uyy}$.", ref='3.1'),
          dict(t='Python', s='`u = ...; sp.factor(sp.diff(u, x, 2) + sp.diff(u, y, 2))`', ref='3.1')])

E = sp.exp
u0 = E(x**2 - 3*y**2)   # eksamen: alternativene er de fem fra settet
poisson(1, u0, 'Kont. februar 2026, oppgave 9', False,
        [4*(x**2 + y**2)*u0, 4*(x**2 - y**2)*u0, u0, 4*u0])
def expvar(nr, a, b):
    u = E(a*x**2 + b*y**2)
    poisson(nr, u, 'Samme type som kont. februar 2026 oppgave 9', True,
            [(4*a**2*x**2 + 4*b**2*y**2)*u, (2*a + 2*b)*u, (4*a**2*x**2 + 4*b**2*y**2 + 1)*u if a + b == 0 else (4*a*x**2 + 4*b*y**2 + 2*a + 2*b)*u, u])
expvar(2, 1, -2); expvar(3, 2, -1); expvar(4, -1, 3)
def trigvar(nr, u, feil): poisson(nr, u, 'Samme type som kont. februar 2026 oppgave 9', True, feil)
u5 = sp.sin(2*x)*E(3*y); trigvar(5, u5, [13*u5, -5*u5, 6*sp.cos(2*x)*E(3*y), u5])
u6 = sp.cos(3*x)*sp.sin(y); trigvar(6, u6, [10*u6, -8*u6, -3*sp.sin(3*x)*sp.cos(y), u6])
u7 = x**3*y**2; trigvar(7, u7, [6*x*y**2, 2*x**3, 6*x**2*y, 12*x*y])

# ---------- B) Identiteter ----------
def ident(nr, v, g, kilde, nye):
    v = sp.Matrix(v); F = grad(g)
    verdi = sp.expand(div(g*v) + div(curl(F)))
    assert sp.simplify(div(curl(F))) == 0 and sp.simplify(verdi - v.dot(grad(g))) == 0
    feil = [sp.Integer(0), g, v[0]*x + v[1]*y + v[2]*z if nye else v[2]*z + v[1]*y + v[0]*x, sp.Integer(1)]
    for a in feil: assert sp.simplify(a - verdi) != 0, (nr, a)
    opts = [txt(verdi)] + [txt(a) for a in feil] + ['Det er ikke definert']
    rek = sorted(opts, key=lambda s: (len(s), s))
    vt = ' '.join((('+ ' if c > 0 and k else '- ' if c < 0 and k else '-' if c < 0 else '') + ('' if abs(c) == 1 else str(abs(c))) + '\\mathbf ' + 'ijk'[k]) for k, c in enumerate(v) if c != 0)
    legg(nr, 'felt', 'Divergens, curl og identitetene', kilde, nye,
         f"La\n\\[ \\mathbf v = {vt} \\]\nog\n\\[ \\mathbf F(x,y,z) = \\nabla({tex(g)}). \\]\nHva er verdien til\n\\[ \\nabla\\cdot\\big(({tex(g)})\\,\\mathbf v\\big) + \\nabla\\cdot\\big(\\nabla\\times\\mathbf F\\big)\\,? \\]\nMed andre ord $\\operatorname{{div}}(({tex(g)})\\mathbf v) + \\operatorname{{div}}(\\operatorname{{curl}}\\mathbf F)$.\n\n{{{{f1}}}}",
         rek, opts[0],
         ['Bruk identitetene fra formelarket: hva er divergensen til en curl?',
          'Produktregel for divergens: $\\nabla\\cdot(f\\mathbf v) = f\\,\\nabla\\cdot\\mathbf v + \\mathbf v\\cdot\\nabla f$. Hva er $\\nabla\\cdot\\mathbf v$ når $\\mathbf v$ er konstant?'],
         f"$\\nabla\\cdot(\\nabla\\times\\mathbf F) = 0$ alltid, og $\\nabla\\cdot\\mathbf v = 0$ fordi $\\mathbf v$ er konstant. Da står $\\mathbf v\\cdot\\nabla({tex(g)}) = {tex(verdi)}$ igjen. Kontrollert med sympy.",
         '§2.2 Divergens; §2.3 Curl; formelarket (identiteter)', [dict(key='2.2', title='§2.2 Divergens', start=0, end=0, focus=0, side=0)],
         [dict(t='Identitetene', s='$\\nabla\\cdot(\\nabla\\times\\mathbf F) = 0$ og $\\nabla\\cdot(f\\mathbf v) = f\\,\\nabla\\cdot\\mathbf v + \\mathbf v\\cdot\\nabla f$.', ref='2.2'),
          dict(t='Sett inn', s=f"$\\mathbf v$ er konstant, så svaret er $\\mathbf v\\cdot\\nabla({tex(g)}) = {tex(verdi)}$.", ref='2.2')])

ident(8, (1, 42, -3), x*y*z, 'Kont. mai 2026, oppgave 9', False)
nyk = 'Samme type som kont. mai 2026 oppgave 9'
ident(9, (2, -1, 5), x*y*z, nyk, True)
ident(10, (3, 1, -2), x**2*y, nyk, True)
ident(11, (1, -4, 2), x*z**2, nyk, True)
ident(12, (-2, 3, 1), x*y + y*z, nyk, True)
ident(13, (4, 1, -1), x**2 + y*z, nyk, True)

sett = dict(navn='Flervalg oppgave 9: Poisson og identiteter', kort='VN', fag='matte',
            info='Samme oppgavetyper som oppgave 9 på konteksamenene 2026 · finn f i Poissonligningen · divergens og curl med identitetene · 4 poeng på eksamen')
ut = ('// Laget av verktoy/gen_o9.py. Ikke rediger for hånd. Alle svar er kontrollert med sympy.\n(function(){ const B = window.BVAR = window.BVAR || {sets:{}, questions:[]};\n'
      f'  B.sets.VN = {json.dumps(sett, ensure_ascii=False)};\n  B.questions.push(...{json.dumps(Q, ensure_ascii=False)});\n}})();\n')
open(__file__.replace('verktoy/gen_o9.py', 'bank_o9.js'), 'w', encoding='utf-8').write(ut)
for q in Q: print(q['id'], '|', q['fields'][0]['ans'], '|', len(q['fields'][0]['options']))
