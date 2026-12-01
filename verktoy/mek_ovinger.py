#!/usr/bin/env python3
"""Leser oppgavearkene til mekanikkøvingene (mek/ovpdf/ovNN.pdf) og lager én side per oppgave:
oppgavetekst som tekst, figurene som utsnitt av arket, deloppgavene som egne felt, og svarantydningen fra arket.
Skriver /tmp/ov/ov.json (mellomresultat) og mek/ovfig/*.png. mek_ov.js lages av verktoy/mek_ov_bygg.py.
Kjør fra repo-roten: python3 verktoy/mek_ovinger.py
"""
import pymupdf as fitz, re, json, os, sys, collections
from PIL import Image
UT = {}
TEKSTIFIG = {'07-1'}     # oppgaveteksten står i en ramme ved siden av figuren: skrives som tekst og hvites ut i figuren
BILDE = {'10-1','10-4','11-1','12-1','12-2','13-4','14-2'}
SYM = {0x61:'α',0x62:'β',0x67:'γ',0x64:'δ',0x65:'ε',0x66:'φ',0x6a:'φ',0x6c:'λ',0x6d:'μ',0x6e:'ν',0x70:'π',0x71:'θ',0x72:'ρ',0x73:'σ',0x74:'τ',0x77:'ω',0x44:'Δ',0x53:'Σ',0x57:'Ω',
       0xb0:'°',0xb7:'•',0xb4:'×',0xbb:'≈',0xba:'≡',0xaf:'↓',0xad:'↑',0xac:'←',0xae:'→',0xa2:'′',0xa3:'≤',0xb3:'≥',0xb1:'±',0xb9:'≠',0xd7:'⋅',0xde:'⇒',0xe5:'∑',0xa5:'∞',0xb6:'∂'}
def symbol(t, font):
    if 'Wingdings' in font: return t.replace('\uf081', '①').replace('\uf082', '②').replace('☺', '')
    if 'Symbol' not in font and 'MT-Extra' not in font: return t
    ut = ''
    for ch in t:
        o = ord(ch)
        if 0xf000 <= o <= 0xf0ff: ut += SYM.get(o-0xf000, '\ufffd')
        elif ch.isalpha() and o < 128: ut += SYM.get(o, ch)
        else: ut += ch
    return ut
def formel(l):   # satt formel (Cambria Math / formeleditor) kan ikke leses som tekst – vises som utsnitt
    return any('Cambria' in s['font'] or 'MT-Extra' in s['font'] or any(0xf0e0 <= ord(c) <= 0xf0ff or 0x0b00 <= ord(c) <= 0x0d7f or 0x1200 <= ord(c) <= 0x137f for c in s['text']) for s in l['spans'])
def spantekst(l, body):
    ut = ''; yc = (l['bbox'][1]+l['bbox'][3])/2
    for s in l['spans']:
        t = symbol(s['text'], s['font'])
        if not t: continue
        if s['size'] < 0.82*body and t.strip():
            sc = (s['bbox'][1]+s['bbox'][3])/2; k = t.strip().replace(',', '{,}')
            ut += ('$^{' if sc < yc-0.5 else '$_{') + ('\\text{'+k+'}' if re.search(r'[A-Za-zæøå]{2,}', k) else k) + '}$' + (' ' if t.endswith(' ') else '')
        else: ut += t
    return ut
