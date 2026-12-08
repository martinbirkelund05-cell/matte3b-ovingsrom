#!/usr/bin/env python3
"""Legger forelesningene som bare lå som SharePoint-lenker i Canvas inn i bank_fem.js:
Beregningsprosedyre, Bjelkeelementer del 2 og oppsummering, Skallelementer, Postprosessering,
Solidelementer, Dokumentasjon og kvalitetskontroll, semesteroppgaven (A-ramme) og øvingene.
Spørsmålene er egenlagde og merket med kilde (forelesning og lysbilde). Lysarkene ligger ikke i repoet;
kildelenken går til faglærers SharePoint (krever NTNU-innlogging).
Kjør fra repo-roten: python3 verktoy/fem_tillegg.py  (kan kjøres flere ganger; tilleggene byttes ut, ikke doblet).
Rører bare bank_fem.js, og bare ved å legge til: de opprinnelige spørsmålene, settene, temaene og listene står urørt."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fem_forklaringer import FORKL
from fem_sammenheng import KORT as SAMMENHENG

FIL = 'bank_fem.js'
SP = 'https://studntnu-my.sharepoint.com/'
P = SP + ':p:/g/personal/larsenyg_ntnu_no/'
W = SP + ':w:/g/personal/larsenyg_ntnu_no/'
KILDER = {
    'pros':  ('Beregningsprosedyre', P + 'IQC4YNkakmETRqT2yEtYc8FwAelgEB2SBVstMVASj4NYJqk?e=QMGHH3'),
    'bj2':   ('Bjelkeelementer del 2', P + 'IQDFxoUStxJvRK5isvb5mIOiARt3B8k9XhJkqxVZYOsy_gk?e=jSwaOc'),
    'bjopp': ('Oppsummering bjelkeelementer', P + 'IQCKhGmL_3IIQqXsFPcoFqYiAeAqFaCvcJCyfnII1fC6q54?e=pKagqV'),
    'skall': ('Skallelementer', P + 'IQAWDS_e4EW6RKNYeErHgBu7AU1uKJH71Y3yiT4Lnyr8Pvs?e=qUXiVG'),
    'post':  ('Resultatevaluering – postprosessering', P + 'IQB1iOVHQ_ipSYsZ9fw6QU9eAX48jlYc9KNsrbMHt9v1VVA?e=rAjih1'),
    'solid': ('Oppsummering solidelementer', P + 'IQDZBITux0rYRKgFPN27r5B8Af9w25r789Wo8xBhwipA-fw?e=tjAA9E'),
    'dok':   ('Dokumentasjon og kvalitetskontroll', P + 'IQBSEiZ_sIuCSqB1zmucJTsEARYwoilv9kvst3gD90bZ8lY?e=JL9cL4'),
    'sem':   ('Semesteroppgave: styrkeverifikasjon av A-ramme', W + 'IQBTzzdy4T0uTKcFa_xlMww6AQWxYP7dzjiJDeg8lvlmcgQ?e=4jUDAe'),
    'oblig': ('Oblig skallelementer (oppgavetekst)', W + 'IQDHO83e8kKaQY74l-ffSJZLAUrOWD95HtChR0jNZ706SHg?e=amCl2Z'),
    'tegn':  ('A-ramme fabrikasjonstegninger', 'fem/pdf/A-FRAME_fabrikasjon.pdf'),
    'aram':  ('A-ramme (tegning)', 'fem/pdf/A-FRAME.pdf'),
    'munt':  ('Faglærers gjennomgang av muntlig eksamen (notater fra timen)', P + 'IQC4YNkakmETRqT2yEtYc8FwAelgEB2SBVstMVASj4NYJqk?e=QMGHH3'),
    'lab':   ('Canvas: Oblig Lab t-stub', '#fag-fem'),
}

# Temaene er de som bank_fem_pugg.js bruker (og gir vekt). De defineres her bare hvis de mangler,
# slik at bank_fem.js også virker alene. Ingen nye temaer legges til, så vektene summerer fortsatt til 1.
TOPICS = {
    'f-grunn': 'Elementmetodens grunnlag',
    'f-skall': 'Skallelementer',
    'f-solid': 'Solidelementer',
    'f-post': 'Resultatevaluering og singulariteter',
}
SETS = {
    'fArk':    ('Spørsmålsarket: slik spør faglærer på muntlig', 'Ark', 'Stikkordene fra faglærers gjennomgang, som spørsmål med korte svar'),
    'fPros':   ('Beregningsprosedyre og muntlig eksamen', 'Pros', 'Forelesningen Beregningsprosedyre og faglærers gjennomgang av muntlig'),
    'fBjelke2': ('Bjelkeelementer del 2 og oppsummering', 'Bj2', 'Bjelketeori, stivhetsmatrise, laster, randbetingelser og postprosessering'),
    'fSkall':  ('Skallelementer', 'Skall', 'Forelesningen Skallelementer · lysbilde 2–11'),
    'fPost':   ('Postprosessering og resultatevaluering', 'Post', 'Gausspunkter, averaged og unaveraged, linearisering'),
    'fSolid':  ('Solidelementer og kontakter', 'Solid', 'Oppsummering solidelementer · lysbilde 2–11'),
    'fDok':    ('Dokumentasjon og kvalitetskontroll', 'Dok', 'Strukturdesignrapport og kvalitetskontroll'),
    'fARamme': ('Semesteroppgaven: styrkeverifikasjon av A-ramme', 'A-ram', 'Oppgaveteksten og tegningene. På muntlig spørres det om ramma, ikke om egen rapport'),
    'fForst':  ('Forståelse og sammenheng: hvorfor, hva brukes det til, og hva henger sammen', 'Forst', 'Spørsmål som kobler flere temaer, med svar slik det kan sies høyt og en utdyping under'),
    'fOblig':  ('Øvingene: kort bjelke, plate med hull og T-stub', 'Øv', 'Hva gjorde vi, hva var spørsmålene, og hva var vi ute etter'),
}
SET_TOPIC = {'fArk': 'f-grunn', 'fPros': 'f-grunn', 'fBjelke2': 'f-bjelke', 'fSkall': 'f-skall', 'fPost': 'f-post', 'fSolid': 'f-solid',
             'fDok': 'f-prosj', 'fARamme': 'f-prosj', 'fOblig': 'f-prosj', 'fForst': 'f-grunn'}

Q = []
def _q(sett, tittel, tekst, felt, typ, kilde, label, hints=None, explain=''):
    nr = sum(1 for q in Q if q['oving'] == sett) + 1
    doc, pdf = KILDER[kilde]
    for i, f in enumerate(felt): f['i'] = i + 1
    Q.append({'id': f'{sett}-{nr}', 'fag': 'fem', 'oving': sett, 'nr': nr, 'status': 'riktig', 'maxp': 1, 'topic': SET_TOPIC[sett],
              'title': tittel, 'text': tekst, 'segs': [], 'fields': felt, 'hints': hints or [], 'explain': explain, 'komp': '', 'forel': '',
              'sitat': None, 'refs': [], 'steg': [], 'fig': None, 'base': None, 'src': {'doc': doc, 'pdf': pdf, 'label': label},
              'egen': True, 'type': typ, 'minutter': {'card': 1.5, 'mc': 1, 'expr': 1.2}.get(felt[0]['kind'], 1.5)})
def kort(s, t, x, svar, k, l): _q(s, t, x, [{'kind': 'card', 'ans': svar}], 'Flashcard', k, l)
def tekst(s, t, x, ref, k, l, hints=None): _q(s, t, x, [{'kind': 'text', 'ans': '', 'ref': ref}], 'Kort forklaring', k, l, hints)
def valg(s, t, x, opts, ans, why, k, l):
    # riktig alternativ står først i kilden under; her flyttes det til en fast, variert plass
    n = sum(1 for q in Q if q['fields'][0]['kind'] == 'mc'); r = [1, 3, 0, 2, 2, 0, 3, 1][n % 8]
    rekke = list(range(len(opts))); rekke.insert(r, rekke.pop(ans))
    _q(s, t, x, [{'kind': 'mc', 'opts': [opts[i] for i in rekke], 'ans': r, 'why': [why[i] for i in rekke]}], 'Flervalg', k, l)
def regn(s, t, x, felt, forklaring, k, l, hints=None):
    _q(s, t, x, [{'kind': 'expr', 'ans': a, 'tol': tol, 'unit': u, 'label': lab} for lab, a, tol, u in felt], 'Kort beregning', k, l, hints, forklaring)

# ---------------- Spørsmålsarket: stikkordene fra gjennomgangen av muntlig ----------------
# Muntlig er spørsmål og svar, ikke caser og regning. Ett kort per stikkord, med svaret slik det bør sies høyt.
S = 'fArk'
ARK = [
 ('Hva skal jeg løse?', 'Hva er det første du avklarer når du får en konstruksjon og en last?', 'Hva som skal løses: spenning, deformasjon, reaksjonskrefter eller kapasitet. Formålet bestemmer hvor enkel modellen kan være.'),
 ('Penn og papir', 'Hva gjør du før du åpner noe program?', 'Bruker penn og papir og lager en skisse: konstruksjonen forenklet, laster med retning, opplegg og hovedmål.'),
 ('Hvilken retning går kreftene?', 'Hvordan finner du hvilken retning kreftene går?', 'Start i lasten og følg den del for del til oppleggene. Spør for hver del om den tar strekk, trykk, skjær eller bøyning.'),
 ('Hvordan vil det deformeres?', 'Hvorfor tegner du forventet deformasjon før du regner?', 'Den viser hvor det blir strekk og trykk, avslører feil i grensebetingelsene, og gir noe å sammenligne deformasjonsplottet med.'),
 ('Kan det forenkles?', 'Hvordan kan en modell forenkles?', 'Symmetri, fjerne detaljer som ikke påvirker det du leter etter, og enklere elementtype: bjelke i stedet for skall, skall i stedet for solid.'),
 ('Symmetri', 'Når kan du bruke symmetri, og hva setter du på symmetriplanet?', 'Når geometri, material, last og grensebetingelser er symmetriske. På planet låses forskyvningen normalt på planet og rotasjonen om akser i planet.'),
 ('Overføring av laster', 'Hvordan overføres last mellom deler i en modell?', 'Gjennom felles noder, kontakter, bolter eller sveis. Følg kraftgangen fra last til opplegg og sjekk at hvert ledd faktisk er modellert.'),
 ('Lastpåføring', 'Hvordan vil lastpåføringen påvirke resultatet?', 'Last i én node gir en lokal singularitet. Fordelt over flate eller kant gir realistiske lokale spenninger. Langt unna lasten betyr bare resultanten noe.'),
 ('Grensebetingelser', 'Hvordan vil grensebetingelsene påvirke resultatet?', 'For mange fastholdelser gir for stiv modell. For få gir stivlegemebevegelse, og løseren feiler. En fast innspenning er stivere enn virkeligheten.'),
 ('Kontakter: bindes eller ikke?', 'Hva betyr det å binde en kontakt, og hva er alternativet?', 'Bonded er limt sammen: kan verken separeres eller gli. Frictionless kan separeres og gli uten friksjon. Bindes en flate som egentlig åpner seg, blir modellen for stiv.'),
 ('Valg av elementtype', 'Hvordan velger du elementtype?', 'Etter geometrien: lang og slank gir bjelke, tynn plate gir skall, kompakt del med eksakt geometri gir solid. Og etter hva du skal finne: globale krefter eller lokal spenning.'),
 ('Matematisk modell', 'Hva består den matematiske modellen av?', 'Geometri, material, laster og grensebetingelser.'),
 ('Kan det løses for hånd?', 'Kan dette løses for hånd, og hvorfor spør vi?', 'Bjelker og enkle systemer: ja. Poenget er å ha et tall å kontrollere analysen mot, også når hele modellen krever FEM.'),
 ('Bjelkegeometri', 'Hva kjennetegner en bjelkemodell?', 'Linjer med to noder per element og 6 frihetsgrader per node. Tverrsnitt og material er egenskaper. Gir snittkrefter, forskyvninger og reaksjoner, men ikke lokale spenninger.'),
 ('Tynne plater', 'Hva kjennetegner en skallmodell?', 'Flater der én dimensjon er mye mindre enn de to andre, med tykkelse som egenskap og 6 frihetsgrader per node. God på bøyning og membran, svak på skjær gjennom tykkelsen.'),
 ('Solide deler', 'Hva kjennetegner en solidmodell?', 'Volum med eksakt geometri og 3 frihetsgrader per node. Brukes for mekaniske deler og kontakter. Mange elementer, og krever flere elementer over tykkelsen i bøyning.'),
 ('Egenskaper', 'Hvilke egenskaper må du gi hver elementtype?', 'Bjelke: tverrsnitt og material. Skall: tykkelse og material. Solid: bare material, fordi geometrien inneholder resten. Material er E-modul, Poissons ratio og tetthet.'),
 ('Frihetsgrader', 'Hvor mange frihetsgrader har nodene i bjelke, skall og solid?', 'Bjelke 6, skall 6 og solid 3. De seks er tre translasjoner og tre rotasjoner.'),
 ('Solid har bare 3 frihetsgrader', 'Hva er konsekvensen av at solidnoder bare har tre frihetsgrader?', 'Ingen rotasjon i noden. Kobling mot bjelke eller skall overfører ikke moment uten overlapp, og bøyning krever minst 4–5 elementer over tykkelsen.'),
 ('Grovt mesh', 'Hva skjer med et for grovt mesh?', 'Modellen blir for stiv, spenningstopper glattes ut, og averaged og unaveraged viser ulike tall. Sjekk konvergens på forskyvning først.'),
 ('Gausspunkt', 'Hva er et Gausspunkt?', 'Et integrasjonspunkt inne i elementet, der spenningen beregnes. 4 for lineære og 9 for andre ordens elementer. Verdiene ekstrapoleres til nodene.'),
 ('Diskretisering', 'Hva er diskretisering?', 'Å dele modellen i elementer koblet i noder. Oppløsningen tilpasses det du vil analysere, med gradvis forfining der spenningsgradientene er store.'),
 ('Stivhetsmatrisen', 'Forklar ligningen stivhetsmatrise ganger nodevektor er lik kraftvektor.', '[F] = [K] × [r]. K kommer fra geometri, tverrsnitt og material. F er de kjente kreftene. r er forskyvningene i nodene, som løses. Tøyning og spenning regnes etterpå.'),
 ('Singularitet', 'Hva er en singularitet, og hva gjør du med den?', 'Spenningen divergerer ved forfining i stedet for å konvergere, typisk i skarpe hjørner og ved punktlaster. Den er begrenset til én node eller ett element, og kan lineariseres.'),
 ('Postprosessering', 'Hva ser du etter i postprosesseringen?', 'Deformasjonsformen først. Så om spenningen og deformasjonen er innenfor akseptkriteriene. Sammenlign averaged og unaveraged for å vurdere meshet.'),
 ('Averaged og unaveraged', 'Hva er forskjellen på averaged og unaveraged?', 'Averaged midler naboelementenes verdier i noden og gir glatte plott. Unaveraged viser én verdi per element og gir hakkete plott. Stor forskjell betyr grovt mesh.'),
 ('Validering', 'Hvilke tre måter har du å validere en analyse på?', 'Fysiske forsøk, sammenlignbare tilfeller og manuell kontroll.'),
 ('Fysiske forsøk', 'Gi et eksempel på validering med fysisk forsøk fra kurset.', 'Strekktesten av T-stubben i lab, opp til 100 kN, sammenlignet med solidanalysen.'),
 ('Sammenlignbare tilfeller', 'Gi et eksempel på et sammenlignbart tilfelle fra kurset.', 'Formelen fra Roark for plate med hull, og nedbøyningsformelen for den korte bjelken.'),
 ('Manuell kontroll', 'Hvilke manuelle kontroller gjør du?', 'Reaksjonskreftene er i likevekt med påført last, bøyemoment- og skjærkraftdiagram tegnet for hånd, og nedbøyning regnet med bjelkeformel.'),
 ('Reaksjonskrefter i likevekt', 'Hvordan kontrollerer du reaksjonskreftene?', 'Summen av reaksjonene skal være lik summen av påført last i hver retning. I Ansys hentes de med probe på opplageret.'),
 ('Moment- og skjærkraftdiagram', 'Beskriv diagrammene for en fritt opplagt bjelke med punktlast P midt på.', 'Skjærkraften er P/2 med et sprang lik P under lasten. Momentet er en trekant med topp PL/4 under lasten.'),
 ('Regne nedbøyning', 'Hvilke nedbøyningsformler bør du kunne?', 'Utkrager med punktlast i enden: PL³/(3EI). Fritt opplagt med punktlast midt på: PL³/(48EI). Fritt opplagt med jevnt fordelt last: 5qL⁴/(384EI).'),
 ('Hvorfor verifikasjon?', 'Hvorfor legges det ekstra vekt på verifikasjon?', 'Programmer og KI gir alltid et svar, også når modellen er feil. Ingeniøren må selv kunne vise at svaret er riktig.'),
 ('Øvingene', 'Hva gikk vi gjennom i øvingene?', 'Bjelke: kort utkrager i 3D-Beam mot nedbøyningsformelen. Skall: plate med hull og T-stub av platestriper, med konvergensstudie. Solid: T-stub med bolter, kontakter og strekktest i lab.'),
 ('Hva var vi ute etter i øvingene?', 'Hva var faglærer ute etter med øvingene?', 'Bjelke: hvilken bjelketeori programmet bruker. Skall: konvergens, symmetri og kontroll mot Roark, og at skjøten ikke er riktig beskrevet. Solid: kontakter og validering mot forsøk.'),
 ('Semesteroppgaven', 'Hva gikk semesteroppgaven om A-ramma ut på?', 'Styrkeverifikasjon av A-ramma i to posisjoner, med dynamisk faktor 1,3 og materialfaktor 1,05, alle tre elementtypene, og maksimal sylinderkraft.'),
 ('A-ramma: kraftgang', 'Hvordan går kreftene i A-ramma?', 'Lasten henger midt på toppbjelken, som bøyes og fører den ut til beina. Beina tar trykk ned til fotboltene. Når ramma tiltes, får lasten arm om fotbolten, og sylindrene holder momentet.'),
 ('A-ramma: elementtyper', 'Hvilke elementtyper passer til hvilke deler av A-ramma?', 'Bjelke for hele ramma med sylinder. Skall for kasseprofilene. Solid for ører, løfteblokk og bolter.'),
 ('A-ramma: forenkling', 'Kan A-ramma forenkles?', 'Symmetri om midtplanet mellom beina når lasten henger sentrisk. Sylinderen som dummy med omtrent riktig stivhet. Systemet deles i delkomponenter.'),
]
for tittel, sp, svar in ARK: kort(S, tittel, sp, svar, 'munt', 'notater')

# ---------------- Beregningsprosedyre og muntlig eksamen ----------------
S = 'fPros'
kort(S, 'De fem stegene i beregningsprosedyren', 'Hvilke fem steg har beregningsprosedyren?',
     'Problemformulering, matematisk modell, diskretisering, postprosessering og verifikasjon.', 'pros', 'lysbilde 2')
tekst(S, 'Problemformulering: de første spørsmålene', 'Du får en konstruksjon og en last. Hvilke spørsmål stiller du i problemformuleringen, før du åpner noe program?',
      'Hva er det jeg skal løse? Bruk penn og papir, og lag skisse.\nKan det forenkles? Kan det forenkles ved symmetri?\nHva er formålet?\nHvordan vil lastpåføring, grensebetingelser og valg av elementtype påvirke resultatet?', 'pros', 'lysbilde 3–7')
tekst(S, 'Landgangen: kan det forenkles?', 'En landgang i aluminium med rekkverk skal kontrolleres. Hvordan forenkler du den før du regner?',
      'Finn det som bærer: de langsgående bjelkene. Statisk system: fritt opplagt bjelke med jevnt fordelt last. Rekkverk, rist og hjul tas ikke med i første omgang. Regn for hånd først, og bruk FEM bare hvis det trengs.', 'pros', 'lysbilde 4')
valg(S, 'Symmetrisnittet på en bjelke', 'En bjelke på to opplegg har to like punktlaster og modelleres som halv bjelke. Hvilke betingelser settes i symmetrisnittet?',
     ['Horisontal forskyvning låst, vertikal forskyvning fri, rotasjon låst', 'Alle frihetsgrader låst', 'Vertikal forskyvning låst, horisontal forskyvning og rotasjon fri', 'Ingen betingelser, snittet er en fri ende'], 0,
     ['Riktig: punktene i snittet kan ikke gå gjennom symmetriplanet og tverrsnittet kan ikke rotere, men bjelken må få bøye seg ned.',
      'Da blir snittet en innspenning. Bjelken kan ikke bøye seg ned på midten, og modellen blir altfor stiv.',
      'Det er et rullelager. Midten av bjelken har ikke noe opplegg, og rotasjonen der er null på grunn av symmetrien.',
      'En fri ende gir en utkrager fra opplegget, som er et helt annet system enn den hele bjelken.'], 'pros', 'lysbilde 6')
kort(S, 'Den matematiske modellen', 'Hvilke fire ting bestemmer den matematiske modellen?', 'Geometri, material, laster og grensebetingelser.', 'pros', 'lysbilde 8')
tekst(S, 'Kan det løses for hånd?', 'Kan oppgaven løses for hånd? Geometrien kan deles i tre typer. Hvilke, og hva kan du regne for hånd i hver av dem?',
      'Fagverk og bjelkegeometri: ja, med likevekt, snittkrefter og bjelkeformler.\nTynne plater: enkle tilfeller med tabeller, ellers overslag som bjelkestripe.\nSolide deler (3D): nominell spenning og spenningskonsentrasjonsfaktorer. Detaljene krever FEM.\nPoenget er å ha et tall å kontrollere analysen mot.', 'pros', 'lysbilde 9–10')
tekst(S, 'Diskretisering: hva ser du etter?', 'Hva må du tenke på når modellen skal diskretiseres?',
      'Konvergens på deformasjon: da er stivheten riktig representert.\nTilpass elementstørrelsen i områdene som er interessante, med gradvis forfining.\nElementform.\nSingulariteter: spenningen divergerer ved elementforfining, og kan (mulig) lineariseres.', 'pros', 'lysbilde 11')
kort(S, 'Postprosessering: to spørsmål', 'Hvilke to spørsmål stiller du til resultatene i postprosesseringen?',
     'Er spenningen innenfor akseptkriteriet? Er deformasjonen innenfor akseptkriteriet?', 'pros', 'lysbilde 12')
tekst(S, 'Linearisering', 'Figuren viser spenningen i plateoverflaten inn mot en kilsveis. Hva er linearisering, og hvordan gjøres den her?',
      'Spenningen på overflaten leses i punkter et stykke fra sveisetåen, på figuren en halv og halvannen platetykkelse unna. Den lineære trenden forlenges inn til sveisetåen, og det gir hot spot-spenningen. Selve toppen (kjervspenningen) holdes utenfor. Slik håndteres en singularitet eller skarp topp som ikke konvergerer.', 'pros', 'lysbilde 12')
kort(S, 'Validering og verifikasjon: tre spørsmål', 'Hvilke tre spørsmål står under validering og verifikasjon?',
     'Fysiske forsøk? Sammenlignbare tilfeller? Manuell kontroll?', 'pros', 'lysbilde 13')
tekst(S, 'Slik blir muntlig eksamen', 'Hva sa faglærer om hvordan muntlig eksamen foregår?',
      '20 minutter, og teller 40 %.\nBare spørsmål, mange og med høy frekvens. Du svarer med penn, papir og skisser.\nSpørsmål om øvingene: hva gikk vi gjennom, hva var spørsmålene, og hva var vi ute etter?\nSpørsmål om A-ramma, men ikke om din egen rapport.\nEkstra vekt på verifikasjon.', 'munt', 'notater')
tekst(S, 'Hvorfor ekstra vekt på verifikasjon?', 'Faglærer la ekstra vekt på verifikasjon, og begrunnet det med KI. Forklar sammenhengen, og hvilke manuelle kontroller han nevnte.',
      'Programvare og KI gir alltid et svar, også når modellen er feil. Du må selv kunne vise at svaret er riktig.\nKontrollene han nevnte: reaksjonskreftene er i likevekt, bøyemoment- og skjærkraftdiagram, og å regne nedbøyning.', 'munt', 'notater')
tekst(S, 'Rekkefølgen i et svar', 'Du får en skisse av en konstruksjon på eksamen. I hvilken rekkefølge går du gjennom den?',
      'Hva skal jeg løse? Lag skisse. Hvilken retning går kreftene? Hvordan vil den deformeres?\nKan det forenkles, for eksempel ved symmetri?\nOverføring av laster, kontakter og valg av elementtype.\nMatematisk modell: geometri, material, last og grensebetingelser. Kan det løses for hånd?\nEgenskaper og frihetsgrader, mesh og diskretisering.\nPostprosessering, og til slutt validering og manuell kontroll.', 'munt', 'notater')
kort(S, 'Hva er formålet?', 'Hvorfor er «Hva er formålet?» et eget spørsmål i problemformuleringen?',
     'Formålet styrer modellvalget: global deformasjon og snittkrefter klarer en enkel bjelkemodell, mens lokal spenning i en detalj krever skall eller solid med fint mesh akkurat der.', 'pros', 'lysbilde 7')

# ---------------- Bjelkeelementer del 2 og oppsummering ----------------
S = 'fBjelke2'
kort(S, 'Matematisk formulering', 'Skriv opp den matematiske formuleringen av elementmetoden, og si hva hvert ledd er.',
     '[F] = [K] × [r]: kraftmatrise = stivhetsmatrise × responsmatrise. Responsen (forskyvningene i nodene) er det ukjente.', 'bj2', 'lysbilde 3')
tekst(S, 'Hva skjer «behind the scenes»?', 'Hva er det programmet egentlig gjør, og hvilke inngangsverdier trenger det?',
      'Det løser et ligningssett. Inngangsverdiene er eksterne krefter (og momenter), randbetingelser, tverrsnittsegenskaper og materialegenskaper.', 'bj2', 'lysbilde 2')
valg(S, 'Euler-Bernoulli og Timoshenko', 'Hva skiller Timoshenko-bjelken fra Euler-Bernoulli-bjelken?',
     ['Tverrsnittet må ikke stå vinkelrett på bjelkeaksen, fordi skjærtøyning er med', 'Plane tverrsnitt forblir ikke plane', 'Den gjelder bare for lange, slanke bjelker', 'Den har ikke med bøyning'], 0,
     ['Riktig: begge antar at plane tverrsnitt forblir plane, men Timoshenko lar tverrsnittet rotere i forhold til aksen. Differansen skyldes skjærtøyningen.',
      'Begge teoriene antar at plane tverrsnitt forblir plane.',
      'Omvendt: det er for korte og høye bjelker Timoshenko gir noe annet enn Euler-Bernoulli.',
      'Bøyningen er med i begge. Timoshenko legger til skjærdeformasjon.'], 'bj2', 'lysbilde 4')
tekst(S, 'Stivhetsmatrisen for et bjelkeelement', 'Beskriv stivhetsmatrisen for et bjelkeelement etter de to bjelketeoriene.',
      'En 4 × 4-matrise: forskyvning og rotasjon i hver av de to nodene. Euler-Bernoulli: $EI/L^3$ ganget med ledd som $12$, $6L$, $4L^2$ og $2L^2$. Timoshenko har samme form, men med skjærparameteren $\\Phi = 12EI/(GA_sL^2)$. Når $\\Phi$ går mot null, altså en lang og slank bjelke, blir de to like.', 'bj2', 'lysbilde 5')
regn(S, 'Skjærparameteren for en kort bjelke', 'Bjelken fra øvingen har rektangulært tverrsnitt med $h = 1000$ mm, $b = 100$ mm og lengde $L = 1000$ mm. Regn ut $\\Phi = 12EI/(GA_sL^2)$ med $G = E/2{,}6$ og skjærareal $A_s = A/1{,}2$.',
     [('Φ', '3.12', 0.1, '')], 'Egen utregning: $I/A = h^2/12$, så $\\Phi = 12\\cdot2{,}6\\cdot1{,}2\\cdot(h^2/12)/L^2 = 3{,}12\\,(h/L)^2 = 3{,}12$. En slank bjelke med $L = 10h$ har $\\Phi \\approx 0{,}03$.', 'bj2', 'lysbilde 5–6',
     ['Sett inn $I = bh^3/12$ og $A = bh$, så forsvinner $b$ og $E$.'])
regn(S, 'Kort utkrager: hvor mye mer enn formelen?', 'For en utkrager med punktlast i enden er nedbøyningen etter Timoshenko $\\delta = \\frac{PL^3}{3EI}(1 + \\Phi/4)$. Hvor mange ganger større enn Euler-Bernoulli-formelen blir den for bjelken med $h = L$ ($\\Phi = 3{,}12$)?',
     [('Forhold', '1.78', 0.03, '')], 'Egen utregning: $1 + 3{,}12/4 = 1{,}78$. Skjærbidraget er altså 78 % av bøyebidraget. Gir 3D-Beam omtrent dette, regner programmet med skjærdeformasjon.', 'bj2', 'lysbilde 6')
tekst(S, 'Postprosessering i bjelkemodellen', 'Hva skjer i postprosesseringen av en bjelkeanalyse?',
      'Den skjer etter at analysen er gjennomført. Forskyvningsvektorene relateres til tøyning og videre til spenning. Forskyvningen er i nodene, tøyning og spenning er i elementet, og mellom nodene interpoleres det med formfunksjonen.', 'bj2', 'lysbilde 7')
kort(S, 'Formfunksjon', 'Hva er en formfunksjon, og hvordan ser den ut for første ordens elementer?',
     'Den beskriver variasjonen mellom nodene. For første ordens elementer er den en lineær funksjon.', 'bj2', 'lysbilde 8')
kort(S, 'Elementdefinisjon for bjelke', 'Hva inngår i elementdefinisjonen for et bjelkeelement?',
     'Tverrsnitt og material: E-modul, Poissons ratio, tetthet, og flytgrense til vurderingen.', 'bjopp', 'lysbilde 3')
kort(S, 'Lasttyper i en bjelkemodell', 'Hvilke laster kan settes på en bjelkemodell?',
     'Punktlast i node, moment i node, linjelast langs element, og temperatur (1-D).', 'bjopp', 'lysbilde 4')
valg(S, 'Randbetingelser i en bjelkenode', 'Hvilke tilstander kan hver av de seks frihetsgradene i en bjelkenode ha?',
     ['Fri, fast eller fjær', 'Bare fri eller fast', 'Bonded eller frictionless', 'Symmetrisk eller antisymmetrisk'], 0,
     ['Riktig: hver frihetsgrad er fri, fast, eller holdt av en fjær med en gitt stivhet.',
      'Fjær er også mulig, og brukes når opplegget gir litt etter.',
      'Det er kontakttyper mellom flater i skall- og solidmodeller, ikke randbetingelser i en node.',
      'Symmetri settes ved å velge hvilke frihetsgrader som er faste i snittet, men det er ikke en egen tilstand.'], 'bjopp', 'lysbilde 5')
tekst(S, 'To NB om bjelkeelementer', 'Hvilke to forbehold må du huske når du bruker bjelkeelementer?',
      'Tverrsnittet gjelder over hele elementet. Modellen tar ikke høyde for varierende geometri, utkapp eller hull.\nLaster og randbetingelser påføres hele tverrsnittet i systemlinjen. Eksentrisiteter og lokale effekter fanges ikke opp.', 'bjopp', 'lysbilde 8–9')
kort(S, 'Resultater i noder og elementer', 'Hva får du ut i nodene, og hva får du ut i elementene?',
     'Noder: forskyvninger og rotasjoner, og reaksjonskrefter og momenter. Elementer: variasjonen mellom nodene (formfunksjon) og spenningskomponentene, som kan variere både langs elementet og i tverrsnittet.', 'bjopp', 'lysbilde 6–7')

# ---------------- Skallelementer ----------------
S = 'fSkall'
kort(S, 'Bruksområde for skall', 'Når brukes skallelementer?',
     'Romlige konstruksjoner der én dimensjon er mye mindre enn de to andre: platepaneler, trykktanker og rør. God på bøyning og membran, med lite antall elementer i forhold til solidelementer.', 'skall', 'lysbilde 2')
valg(S, 'Hva er skallelementet svakt på?', 'Hva er skallelementet svakt på?',
     ['Skjærspenninger langs flatenormalen', 'Bøyning', 'Membranspenninger', 'Store platefelt'], 0,
     ['Riktig: spenning gjennom tykkelsen, langs flatenormalen, er det skallet ikke beskriver godt.',
      'Skall er godt på bøyning, og det er en av grunnene til å velge det.',
      'Skall er godt på membran, altså krefter i planet.',
      'Store, tynne platefelt er nettopp bruksområdet.'], 'skall', 'lysbilde 2')
kort(S, 'Elementdefinisjon for skall', 'Hva inngår i elementdefinisjonen for et skallelement?',
     'Flategeometri, tykkelse og material (E-modul, Poissons ratio, tetthet og flytgrense). Elementene er lineære (første ordens) eller kvadratiske (andre ordens).', 'skall', 'lysbilde 3')
kort(S, 'Frihetsgrader i skall', 'Hvor mange frihetsgrader har en skallnode, og hva kan skall kombineres med?',
     '6 frihetsgrader i hver node. Forskyvningen beregnes i nodene. Skall kan kombineres med bjelkeelementer.', 'skall', 'lysbilde 4')
tekst(S, 'Diskretisering av skallmodeller', 'Hva må du passe på når en skallmodell skal diskretiseres?',
      'Oppløsningen må tilpasses hva en ønsker å analysere.\nKonvergens på forskyvning betyr at stivheten av konstruksjonen er godt representert. Det er ikke vilkårlig hvilken komponent man velger.\nYtterligere forfining i områder med store spenningsgradienter.\nSingularitet: mulig å linearisere.', 'skall', 'lysbilde 5')
valg(S, 'Elementkvalitet', 'Hvilke krav stilles til elementkvalitet?',
     ['Indre vinkler mellom 45 og 135 grader og aspektforhold under 3', 'Indre vinkler på nøyaktig 90 grader og aspektforhold 1', 'Aspektforhold over 10 for å spare elementer', 'Bare trekanter nær høye spenningsgradienter'], 0,
     ['Riktig. Aspektforholdet bør ideelt være nær 1 der det er høye spenninger eller spenningsgradienter.',
      'Det er idealet, men kravet er et intervall. Et virkelig mesh kan ikke ha bare perfekte kvadrater.',
      'Lange, smale elementer gir dårlig nøyaktighet. Kravet er under 3.',
      'Omvendt: trekantelementer bør unngås nær høye spenningsgradienter.'], 'skall', 'lysbilde 6')
tekst(S, 'Lastpåføring og grensebetingelser på skall', 'Hvordan påføres laster og grensebetingelser på en skallmodell?',
      'På flaten eller langs en kant som dekker flere noder: trykk, friksjon og linjelast. Last i enkeltnoder er mulig, men må brukes med varsomhet. Akselerasjoner brukes for egenvekt. Nodene har 6 frihetsgrader som kan fastholdes.', 'skall', 'lysbilde 7')
valg(S, 'Bonded og frictionless', 'Hva er forskjellen på kontakttypene bonded og frictionless?',
     ['Bonded kan verken separeres eller gli. Frictionless kan separeres og gli uten friksjon', 'Bonded kan gli, men ikke separeres. Frictionless kan separeres, men ikke gli', 'Begge kan separeres, men bare bonded har friksjon', 'Bonded gjelder solid og frictionless gjelder skall'], 0,
     ['Riktig: bonded er «limt sammen». Frictionless overfører bare trykk normalt på flaten.',
      'Bonded kan ikke gli. Og frictionless betyr nettopp at flatene glir fritt.',
      'Bonded kan ikke separeres, og har ingen friksjon fordi flatene ikke beveger seg i forhold til hverandre.',
      'Begge kontakttypene finnes for både skall og solid.'], 'skall', 'lysbilde 8–9')
kort(S, 'Kontakt i skallmodeller', 'Hva er begrensningen ved kontakter i en skallmodell?',
     'Kontakten skjer langs kant eller flate av elementene. Lokal overflatespenning som følge av kontakten blir ikke fanget opp.', 'skall', 'lysbilde 11')

# ---------------- Postprosessering ----------------
S = 'fPost'
kort(S, 'Gausspunkter', 'Hvor skjer spenningsberegningen i et element, og hvor mange slike punkter har elementet?',
     'I Gausspunktene (integrasjonspunktene). 4 punkter for lineære elementer og 9 punkter for andre ordens elementer.', 'post', 'lysbilde 4')
tekst(S, 'Ekstrapolasjon til node', 'Node P deles av elementene E1, E2, E3 og E4. Hvordan får noden sin spenning?',
      'Spenningen beregnes i Gausspunktene i hvert element. Hvert element ekstrapolerer sin verdi til node P, så noden får fire verdier: S1, S2, S3 og S4.', 'post', 'lysbilde 3–5')
kort(S, 'Averaged', 'Hva er et averaged plott?',
     'Noden får gjennomsnittet av verdiene fra elementene rundt: Sp = (S1 + S2 + S3 + S4)/4. Det gir kontinuerlige og glatte plott.', 'post', 'lysbilde 6')
kort(S, 'Unaveraged', 'Hva er et unaveraged plott?',
     'Sp har fire ulike verdier, én per element. Det gir diskontinuerlige og hakkete plott.', 'post', 'lysbilde 7')
valg(S, 'Elemental mean', 'Hvilket plott gir hvert element én uniform verdi?',
     ['Elemental mean', 'Averaged', 'Unaveraged', 'Von Mises'], 0,
     ['Riktig: elemental mean er gjennomsnittet av Gausspunktene i elementet.',
      'Averaged midler i nodene, og gir en jevn overgang gjennom elementet.',
      'Unaveraged viser elementets egne ekstrapolerte nodeverdier, som varierer innenfor elementet.',
      'Von Mises er en spenningskomponent, ikke en måte å midle på. Den kan vises med alle tre plottypene.'], 'post', 'lysbilde 8')
regn(S, 'Averaged spenning i node P', 'De fire elementene rundt node P ekstrapolerer 180, 200, 220 og 240 MPa til noden. Hva viser averaged-plottet i P?',
     [('Sp', '210', 0.5, 'MPa')], '$S_p = (180 + 200 + 220 + 240)/4 = 210$ MPa. Unaveraged viser alle fire verdiene, og spredningen på 60 MPa forteller at meshet er grovt her.', 'post', 'lysbilde 6')
tekst(S, 'Hva skal man bruke?', 'Averaged, unaveraged og elemental mean viser ulike tall. Hva forteller forskjellen, og hva gjør du?',
      'Store forskjeller mellom plottene tyder på unøyaktig diskretisering, altså grovt mesh. Ved konvergerende spenning skal de vise tilnærmet det samme. Ved divergerende spenning har du en singularitet, for eksempel ved geometri. Den er svært begrenset, til én node eller ett element, og håndteres med linearisering.', 'post', 'lysbilde 9')
kort(S, 'Usikkerhetene i analysen', 'Hvilke usikkerheter inngår i den totale usikkerheten i en analyse?',
     'U_total = U_geom + U_mat + U_last + U_BC + U_mesh: geometri, material, last, grensebetingelser og mesh.', 'post', 'lysbilde 10')

# ---------------- Solidelementer ----------------
S = 'fSolid'
kort(S, 'Bruksområde for solid', 'Når brukes solidelementer?',
     'Romlige konstruksjoner der krav til eksakt geometri er viktig: mekaniske deler og kontakter. God på å beskrive geometrien «as built», uten geometriske forenklinger. Stort antall elementer i forhold til bjelke og skall.', 'solid', 'lysbilde 2')
kort(S, 'Elementdefinisjon for solid', 'Hva inngår i elementdefinisjonen for et solidelement?',
     'Volumrepresentasjon i 3D og material (E-modul, Poissons ratio, tetthet og flytgrense). Lineære (første ordens) eller kvadratiske (andre ordens) elementer.', 'solid', 'lysbilde 3')
valg(S, 'Frihetsgrader i solid', 'Hvor mange frihetsgrader har en node i et solidelement?',
     ['3', '6', '2', '12'], 0,
     ['Riktig: tre translasjoner. Derfor må du være forsiktig ved kombinasjon med elementtyper som har 6 frihetsgrader.',
      'Det er bjelke og skall som har 6. Solidnodene har ingen rotasjonsfrihetsgrader.',
      'To gjelder plane problemer. I 3D har solidnoden tre translasjoner.',
      'Tolv er antallet for et helt bjelkeelement med to noder.'], 'solid', 'lysbilde 4')
tekst(S, 'Tetraedre og heksaedre', 'Hvordan velger du mellom tetraeder og heksaeder (brick)?',
      'Tetraedre er enklere å meshe nøyaktig på geometrien enn heksaedre. Men tetraederelementer bør unngås nær høye spenningsgradienter, og heksaedre er ofte bransjestandard. Kvalitetskravene er de samme som for skall: indre vinkler mellom 45 og 135 grader og aspektforhold under 3.', 'solid', 'lysbilde 5–6')
tekst(S, 'Shear locking', 'Hva er shear locking, og hva gjør du med det?',
      'Ved bøyedeformasjon klarer ikke første ordens heksaederelementer å representere rotasjonen. Bruk tilstrekkelig antall elementer over tykkelsen, minst 4–5. Høyere ordens elementer kan muligens redusere problemet.', 'solid', 'lysbilde 10')
valg(S, 'Elementer over tykkelsen', 'En plate i bøyning modelleres med første ordens solidelementer. Hvor mange elementer bør det være over tykkelsen?',
     ['Minst 4–5', 'Ett er nok', 'To', 'Minst 20'], 0,
     ['Riktig, etter lysbilde 10. Med færre får du shear locking, og platen blir for stiv.',
      'Ett første ordens element over tykkelsen kan ikke beskrive bøyningen og låser seg.',
      'To er fortsatt for lite til å unngå shear locking.',
      'Det gir riktig svar, men til en unødvendig høy regnekostnad.'], 'solid', 'lysbilde 10')
tekst(S, 'Solid mot skall og bjelke', 'Hva skjer når et solidelement kobles mot skall eller bjelke, og hvordan omgår du det?',
      'Nodene til solidelementene har ikke rotasjonsfrihetsgrader, så forbindelsen representerer ikke rotasjonsstivhet. En måte å omgå det på er tilstrekkelig overlapp. Da blir det «dobbelt» materiale, og den resulterende spenningen i området blir ikke riktig.', 'solid', 'lysbilde 11')
kort(S, 'Lastpåføring på solid', 'Hva er fordelen med solid når lasten skal påføres?',
     'Lasten kan simuleres «riktig»: trykk, friksjon og kontakter på den reelle overflaten. Last i enkeltnoder er mulig, men må brukes med varsomhet.', 'solid', 'lysbilde 7')

# ---------------- Dokumentasjon og kvalitetskontroll ----------------
S = 'fDok'
tekst(S, 'Innholdet i en strukturdesignrapport', 'Beskriv i hovedtrekk hva en strukturdesignrapport inneholder.',
      'Hvem, hva, hvor og hvorfor: scope, referanse til tegninger og underlag, og regelverk.\nModell- og analysebeskrivelse.\nLast og lastkombinasjoner.\nOpplagre og grensebetingelser.\nResultater og konklusjon.', 'dok', 'lysbilde 3–9')
kort(S, 'Modell- og analysebeskrivelsen', 'Hva skal modell- og analysebeskrivelsen inneholde?',
     'Beskrivelse av geometri (forenklinger, dimensjoner, vekt), referansesystem (aksesystem), materialer med materialdata, verktøy og metode for analysen, og elementtyper og størrelser.', 'dok', 'lysbilde 3')
kort(S, 'Last og lastkombinasjoner', 'Hva skal rapporten si om lastene?',
     'Beskrivelse og beregning av lastene, lastpåføring og eventuelle forenklinger, og lastkombinasjonene med lastfaktorer.', 'dok', 'lysbilde 5')
kort(S, 'Opplagre og grensebetingelser', 'Hva skal rapporten si om opplagre og grensebetingelser?',
     'Valg av opplagre og grensebetingelser og hvor konservativt valget er, grensesnitt til andre leverandører og bidragsytere, og om strukturen er sjekket for «ytterpunktene».', 'dok', 'lysbilde 7')
kort(S, 'Resultatene i rapporten', 'Hvilke resultater skal med i rapporten?',
     'Reaksjonskrefter, utnyttelsesgrad av elementene, defleksjoner, diagrammer, eventuelle korrektive tiltak, og konklusjon.', 'dok', 'lysbilde 9')
valg(S, 'Kvalitetskontroll', 'Hvilke tre former for kvalitetskontroll brukes på en beregning?',
     ['Egenkontroll, sidemannskontroll og 3-parts verifikasjon', 'Mesh, last og resultat', 'Verifikasjon, validering og kalibrering', 'Skisse, modell og rapport'], 0,
     ['Riktig: du kontrollerer selv, en kollega kontrollerer, og en uavhengig part verifiserer.',
      'Det er de tre delene av sjekklisten for en analyse, ikke former for kvalitetskontroll.',
      'Verifikasjon og validering handler om analysen. Spørsmålet gjelder hvem som kontrollerer dokumentasjonen.',
      'Det er steg i arbeidet, ikke kontroll av det.'], 'dok', 'lysbilde 10')

# ---------------- Semesteroppgaven: A-ramme ----------------
S = 'fARamme'
tekst(S, 'Hva går semesteroppgaven ut på?', 'Semesteroppgaven om A-ramma: hva skal verifiseres, med hvilke faktorer, og hva skal leveres?',
      'Styrkeverifikasjon av en A-ramme i to posisjoner.\nDynamisk faktor 1,3 legges til SWL, og materialfaktoren er 1,05.\nVon Mises-spenning kontrolleres mot tillatt spenning i materialet (S355, $f_y = 355$ MPa).\nSylinderprodusenten trenger maksimal kraft som sylinderen skal dimensjoneres for.\nRapporten skal bruke alle de tre elementtypene.', 'sem', 'oppgaveteksten')
regn(S, 'Dimensjonerende løftelast', 'A-ramma har SWL 25 tonn, og det skal legges til en dynamisk faktor på 1,3. Hvor stor blir lasten i løftepunktet? Bruk $g = 9{,}81$ m/s².',
     [('F', '318.8', 1.5, 'kN')], '$25\\,000\\cdot9{,}81\\cdot1{,}3 = 318\\,825$ N, altså ca. 319 kN. Uten dynamisk faktor er det 245 kN. Egenvekten kommer i tillegg.', 'sem', 'oppgaveteksten')
regn(S, 'Tillatt spenning', 'Materialet er S355 og materialfaktoren 1,05. Hva er tillatt von Mises-spenning?',
     [('Tillatt', '338', 1, 'MPa')], '$355/1{,}05 = 338$ MPa.', 'sem', 'oppgaveteksten')
valg(S, 'Hva kontrolleres mot tillatt spenning?', 'Hvilken spenning skal kontrolleres mot tillatt spenning i semesteroppgaven om A-ramma?',
     ['Von Mises-spenningen', 'Største skjærspenning alene', 'Normalspenningen i x-retning', 'Midlere spenning i tverrsnittet'], 0,
     ['Riktig: von Mises slår sammen normal- og skjærspenninger til ett tall som sammenlignes med 355/1,05 MPa.',
      'Skjærspenningen inngår i von Mises, men kontrolleres ikke alene her.',
      'Én komponent alene sier ikke nok når spenningstilstanden er sammensatt, som i hjørner og ører.',
      'Midlere spenning skjuler toppene som er dimensjonerende.'], 'sem', 'oppgaveteksten')
tekst(S, 'Dele systemet i delkomponenter', 'Oppgaven sier at det første du må ta stilling til er oppdelingen i delkomponenter. Hvordan deler du A-ramma, og hvilken elementtype passer til hver del?',
      'Hele ramma med sylinder som bjelkemodell: gir snittkrefter, reaksjoner og sylinderkraft.\nToppbjelke eller bein i kasseprofil som skallmodell.\nØrer, løfteblokk og fotbolt som solidmodell.\nResultatene fra én analyse (for eksempel reaksjonskreftene) blir lastene i den neste.', 'sem', 'oppgaveteksten')
tekst(S, 'Sylinderen som «dummy»', 'Hvorfor kan sylinderen modelleres som en «dummy», og hva må da stemme?',
      'Sylinderen skal ikke dimensjoneres i oppgaven, bare gi riktig kraftgang. Den modelleres med omtrentlig tverrsnitt og E-modul, slik at stivhetsrepresentasjonen blir omtrent riktig. Det samme gjelder der eksentrisiteter bør være representert.', 'sem', 'oppgaveteksten')
tekst(S, 'Kraftgangen i POS 1', 'Skisser A-ramma i POS 1 (vertikal) og forklar hvilken retning kreftene går.',
      'Lasten henger vertikalt i løftepunktet midt på toppbjelken. Toppbjelken bøyes og fører lasten ut til de to beina. Beina tar hovedsakelig trykk ned til fotboltene, pluss bøyning fra rammevirkningen i hjørnene. Fotboltene fører lasten ned i fundamentene. Sylindrene har lite last i denne posisjonen.', 'aram', 'tegning 1894')
tekst(S, 'Kraftgangen i POS 2', 'Hva endrer seg når ramma tiltes til POS 2, 35° fra horisontalen?',
      'Lasten er fortsatt vertikal, men får arm om fotbolten: beinlengden ganger cos 35°. Momentet om fotbolten må holdes av tiltsylindrene. Lasten har en komponent langs beina og en på tvers som bøyer dem. POS 2 gir derfor de største kreftene i sylindre, sylinderfester og fundament.', 'aram', 'tegning 1894')
regn(S, 'Moment om fotboltene i POS 2', 'Beina på A-ramma er ca. 6,5 m lange. Hvor stort er momentet av løftelasten på 319 kN om fotboltene når ramma står 35° fra horisontalen?',
     [('M', '1697', 25, 'kNm')], 'Egen utregning: arm $= 6{,}5\\cos35° = 5{,}32$ m, og $M = 318{,}8\\cdot5{,}32 \\approx 1700$ kNm samlet for de to beina. Sylinderkraften er momentet delt på sylinderens vinkelrette arm om fotbolten.', 'tegn', 'tegning 1897',
     ['Lasten er vertikal, så armen er den horisontale avstanden fra fotbolten til løftepunktet.'])
regn(S, 'Toppbjelken: største moment for hånd', 'Toppbjelken på A-ramma har 5500 mm mellom beina og lasten 319 kN midt på. Hva er momentet midt på hvis endene regnes som fritt opplagt ($PL/4$)?',
     [('M', '438', 5, 'kNm')], 'Egen utregning: $PL/4 = 318{,}8\\cdot5{,}5/4 = 438$ kNm. Med helt innspente ender er det $PL/8 = 219$ kNm. Hjørnene mot beina er verken helt stive eller helt leddet, så analysen skal havne mellom.', 'tegn', 'tegning 1898')
regn(S, 'Toppbjelken: bøyespenning for hånd', 'Kasseprofilet i toppbjelken er 500 × 500 × 15 mm, som gir $W = 4{,}57\\cdot10^6$ mm³. Hva blir bøyespenningen for momentet 438 kNm?',
     [('Spenning', '96', 3, 'MPa')],
     'Egen utregning: $I = (500^4 - 470^4)/12 = 1{,}14\\cdot10^9$ mm⁴ og $W = I/250 = 4{,}57\\cdot10^6$ mm³. $\\sigma = M/W = 96$ MPa, godt under tillatt 338 MPa. Med innspente ender blir den 48 MPa.', 'tegn', 'tegning 1897-01',
     ['$\\sigma = M/W$. Husk å regne momentet om til Nmm.'])
tekst(S, 'Symmetri på A-ramma', 'Kan analysen av A-ramma forenkles ved symmetri?',
      'Ja, om midtplanet mellom de to beina når lasten henger sentrisk: halv modell med halv last, og symmetribetingelse i snittet midt på toppbjelken. Ikke ved sidelast eller skjevtrekk, for da er lasten ikke symmetrisk.', 'sem', 'oppgaveteksten')
tekst(S, 'Manuell kontroll av A-ramme-analysen', 'Oppgaven krever forenklet manuell kontroll av reaksjonskrefter, deformasjon og spenning. Hva kontrollerer du?',
      'Sum vertikale reaksjoner er lik 319 kN pluss egenvekt.\nMomentet midt på toppbjelken ligger mellom $PL/8$ og $PL/4$, og bøyespenningen mellom 48 og 96 MPa.\nMomentlikevekt om fotbolten i POS 2 gir sylinderkraften.\nDeformasjonsformen: toppbjelken bøyer ned, og i POS 2 synker toppen.', 'sem', 'oppgaveteksten')
tekst(S, 'Hva skulle dokumenteres per analyse?', 'Hvilke stikkord ga oppgaven for hver av de tre analysene?',
      'Omfang, antagelser og forenklinger med konsekvenser.\nElementtype med fordeler og ulemper, meshstørrelse, materialegenskaper, platetykkelser og bjelketverrsnitt.\nGrensebetingelser, lastpåføring, kontakter og symmetri, med drøfting.\nReaksjonskrefter, deformasjon og spenningsnivå, hver med forenklet manuell kontroll.\nVed konvergensstudier holder det med en tabell.', 'sem', 'oppgaveteksten')

# ---------------- Øvingene ----------------
S = 'fOblig'
tekst(S, 'Bjelkeøvingen: kort bjelke i 3D-Beam', 'Bjelkeøvingen handlet om en kort utkrager som er like høy som lang (1000 × 1000 mm, bredde 100 mm). Hva gikk øvingen ut på, og hva var faglærer ute etter?',
      'Modellere et «kort» bjelkeelement med solid rektangulært tverrsnitt som er like høyt som bjelken er lang (for eksempel h = 1000, b = 100 og lengde 1000 mm), som utkrager med en last som gir målbar nedbøyning.\nNedbøyningen i den frie noden kontrolleres mot nedbøyningsformelen.\nPoenget: hvilken bjelketeori bruker 3D-Beam? Formelen $PL^3/(3EI)$ er Euler-Bernoulli, og avviket viser om skjærdeformasjon er med.', 'bj2', 'lysbilde 6')
tekst(S, 'Plate med hull: oppgavepunktene', 'I første del av skalløvingen ble en plate på 1000 × 300 × 5 mm med et hull på 100 mm strukket med 200 kN. Hva skulle gjøres?',
      'Plate 1000 × 300 × 5 mm med hull Ø100 midt i, E = 210 000 MPa og Poissons ratio 0,3.\nMesh med første ordens elementer og konvergensstudie, med tabell over meshstørrelse, forlengelse, største normalspenning og von Mises-spenning.\nPlott av deformasjon, skjærspenning og normalspenning, og kommentar til hva som skjer når meshet blir finere.\nVerifisere analysen med probe på reaksjonskreftene.\nForenkle med symmetri og kjøre på nytt.\nSammenligne med formelen fra Roark.', 'oblig', 'del 1')
regn(S, 'Plate med hull: nettotverrsnitt', 'Platen er 300 mm bred og 5 mm tykk, med hull Ø100. Hvor stort er nettotverrsnittet i snittet gjennom hullet?',
     [('Netto', '1000', 1, 'mm²')], '$(300 - 100)\\cdot5 = 1000$ mm². Nettospenningen er kraften delt på dette arealet.', 'oblig', 'del 1')
tekst(S, 'Plate med hull: hva forventer du ved hullkanten?', 'Hvor stor er spenningen ved hullkanten sammenlignet med nominell spenning?',
      'Spenningen konsentreres ved hullkanten, på tvers av lastretningen. For et lite hull i en uendelig bred plate er faktoren 3. Her er hullet en tredjedel av platebredden. Egen utregning med vanlig formel for endelig bredde gir ca. 2,3 ganger nettospenningen, som er ca. 3,5 ganger bruttospenningen. Kontroller mot Roark-arket fra øvingen.', 'oblig', 'del 1')
tekst(S, 'Plate med hull: symmetri', 'Hvordan forenkles platen med hull ved symmetri, og hva skal resultatet vise?',
      'Platen har to symmetriplan gjennom hullets sentrum, så en kvart plate er nok. På hver snittkant låses forskyvningen normalt på kanten. Resultatet skal være det samme som for hel modell, med den meshstørrelsen som konvergerte.', 'oblig', 'del 1')
tekst(S, 'T-stub i skall: nødvendig platetykkelse', 'T-stykket fra skalløvingen: to platestriper med bredde 200 mm er sveist sammen til en T, med vertikal last i enden av den vertikale platen. Hvordan finner du for hånd nødvendig tykkelse når bøye- og normalspenningen ikke skal overstige 200 MPa?',
      'Den horisontale stripen er en bjelke i bøyning med tverrsnitt $200\\times t$. $W = bt^2/6$, og kravet $M/W \\le 200$ MPa gir $t = \\sqrt{6M/(b\\cdot200)}$, med $M$ fra bjelkeformelen for oppleggene i figuren. Den vertikale stripen har normalspenning $F/(bt)$.', 'oblig', 'del 2')
tekst(S, 'T-stub i skall: spenningen i skjøten', 'T-stykket av to platestriper er modellert med skallelementer. Gir analysen et riktig spenningsbilde i kontakten mellom de to platene? Hvorfor ikke?',
      'Nei. Skallene møtes i en linje. Sveisen og platetykkelsen er ikke modellert, og lokal spenning i overgangen fanges ikke opp. Skjærspenninger langs flatenormalen er dessuten skallets svake side. Bøyespenningen et stykke unna skjøten er derimot pålitelig.', 'oblig', 'del 2')
tekst(S, 'T-stub i skall: horisontale reaksjonskrefter', 'T-stykket av to platestriper er innspent i begge ender og har bare vertikal last. Er det reaksjonskrefter i horisontalplanet, og hvorfor?',
      'Lasten er vertikal, så summen av de horisontale reaksjonene må være null. Hvert opplegg kan likevel få en horisontal reaksjon hvis det er fastholdt i den retningen. De kommer da parvis og motsatt rettet, fordi fastholdelsen hindrer platen i å trekke seg sammen når den bøyes. Kontroller med probe, og forklar dem ut fra grensebetingelsene du valgte.', 'oblig', 'del 2')
tekst(S, 'T-stub i lab: hva var poenget?', 'I solidøvingen ble T-stubben, en flens med steg som boltes fast, sveist, boltet og strekktestet i laboratoriet opp til 100 kN. Hva er dette et eksempel på?',
      'Validering med fysiske forsøk: analysen sammenlignes med virkeligheten. Avvik peker tilbake på antakelsene i modellen, som kontakt mellom flens og underlag, bolter, sveis og materiale. Gruppene hadde ulik eksentrisitet e (30 og 40 mm).', 'lab', 'oppgaveteksten')

# ---------------- Forståelse og sammenheng (verktoy/fem_sammenheng.py) ----------------
for t, x, svar, utdyp, k, l in SAMMENHENG:
    _q('fForst', t, x, [{'kind': 'card', 'ans': svar}], 'Forståelse', k, l, None, utdyp)

# Egne skisser til kortene som viser til en figur. Lysarkene ligger ikke i repoet, så skissene er tegnet på nytt (fem/img/egen_*.svg).
# figFor = figuren vises sammen med spørsmålet, ikke først sammen med fasiten.
FIGURER = {'fPros-3': 'landgang', 'fPros-9': 'kilsveis', 'fARamme-11': 'kasse', 'fForst-22': 'aramme_front'}   # resten ligger i fem_figurer.js
for q in Q:
    if q['id'] in FIGURER: q['segs'] = [{'img': f"fem/img/egen_{FIGURER[q['id']]}.svg"}]; q['figFor'] = True
assert all(any(q['id'] == k for q in Q) for k in FIGURER)


def main():
    s = open(FIL, encoding='utf8').read()
    start = s.index('{'); slutt = s.rindex('}') + 1
    B = json.loads(s[start:slutt])
    nye = set(SETS)
    for q in Q:   # utdypende forklaring under fasiten
        if q['id'] in FORKL and FORKL[q['id']] not in q['explain']: q['explain'] = (q['explain'] + ' ' if q['explain'] else '') + FORKL[q['id']]
    assert not [k for k in FORKL if k not in {q['id'] for q in Q}], 'forklaring uten kort'
    B['questions'] = [q for q in B['questions'] if q['oving'] not in nye] + Q
    for k, navn in TOPICS.items():
        if k not in B['topics']: B['topics'][k] = {'navn': navn, 'fag': 'fem', 'vekt': 0.1, 'pages': []}   # bank_fem_pugg.js setter navn og vekt
    for k, (navn, kort_, info) in SETS.items(): B['sets'][k] = {'navn': navn, 'kort': kort_, 'info': info, 'fag': 'fem'}
    har = {r['t'] for r in B['res']}
    for k in ['pros', 'bj2', 'bjopp', 'skall', 'post', 'solid', 'dok', 'sem', 'oblig']:
        doc, pdf = KILDER[k]
        if doc + ' (SharePoint)' not in har: B['res'].append({'t': doc + ' (SharePoint)', 'pdf': pdf})
    open(FIL, 'w', encoding='utf8').write(s[:start] + json.dumps(B, ensure_ascii=False) + s[slutt:])
    print(len(Q), 'tillegg ·', len(B['questions']), 'spørsmål totalt ·', len(B['topics']), 'temaer')

if __name__ == '__main__':
    main()
