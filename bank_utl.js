// Utledninger med nedtrekkslister: oppgave 10 fra eksamenssettene, skrevet av fra eksamen/*.pdf.
// Alternativene er de samme som på eksamen. Rekkefølgen stokkes hver gang oppgaven vises (bland:true).
(function(){
  const B = window.BVAR = window.BVAR || {sets:{}, questions:[]};
  const R = String.raw;
  B.sets.VU = {navn:'Utledning med nedtrekkslister (eksamen oppgave 10)', kort:'VU', fag:'matte',
    info:'Fyll inn de riktige alternativene · varmelikning, konveksjon–diffusjon og Maxwell · 9 poeng på eksamen'};
  const ref = (key, title, start, end) => ({key, title, start, end, focus:start, side:0});
  const R32 = ref('3.2', 'Bevaringslover', 135, 139), R313 = ref('3.1.3', 'Initial- og randbetingelser for PDE', 131, 134);
  const valg = (i, options, ans) => ({i, kind:'choice', bland:true, options, ans});
  const TEOREM = ["Gauss' teorem (divergensteorem)", 'Fubinis teorem', "Stokes' teorem", 'Greens teorem', 'Analysens fundamentalteorem'];
  const Q = (nr, o) => B.questions.push(Object.assign({id:'vVUq'+nr, oving:'VU', nr, status:'ny', maxp:9, topic:'bevaring', forel:'', sitat:null, fig:null, base:null, variant:true}, o));

  Q(1, {title:'Utledning av varmelikningen', kilde:'Eksamen 2025, oppgave 10',
    text: R`Under finner du en utledning av varmelikningen. Fyll inn de riktige alternativene.

Vi skal se på en bevaringslov for varme i et volum $\Omega$ med rand $\Gamma$. Vi ser på energibalansen i et kontrollvolum $\Omega_0$ inne i $\Omega$. La $\Gamma_0$ være randen til $\Omega_0$. Vi har

- $e = e(x,y,z,t)$ $[\mathrm{J\,m^{-3}}]$ er energitetthet i punktet $(x,y,z)$ ved tid $t$,
- $\mathbf J = \mathbf J(x,y,z,t)$ $[\mathrm{J\,m^{-2}\,s^{-1}}]$ er varmeflukstetthet, og
- $p = p(x,y,z,t)$ $[\mathrm{J\,m^{-3}\,s^{-1}}]$ er effekt fra varmekilder.

Prinsippet for bevaring av energi fra fysikk sier at
\[ \frac{d}{dt}\iiint_{\Omega_0} e\,dV = -\iint_{\Gamma_0}\mathbf J\cdot d\mathbf S + \iiint_{\Omega_0} p\,dV \]

Vi bruker nå {{f1}}

for å gjøre om integralet til likningen
\[ \iiint_{\Omega_0}\left(\frac{\partial e}{\partial t} + \nabla\cdot\mathbf J - p\right)dV = 0, \quad t>0 \]

Fortolkning av $\iiint_{\Omega_0}\nabla\cdot\mathbf J\,dV$ er {{f2}}

Siden $\Omega_0$ er {{f3}}

er ligningen ekvivalent med den grunnleggende varmelikningen
\[ \frac{\partial e}{\partial t} + \nabla\cdot\mathbf J = p, \quad t>0 \quad \text{i } \Omega. \]

Hvis $\vartheta$ er temperaturen i Kelvin (eventuelt i Celsius), og vi antar at materialet er homogent, vil varmeligningen kunne skrives på formen
\[ \frac{\partial\vartheta}{\partial t} - \nabla\cdot(\lambda\nabla\vartheta) + \nabla\cdot(\vartheta\mathbf v) = q. \]
Alle ledd i likningen har enhet $[\mathrm{K\,s^{-1}}]$. Her er $\lambda = \frac{k}{c\rho}$ den termiske diffusiviteten $[\mathrm{m^2\,s^{-1}}]$, $k$ er materialets termiske konduktivitet $[\mathrm{J\,m^{-1}\,s^{-1}\,K^{-1}}]$, $\rho$ er materialets massetetthet $[\mathrm{kg\,m^{-3}}]$, og $c$ er materialets spesifikke varmekapasitet $[\mathrm{J\,kg^{-1}\,K^{-1}}]$.

Siden vi har antatt at materialet er homogent, vil $c$ og $\rho$ være konstanter. Hvis vi også antar at materialet er isotropt, vil $k$, og dermed $\lambda$, være konstanter, slik at varmelikningen blir
\[ \frac{\partial\vartheta}{\partial t} - \lambda\nabla^2\vartheta + \nabla\cdot(\vartheta\mathbf v) = q. \]

Hvis vi antar at materialstrømmen ikke går gjennom randen $\Gamma$, så får vi {{f4}}

\[ k\frac{\partial\vartheta}{\partial\mathbf{\hat n}} + h(\vartheta - \vartheta_a) = 0 \quad \text{på } \Gamma, \]
hvor $h$ er varmeoverføringskoeffisient $[\mathrm{W\,m^{-2}\,K^{-1}}]$ og $k$ er materialets termiske konduktivitet.

Når systemet er perfekt isolert, dvs. $h = 0$, får vi som et spesialtilfelle en {{f5}}

Alle ledd i likningen har enhet $[\mathrm{W\,m^{-2}}]$.`,
    fields:[
      valg(1, TEOREM, TEOREM[0]),
      valg(2, ['bidrag av varmekilder i kontrollvolumet', 'varmeflukstetthet', 'endring av indre energi', 'konvektiv varmeoverføring', 'netto fluks ut av kontrollvolumet'], 'netto fluks ut av kontrollvolumet'),
      valg(3, ['stor', 'vilkårlig', 'området med rand', 'liten', 'lik hele området'], 'vilkårlig'),
      valg(4, ['dirichletbetingelsen', 'robinbetingelsen', 'neumannbetingelsen', 'cauchybetingelsen', 'stokesbetingelsen'], 'robinbetingelsen'),
      valg(5, ['cauchybetingelse', 'dirichletbetingelse', 'robinbetingelse', 'stokesbetingelse', 'neumannbetingelse'], 'neumannbetingelse')],
    hints:['Flateintegralet over $\\Gamma_0$ gjøres om til et volumintegral over $\\Omega_0$. Hvilket teorem kobler fluks ut av en lukket flate til divergens?',
      'Et integral som er null for alle kontrollvolum, gir at integranden er null. Hva må da gjelde for $\\Omega_0$?',
      'Randbetingelsen blander $\\vartheta$ og den normalderiverte. Med $h=0$ står bare den normalderiverte igjen.'],
    explain:"Gauss' teorem (divergensteorem) · netto fluks ut av kontrollvolumet · vilkårlig · robinbetingelsen · neumannbetingelse. Svarene er de som er markert i løsningsforslaget til eksamen 2025.",
    komp:'§3.2 Bevaringslover: Varmeligning', refs:[R32],
    steg:[{t:'Gauss gjør flate til volum', s:'$\\iint_{\\Gamma_0}\\mathbf J\\cdot d\\mathbf S = \\iiint_{\\Omega_0}\\nabla\\cdot\\mathbf J\\,dV$. Det er netto fluks ut av kontrollvolumet.', ref:'2.8'},
      {t:'Vilkårlig kontrollvolum', s:'Integralet er null for et vilkårlig $\\Omega_0$, så integranden må være null i hele $\\Omega$.', ref:'3.2'},
      {t:'Randbetingelsene', s:'Robin: $k\\,\\partial\\vartheta/\\partial\\mathbf{\\hat n} + h(\\vartheta-\\vartheta_a) = 0$. Med $h=0$ blir det Neumann: $\\partial\\vartheta/\\partial\\mathbf{\\hat n} = 0$.', ref:'3.1.3'}]});

  Q(2, {title:'Utledning av konveksjon–diffusjonslikningen', kilde:'Kont. februar 2026, oppgave 10',
    text: R`Under finner du en utledning av en konveksjon–diffusjonsligning. Fyll inn de riktige alternativene.

Vi skal se på et område $\Omega$ i rommet med rand $\Gamma$. La

- $c = c(x,y,z,t)$ $[\mathrm{mol/m^3}]$ betegne konsentrasjonen ved punktet $(x,y,z)$ $[\mathrm m]$ og tiden $t$ $[\mathrm s]$,
- $\mathbf j_c = c\,\mathbf v$ $[\mathrm{mol/(m^2\,s)}]$, der $\mathbf v = \mathbf v(x,y,z)$ $[\mathrm{m/s}]$ er hastighetsfeltet, betegne fluks på grunn av konveksjon, og
- $r = r(x,y,z)$ $[\mathrm{mol/(m^3\,s)}]$ være produksjonsraten til stoffet.

Da gjelder Ficks lov for fluks på grunn av diffusjon:
\[ \mathbf j_d = -\delta\nabla c \quad [\mathrm{mol/(m^2\,s)}] \]
der $\delta = \delta(x,y,z)$ $[\mathrm{m^2/s}]$ er diffusjonskoeffisienten. Bevaringsloven for stoffmengden innenfor et kontrollvolum $\Omega_0\subseteq\Omega$ med rand $\Gamma_0$ er gitt ved
\[ \frac{d}{dt}\iiint_{\Omega_0} c\,dV = -\iint_{\Gamma_0}(\mathbf j_c + \mathbf j_d)\cdot d\mathbf S + \iiint_{\Omega_0} r\,dV \]

Vi bruker nå {{f1}}

samt at kontrollvolumet $\Omega_0$ er vilkårlig, til å gjøre om integralet til likningen i differensialform:
\[ \frac{\partial c}{\partial t} + \operatorname{div}(\mathbf j_c) + \operatorname{div}(\mathbf j_d) = r, \quad \text{i } \Omega,\ t>0 \]

Siden $\Delta c = \nabla\cdot\nabla c$ kan vi omdanne ligningen ved hjelp av Ficks lov og {{f2}}

til en diffusjonslikning med konveksjon på formen
\[ \frac{\partial c}{\partial t} = \delta\Delta c + \nabla c\cdot(\nabla\delta - \mathbf v) + c\,\nabla\cdot\mathbf v \]

Ved $t=0$ velger vi en initialbetingelse $c(x,y,z,0) = c_i(x,y,z)$ («i» for indre). Dette er en såkalt {{f3}}

La oss se på randen $\Gamma$ til volumet. Vi lar $\mathbf{\hat n}$ betegne enhetsnormalvektoren som peker ut av $\Omega$. Vi antar at fluksen gjennom randen er proporsjonal med konsentrasjonsdifferansen $c - c_a$, hvor $c_a$ er stoffkonsentrasjonen utenfor $\Omega$. Dermed blir randbetingelsen
\[ (\mathbf j_d + \mathbf j_c)\cdot\mathbf{\hat n} = \kappa(c - c_a), \quad \kappa = \kappa(x,y,z,t)\ [\mathrm{mol/(m^2\,s)}]. \]

Vi antar at {{f4}}

og dermed gjelder at $\mathbf v\cdot\mathbf{\hat n} = 0$. Ligningen gir dermed opphav til en Robin randbetingelse på formen
\[ \delta\frac{\partial c}{\partial\mathbf{\hat n}} + \kappa(c - c_a) = 0 \quad \text{på } \Gamma. \]

Her er $\frac{\partial c}{\partial\mathbf{\hat n}} = \nabla c\cdot\mathbf{\hat n}$ den såkalte normalderiverte av $c$ og beskriver {{f5}}`,
    fields:[
      valg(1, TEOREM, TEOREM[0]),
      valg(2, ['produktregel for divergens', 'regler for divergens og kryssprodukt', "Gauss' teorem (divergensteorem)", 'c er tidsuavhengig', 'det faktum at divergens er lineær'], 'produktregel for divergens'),
      valg(3, ['cauchybetingelse', 'dirichletbetingelse', 'robinbetingelse', 'stokesbetingelse', 'neumannbetingelse'], 'cauchybetingelse'),
      valg(4, ['diffusjon skjer kun i området', 'området er i perfekt kontakt', 'fluks gjennom randen er lik 0', 'området er helt isolert', 'transport kun skjer i området'], 'transport kun skjer i området'),
      valg(5, ['rotasjon på randen', 'arbeid over randkurven', 'endringen normalt til randen', 'divergens på randflaten', 'energibevaring over randen'], 'endringen normalt til randen')],
    hints:['Samme første steg som i utledningen av varmelikningen: flateintegralet over $\\Gamma_0$ gjøres om til et volumintegral.',
      '$\\operatorname{div}(\\delta\\nabla c)$ og $\\operatorname{div}(c\\,\\mathbf v)$ er divergens av en skalar ganger et vektorfelt. Se identiteten på formelarket.',
      'Dirichlet, Neumann og Robin er betingelser på randen. Her er betingelsen gitt ved starttiden $t=0$. $\\mathbf v\\cdot\\mathbf{\\hat n} = 0$ betyr at hastighetsfeltet ikke frakter noe ut gjennom randen.'],
    explain:"Gauss' teorem (divergensteorem) · produktregel for divergens · cauchybetingelse · transport kun skjer i området · endringen normalt til randen. Løsningsforslaget til dette settet viser ikke svarene på oppgave 10, så de er satt ut fra øving 6 oppgave 9 (samme utledning) og kompendiet §3.1.3 og §3.2. Formlene er skrevet av slik de står i eksamenssettet.",
    komp:'§3.2 Bevaringslover', refs:[R32, R313],
    steg:[{t:'Gauss og vilkårlig kontrollvolum', s:'$\\iint_{\\Gamma_0}\\mathbf j\\cdot d\\mathbf S = \\iiint_{\\Omega_0}\\operatorname{div}\\mathbf j\\,dV$. Siden $\\Omega_0$ er vilkårlig, må integrandene være like.', ref:'2.8'},
      {t:'Produktregel for divergens', s:'$\\nabla\\cdot(f\\mathbf F) = f\\,\\nabla\\cdot\\mathbf F + \\nabla f\\cdot\\mathbf F$, brukt på $\\delta\\nabla c$ og på $c\\,\\mathbf v$.', ref:'3.2'},
      {t:'Betingelsene', s:'Initialbetingelse ved $t=0$: cauchybetingelse. På randen: transport skjer bare inne i området, så $\\mathbf v\\cdot\\mathbf{\\hat n}=0$, og vi står igjen med en Robin-betingelse.', ref:'3.1.3'}]});

  Q(3, {title:'Maxwells likninger', kilde:'Kont. mai 2026, oppgave 10',
    text: R`Maxwells likninger beskriver hvordan tidsavhengige vektorfelter $\mathbf E(\mathbf x,t)$ og $\mathbf B(\mathbf x,t)$, som representerer henholdsvis elektrisk og magnetisk feltstyrke, er relatert til ladningstetthet $\rho(\mathbf x,t)$ og strømtetthet $\mathbf J(\mathbf x,t)$. På differensialform er disse likningene gitt som
\[ \nabla\cdot\mathbf E = \rho, \qquad \nabla\cdot\mathbf B = 0 \qquad (\star) \]
\[ \nabla\times\mathbf E = -\frac{\partial\mathbf B}{\partial t}, \qquad \nabla\times\mathbf B = \mathbf J + \frac{\partial\mathbf E}{\partial t} \qquad (\star\star) \]
Her er divergens «$\nabla\cdot$» og curl «$\nabla\times$» beregnet med hensyn til variabelen $\mathbf x$.

Maxwells likninger er et system av {{f1}}

lineære partielle differensiallikninger.

Anta nå at $S$ er en flate med rand $C$. Da beskriver de to integralene $\int_C\mathbf E\cdot d\mathbf r$ og $\iint_S\mathbf B\cdot d\mathbf S$ {{f2}}

Vi antar at Maxwells likninger gjelder og bruker {{f3}}

i samråd med $(\star\star)$ for å finne at
\[ \int_C\mathbf E\cdot d\mathbf r = \iint_S(\nabla\times\mathbf E)\cdot d\mathbf S = \iint_S -\frac{\partial\mathbf B}{\partial t}\cdot d\mathbf S \]
Hvis vi antar at det er lov å trekke $\frac{\partial}{\partial t}$ ut av integralet, får vi Faradays lov på integralform:
\[ \int_C\mathbf E\cdot d\mathbf r = -\frac{\partial}{\partial t}\iint_S\mathbf B\cdot d\mathbf S. \]

Vi skal nå anta at feltene er statiske, dvs. de er tidsuavhengige, og dermed forsvinner de tidsderiverte. I tillegg skal vi anta at $\mathbf E = -\nabla\phi$ for en tidsuavhengig funksjon $\phi:\mathbb R^3\to\mathbb R$. Dermed gir Maxwells likninger:
\[ \rho = \nabla\cdot\mathbf E = \nabla\cdot\nabla\phi = \Delta\phi \]
\[ \Rightarrow\quad \Delta\phi = \rho \]

Dette er en {{f4}}

for $\phi$. Vi kan løse den for enkle tredimensjonale volumer $\Omega$ med rand $\partial\Omega$. For å finne en entydig løsning til $\Delta u = f$ på $\Omega$ kan vi kreve $\frac{\partial u}{\partial\mathbf{\hat n}} = -f$ (hvor den deriverte er den såkalte normalderiverte), og betingelsen er en {{f5}}`,
    fields:[
      valg(1, ['blandet orden', 'tredje ordens', 'andre ordens', 'første ordens'], 'første ordens'),
      valg(2, ['spenning rundt C og magnetisk fluks gjennom S', 'ladningstetthet rundt C og strømtetthet på S', 'elektrisk feltstyrke og magnetisk feltstyrke', 'elektrisk fluks gjennom C og magnetisk arbeid rundt S', 'elektrisk fluks gjennom C og magnetisk feltstyrke'], 'spenning rundt C og magnetisk fluks gjennom S'),
      valg(3, ['Fubinis teorem', 'Analysens fundamentalteorem', "Gauss' teorem (divergenssetning)", "Stokes' teorem", 'Greens teorem'], "Stokes' teorem"),
      valg(4, ['varmelikning', 'flukslikning', 'Poisson-likning', 'diffusjonslikning', 'bølgelikning'], 'Poisson-likning'),
      valg(5, ['Cauchybetingelse', 'Dirichletbetingelse', 'Robinbetingelse', 'Stokesbetingelse', 'Neumannbetingelse'], 'Neumannbetingelse')],
    hints:['Se på likningene: hvor mange ganger er feltene derivert i hvert ledd?',
      'Et linjeintegral rundt en lukket kurve $C$ gjøres om til et flateintegral av curl over $S$. Hvilket teorem er det?',
      '$\\Delta\\phi = \\rho$ har ingen tidsderivert og en kjent høyreside. Betingelsen på randen gir verdien til den normalderiverte.'],
    explain:"første ordens · spenning rundt C og magnetisk fluks gjennom S · Stokes' teorem · Poisson-likning · Neumannbetingelse. Løsningsforslaget til dette settet viser ikke svarene på oppgave 10, så de er satt ut fra kompendiet: Stokes' teorem §2.9, Poisson-ligningen §3.3.5 og randbetingelser §3.1.3. Formlene er skrevet av slik de står i eksamenssettet.",
    komp:"§2.9 Stokes' teorem; §3.3.5 Poisson-ligningen", refs:[ref('2.9', "Stokes' teorem", 117, 120), ref('3.3.5', 'RVP i 2D: Laplace- og Poisson-ligningen', 148, 149), R313],
    steg:[{t:'Orden', s:'Alle ledd i $(\\star)$ og $(\\star\\star)$ har bare førstederiverte, så systemet er av første orden.', ref:'3.1.3'},
      {t:"Stokes' teorem", s:'$\\int_C\\mathbf E\\cdot d\\mathbf r = \\iint_S(\\nabla\\times\\mathbf E)\\cdot d\\mathbf S$. Linjeintegralet av $\\mathbf E$ rundt $C$ er spenningen, og $\\iint_S\\mathbf B\\cdot d\\mathbf S$ er magnetisk fluks gjennom $S$.', ref:'2.9'},
      {t:'Poisson og Neumann', s:'$\\Delta\\phi = \\rho$ er en Poisson-likning. En betingelse på den normalderiverte på randen er en Neumannbetingelse.', ref:'3.3.5'}]});
})();