def les(nr, fil):
    d = fitz.open(fil); linjer = []; rekt = []
    stor = collections.Counter()
    for p in d:
        for b in p.get_text('dict')['blocks']:
            if b['type']==0:
                for l in b['lines']:
                    for s in l['spans']:
                        if s['text'].strip() and 'Times' in s['font']: stor[round(s['size'],1)] += len(s['text'])
    body = stor.most_common(1)[0][0]
    for pn, p in enumerate(d):
        for b in p.get_text('dict')['blocks']:
            if b['type']==1: rekt.append((pn, fitz.Rect(b['bbox']), 'img')); continue
            for l in b['lines']:
                t = ''.join(s['text'] for s in l['spans'])
                if not t.strip() or l['bbox'][1] < 60: continue
                fonter = {s['font'] for s in l['spans'] if s['text'].strip()}; st = max(s['size'] for s in l['spans'] if s['text'].strip() or True)
                hoved = [s for s in l['spans'] if s['text'].strip()]
                erbody = not formel(l) and any('Times' in f for f in fonter) and all(('Times' in f or 'Symbol' in f or 'Arial' in f or 'Wingdings' in f or 'Gothic' in f) for f in fonter) and abs(max(s['size'] for s in hoved) - body) < 0.7 and l['dir'][0] > 0.99
                linjer.append({'p': pn, 'b': list(l['bbox']), 't': t, 'tt': spantekst(l, body), 'body': erbody, 'fet': any('Bold' in s['font'] for s in hoved)})
        for g in p.get_drawings():
            r = g['rect']
            if r.y1 < 60 or (r.width < 1 and r.height < 1): continue
            if g.get('color') is None and (g.get('fill') is None or min(g['fill']) > 0.97): continue      # usynlige/hvite flater (tekstbokser)
            rekt.append((pn, fitz.Rect(r), 'tegn'))
    linjer.sort(key=lambda l: (l['p'], (l['b'][1]+l['b'][3])/2))
    rad = 0; forr = None                                    # biter på samme tekstlinje får samme radnummer og sorteres fra venstre
    for l in linjer:
        yc = (l['b'][1]+l['b'][3])/2
        if forr is None or l['p'] != forr[0] or yc - forr[1] > 4.5: rad += 1; forr = (l['p'], yc)
        l['rad'] = rad
    linjer.sort(key=lambda l: (l['rad'], l['b'][0]))
    start = [(i, int(m.group(1)), l['t']) for i, l in enumerate(linjer) for m in [re.match(r'^\s*OPPGAVE\s+(\d+)', l['t'])] if m and l['fet']]
    for k, (i, onr, head) in enumerate(start):
        slutt = start[k+1][0] if k+1 < len(start) else len(linjer); L = linjer[i+1:slutt]; hl = linjer[i]
        p0, y0 = hl['p'], hl['b'][1]; p1, y1 = (linjer[slutt]['p'], linjer[slutt]['b'][1]) if slutt < len(linjer) else (len(d)-1, 800)
        inne = lambda pn, r: (pn, r.y0) >= (p0, y0-2) and (pn, r.y1) <= (p1, y1+2)
        # svarantydning: linjen «Svarantydning» og det som henger sammen med den nedover (også satte formler og piler)
        sv = next((l for l in L if l['body'] and re.match(r'^\s*Svarantydning', l['t'])), None); band = None; svar = []
        if sv:
            y0b = sv['b'][1]-5; y1b = sv['b'][3]+3
            for l in L:                                      # alt av brødtekst etter «Svarantydning» på samme side, fram til et hint
                if l['p'] != sv['p'] or l['rad'] < sv['rad'] or not l['body'] or l['b'][0] < sv['b'][0]-2: continue
                if re.match(r'^\s*(HINT|Hint)', l['t']) or (svar and l['b'][1] - y1b > 34): break
                svar.append(l); y1b = max(y1b, l['b'][3])
            sx = max(l['b'][2] for l in svar) + 45
            svar += [l for l in L if not l['body'] and l['p']==sv['p'] and y0b <= l['b'][1] and l['b'][3] <= y1b+6 and sv['b'][0]-2 <= l['b'][0] <= sx]
            band = (sv['p'], y0b, y1b+4, sx, sv['b'][0])
        iband = lambda pn, r: band is not None and pn==band[0] and r.y0 >= band[1]-8 and r.y1 <= band[2]+8 and band[4]-6 <= r.x0 <= band[3]
        def understrek(pn, r): return r.height < 3 and any(l['p']==pn and l['b'][1]-3 <= r.y0 <= l['b'][3]+4 and r.x0 >= l['b'][0]-4 and r.x1 <= l['b'][2]+4 for l in linjer if l['body'] or l['fet'])
        sid = {id(l) for l in svar}
        R = [(pn, r) for pn, r, _ in rekt if inne(pn, r) and not understrek(pn, r) and not iband(pn, r)] + [(l['p'], fitz.Rect(l['b'])) for l in L if not l['body'] and id(l) not in sid]
        kl = []
        for pn, r in sorted(R, key=lambda x: (x[0], x[1].y0)):
            for c in kl:
                if c[0]==pn and r.y0 <= c[1].y1+45 and r.x0 <= c[1].x1+90 and r.x1 >= c[1].x0-90: c[1] |= r; break
            else: kl.append([pn, fitz.Rect(r)])
        endret = True
        while endret:
            endret = False
            for a in range(len(kl)):
                for b in range(a+1, len(kl)):
                    A, B = kl[a], kl[b]
                    if A[0]==B[0] and A[1].y0 <= B[1].y1+30 and B[1].y0 <= A[1].y1+30 and A[1].x0 <= B[1].x1+60 and B[1].x0 <= A[1].x1+60: A[1] |= B[1]; kl.pop(b); endret = True; break
                if endret: break
        figs = [c for c in kl if c[1].width > 55 and c[1].height > 40]
        ifig = lambda l: f'{nr}-{onr}' not in TEKSTIFIG and any(c[0]==l['p'] and c[1].contains(fitz.Rect(l['b'])) and (l['b'][2]-l['b'][0]) < 150 for c in figs)
        tekst = [l for l in L if l['body'] and id(l) not in sid and not ifig(l)]
        # 4) avsnitt
        from PIL import ImageDraw
        def klipp(pn, r, navn, hvitt, sone=None, tette=None):
            r = fitz.Rect(r) + (-7, -7, 7, 7); r &= d[pn].rect
            if pn==p0 and r.y0 < hl['b'][3]+1 < r.y1: r.y0 = hl['b'][3]+3                         # ikke ta med overskriften
            pm = d[pn].get_pixmap(clip=r, dpi=180); im = Image.frombytes('RGB', (pm.width, pm.height), pm.samples); dr = ImageDraw.Draw(im); kk = 180/72
            for l in (tette or []):                                # brødtekst som stikker inn i utsnittet
                if l['p']==pn and l['b'][2]-l['b'][0] > 60 and fitz.Rect(l['b']).intersects(r): bb = l['b']; dr.rectangle([(bb[0]-r.x0-2)*kk, (bb[1]-r.y0-1)*kk, (bb[2]-r.x0+2)*kk, (bb[3]-r.y0+1)*kk], fill='white')
            for l in hvitt:
                if l['p']==pn and fitz.Rect(l['b']).intersects(r): bb = l['b']; dr.rectangle([(bb[0]-r.x0-4)*kk, (bb[1]-r.y0-2)*kk, (bb[2]-r.x0+40)*kk, (bb[3]-r.y0+2)*kk], fill='white')
            if sone is not None:                                   # hele svarantydningen hvites ut, og tom bunn skjæres bort
                dr.rectangle([(sone.x0-r.x0)*kk, (sone.y0-r.y0)*kk, (sone.x1-r.x0)*kk, (sone.y1-r.y0)*kk], fill='white')
            if sone is not None or navn.find('_ark') > 0:
                from PIL import ImageChops
                bb = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).getbbox()
                if bb: im = im.crop((0, 0, im.width, min(im.height, bb[3]+14)))
            fn = f'mek/ovfig/{navn}.png'; im.save(fn, optimize=True); return {'src': fn, 'w': im.width, 'h': im.height, 'side': pn+1, 'r': [round(x) for x in r]}
        avs = []; cur = None; prev = None
        for l in tekst:
            t = l['tt'].strip(); samme = prev is not None and l['rad']==prev['rad']
            ny = not samme and (prev is None or l['p'] != prev['p'] or l['b'][1] - prev['b'][3] > 5.5 or re.match(r'^([a-j]\)|•|Hint|HINT|Oppgitt|Husk|Informasjon)', t))
            if ny or cur is None: cur = {'p': l['p'], 'y': l['b'][1], 'x': l['b'][0], 'l': [t]}; avs.append(cur)
            elif cur['l'][-1].endswith('-') and t[:1].islower(): cur['l'][-1] = (cur['l'][-1] if re.search(r'(^|[\s(,])[A-ZÆØÅ]-$', cur['l'][-1]) else cur['l'][-1][:-1]) + t
            else: cur['l'].append(t)
            prev = l
        for a in avs: a['txt'] = re.sub(r'\s+', ' ', ' '.join(a['l'])).strip()
        avs = [a for a in avs if a['txt']]
        svt = re.sub(r'\s+', ' ', ' '.join(l['tt'] for l in svar if l['body'])).replace('Svarantydning:', '').strip()
        avs = [a for a in avs if len(a['txt']) > 3]
        blokker = [{'t': 'p', 'p': a['p'], 'y': a['y'], 'txt': a['txt']} for a in avs]
        bokst = [m.group(1) for a in avs for m in [re.match(r'^([a-j])\)', a['txt'])] if m]
        if f'{nr}-{onr}' in BILDE:                       # hele oppgaven som utsnitt av arket (uten svarantydningen)
            blokker = []
            for pn in range(p0, p1+1):
                ya = hl['b'][3]+4 if pn==p0 else 62; yb = (y1-6 if pn==p1 else 800)
                sone = None
                if band and band[0]==pn:
                    over = max([l['b'][3] for l in L if l['p']==pn and l['body'] and id(l) not in sid and l['b'][3] <= band[1]+8 and l['b'][0] < band[3]] or [band[1]-13])
                    sone = fitz.Rect(band[4]-6, max(band[1]-13, over+1), band[3]+14, band[2]+6)
                if not any(l['p']==pn and ya-2 <= l['b'][1] <= yb for l in L): continue
                blokker.append(dict(klipp(pn, fitz.Rect(64, ya, 548, yb), f'ov{nr}_{onr}_ark{pn+1}', [], sone), t='fig', p=pn, y=ya, ark=1))
            figs = []
        for j, c in enumerate(sorted(figs, key=lambda c: (c[0], c[1].y0))):
            blokker.append(dict(klipp(c[0], c[1], f'ov{nr}_{onr}_{j+1}', svar, None, tekst), t='fig', p=c[0], y=c[1].y0 - 6))
        blokker.sort(key=lambda b: (b['p'], b['y']))
        # 5) svarantydningen som bilde (formler og piler blir da riktige), én per side
        svfig = [klipp(band[0], fitz.Rect(band[4], band[1]+3, band[3]+10, band[2]), f'ov{nr}_{onr}_svar', [])] if band else []
        UT[f'{nr}-{onr}'] = {'ov': nr, 'onr': onr, 'head': re.sub(r'\s+', ' ', head).strip(), 'side': p0+1, 'blokker': blokker, 'svar': svt, 'svfig': svfig, 'bokst': bokst, 'merke': (re.search(r'\((.*)\)\s*$', re.sub(r'\s+', ' ', head)) or [None, ''])[1]}
    return len(d)
