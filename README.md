# Studieplattform høsten 2026: Elementmetoden og Matte 3B

(Opprinnelig «Matte 3B Øvingsrom», IMAA3012.)

Øvingsplattform for egen eksamensforberedelse – **for educational purposes only**.
Oppgavetekstene er fra de obligatoriske øvingene og repetisjonsøvingene i Capquiz, og
kompendiet «Forelesningsnotater Matematikk 3B» (versjon 2. nov 2026) vises side for side. Repoet skal være privat.

## Kom i gang
1. Klon eller last ned repoet.
2. Åpne `index.html` i **Chrome eller Edge** (dobbeltklikk – ingen server eller internett trengs).
3. Trykk **Lagre som …** øverst og opprett din egen historikkfil, f.eks. `historikk/<navn>_historikk.json`.
   Hvert svar lagres automatisk til fila. Neste gang: trykk **Fortsett: <fil>** (eller **Åpne historikk**).

Hver person bruker sin egen historikkfil – da kan flere dele samme repo uten å blande resultater.
Safari/Firefox støtter ikke historikkfil; der ligger historikken i nettleseren (eksport/import under «Om øvingsrommet»).

## Studieplattformen (tre fag)
- **Hjem** (`#hjem`): fagkort for MEKA1101, MEPA2314 og IMAA3012 med framdrift, dager til eksamen og neste aktivitet, dagens gjøremål og kommende hendelser fra Canvas (kandidatnummer er utelatt).
- **Kalender** (`#kalender`) og **Gjøremål** (`#gjoremal`): én felles plan, fordelt baklengs fra eksamensdatoene (4.12, 11.12 og 17.12) innenfor studietiden per dag (standard 6 t, kan endres per dag). Ugjorte aktiviteter flyttes til neste dag med ledig kapasitet. Strekker ikke tiden til, tas de lavest prioriterte ut, og det vises hvor mye som gjenstår.
- **Mekanikk 1** (`#fag-mek`): eksamen H25 og H24 deloppgave for deloppgave med originale figurer (klikk for å forstørre), retting mot Inspera-fasiten og LF side for side. Eldre sett (V26 med sensurveiledning, V25 … H18) som PDF med poenglogg.
- **Elementmetoden** (`#fag-fem`): egenlagde spørsmål merket med kilde (forelesning, lysbilde/side): flashcards, flervalg med forklaring på feil alternativ, korte skriftlige svar, figurspørsmål og små beregninger.
- En aktivitet med oppgaver hukes av automatisk når alle feltene er besvart, uansett hvor du svarte. Manuelle aktiviteter hukes av for hånd og lagres i samme historikk.

## Plattform v2 (én motor for alle fag)
- **Hjem** spør først «Hvor mye tid har du i dag?», og viser så én stor **Fortsett**-knapp for det viktigste neste. Fagkortene viser forventet poeng (matte) og hvor mye som sitter (mekanikk, FEM), ikke avkryssing.
- **Plan** (`#gjoremal`): én motor planlegger alle fagene fra eksamensdatoene. Matten legges inn som økter der Økt-motoren velger oppgavene, prøveeksamenene legges inn 5.12, 9.12 og 13.12, og repetisjon av det du bommet på kommer først. Du kan legge til egne oppgaver.
- **Diagnose** (`#diagnose`): én kort testoppgave eller selvvurdering per oppgavetype i matte setter startnivået.
- **Prøv først**: fasiten åpnes etter et forsøk eller to hint (eller «Jeg har regnet den» for papiroppgaver). Ved feil svar velger du årsak rett ved feltet.
- **Øktslutt**: kvittering med tid, riktige, endring i forventet poeng og neste repetisjon.
- **Prøveeksamen** i Inspera-stil: nedtelling fra 4 timer, del 1/del 2, «Merk», poeng av 72 og selvretting av del 2-oppgaver som ikke rettes automatisk.
- **Mobil**: bunnmeny (Hjem, Økt, Plan, Mer), øktknappene nederst.
- **Synk** (`#om`): historikken lagres i `historikk/<navn>.json` på grenen `historikk` i dette repoet og flettes automatisk mellom enheter. Krever et fine-grained token med bare *Contents: Read and write* på dette repoet, lagt inn én gang per enhet (lagres bare i nettleseren).

### Felles motor og struktur (28.11)
- Økt finnes for alle tre fagene (`#okt`, `#okt-mek`, `#okt-fem`) med samme temavelger: andel av eksamen, mestring, nivå (prøvd, løst selv, bekreftet) og tid igjen.
- Planen legger øvingen i alle fag som økter, deler lange aktiviteter og legger aldri mer på en dag enn studietiden. Innleveringer med frist står i planen.
- «Tren på feilene mine» på Økt-siden, og «Prøvemuntlig» (`#muntlig`) for Elementmetoden.
- Én meny: Hjem, Plan, de tre fagene og Mer. Hvert fag har fanene Økt og Oversikt.
- Mekanikk bruker bare emnets egne øvinger (med løsningsforslag) og tidligere eksamener med fasit. Øvingene ligger som oppgaver i øktene («Gjør øving 4»), og Oppgavesamlingen er tatt ut av planen. Poeng per oppgave fra PDF-eksamenene kan føres inn under «Etterarbeid».

