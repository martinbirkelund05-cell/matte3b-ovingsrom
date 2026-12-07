// Huskerom for Elementmetoden: ett hus, seks rom som følger gangen i en elementanalyse.
// Hvert rom har de samme fem plassene, alltid i samme rekkefølge: døra, vinduet, bordet, hylla, veggen.
// På hver plass står én ting (bildet) som bærer ett tema. `temaer` kobler rommet til kortene i Pugg.
window.HUSKEROM = {
  plasser: [
    {navn:'Døra', x:13, y:76},
    {navn:'Vinduet', x:30, y:20},
    {navn:'Bordet', x:50, y:56},
    {navn:'Hylla', x:72, y:20},
    {navn:'Veggen', x:88, y:70},
  ],
  rom: [
    {id:'ideal', navn:'Inngangen', steg:'Idealisering', farge:'#8a6d3b', temaer:['f-rep','f-prosj'], ting:[
      {ikon:'🚪', bilde:'På døra henger en lapp med ett spørsmål skrevet i rød tusj.', tittel:'Problemformulering', punkter:['Hva skal analysen svare på, og hvilke krav gjelder (tillatt spenning, nedbøyning)?','Svaret styrer alt videre: forenklinger, elementtype og hvor meshet må være fint.']},
      {ikon:'🌧️', bilde:'Utenfor vinduet står den ekte konstruksjonen ute i regnet.', tittel:'Hvordan fungerer det i praksis?', punkter:['Hvor kommer lasten fra, og hvilken vei går den ned til opplagrene (lastveien)?','Modellen skal ligne virkeligheten der det betyr noe for svaret.']},
      {ikon:'✂️', bilde:'På bordet ligger en saks som klipper små hull og avrundinger bort fra en tegning.', tittel:'Realistiske forenklinger', punkter:['Fjern detaljer som ikke påvirker det du skal finne.','Enkel modell av helheten, finere mesh eller egen delmodell bare der det trengs.','Hver forenkling er et kompromiss som du må kunne forsvare.']},
      {ikon:'🪞', bilde:'På hylla står et speil som viser halve rommet.', tittel:'Symmetri', punkter:['Krever symmetri i geometri, materiale, opplagre og last.','Halv- eller kvartmodell sparer regnetid, og lasten deles tilsvarende.','Symmetriplanet holdes fast mot bevegelse vinkelrett på planet.']},
      {ikon:'✏️', bilde:'På veggen er en bjelke regnet ut med blyant.', tittel:'Håndoverslag først', punkter:['Finn størrelsesorden på spenning og nedbøyning før du modellerer: likevekt, σ = M/W og bjelkeformler.','Da har du noe å kontrollere resultatet mot.']},
    ]},
    {id:'element', navn:'Verkstedet', steg:'Elementvalg', farge:'#1f6f78', temaer:['f-bjelke','f-skall','f-solid'], ting:[
      {ikon:'📏', bilde:'En lang linjal står lent mot dørkarmen.', tittel:'Bjelkeelement', punkter:['En linje, der tverrsnittet er en egenskap.','6 frihetsgrader per node: 3 translasjoner og 3 rotasjoner.','Antar at plane tverrsnitt forblir plane.','Gir snittkrefter (N, V, M) og nominelle spenninger, ikke lokale spenninger i knutepunkt.','Eksempel: A-rammen i semesteroppgaven.']},
      {ikon:'📄', bilde:'Et papirark er teipet på vindusruta.', tittel:'Skallelement', punkter:['En flate i midtplanet, der tykkelsen er en egenskap.','6 frihetsgrader per node.','Passer når tykkelsen er liten mot de andre målene.','Gir membran- og bøyespenning. Les av Top og Bottom, ikke bare Middle.','Eksempel: lekteren i semesteroppgaven.']},
      {ikon:'🧱', bilde:'En murstein ligger midt på bordet.', tittel:'Solidelement', punkter:['Et volum.','3 frihetsgrader per node: bare translasjoner, ingen rotasjoner.','For massive deler, tredimensjonal spenningstilstand og kontakt.','Dyrt: halvert elementstørrelse gir omtrent åtte ganger så mange elementer.','Eksempel: flensen i semesteroppgaven.']},
      {ikon:'🪵', bilde:'På hylla ligger en lang, tynn list ved siden av en kort, tykk kloss.', tittel:'Euler-Bernoulli mot Timoshenko', punkter:['Euler-Bernoulli: bare bøyning. God for slanke bjelker.','Timoshenko tar også med skjærdeformasjon.','For korte, høye bjelker (lav L/h) gir Euler-Bernoulli for liten nedbøyning.']},
      {ikon:'🧩', bilde:'På veggen henger et puslespill der brikkene må gripe i hverandre.', tittel:'Koble elementtyper', punkter:['Skallflater må dele noder i skjøten, ellers henger de ikke sammen.','Ulike frihetsgrader må kobles riktig, for eksempel skall mot solid.','Et moment på solid må settes på som kraftpar eller fordeles over en flate.']},
    ]},
    {id:'mesh', navn:'Vevstua', steg:'Mesh', farge:'#5b4b8a', temaer:['f-mesh'], ting:[
      {ikon:'🕸️', bilde:'Et fiskegarn henger i døråpningen, tett nederst og grovt øverst.', tittel:'Elementstørrelse', punkter:['Fint mesh der spenningen endrer seg raskt (hull, radier), grovt ellers.','Meshet må også beskrive geometrien: nok elementer rundt et hull.']},
      {ikon:'〰️', bilde:'Gardinstanga i vinduet er rett i den ene enden og bøyd i den andre.', tittel:'Lineære mot kvadratiske elementer', punkter:['Første orden: noder bare i hjørnene og rette kanter.','Andre orden: midtnoder på kantene, kan beskrive krumme felt.','Andre orden er bedre i bøyning og ved gradienter, men gir flere frihetsgrader.']},
      {ikon:'🔬', bilde:'På bordet står et forstørrelsesglass ved siden av en stige.', tittel:'h- og p-forfining', punkter:['h-forfining: mindre elementer (forstørrelsesglasset).','p-forfining: høyere polynomgrad i elementene (stigen).','Begge gir flere frihetsgrader og bedre nøyaktighet.']},
      {ikon:'📈', bilde:'På hylla ligger en kurve som flater ut mot høyre.', tittel:'Konvergens', punkter:['Forfin til resultatet slutter å endre seg.','Forskyvning konvergerer først, spenning senere.','Kontroller konvergens der du leser resultatet, og for hvert lasttilfelle.']},
      {ikon:'🔒', bilde:'På veggen henger en hengelås på en tynn planke som nekter å bøye seg.', tittel:'Låsing og elementkvalitet', punkter:['Shear locking: første ordens elementer blir for stive i bøyning.','Kur: andre ordens elementer, eller flere elementer over tykkelsen.','Unngå lineære tetraedre og sterkt forvridde elementer.']},
    ]},
    {id:'rand', navn:'Kaia', steg:'Laster og randbetingelser', farge:'#2f6f4e', temaer:['f-rand','f-kontakt'], ting:[
      {ikon:'⚓', bilde:'Et anker holder døra fast i gulvet.', tittel:'Opplagre', punkter:['Hold modellen fast nok, men ikke mer enn virkeligheten gjør.','For mange låste frihetsgrader gir en for stiv modell og krefter til opplagre som ikke finnes.','Fast innspenning av en hel kant hindrer også tverrkontraksjon og gir kunstige topper i hjørnene.']},
      {ikon:'🧊', bilde:'Et isflak siger forbi vinduet uten at noe holder det igjen.', tittel:'Stivlegemebevegelse', punkter:['For få randbetingelser: modellen kan flytte seg uten motstand.','Da er stivhetsmatrisen singulær, og likningene har ingen entydig løsning.','I 3D må seks stivlegemebevegelser hindres.']},
      {ikon:'📌', bilde:'En tegnestift står med spissen ned i bordplata.', tittel:'Laster', punkter:['En punktlast i én node gir en singularitet. Fordel lasten på en kant eller flate.','Lasten skal stå der den virker, med riktig retning og størrelse.','Et stykke unna betyr det lite hvordan lasten er fordelt (Saint-Venant).']},
      {ikon:'🤝', bilde:'På hylla ligger tre par hender: ett limt sammen, ett som glir, ett som slipper taket.', tittel:'Kontakt', punkter:['Bonded og No Separation er lineære.','Frictionless, Rough og Frictional kan åpne seg og er ikke-lineære.','Bonded der platene egentlig åpner seg, gir for stiv forbindelse og for små boltkrefter.']},
      {ikon:'🔩', bilde:'En bolt i veggen strammes til plata rundt den vipper.', tittel:'Bolter og hevarm', punkter:['Forspenning klemmer platene sammen.','Hevarmvirkning (prying): en tynn flens vipper og øker boltkraften utover last delt på antall bolter.','Kontakt tar bare trykk, aldri strekk.']},
    ]},
    {id:'los', navn:'Maskinrommet', steg:'Løsning: K · r = R', farge:'#8a3b3b', temaer:['f-grunn'], ting:[
      {ikon:'🧮', bilde:'På døra står en likning med tre bokstaver.', tittel:'Likningen K · r = R', punkter:['K er stivhetsmatrisen, r er forskyvningene i nodene og R er lastene.','Skrives også K · u = F.','Programmet løser for forskyvningene. Alt annet regnes ut etterpå.']},
      {ikon:'🧵', bilde:'I vinduet henger små fjærer på rad, knyttet sammen i endene.', tittel:'Stivhetsmatrisen', punkter:['Hvert element har sin egen stivhet, som en fjær. For en stav er k = EA/L.','Elementmatrisene settes sammen i nodene til den globale K.','Stivheten avhenger av materiale, geometri og elementtype.']},
      {ikon:'⛓️', bilde:'På bordet ligger en kjede med tre ledd, og det første leddet drar de to andre.', tittel:'Forskyvning, tøyning, spenning', punkter:['Rekkefølgen er forskyvning, så tøyning, så spenning.','Tøyning er den deriverte av forskyvningen, og spenning er E ganger tøyning.','Derfor er spenninger mindre nøyaktige enn forskyvninger.','Reaksjonskreftene regnes ut til slutt.']},
      {ikon:'➕', bilde:'På hylla står to like lodd oppå hverandre.', tittel:'Lineær analyse', punkter:['Dobbel last gir dobbel forskyvning og dobbel spenning.','Superposisjon: lasttilfeller kan legges sammen.','Forutsetter små forskyvninger, lineært materiale og kontakt som ikke endrer seg.']},
      {ikon:'🔁', bilde:'På veggen går en trapp i ring, trinn for trinn.', tittel:'Ikke-lineær løsning', punkter:['Kontakt som åpner seg, flyt og store forskyvninger gjør at stivheten avhenger av løsningen.','Lasten settes på i steg, og programmet itererer til likevekt (Newton-Raphson).','Tar lengre tid, og resultatene kan ikke skaleres eller legges sammen.']},
    ]},
    {id:'kontroll', navn:'Kontrollrommet', steg:'Resultatkontroll', farge:'#0f6cbf', temaer:['f-post','f-fast'], ting:[
      {ikon:'⚖️', bilde:'En skålvekt i døråpningen står helt i balanse.', tittel:'Reaksjonskrefter', punkter:['Summen av reaksjonskreftene skal være lik påført last.','Avslører feil i enheter, størrelse og retning.','Sier ingenting om meshet er fint nok.']},
      {ikon:'🎈', bilde:'En ballong i vinduet er blåst opp til en overdreven form.', tittel:'Deformasjonsfiguren', punkter:['Se på den deformerte formen først: ser den fysisk rimelig ut?','Sammenlign nedbøyningen med håndoverslaget.']},
      {ikon:'🌋', bilde:'På bordet står en vulkan som vokser hver gang du ser nøyere på den. Ved siden av ligger en rund stein som holder høyden.', tittel:'Singularitet mot spenningskonsentrasjon', punkter:['Singularitet (vulkanen): skarpt hjørne, punktlast eller fast kant. Spenningen øker uten grense når meshet forfines, og tallet kan ikke brukes.','Spenningskonsentrasjon (steinen): hull eller radius. Konvergerer mot en endelig verdi.','Les spenningen et stykke unna singulariteten, eller modeller radien.']},
      {ikon:'🎨', bilde:'På hylla står to malerier: ett som er glattet ut, og ett med skarpe ruter.', tittel:'Hvilken spenning leser du?', punkter:['Stor forskjell mellom averaged og unaveraged betyr for grovt mesh eller en singularitet.','Von Mises brukes mot flyt i duktile materialer, men er alltid positiv.','Bruk hovedspenninger når fortegnet betyr noe: knekking, utmatting og sprø materialer.']},
      {ikon:'📋', bilde:'På veggen henger en sjekkliste med stempel.', tittel:'Dokumentasjon', punkter:['Program og versjon, enheter, materiale, elementtype, mesh, laster og randbetingelser.','Forenklingene, og hva de koster.','Analysen skal kunne gjentas og kontrolleres av andre.','Størst feilkilde er idealiseringen, ikke løseren.']},
    ]},
  ],
};