FILER = {'01':'ov01','02':'ov02','03':'ov03','04':'ov04','05':'ov05','06':'ov06','07':'ov07','09':'ov09','10':'ov10','11':'ov11','12':'ov12','13':'ov13','14':'ov14'}
for nr, f in FILER.items(): les(nr, f'mek/ovpdf/{f}.pdf')
TITLER = {
 '01-1':('m-statikk','Dekomponering og resultant av tre krefter'), '01-2':('m-statikk','Resultant og komponenter på skråplan'), '01-3':('m-statikk','Kabelkrefter i knutepunkt'), '01-4':('m-statikk','Bilde i snor: fritt-legeme-diagram'), '01-5':('m-statikk','Aksialkraft og skjærkraft i skråsøyle'),
 '02-1':('m-statikk','Momentlikevekt for vektstang'), '02-2':('m-statikk','Opplagerreaksjoner for bjelke'), '02-3':('m-statikk','Bjelke med utkraget arm og skrått glidelager'), '02-4':('m-statikk','Lastebil: kraft i hydraulisk sylinder'), '02-5':('m-statikk','Støvsuger som tipper'),
 '03-1':('m-statikk','Sammensatt bjelke med ledd'), '03-2':('m-statikk','Ramme med ledd og jevnt fordelt last'), '03-3':('m-statikk','Innspent søyle og kraftpar'), '03-4':('m-statikk','Kraftresultant og angrepslinje'),
 '04-1':('m-fordelt','Vanntrykk på damluke'), '04-2':('m-fordelt','Betongramme med vindlast og egenlast'), '04-3':('m-fordelt','Søyle med ikke-lineær vindlast'), '04-4':('m-fordelt','Barriere: gli eller velte (friksjon)'), '04-5':('m-statikk','Treleddbue'),
 '05-1':('m-fagverk','Fagverk med knutepunktsmetoden'), '05-2':('m-fagverk','Fagverk med snittmetoden og forlengelse av stav'), '05-3':('m-fagverk','Fagverk ABCDEGH: alle stavkrefter'), '05-4':('m-fordelt','Friksjon: stang på blokk'), '05-5':('m-fordelt','Taufriksjon over trommel'),
 '06-1':('m-ramme','N-, V- og M-diagram for tre enkle systemer'), '06-2':('m-fagverk','Fagverk i gavlvegg'), '06-3':('m-fagverk','Kranfagverk med snittmetoden'), '06-4':('m-fordelt','Taufriksjon over trommel'), '06-5':('m-fordelt','Barriere som velter (friksjon)'),
 '07-1':('m-ramme','Ramme: lagerreaksjoner og N-, V- og M-diagram'), '07-2':('m-ramme','Finn to feil i N-, V- og M-diagram'), '07-3':('m-ramme','Ramme ABCD med ledd: diagram og hjørnelikevekt'),
 '09-1':('m-tverrsnitt','Arealsenter for trapes'), '09-3':('m-fasthet','Forspente staver og temperaturtøyning'), '09-4':('m-fasthet','Stiv bjelke i to vaiere'), '09-5':('m-ramme','Ramme fra eksamen juni 2013'),
 '10-1':('m-boy','Sammensatt tverrsnitt: arealsenter, I og bøyespenning'), '10-2':('m-boy','Ramme i landbruksbygg: dimensjonering'), '10-3':('m-boy','PVC-rør rundt trommel: krumning og flytespenning'), '10-4':('m-boy','Jernbanesville: finn feil i løsningen'),
 '11-1':('m-deform','Utbøyningsfunksjon for utkragerbjelke'), '11-2':('m-deform','Flaggstang: spenning og utbøyning'), '11-3':('m-boy','Stavsprang: bøyespenning fra krumning'), '11-4':('m-boy','Ramme i landbruksbygg: dimensjonering'), '11-5':('m-boy','Bjelke hengt opp i strekkstag'),
 '12-1':('m-deform','Bjelke med endemomenter: elastisk linje'), '12-2':('m-deform','Ramme: momentdiagram, rotasjon og forskyvning'), '12-3':('m-deform','Kontroller uttrykkene på forsiden av oppgavesamlingen'), '12-4':('m-deform','Brukonstruksjon: stavkrefter, diagram og nedbøyning'),
 '13-1':('m-deform','Bjelke med utstikk: superposisjon og formelark'), '13-2':('m-deform','Bjelkerist og fjærstivhet'), '13-3':('m-deform','Stålbjelke: reaksjoner, moment, spenning og nedbøyning'), '13-4':('m-deform','Statisk ubestemt bjelke med differensialligningen'),
 '14-1':('m-skjaer','Skjærspenning i aksling'), '14-2':('m-skjaer','Neoprenlager: skjærmodul'), '14-3':('m-skjaer','Torsjon av rør'), '14-4':('m-skjaer','Sammensatt aksling: vridning og skjærspenning'), '14-5':('m-skjaer','Vinkelbjelke: bøyning og torsjon'), '14-6':('m-boy','Aluminiumsprofil: arealmoment og bøyemomenter fra tøyninger'),
}
# Løsningsforslagene (håndskrevne): sider per oppgave. Alle oppgaver starter øverst på en side.
LFS = {'01':{1:[1],2:[2],3:[3,4],4:[5],5:[6]}, '02':{1:[1],2:[2],3:[3],4:[4],5:[5]}, '03':{1:[1],2:[2,3],3:[4],4:[5]}, '04':{1:[1],2:[2],3:[3],4:[4],5:[5]},
       '05':{1:[1,2,3],2:[4,5],3:[6,7,8],4:[9],5:[10]}, '06':{1:[2,3]}, '07':{1:[1,2,3],2:[4],3:[5,6,7]}, '09':{1:[1],3:[2],4:[3],5:[4,5,6,7]},
       '10':{1:[1,2],2:[3,4],3:[5,6],4:[7,8,9,10]}, '11':{1:[1],2:[2],3:[3],4:[4,5],5:[6,7,8]}, '13':{1:[1,2],2:[3,4,5],3:[6,7,8],4:[9,10]}, '14':{1:[1],2:[2],3:[3,4],4:[5],5:[6,7,8],6:[9,10]}}