### Øktløp, temavalg og pensumdekning (28.11)
- Økt-siden viser én anbefalt økt (tittel, tid, oppgaver og deloppgaver, pensumreferanse, hvilket gjøremål den bidrar til) og øktløpet gruppert etter gjøremål. En økt er en fast liste med oppgaver.
- «Velg tema»: anbefalt + to alternativer med begrunnelse og tid. «Pensum fram mot eksamen»: fire statuser per tema (klarer selv, trenger mer trening, planlagt, uten planlagt økt).
- Oversikt: neste økt, pensum, og søylediagrammet «Dette går igjen på eksamen».
- Tid anslås per oppgave ut fra innholdet og justeres med aktiv tid (pauser telles ikke). Øvinger med frist planlegges før fristen, og underskudd vises som «Mangler ca. X min før fristen».
- Pause og «Avslutt for i dag»: oppgave, utkast i svarfeltene og aktiv tid tas vare på.
- Historikkfil: «Åpne historikk» og «Lagre som …» ligger øverst til høyre. Legg fila i OneDrive for å bruke samme historikk på flere PC-er. Fila flettes med historikken i nettleseren, så ingenting overskrives.

### Kontrolltester og pågående økter (28.11)
- Hvert tema du har løst selv, får en kontrolltest: først etter 2 dager, deretter 4, 8, 16 og 30 dager for hver bestått kontroll. Kontrollen er helst en annen oppgave i samme tema (repetisjonsøving eller variant). Bom setter temaet til «Trenger repetisjon», senker mestringen, legger inn målrettet trening og en ny kontroll. Temaet viser «Sist bekreftet» og «Neste kontroll».
- Pågående økt vises i en fast linje under toppmenyen på alle sider, med «Gå til økt», «Pause» og «Avslutt». Én økt per fag kan stå på pause; kladd, oppgave og aktiv tid bevares også når nettleseren lukkes.

## Innhold
- `index.html` – hele plattformen (oversikt, gjøremål, øvinger i øvings-/prøvemodus, eksamenssett, kompendium, notater)
- `bank_mek.js`, `bank_fem.js` – oppgavebanker for Mekanikk 1 og Elementmetoden · `mek/`, `fem/` – PDF-er, figurer og LF-sider
- `bank.js` – oppgavebank (matte) med fasit, hint, steg-for-steg og pensumreferanser
- `komp/` – kompendiet som sidebilder · `fig/` – figurer til forklaringene · `eksamen/` – eksamenssett med LF
- `vendor/` – mathjs og MathJax (lokalt, så alt virker uten nett)
- `historikk/` – legg historikkfilene her (valgfritt)

## Regler i historikken
Et svar teller som riktig bare når det ble gitt uten at fasit var vist først. Svar med hint teller 70 %.
Forsøk kan slettes under «Tidligere forsøk» (kan ikke angres).

## Navigasjon, øktstatus og mekanikkoppgaver (28.11)

- **Sidemeny og tilbake:** fast sidemeny på brede skjermer, samme valg under «Mer» på mobil. Faner husker rulleposisjon og kladd, og alle undersider har «Tilbake» til stedet du kom fra (eller naturlig vei opp ved direktelenke).
- **Én øktstatus:** Hjem, fagsiden og øktpanelet leser samme lagrede økt (`oktPagaende`/`oktAktiv`). Økter lagret før øktløpet ble innført blir normalisert ved lesing.
- **Mekanikk H25/H24 (47 deloppgaver):** hver side viser oppgaveteksten som tekst, hele figuren fra oppgavesettet og deretter svarfelt. Teksten og figurene lages av `verktoy/mek_tekst.py` (→ `mek_tekst.js`, `mek/figur/`), fasitutsnitt per deloppgave av `verktoy/mek_lf.py` (→ `mek_lf.js`, `mek/lfd/`).
- **Testmodus:** legg `?testmodus` i adressen for å prøve siden med egen, tom lagring. Den vanlige historikken, historikkfilen og synk røres ikke.

## Øktløp i matte og svaralternativer i mekanikk (29.11)

- **Vekter talt opp på nytt** fra Ord25, Feb26 og Mai26 (oppgave for oppgave, se kommentaren over `OKT_TYPER`). Summen er 72 poeng.
- **Rekkefølge:** et tema kommer aldri før temaene det bygger på (`pre`). Polar kommer før flate, trippel før fluks, fluks før Stokes/Green.
- **Øvinger med frist:** det som gir mest på eksamen kommer først, og ett tema per økt (utledningen og EVM står alene).
- **Utvalg:** «Grunnlag» er kuttet til Ø1.3–1.5, Delaunay starter med kodeoppgavene, og et lite utvalg validerte varianter er med i øktene (`varN`).
- **Mekanikk:** alle svaralternativer er tekst og formler (`alt` i `mek_tekst.js`), aldri utklipp. Diagramalternativene vises som figur, og hver deloppgave har sitt eget diagramsett (N, V, M).

## Uten øvingsfrister (30.11)

Fristene på Capquiz-øvingene styrer ingenting lenger. Matteøktene ordnes etter forventede eksamenspoeng som gjenstår i temaet (andel av eksamen × det du ikke kan ennå), og forkunnskapene legges rett foran det viktigste temaet som trenger dem.

## Pensumandel som faktor (30.11)

Rekkefølgen i matte styres av temaets vekt W = 2/3 andel av eksamen + 1/3 andel av pensum, ganget med det som gjenstår til 80 % mestring. Pensumandelen (`pe` i `OKT_TYPER`) er snittet av andel kompendiesider, forelesninger og øvingspoeng. Poengprognosen bruker fortsatt bare eksamensandelen.

## Mekanikkøvingene i plattformen (01.12)

Øving 1–7 og 9–14 ligger inne oppgave for oppgave, på samme måte som eksamenssettene: oppgavetekst som tekst, figurene fra arket, ett svarfelt per deloppgave og løsningsforslaget under «Fasit og forklaring».