# Samme oppgave gitt i en annen øving: løsningen ligger der
LFX = {'06-4':('05',[10],'Samme oppgave som øving 5, oppgave 5.'), '06-5':('04',[4],'Samme oppgave som øving 4, oppgave 4.')}
NOTE = {'11-2':'Oppgavearket oppgir ca. 328 MPa, mens løsningsforslaget regner seg fram til 326 N/mm². Forskjellen er avrunding i kildene.', '06-1':'Løsningsforslaget er fra en annen utgave av øvingen, der denne oppgaven heter «Oppgave 2 (A)» og «(B)». Det dekker system (A) og (B). For system (C) finnes bare kontrollsvaret fra oppgavearket.',
        '06-2':'Det ligger ikke løsningsforslag til denne oppgaven i emnet. Bruk kontrollsvaret fra oppgavearket.', '06-3':'Det ligger ikke løsningsforslag til denne oppgaven i emnet. Bruk kontrollsvaret fra oppgavearket.'}
lfcache = {}
def lfside(nr, side):
    if (nr, side) not in lfcache:
        d = fitz.open(f'mek/pdf/LF_ov{nr}.pdf'); pm = d[side-1].get_pixmap(dpi=118); im = Image.frombytes('RGB', (pm.width, pm.height), pm.samples)
        if im.width > 1000: im = im.resize((1000, round(im.height*1000/im.width)))
        fn = f'mek/lfd/ov{nr}_s{side:02d}.jpg'; im.convert('L').save(fn, quality=60, optimize=True); lfcache[(nr, side)] = {'src': fn, 'side': side, 'w': im.width, 'h': im.height}
    return lfcache[(nr, side)]
SETT = {}; QS = []; TEKST = {}; LF = {}
for k, v in UT.items():
    nr, onr = v['ov'], v['onr']; n = int(nr); sid = f'mOv{nr}'; qid = f'{sid}-{onr}'; topic, tittel = TITLER[k]
    SETT.setdefault(sid, {'navn': f'Øving {n}', 'kort': f'Ø{n}', 'info': 'Oppgaveark fra emnet med løsningsforslag', 'fag': 'mek', 'pdf': f'mek/ovpdf/ov{nr}.pdf', 'doc': f'Øving {nr}.pdf', 'ovark': 1})
    lfnr, sider, ekstra = (nr, LFS.get(nr, {}).get(onr), None) if k not in LFX else LFX[k]
    lf = None
    if sider:
        LF[qid] = [lfside(lfnr, s_) for s_ in sider]
        lf = {'doc': f'LF Øving {lfnr}.pdf', 'pdf': f'mek/pdf/LF_ov{lfnr}.pdf', 'pages': sider, 'imgs': [], 'oppg': f'Oppgave {onr}' if not ekstra else ekstra}
    note = NOTE.get(k) or (None if lf else 'Det ligger ikke løsningsforslag til denne øvingen i emnet. Bruk kontrollsvaret fra oppgavearket der det finnes.')
    bok = v['bokst'] or ['']
    QS.append({'id': qid, 'fag': 'mek', 'oving': sid, 'nr': str(onr), 'maxp': len(bok), 'topic': topic, 'title': tittel, 'text': '', 'segs': [], 'intro': None, 'ovark': 1, 'merke': v['merke'],
               'fields': [{'i': i+1, 'kind': 'self', 'ans': '', 'del': b} for i, b in enumerate(bok)], 'hints': [], 'explain': '', 'komp': '', 'forel': '', 'sitat': None, 'refs': [], 'steg': [], 'fig': None, 'base': None, 'note': note,
               'src': {'doc': f'Øving {nr}.pdf', 'pdf': f'mek/ovpdf/ov{nr}.pdf', 'page': v['side'], 'oppg': str(onr)}, 'lf': lf})
    TEKST[qid] = {'blokker': [({'t': 'p', 'txt': b['txt']} if b['t']=='p' else {'t': 'fig', 'src': b['src'], 'w': b['w'], 'h': b['h'], **({'ark': 1} if b.get('ark') else {})}) for b in v['blokker']],
                  'svfig': [{'src': f['src'], 'w': f['w'], 'h': f['h']} for f in v['svfig']], 'svar': v['svar']}
open('mek_ov.js', 'w', encoding='utf-8').write('// Laget av verktoy/mek_ovinger.py fra oppgavearkene og løsningsforslagene i emnet. Ikke rediger for hånd.\nwindow.MEK_OV = ' + json.dumps({'sets': SETT, 'questions': QS, 'tekst': TEKST, 'lf': LF}, ensure_ascii=False) + ';\n')
print('sett', len(SETT), 'spørsmål', len(QS), 'felt', sum(len(q['fields']) for q in QS), 'med LF', len(LF), 'LF-sider', len(lfcache))
os.makedirs('/tmp/ov', exist_ok=True); json.dump(UT, open('/tmp/ov/ov.json', 'w'), ensure_ascii=False, indent=1)
print(len(UT), 'oppgaver')
for k, v in UT.items():
    print(f"\n[{k}] {v['head']} | s.{v['side']} | svarbilde {[(f['w'], f['h']) for f in v['svfig']]}\n   SVAR: {v['svar'][:160]}")
    for b in v['blokker']: print('   · ' + (b['txt'][:230] if b['t']=='p' else f"[FIGUR {os.path.basename(b['src'])} {b['w']}x{b['h']} s.{b['side']}]"))