- `verktoy/mek_ovinger.py` leser oppgavearkene i `mek/ovpdf/` og løsningsforslagene i `mek/pdf/LF_ovNN.pdf`, og skriver `mek_ov.js`, figurene i `mek/ovfig/` og LF-sidene i `mek/lfd/ovNN_sXX.jpg`.
- Svarantydningen på arket vises aldri i oppgaven; den ligger bak «Vis svarantydningen» og under fasit.
- Sju oppgaver har satte formler i løpende tekst (10-1, 10-4, 11-1, 12-1, 12-2, 13-4, 14-2). De vises som utsnitt av arket, med svarantydningen hvitet ut.
- Øving 8 har ikke oppgaveark i emnemappen og er fortsatt «regn på papir». Øving 12 har ikke løsningsforslag, og øving 6 oppgave 2 og 3 heller ikke; der vises bare kontrollsvaret.
- I økter kommer eksamensoppgavene først. Deretter øvingene som ligner mest på eksamen (øving 7, 9-5, 10–14 og 4-1), med «Viktig oppgave» foran frivillige. Grunnleggende øvinger kommer sist, og de tre oppgavene som finnes i to øvinger (6-4, 6-5, 11-4) kommer helt til slutt.

## Eksamensoppgaver holdes samlet (01.12)

Deloppgavene i en eksamensoppgave i mekanikk (f.eks. H25 3a–3g) ligger i samme tema og tas i rekkefølge fra a) i økter; en økt deles ikke midt i en oppgave. Åpner man en senere deloppgave direkte, ligger svarene fra de tidligere deloppgavene bak «Trenger du svar fra tidligere deloppgaver?».

## Pugg Elementmetoden, og mekanikk tatt ut (07.12)

Mekanikk 1 er ferdig og er tatt ut av plattformen (fag, meny, plan og filene under `mek/`). Historikk fra mekanikk som ligger i en historikkfil, røres ikke.

**Pugg** (`#pugg`) er ny inngang til Elementmetoden fram mot muntlig 11.12:

- Tre former, ett begrep per kort: **flashcards** (du skriver svaret ditt, ser fasiten ved siden av, vurderer deg selv og velger eventuelt hva du bommet på), **flervalg** (forklaring på alternativet du valgte) og **skriv inn** (korte svar og tall, rettes automatisk).
- 224 kort totalt: nye i `bank_fem_pugg.js` pluss de eldre i `bank_fem.js`. Temaer: elementmetodens grunnlag, skall, solid, kontakt/symmetri/ikke-lineært, resultatevaluering og singulariteter, og forsvar av semesteroppgaven. Spørsmål om hvordan man klikker seg fram i Ansys og 3D Beam er tatt ut, siden muntlig ikke spør om det.
- Visuelle oppgaver (08.12): `bank_fem_visuell.js` har 21 flervalg der alternativene er egne skisser (`[[fig:navn]]` slår opp i `window.FEM_VFIG`), og startes samlet fra «Velg riktig figur» på pugg-siden. Samme fil tar ut fire kort med uleselige figurutklipp (fBjelke-7, fMesh-8, fMesh-3, fRand-4) og gir fBjelke-6 og fMesh-2 egne skisser. Rundene varierer mer: kort du nettopp har svart på hviler en halvtime.
- **Repetisjonsalgoritmen:** bom kommer igjen noen kort senere i samme runde. Riktig svar gir neste repetisjon etter ca. 10 timer, så 1, 2 og 4 dager, kortet ned slik at alt repeteres minst én gang til før muntlig. Et kort «sitter» etter to riktige med pause mellom.
- **Rundene** tar bom først, så forfalte repetisjoner, så nye kort, og veksler mellom temaer og former.
- Svarene lagres som alle andre svar (`recordAttempt`), så mestring, plan, Prøvemuntlig og synk er felles. Elementmetoden-øktene i planen åpnes som pugg-runder.
- Hurtigtaster: enter sjekker mot fasit og går videre, 1–4 velger alternativ, vurdering eller hva du bommet på.
- Lysbildet fra kilden vises aldri før du har svart. Alle innganger til Elementmetoden-oppgaver (plan, sett, enkeltspørsmål) åpner den samme enkle kortvisningen; den gamle Økt-siden for Elementmetoden er erstattet av Pugg.

Kort som bygger på forelesninger som ikke ligger i repoet (04 beregningsprosedyre, 05 skall og solid, 06 resultatevaluering, dokumentasjon og kvalitetskontroll), er skrevet fra øvingene, semesteroppgaven og generell FEM-teori. Kontroller dem mot lysarkene.

## Elementmetoden: tillegg fra SharePoint-forelesningene og spørsmålsarket (07.12)

Rent tillegg til Pugg: ingenting som lå i plattformen fra før er endret. De nye kortene er skrevet rett fra faglærers lysark på SharePoint (beregningsprosedyre, bjelke del 2, skall, solid, resultatevaluering, dokumentasjon), fra oppgavetekstene til semesteroppgaven og oblig skall, og fra faglærers gjennomgang av muntlig eksamen. De kan brukes til å kontrollere kortene over som ble skrevet uten lysarkene.

- 121 nye kort i ni nye sett i `bank_fem.js`: Spørsmålsarket (40 flashcards, ett per stikkord fra faglærers gjennomgang av muntlig), Beregningsprosedyre og muntlig eksamen, Bjelkeelementer del 2 og oppsummering, Skallelementer, Postprosessering, Solidelementer, Dokumentasjon og kvalitetskontroll, Semesteroppgaven (A-ramme) og Øvingene. 67 av dem er flashcards.
- Kortene ligger i de samme temaene som Pugg bruker (`f-grunn`, `f-bjelke`, `f-skall`, `f-solid`, `f-post`, `f-prosj`), så vektene er uendret. Alle har ett felt og går inn i pugg-rundene, planen og Prøvemuntlig.
- `verktoy/fem_tillegg.py` skriver tilleggene inn i `bank_fem.js`. Det kan kjøres flere ganger og legger bare til.
- Hvert tilleggskort har en utdypende forklaring under fasiten (`verktoy/fem_forklaringer.py`): hvorfor svaret er slik, et eksempel fra A-ramma eller øvingene, og hvordan det kan sies på muntlig. Regnekortene har utregningen som forklaring.
- Ni nye planaktiviteter for Elementmetoden, lagt sist i lista i `index.html`. Det er den eneste endringen i `index.html`.
- Hvert kort er merket med forelesning og lysbilde. Lysarkene ligger ikke i repoet; kildelenken går til faglærers SharePoint og krever NTNU-innlogging.
- Semesteroppgaven: dynamisk faktor 1,3 gir dimensjonerende last 319 kN, og materialfaktor 1,05 gir tillatt spenning 338 MPa.
- Tall merket «egen utregning» står ikke i kursmaterialet: håndoverslagene for A-ramma (mål lest av tegningene), skjærparameteren for den korte bjelken og spenningskonsentrasjonen for platen med hull.
- Ikke lest: oppgavetekstene til oblig bjelke og oblig solid, og figurene i oblig skall.
- Matte 3B er ikke rørt.

## Huskerom (07.12)

`#huskerom` er et minnepalass (stedsmetoden) for Elementmetoden: et hus i 3D med seks rom i samme rekkefølge som en elementanalyse (idealisering, elementvalg, mesh, laster og randbetingelser, løsning, resultatkontroll). Hvert rom har de samme fem plassene (døra, vinduet, bordet, hylla, veggen) med én ting som bærer ett tema.

- **Bli kjent med huset** går ruten med alt synlig. **Husk for å komme videre** skjuler tingene: du må velge riktig ting på hver plass og huske innholdet, og plasser du bommer på, kommer igjen før døra til neste rom åpnes.
- Du kan skrive ditt eget bilde på hver plass. Resultat per rom og egne bilder lagres i `settings.huskerom`.
- Hvert rom kan åpne de tilhørende kortene i Pugg. Rommene finnes også som kart i 2D, som brukes hvis 3D ikke kan startes.
- Filer: `huskerom.js` (innhold), `huskerom3d.js` (huset), `vendor/three.min.js` (three.js 0.160, lastes først når huset åpnes).
- Grunnlag: Ondřej 2025 (metaanalyse, stor effekt mot repetering for ting i rekkefølge, men svak studiekvalitet), Legge m.fl. 2012 (virtuelle bygg virker like godt som kjente steder etter fem minutter), Wagner m.fl. 2021 (daglig trening gir varige minner).
- **Tydeligere poster (08.12):** hver post viser temaet i klartekst (også på en lapp i 3D-rommet), knaggen med en setning om hvorfor bildet betyr temaet (`knagg`), og «Dette skal du kunne si». Hvert rom åpner med hva du skal kunne etterpå (`maal`) og slutter med en oppsummering. Listen over de fem postene ligger i 3D-bildet, og teksten står ved siden av rommet på bred skjerm. I testen velger du temaet (ikke ikonet) og forklarer det høyt før punktene vises. Oversikten viser temaene i hvert rom og når rommet sist ble testet. Prinsippene er hentet fra Sketchy/Picmonic (symbol med forklaring, quiz etter scenen), memoryOS (3D-palass med repetisjon) og Krokos m.fl. 2019.
- **Escape room, tilbakeknapp og ny oversikt (08.12):** oversikten har tre steg (Lær, Øv, Escape room) og én rad per rom med status og knapper. I escape room ser du tingen og må velge punktene som hører til posten, blant punkter fra de andre postene i rommet. Riktig svar låser opp posten, tre feil starter rommet på nytt, og neste rom er låst til døra er åpnet (`settings.huskerom.flukt`). `delt` i `huskerom.js` lister punkter som passer på flere poster og derfor aldri brukes som feil alternativ. Tilbakeknappen går én post tilbake i Lær, og til starten av rommet i test og escape room.
- **Animerte scener (08.12):** hver av de 30 postene har en liten film som viser selve fenomenet, for eksempel ramma som deles i symmetriplanet med halv last, meshet som forfines rundt hullet, og flensen som vipper og gir hevarmkraft. Scenene ligger i `huskerom_anim.js` (`HUSK_ANIM['<romId>-<plass>'] = {d, p, f(g, t)}`, tegnet på 600 x 380) og spilles av på en tavle ved posten i 3D-rommet, med bildetekst øverst i bildet. I escape room vises scenen uten bildetekst.

## Figurutklipp i spørsmålene (07.12)

Spørsmål i Elementmetoden som viser til en figur, får figuren klippet inn i selve spørsmålet (`fem_figurer.js`). Utklippet er beskåret slik at fasiten ikke står i bildet, og røde ringer og korte tekster viser hva som skal finnes. Hele lysbildet ligger fortsatt under «Vis lysbildet fra kilden» etter at du har svart. Der lysbildet ikke ligger i repoet (forelesningene på SharePoint), brukes en egen skisse for de spørsmålene som kan tegnes ut fra oppgaveteksten.

## Elementmetoden: utdypende forklaring på alle kort (07.12)

Alle de 345 kortene i Elementmetoden har nå en forklaring under fasiten, ikke bare en kort setning: hvorfor svaret er slik, et eksempel fra A-ramma eller øvingene, og hva faglærers lysark sier.

- De 224 kortene som lå i `bank_fem.js` og `bank_fem_pugg.js` fra før, får forklaringen fra den nye fila `bank_fem_forklaring.js`. Kildefilene til kortene er ikke endret.
- Forklaringene skrives i `verktoy/fem_forklaringer_felles.js`, og `node verktoy/fem_forklaring_bygg.js` lager `bank_fem_forklaring.js`.
- Hver forklaring er knyttet til kort-id og starten av spørsmålsteksten. Endres eller flyttes et kort, faller forklaringen bort i stedet for å havne på feil kort.
- På flervalg legges forklaringen til begrunnelsen for riktig alternativ, slik at den vises både når du svarer riktig og feil.
- Eneste endring i `index.html` er én linje som laster den nye fila.
- Forklaringene til prosjektkortene («forsvar prosjektet») er holdt generelle. Bruk tallene og valgene fra din egen besvarelse der kortet beskriver en bestemt løsning.

## Elementmetoden: forståelse og sammenheng (07.12)

Nytt sett `fForst` med 32 kort som ikke spør «hva er X», men hvorfor, hva det brukes til og hvordan flere temaer henger sammen. Eksempler: hvorfor forskyvningen konvergerer før spenningen, hva du gjør med 600 MPa i et hjørne, hvorfor bonded kontakt i T-stubben ikke er konservativt, og hvorfor håndregningen av toppbjelken gir et intervall. Hvert kort har et svar som kan sies høyt, og en utdyping som kobler til A-ramma, øvingene og lysarkene. Kortene ligger i `verktoy/fem_sammenheng.py` og legges inn av `verktoy/fem_tillegg.py`. De ligger under temaet «Elementmetodens grunnlag» i Pugg og som eget punkt i planen.

## Elementmetoden: spørsmål uten henvisning til lysbilder (07.12)

Spørsmålstekstene i Elementmetoden viser ikke lenger til lysbildenummer, figurnummer eller tegningsnummer («Hvilke tre former for kvalitetskontroll står på lysbilde 10?»). På muntlig spørres det om faget, ikke om hva som står på et lysbilde. Hvert spørsmål står nå på egne bein, og der det trengs en figur, ligger den i spørsmålet.

- Tilleggskortene er omformulert i `verktoy/fem_tillegg.py`. Kilden står fortsatt under fasiten.
- Kortene i `bank_fem.js` fra før er ikke endret i fila. Ny ordlyd legges på når siden lastes, fra `bank_fem_forklaring.js` (listen `TEKST` i `verktoy/fem_forklaring_bygg.js`), og bare hvis den gamle teksten fortsatt står der.
- Fire tilleggskort uten figur i `fem_figurer.js` har egne skisser i `fem/img/egen_*.svg` (landgang, kilsveis, kasseprofil og A-ramma forfra) og feltet `figFor`, som viser figuren sammen med spørsmålet.

## Elementmetoden: Se og forstå (08.12)

Ny side `#seforsta` under Elementmetoden med fire 3D-modeller som kan spilles av steg for steg (`seforsta.js`, three.js fra `vendor/`):

- **Fra konstruksjon til resultat:** en utkrager fra geometri, via mesh, noder og deformasjon, til spenningsplott med grovt og fint mesh.
- **Plate med hull:** hvorfor meshet må være fint ved hullet, og hvordan toppspenningen konvergerer.
- **Bjelke, skall og solid:** samme plate modellert på tre måter, med antall noder og ligninger.
- **A-ramma:** kraftgangen, håndkontrollen av toppbjelken og momentarmen i tiltet posisjon.

Hvert steg har en forklaring, en setning du kan si på muntlig og en liten talltabell. Modellen kan snus og zoomes, deformasjonen kan skaleres, og spenningen kan vises per element eller glattet i nodene. Fargene og tallene er regnet med håndformler (bjelkeformelen og Kirsch-løsningen for hull i plate). De viser hvordan en elementanalyse oppfører seg, og er ikke resultater fra Ansys. Siden lagrer ingenting.

## Se og forstå: mesh, elementtype og orden (08.12)

To nye modeller i «Se og forstå» (`seforsta_mesh.js`):

- **Elementene på nært hold:** heksaeder og tetraeder av 1. og 2. orden med hjørnenoder og midtnoder, hva som skjer med kantene når elementene bøyes, og hvor Gausspunktene ligger.
- **Meshlab:** en utkrager regnet med en liten, ekte elementløser i nettleseren (plan spenning, firkant og trekant, 1. og 2. orden). Du velger form, orden og antall elementer, og ser nedbøyningen mot bjelketeorien, antall ligninger og spenningen slik elementene beskriver den. Firkant og trekant i 2D svarer til heksaeder og tetraeder i 3D.

Tallene i Meshlab er regnet, ikke lagt inn. Eksempel med fire elementer langs og ett over høyden: lineær firkant gir 59 % av nedbøyningen, lineær trekant 21 %, og begge 2. ordens elementene 97 %.

## Se og forstå: stivhetsmatrise, håndkontroll og singularitet (08.12)

Tre modeller til i «Se og forstå» (`seforsta_mer.js`), så siden nå har ni:

- **Fjærer og stivhetsmatrisen:** [F] = [K] × [r] for to fjærer. Elementmatrisene, sammenstillingen til global K, grensebetingelsen som stryker rad og kolonne, løsningen og likevektskontrollen. Matrisen vises med tall, og stivheter og kraft kan endres.
- **Bjelken du kontrollerer for hånd:** toppbjelken på A-ramma regnet med bjelkeelementer. Reaksjonskrefter, skjærkraft- og momentdiagram og nedbøyning for fritt opplagt, innspent og utkrager, med punktlast eller jevnt fordelt last. Med for få opplager vises stivlegemebevegelsen.
- **Singularitet:** en vinkel med skarpt innvendig hjørne, regnet med lineære firkantelementer. Tabellen viser spenningen i hjørnet (133, 171, 229 og 311 MPa for elementer på 200, 100, 50 og 25 mm) mot spenningen 200 mm unna, som holder seg rundt 60 MPa.

Knappene for modellene er gjort kompakte, og beskrivelsen av den valgte modellen står under knappene.

## Se og forstå: skarpt hjørne mot radius (08.12)

Singularitetsmodellen kan nå regnes med hjørnet avrundet til radius 100 mm. To nye steg og et valg under modellen. Tabellen viser begge side om side: skarpt hjørne gir 133, 171, 229 og 311 MPa for elementer på 200, 100, 50 og 25 mm, med radius gir det 111, 157, 189 og 209 MPa. Økningen vokser for det skarpe hjørnet og avtar med radius.

## Se og forstå: delt inn i temaer, med animasjonene fra Huskerommet (08.12)

«Se og forstå» åpner nå på en oversikt med seks temaer, de samme som rommene i Huskerommet: idealisering, elementvalg, mesh, laster og randbetingelser, løsning og resultatkontroll. Velger du et tema, ser du bare det som hører til:

- 3D-modellene for temaet (to til fire per tema, noen modeller ligger under flere temaer).
- De fem animasjonene fra det tilsvarende rommet i Huskerommet (`huskerom_anim.js`), med punktene og huskeknaggen fra `huskerom.js`. De går i sløyfe og kan pauses og startes på nytt.

Fra oversikten kan du også åpne alle ni 3D-modellene samlet. Temaene og hvilke modeller som hører til, står i listen `TEMAER` i `seforsta.js`. Filene til Huskerommet er ikke endret, de bare leses.

## Se og forstå: skarpt hjørne og radius side om side (08.12)

Singularitetsmodellen er bygd om. De to vinklene står nå ved siden av hverandre, og panelet har en graf over høyeste spenning i hjørnet mot elementstørrelse. Det er lagt til et femte meshnivå (12,5 mm) og valg av radius (50, 100 eller 150 mm). Løseren bruker båndlagret Cholesky, så det fineste nivået løses på under 0,1 s.

| Elementstørrelse | 200 mm | 100 mm | 50 mm | 25 mm | 12,5 mm |
|---|---|---|---|---|---|
| Skarpt hjørne | 133 | 171 | 229 | 311 | 424 |
| Radius 50 mm | for grovt | for grovt | 208 | 247 | 263 |
| Radius 100 mm | for grovt | 157 | 189 | 209 | 215 |
| Radius 150 mm | for grovt | for grovt | 180 | 193 | 197 |

Tallene er høyeste von Mises-spenning i MPa. «For grovt» betyr at elementene er for store til å legge noder i begge ender av buen.

## Se og forstå: fem modeller til (08.12)

Fem nye 3D-modeller (`seforsta_ekstra.js`), så siden nå har 14. Temaene er hentet fra en samling 2D-animasjoner Magnus hadde som forslag. Modellene er laget på nytt i 3D her, ikke kopiert.

- **Skallelementet innenfra** (Elementvalg): midtflaten, tykkelsen som et tall, de seks frihetsgradene vist én og én i node J, integrasjonspunktene, og membran pluss bøyning gjennom tykkelsen.
- **Kobling: solid mot bjelke eller skall** (Elementvalg): uten overlapp blir koblingen et hengsel, med overlapp overføres moment, og overlappen gir dobbelt materiale.
- **Elementkvalitet** (Mesh): ett element med skyvere for aspektforhold og vinkel, mot grensene under 3 og 45–135 grader.
- **Kontakt: bonded mot frictionless** (Laster og randbetingelser): en kloss på en plate i trekk, trykk og skyv.
- **T-stykket fra oblig skall** (Laster og randbetingelser, Resultatkontroll): moment FL/8 = 250 000 Nmm, bøyespenning 6M/(b·t²) for valgt tykkelse, minste tykkelse 6,12 mm, nedbøyning mot platetykkelse, og skallmodellen mot den virkelige skjøten med sveis.

Tallene i T-stykket er håndregning med bjelketeori. Elementkvalitet, kontakt og kobling er illustrasjoner av prinsippet, ikke beregninger.

## Se og forstå: fire modeller til og Roark rundt hullkanten (08.12)

Fire nye 3D-modeller (`seforsta_flere.js`), så siden nå har 18, og ett nytt steg i «Plate med hull».

- **Symmetri: hel og halv modell** (Idealisering): platen med hull klippes i symmetriplanet, med rullene som viser grensebetingelsen og lasten som halveres.
- **Euler-Bernoulli mot Timoshenko** (Elementvalg): samme utkrager etter de to teoriene, for lengde/høyde fra 1 til 20. For bjelken i øvingen gir Timoshenko 1,78 ganger nedbøyningen.
- **Averaged, unaveraged og elementsnitt** (Resultatkontroll, Løsning): samme resultat vist på tre måter, regnet med elementløseren. I kontrollpunktet gir 8 × 2 elementer 54,1 / 51,2 / 22,3 MPa, og 32 × 8 gir 56,5 / 55,5 / 47,7 MPa, mot 56,3 for hånd.
- **Lastpåføring: fordelt mot én node** (Laster og randbetingelser): regnet med elementløseren. Spenningen i lastnoden er 11, 22 og 44 MPa for tre mesh når lasten står i én node, mens spenningen midt på bjelken er den samme uansett.
- **Plate med hull**, nytt steg: stolper rundt hullkanten viser 1 − 2·cos 2θ, med 3σ på tvers av lasten og −σ i lastretningen.

## Elementmetoden tatt ut (11.12)

Muntlig eksamen i Elementmetoden er ferdig, og faget er tatt ut av plattformen, på samme måte som Mekanikk 1 ble tatt ut 07.12. Nå er det bare Matte 3B igjen.

- Fjernet fra siden: faget i menyen, på Hjem, i planen og kalenderen, Pugg, Prøvemuntlig, Forklaringsvideoer, Huskerom og «Se og forstå».
- Slettet: `bank_fem*.js`, `fem_figurer.js`, `huskerom*.js`, `videoer*.js`, `seforsta*.js`, mappene `fem/` og `lyd/`, `vendor/three.min.js` og `verktoy/fem_*`.
- Gamle lenker som `#pugg` og `#seforsta` går til Hjem.
- Historikk fra Elementmetoden som ligger i nettleseren eller i en historikkfil, røres ikke. Den brukes bare ikke lenger.
- Koden for Pugg, Prøvemuntlig og Huskerom står fortsatt i `index.html`, men kan ikke nås. Avsnittene over som beskriver Elementmetoden, gjelder ikke lenger.
- Alt ligger i git-historikken og kan hentes tilbake fra commiten før denne.

## Python-maler i matteøktene (11.12)

Når du løser en matteoppgave, står Python-malen for temaet i en stripe over oppgaven («Python-malen for dette»). Trykk «Øv på malen» for å fylle den inn der og da, som et hint mens du jobber med oppgaven. Malene finnes også samlet under Python-pugging → «Maler i øktene» (`#python-mal-<id>`).

- **12 maler** (`PM` i `index.html`): dobbeltintegral og tyngdepunkt, polar, kule og sylinder, dblquad og tplquad, PDE og Poisson, divergens og curl, potensial, flate og areal, fluks, linjeintegral, kurvelengde og varmelikningskode. Hver mal er et kjørbart program bygd på `formelarkpython.py`. Alle er kjørt i Python (sympy og scipy), og svaret står i kommentaren: 9/20 (Mai26 2), 19π/3 (Ord25 11), −8π (Ord25 8) og N = 46 (Ord25 12b) er de samme som i løsningsforslagene.
- **Hvilken mal:** økttemaet til oppgaven (`PM_TEMA`). Har temaet to maler, vises den som er forfalt eller på lavest nivå.
- **Fire nivåer (utfasing):** 1 = fyll inn nøkkelordene, 2 = fyll inn mer, 3 = fyll inn nesten alt, 4 = skriv hele malen fra minnet. Hull markeres `⟦n:svar¦alternativ⟧`. Det som ikke står på formelarket og er lettest å glemme (Jacobi, rekkefølgen i lambda, `.cross`, `.dot`), skjules først.
- **Hver mal viser** hva som står på arket og hva som må sitte.
- **Repetisjon:** alt riktig på første forsøk gir neste nivå og lengre tid til neste repetisjon (10 t, så ×2,5, aldri lenger enn halve tiden til eksamen). Intervallet vokser bare når malen var forfalt. Feil eller «Vis svaret» gir ny runde om 10 minutter, og «Vis svaret» tar ett nivå ned. Tilstanden lagres i samlingen `pugg` som `mal-<id>`, så den synkes og flettes som resten av historikken.
- **For vanskelig?** «Sett linjene i rekkefølge» (Parsons-oppgave) er hjelp ved behov. Den flytter ikke nivået opp.
- **Nivå 4** sammenligner kodelinje for kodelinje (linjer i samme parentes slås sammen, rekkefølgen i en import spiller ingen rolle). Er noe skrevet annerledes, men riktig, velger du «Ja, riktig».
- Stripen vises ikke i kontrolltester, diagnosen eller prøvemodus.
- **Grunnlag:** utfasede løste eksempler (Renkl og Atkinson), cloze-kort som i Anki, Parsons-oppgaver som hjelp ved behov (Hou, Ericson og Wang 2023: høyere effektivitet i øvingen og like god læring), og repetisjon midt i øvingen av det du holder på å glemme (Duolingo og Codecademy).

## Gjør og gjør igjen rett fra planen (11.12)

Du velger selv hva du gjør rett i planen, i tillegg til den automatiske prioriteringen, og du kan gjøre ferdige ting om igjen. Når to jobber sammen, trykker begge «Gjør» på det samme gjøremålet. Hver får resultatet i sin egen historikk, og ingenting synkes mellom brukerne.

- **«Gjør»** står på hvert gjøremål i Plan, på Hjem og i kalenderen. For en matteøkt starter akkurat den økten, ikke bare den som er anbefalt (`oktStartListe`). Øktløpet på Økt-siden har den samme knappen.
- **«Gjør igjen»** står på ferdige økter og oppgavesett under «Fullført» i Plan, og på dagens ferdige økter i Øktløpet. Ferdige økter hentes fra `ferdig` (med oppgavelista `qs`) og fra øktloggen (`planIgjen`), så også eldre økter er med (de siste 20).
- **Når du gjør noe igjen,** tas kladden i svarfeltene bort, så du starter med tomme felt. Historikken og de tidligere svarene i den beholdes.
- **Har du en økt i gang,** spør siden før den legger den bort. Velger du den samme økten, fortsetter du der du var.
- Det egne kortet «Velg oppgaver selv» på Økt-siden, som kom tidligere samme dag, er tatt bort igjen. Planen gjør den samme jobben.

## Python i oppgaven og enklere sider (11.12)

- Hver deloppgave der Python hjelper, har en «Python»-knapp ved siden av Hint, Vis kompendium og Fasit. Den åpner ett trinn om gangen: malen oppgaven bygger på, skjelettet (stegene i programmet, uten tall), og til slutt hele koden med kopier-knapp. Koden skrives i JupyterHub, og svaret føres inn i feltet. Når tre deloppgaver av samme type er løst, står det «Sett opp koden selv» før skjelettet.
- Koden ligger i `verktoy/pyq.js`. `node verktoy/pyq_bygg.js` kjører hvert program i Python, sammenligner utskriften med fasiten i `bank.js`, og limer blokken inn i `index.html` bare når alt stemmer (60 programmer i første runde: dobbeltintegral, polar, trippel/sylinder/kule, div og curl, fluks og Gauss).
- Stripa «Python-malen for dette» over oppgaven er fjernet. Malene øves fortsatt under Python-pugging.
- Enklere sider: Økt viser bare anbefalt økt og Start. «Velg en annen økt», «Pensum og framgang», «Prøveeksamen» og «Detaljer og innstillinger» (med øktlengde) er nedtrekk. Linjen med tema, vekt og score over oppgaven i en økt er fjernet. Hjem har mistet forklaringstekster, statuslinjene på fagkortet og «Eksamener og frister».

## Løs med Python i flere oppgaver (11.12)

- Knappen heter nå «Løs med Python» og åpner hint 1 (verktøyet), hint 2 (oppsettet steg for steg) og hele koden.
- 383 deloppgaver har kode: øving 2 til 6, repetisjonsøving 2 til 5, variantsettene (flate, Gauss, PDE-flervalg, varmelikningskode, blandet drill) og de tre prøveeksamenene. Nye typer: parametrisk flate, kurvelengde, linjeintegral, potensial, Green, Stokes og PDE ved innsetting.
- De korte eksamensoppgavene og variantsettene får koden bygd fra oppgaveteksten (`pyqAuto` i `verktoy/pyq.js`). `node verktoy/pyq_bygg.js` kjører alle programmene og limer bare inn når hver utskrift stemmer med fasiten.
- Uten Python-valg: øving 1 (forkunnskaper), rene kodeoppgaver, mengdetrening, utledninger og oppsettfelt der svaret er en grense.

## Hopp over fordi du kan den (11.12)

Når du går videre fra en oppgave i en økt uten riktig svar, er første valg «Jeg kan den». Da teller oppgaven nøytralt: den tas ut av temaets snitt, regnes ikke som bom, og kommer ikke igjen i øktene eller planen. Svarer du feil på den senere, er den tilbake som vanlig. Valget vises ikke i kontrolltester.

## Like gjøremål for alle, med farge per pensumdel (11.12)

Matteøktene i planen er en fast liste (`oktFast`): den bygges bare fra oppgavebanken og temaenes vekt, ikke fra historikken. Alle får samme økter, titler, varighet og rekkefølge. Det personlige er om økten er gjort (gjennomført, eller alle oppgavene løst eller merket «Jeg kan den») og hvilke dager øktene havner på, som følger studietiden hver enkelt har satt. Økt-siden anbefaler første økt i lista som ikke er gjort. Hvert tema har sin farge på prikken og temanavnet. Kontrolltester ligger ikke lenger som egne gjøremål, men kommer fortsatt først i øktene.

## Eksamensoppgavene først

Den faste øktlista i matte starter nå med eksamensoppgavene: oppgavetypene fra eksamenssettene (del 1-typene, parametrisk flate, fluks og Gauss, PDE-flervalg og varmelikningskoden), delt i økter per tema. Pensumøktene fra øvingene kommer etterpå, og legges ikke inn i planen før eksamensøktene har fått plass. En eksamensøkt er først gjort når alle oppgavene i den er løst riktig eller merket «Jeg kan den». Anbefalt økt tar bare med oppgavene som gjenstår. Lista er fortsatt lik for alle.

## Tydelig kilde på hver oppgave

Øverst i hver matteoppgave står det nå om den er en øvingsoppgave eller en eksamensoppgave, og hvor den kommer fra: «Øving 4, oppgave 5», «Repetisjonsøving 2, oppgave 3», «Prøveeksamen 1, oppgave 3» eller hvilke eksamensoppgaver den er samme type som (for eksempel eksamen 2025 oppgave 11). Eksamenstypene har nye tall. I planen heter øktene «Eksamensoppgaver: …» eller «Øvingsoppgaver: …».

Eksamensoppgavene viser også hvor stor del av eksamen oppgaven utgjør: 5,6 % (4 av 72 poeng) for del 1-typene og 12,5 % (9 av 72 poeng) for del 2-typene.

## Terp utledning med nedtrekk og oppgave 9-typene

- `bank_utl.js`: oppgave 10 fra eksamen 2025 (varmelikningen), kont. februar 2026 (konveksjon–diffusjon) og kont. mai 2026 (Maxwell), skrevet av med de samme nedtrekksalternativene som på eksamen. Fasiten for 2025 er den som er markert i løsningsforslaget. Løsningsforslagene for 2026 viser ikke svarene på oppgave 10, så de er satt ut fra øving 6 oppgave 9 og kompendiet.
- `bank_o9.js` (lages av `python3 verktoy/gen_o9.py`): oppgave 9 fra begge konteksamenene 2026 og fem til seks nye av hver type, alle svar kontrollert med sympy.
- På Økt-siden ligger nedtrekket «Terp eksamenstyper». «Terp» starter en økt med settet, de umestrede oppgavene først, og alternativene stokkes hver gang.
