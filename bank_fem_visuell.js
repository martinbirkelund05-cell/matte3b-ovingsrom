// Visuelle pugge-oppgaver for Elementmetoden (08.12.2026): flervalg der alternativene er figurer, og egne skisser i spørsmålene.
// Et alternativ som er en figur skrives som '[[fig:navn]]', og figuren ligger i window.FEM_VFIG[navn] (viewBox 0 0 240 150).
// Figurene har ingen tekst som røper svaret. Forklaringen kommer først etter at du har svart.
// Format per rad: [tema, tittel, spørsmål, [riktig, feil, ...], [hvorfor riktig, hvorfor feil, ...], figur i spørsmålet (valgfri)]
(function(){
const B = window.BANK_FEM; if(!B) return;
const K = '#1b1f24', BL = '#1c6fd1', R = '#d9480f', G = '#8a949e', LYS = '#dbe9fb';
const V = inn => `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">${inn}</svg>`;
const S6 = inn => `<svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15">${inn}</svg>`;
const li = (x1,y1,x2,y2,c=K,w=2,d)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const st = (d,c=K,w=2,f='none',x='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const tx = (x,y,s,c=K,a='middle',z)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}"${z?` font-size="${z}"`:''}>${s}</text>`;
const pkt = (x,y,r=4.5,c=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const ring = (x,y,r=11)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${R}" stroke-width="3"/>`;
function pil(x1,y1,x2,y2,c=R,w=2.5,h=8){ const a = Math.atan2(y2-y1, x2-x1), bx = x2 - h*Math.cos(a), by = y2 - h*Math.sin(a), nx = -Math.sin(a)*h*0.5, ny = Math.cos(a)*h*0.5;
  return li(x1,y1,bx,by,c,w) + `<path d="M${x2} ${y2}L${(bx+nx).toFixed(1)} ${(by+ny).toFixed(1)}L${(bx-nx).toFixed(1)} ${(by-ny).toFixed(1)}z" fill="${c}"/>`; }
const ledd = (x,y,s=1)=>st(`M${x} ${y}l${-7*s} ${12*s}h${14*s}z`,K,1.6*s) + li(x-10*s,y+15*s,x+10*s,y+15*s,K,1.6*s);
const rulle = (x,y,s=1)=>st(`M${x} ${y}l${-7*s} ${12*s}h${14*s}z`,K,1.6*s) + `<circle cx="${x-4*s}" cy="${y+15*s}" r="${2.6*s}" fill="none" stroke="${K}" stroke-width="${1.3*s}"/><circle cx="${x+4*s}" cy="${y+15*s}" r="${2.6*s}" fill="none" stroke="${K}" stroke-width="${1.3*s}"/>` + li(x-10*s,y+19*s,x+10*s,y+19*s,K,1.6*s);
function vegg(x,y1,y2,dir=-1,s=1){ let h = li(x,y1,x,y2,K,2.5*s); for(let y=y1+4*s; y<=y2; y+=8*s) h += li(x,y,x+dir*8*s,y-6*s,K,1.2*s); return h; }
function gulv(y,x1,x2){ let h = li(x1,y,x2,y,K,2); for(let x=x1+6; x<=x2; x+=10) h += li(x,y,x-6,y+7,K,1.1); return h; }
const kurve = (fn, x0, x1, n=40)=>'M' + Array.from({length:n+1}, (_, i)=>{ const s = i/n; return (x0+(x1-x0)*s).toFixed(1)+' '+fn(s).toFixed(1); }).join('L');

// ---------- momentdiagram og skjærkraftdiagram (bare diagrammet, bjelken står i spørsmålet)
const akseFO = y => li(30,y,210,y,G,1.5) + st(`M30 ${y}l-5 8h10z`,G,1.2) + st(`M210 ${y}l-5 8h10z`,G,1.2);
const akseUt = y => li(30,y,210,y,G,1.5) + vegg(30,y-16,y+16);
const flate = d => st(d, BL, 2.2, LYS);
const F = {};
F.mTrekant = V(flate('M30 45L120 108L210 45z') + akseFO(45));
F.mParabel = V(flate('M30 45Q120 171 210 45z') + akseFO(45));
F.mKonst = V(flate('M30 45V100H210V45z') + akseFO(45));
F.mSkjev = V(flate('M30 45L210 108V45z') + akseFO(45));
F.uInnsp = V(flate('M30 105V42L210 105z') + akseUt(105));
F.uFri = V(flate('M30 105L210 42V105z') + akseUt(105));
F.uParabel = V(flate('M30 105V42Q80 105 210 105z') + akseUt(105));
F.uKonst = V(flate('M30 105V55H210V105z') + akseUt(105));
F.vSprang = V(flate('M30 75V45H120V75z') + flate('M120 75V105H210V75z') + akseFO(75));
F.vLin = V(flate('M30 75V45L120 75z') + flate('M120 75L210 105V75z') + akseFO(75));
F.vTrekant = V(flate('M30 75L120 30L210 75z') + akseFO(75));
F.vKonst = V(flate('M30 75V45H210V75z') + akseFO(75));

// ---------- nedbøyningsform for utkrager
const utk = fn => V(vegg(30,20,80) + li(30,50,200,50,G,1.5,'5 4') + st(kurve(fn,30,200), BL, 3.5) + pil(200,12,200,fn(1)-4));
F.dRiktig = utk(s=>50+62*(3*s*s-s*s*s)/2);
F.dRett = utk(s=>50+62*s);
F.dBuk = utk(s=>50+42*Math.sin(Math.PI*s));
F.dFlater = utk(s=>50+62*(1-(1-s)*(1-s)));

// ---------- opplagring
const bj = (a,b) => V(li(40,70,200,70,K,5) + pil(120,28,120,64) + a + b);
F.oLeddRulle = bj(ledd(40,74), rulle(200,74));
F.oRulleRulle = bj(rulle(40,74), rulle(200,74));
F.oLedd = bj(ledd(40,74), '');
F.oInnspent = bj(vegg(40,48,92), vegg(200,48,92,1));

// ---------- symmetri: kvart plate med hull. Kuttkantene er venstre kant og underkanten
const kvart = st('M60 30H190V110H95A35 35 0 0 0 60 75z', K, 2, '#eef3f8') + [42,58,74,90,102].map(y=>pil(190,y,214,y,R,2,6)).join('');
const hjulV = [36,50,64].map(y=>`<circle cx="55" cy="${y}" r="3.5" fill="none" stroke="${K}" stroke-width="1.4"/>`).join('') + li(50,30,50,75,K,2);
const hjulH = [106,128,150,172].map(x=>`<circle cx="${x}" cy="115" r="3.5" fill="none" stroke="${K}" stroke-width="1.4"/>`).join('') + li(95,120,190,120,K,2);
const fastH = (()=>{ let h = ''; for(let x=100; x<=188; x+=9) h += li(x,111,x-6,119,K,1.2); return h + li(95,111,190,111,K,3); })();
F.sRiktig = V(kvart + hjulV + hjulH);
F.sFast = V(kvart + vegg(60,30,75) + fastH);
F.sEn = V(kvart + hjulV);
F.sFastEn = V(kvart + vegg(60,30,75));

// ---------- mesh på plate med hull
const plate = xs => V(st('M20 35H220V115H20z', K, 2, '#eef3f8') + xs.map(x=>li(x,35,x,115,K,1)).join('') + [55,75,95].map(y=>li(20,y,220,y,K,1)).join('') + `<circle cx="120" cy="75" r="18" fill="#fff" stroke="${K}" stroke-width="2"/>`);
F.nHull = plate([45,68,84,94,101,107,113,120,127,133,139,146,156,172,195]);
F.nEnder = plate([24,28,33,39,46,56,70,120,170,184,194,201,207,212,216]);
F.nGrov = plate([60,100,140,180]);
F.nEnSide = plate([70,120,160,180,192,200,206,211,215]);

// ---------- kurver
const akser = (xl, yl) => li(35,120,215,120,K,1.6) + li(35,120,35,18,K,1.6) + tx(125,140,xl,G) + `<text transform="translate(18 70) rotate(-90)" text-anchor="middle" fill="${G}">${yl}</text>`;
const graf = (fn, xl, yl, dots=7) => V(akser(xl, yl) + st(kurve(fn,45,205), BL, 2.8) + (dots ? Array.from({length:dots}, (_, i)=>pkt(45+160*i/(dots-1), fn(i/(dots-1)), 3.6, BL)).join('') : ''));
const EL = 'antall elementer', SP = 'spenning';
F.kFlat = graf(s=>112-78*(1-Math.exp(-4.5*s)), EL, SP);
F.kStiger = graf(s=>112-(8+82*Math.pow(s,1.25)), EL, SP);
F.kSikk = V(akser(EL, SP) + st('M45 80L72 40L98 95L125 45L152 100L178 40L205 90', BL, 2.8) + [[45,80],[72,40],[98,95],[125,45],[152,100],[178,40],[205,90]].map(p=>pkt(p[0],p[1],3.6,BL)).join(''));
F.kHopp = graf(s=>s<0.7 ? 95 : 95-200*(s-0.7), EL, SP);
F.kFaller = graf(s=>34+78*(1-Math.exp(-4.5*s)), EL, SP);
F.kKonstant = graf(s=>70, EL, SP);
const FO = 'forskyvning', LA = 'last';
F.lRett = graf(s=>115-85*s, FO, LA, 0);
F.lFlater = graf(s=>115-85*(1-Math.exp(-3.2*s))/0.96, FO, LA, 0);
F.lStivner = graf(s=>115-85*s*s, FO, LA, 0);
F.lKnekk = V(akser(FO, LA) + st('M45 115L110 45L205 45', BL, 2.8));

// ---------- spenningsfordeling over tverrsnittshøyden
const snitt = d => V(st('M96 25H120V125H96z', K, 1.6, '#eef3f8') + li(80,75,225,75,G,1.2,'5 4') + st(d, BL, 2.2, LYS) + li(120,25,120,125,K,2.4));
F.tLin = snitt('M120 25H185L55 125H120z');
F.tKonst = snitt('M120 25H180V125H120z');
F.tParabel = snitt('M120 25Q250 75 120 125z');
F.tNullBunn = snitt('M120 25H185L120 125z');
F.tKanter = snitt('M120 25H185Q55 75 185 125H120z');

// ---------- elementer
const noder = P => P.map(p=>pkt(p[0],p[1],5.5)).join('');
const fir = [[70,35],[170,35],[170,115],[70,115]], tre = [[120,28],[185,120],[55,120]];
const midt = P => P.map((p,i)=>{ const q = P[(i+1)%P.length]; return [(p[0]+q[0])/2, (p[1]+q[1])/2]; });
const elm = (P, m) => V(st('M'+P.map(p=>p.join(' ')).join('L')+'z', K, 2, '#eef3f8') + noder(m ? P.concat(midt(P)) : P));
F.eFir4 = elm(fir); F.eFir8 = elm(fir, true); F.eTre3 = elm(tre); F.eTre6 = elm(tre, true);
const form = P => V(st('M'+P.map(p=>p.join(' ')).join('L')+'z', K, 2.2, '#eef3f8'));
F.qKvadrat = form([[80,35],[160,35],[160,115],[80,115]]);
F.qLang = form([[25,66],[215,66],[215,84],[25,84]]);
F.qSkjev = form([[30,112],[110,112],[210,38],[130,38]]);
F.qSpiss = form([[40,112],[200,112],[124,38],[116,38]]);

// ---------- T-stub
const tst = (fl, by, sy) => V(gulv(118,25,215) + [78,162].map(x=>li(x,118,x,by-6,K,2.5) + st(`M${x-7} ${by-6}h14`,K,4)).join('') + st(fl, BL, 6) + li(120,sy,120,30,BL,6) + pil(120,26,120,6));
F.pHevarm = tst('M38 114C70 114 92 108 120 92C148 108 170 114 202 114', 104, 92);
F.pStiv = tst('M38 100H202', 96, 100);
F.pKanterOpp = tst('M38 92C70 110 95 114 120 114C145 114 170 110 202 92', 108, 114);
F.pIngen = tst('M38 114H202', 110, 114);

// ---------- plate med hull i strekk: hvor er spenningen størst?
const hull = P => V(st('M35 35H205V115H35z', K, 2, '#eef3f8') + `<circle cx="120" cy="75" r="20" fill="#fff" stroke="${K}" stroke-width="2"/>` + [50,75,100].map(y=>pil(35,y,12,y,G,2,6) + pil(205,y,228,y,G,2,6)).join('') + P.map(p=>pkt(p[0],p[1],6,R)).join(''));
F.hTopp = hull([[120,53],[120,97]]);
F.hSide = hull([[98,75],[142,75]]);
F.hEnde = hull([[41,75],[199,75]]);
F.hHjorne = hull([[41,41],[199,109]]);

// ---------- singularitet i L-formet del
const Lf = 'M50 25H100V85H190V125H50z', Lr = 'M50 25H100V70Q100 85 115 85H190V125H50z';
F.gInne = V(st(Lf, K, 2.2, '#eef3f8') + ring(100,85));
F.gYtre = V(st(Lf, K, 2.2, '#eef3f8') + ring(190,125));
F.gKant = V(st(Lf, K, 2.2, '#eef3f8') + ring(120,125));
F.gRadius = V(st(Lr, K, 2.2, '#eef3f8') + ring(105,80));

// ---------- geometrier
const boks = (x,y,w,h,d) => V(st(`M${x} ${y}h${w}v${h}h${-w}z`, K, 2, '#eef3f8') + st(`M${x} ${y}l${d} ${-d*0.6}h${w}l${-d} ${d*0.6}z`, K, 2, '#dbe4ee') + st(`M${x+w} ${y}l${d} ${-d*0.6}v${h}l${-d} ${d*0.6}z`, K, 2, '#c9d5e2'));
F.bPlate = boks(25,98,130,6,60);
F.bKloss = boks(70,55,70,65,34);
F.bStav = boks(15,80,190,12,14);
const utkBj = (L, h) => V(vegg(40,75-h/2-10,75+h/2+10) + st(`M40 ${75-h/2}h${L}v${h}h${-L}z`, K, 2, '#eef3f8') + pil(40+L,75-h/2-26,40+L,75-h/2-2));
F.cKort = utkBj(70, 70);
F.cMiddels = utkBj(120, 24);
F.cSlank = utkBj(170, 10);

window.FEM_VFIG = F;

// ---------- figurer i selve spørsmålet (viewBox 0 0 600 260)
const FF = window.FEM_FIG = window.FEM_FIG || {};
const b6 = S6(li(90,150,510,150,K,6) + ledd(90,154,1.6) + rulle(510,154,1.6));
const fo = ekstra => S6(li(90,150,510,150,K,6) + ledd(90,154,1.6) + rulle(510,154,1.6) + ekstra);
const figP = fo(pil(300,70,300,144,R,3.5,12) + tx(318,92,'P',R,'start',20));
const figQ = fo(li(90,96,510,96,R,2.5) + [90,150,210,270,330,390,450,510].map(x=>pil(x,96,x,144,R,2.5,9)).join('') + tx(300,82,'q',R,'middle',20));
const figU = S6(vegg(110,90,210,-1,1.8) + li(110,150,490,150,K,6) + pil(490,70,490,144,R,3.5,12) + tx(508,92,'P',R,'start',20));

const SRC = {doc:'Egne skisser til pugg', label:'bygger på bjelketeori og forelesningene i emnet'};
const T = '[[fig:';
const f = n => T + n + ']]';
const RAD = [
  ['f-rep','Momentdiagram: punktlast midt på','Fritt opplagt bjelke med punktlast P midt på. Hvilket momentdiagram er riktig?',
    ['mTrekant','mParabel','mKonst','mSkjev'],
    ['Riktig: momentet vokser rett fram fra null ved opplagrene til $PL/4$ under lasten. En punktlast gir rette linjer med knekk under lasten.','En parabel hører til jevnt fordelt last. En punktlast gir rette linjer.','Konstant moment krever et rent momentpar. Her er momentet null ved begge opplagrene.','Lasten står midt på, så toppen må ligge midt på. Ved opplagrene er momentet null.'], figP],
  ['f-rep','Momentdiagram: jevnt fordelt last','Fritt opplagt bjelke med jevnt fordelt last q. Hvilket momentdiagram er riktig?',
    ['mParabel','mTrekant','mKonst','mSkjev'],
    ['Riktig: jevn last gir en parabel med toppunkt $qL^2/8$ midt på.','Trekanten hører til en punktlast midt på.','Momentet er null ved begge opplagrene, så det kan ikke være konstant.','Last og opplagring er symmetrisk, så diagrammet må være symmetrisk.'], figQ],
  ['f-rep','Momentdiagram: utkrager','Utkrager med punktlast P ytterst. Hvilket momentdiagram er riktig? (Diagrammet tegnes på strekksiden.)',
    ['uInnsp','uFri','uParabel','uKonst'],
    ['Riktig: momentet er $P\\cdot L$ i innspenningen og faller rett til null under lasten. Strekksiden er oversiden.','Momentet er null i den frie enden, der lasten står, og størst i innspenningen.','Den krumme kurven hører til jevnt fordelt last. En punktlast gir en rett linje.','Armen til lasten endrer seg langs bjelken, så momentet kan ikke være konstant.'], figU],
  ['f-rep','Skjærkraftdiagram: punktlast midt på','Fritt opplagt bjelke med punktlast P midt på. Hvilket skjærkraftdiagram er riktig?',
    ['vSprang','vLin','vTrekant','vKonst'],
    ['Riktig: skjærkraften er konstant $P/2$ på hver side og gjør et sprang på P under lasten.','En rett skrå linje hører til jevnt fordelt last.','Dette er formen til momentdiagrammet, ikke skjærkraften.','Skjærkraften må skifte fortegn under lasten, ellers er ikke bjelken i likevekt.'], figP],
  ['f-bjelke','Nedbøyningsform: utkrager','Utkrager med punktlast ytterst. Hvilken nedbøyningsform er riktig?',
    ['dRiktig','dRett','dBuk','dFlater'],
    ['Riktig: i innspenningen er både forskyvning og helning null. Krumningen er størst der momentet er størst, altså ved veggen, og nedbøyningen er størst ytterst.','En knekk i innspenningen betyr at bjelken roterer der. En fast innspenning holder helningen lik null.','Denne formen hører til en bjelke som holdes i begge ender.','Her er helningen størst ved veggen og bjelken retter seg ut. Det er motsatt: helningen starter på null og øker utover.']],
  ['f-rand','Akkurat nok opplagring','Hvilken bjelke er holdt akkurat nok til at den ikke kan flytte seg som et stivt legeme, uten å være låst mer enn nødvendig?',
    ['oLeddRulle','oRulleRulle','oLedd','oInnspent'],
    ['Riktig: boltelageret holder to retninger og glidelageret én. Det gir tre fastholdinger for tre mulige stivlegemebevegelser i planet.','To glidelagre holder ingenting vannrett. Modellen kan gli sidelengs, og stivhetsmatrisen blir singulær.','Ett boltelager alene lar bjelken rotere fritt om lageret.','Innspent i begge ender er stabilt, men statisk ubestemt. Bjelken er låst mer enn nødvendig, og du får tvangskrefter.']],
  ['f-kontakt','Symmetri: kvartmodell av plate med hull','Platen med hull i strekk regnes som kvartmodell. Kuttkantene er venstre kant og underkanten. Små hjul betyr at kanten kan gli langs seg selv, men ikke flytte seg på tvers. Skravur betyr fast innspent. Hvilken modell har riktige randbetingelser?',
    ['sRiktig','sFast','sEn','sFastEn'],
    ['Riktig: på et symmetriplan er forskyvningen normalt på planet null, mens kanten er fri til å gli langs planet. Det gjelder begge kuttkantene.','Fast innspenning hindrer også bevegelse langs kanten. Da kan ikke platen trekke seg sammen på tvers, og du får spenninger som ikke finnes i den hele platen.','Underkanten er også et symmetriplan. Uten fastholding der er modellen dessuten fri til å flytte seg loddrett.','Én kuttkant mangler, og den andre er låst for hardt.']],
  ['f-mesh','Hvor skal meshet være fint?','Plate med hull i strekk. Hvilken meshfordeling er best?',
    ['nHull','nEnder','nGrov','nEnSide'],
    ['Riktig: spenningen endrer seg raskt rundt hullet, så der trengs små elementer. Lenger unna er spenningen jevn, og elementene kan være store.','Her brukes elementene der spenningen er jevn, mens området rundt hullet er grovt.','Jevnt grovt mesh fanger ikke toppen ved hullkanten.','Fint mesh bare ved den ene enden hjelper ikke på spenningskonsentrasjonen ved hullet.']],
  ['f-mesh','Hvilken kurve har konvergert?','Spenningen i et punkt er plottet mot antall elementer. Hvilken kurve viser et resultat som har konvergert?',
    ['kFlat','kStiger','kSikk','kHopp'],
    ['Riktig: kurven flater ut. Videre forfining endrer ikke resultatet nevneverdig.','Verdien stiger fortsatt for hvert mesh. Enten er meshet for grovt, eller så er punktet en singularitet.','Resultatet svinger uten å roe seg. Det har ikke konvergert.','Det siste meshet ga et stort hopp. Da kan du ikke si at resultatet har stabilisert seg.']],
  ['f-post','Singularitet i konvergensplottet','Du forfiner meshet i et skarpt innvendig hjørne og plotter spenningen der. Hvilken kurve får du i en lineær analyse?',
    ['kStiger','kFlat','kFaller','kKonstant'],
    ['Riktig: i en singularitet går spenningen teoretisk mot uendelig. Hver forfining gir høyere verdi, og kurven flater aldri ut.','En kurve som flater ut er en ekte spenningskonsentrasjon, for eksempel ved en radius.','Spenningen synker ikke når meshet blir finere i et skarpt hjørne.','Spenningen i et skarpt hjørne avhenger av elementstørrelsen. Det er nettopp kjennetegnet.']],
  ['f-fast','Bøyespenning over høyden','Hvordan fordeler bøyespenningen seg over høyden i et rektangulært tverrsnitt? Den stiplede linjen er nøytralaksen.',
    ['tLin','tKonst','tParabel','tNullBunn'],
    ['Riktig: $\\sigma = \\frac{M}{I}y$. Spenningen er null i nøytralaksen og vokser lineært til strekk på den ene siden og trykk på den andre.','Konstant spenning over høyden er ren aksialkraft, ikke bøyning.','Parabelen med topp i midten er skjærspenningen.','Nullpunktet ligger i nøytralaksen, som går gjennom tyngdepunktet, ikke i kanten.']],
  ['f-fast','Skjærspenning over høyden','Hvordan fordeler skjærspenningen seg over høyden i et rektangulært tverrsnitt?',
    ['tParabel','tLin','tKonst','tKanter'],
    ['Riktig: parabel med størst verdi i nøytralaksen, $\\tau_{maks} = 1{,}5\\,V/A$, og null i over- og underkant.','Den lineære fordelingen med null i midten er bøyespenningen.','$V/A$ er bare gjennomsnittet. Den virkelige fordelingen er ikke jevn.','Skjærspenningen må være null på de frie kantene oppe og nede.']],
  ['f-grunn','Andre ordens firkantelement','Hvilket element er et andre ordens (kvadratisk) firkantelement?',
    ['eFir8','eFir4','eTre6','eTre3'],
    ['Riktig: åtte noder, altså en ekstra node midt på hver kant. Da kan kantene krumme seg og spenningen variere lineært i elementet.','Fire noder, bare i hjørnene, er første ordens firkant.','Seks noder er andre ordens, men dette er en trekant.','Tre noder er første ordens trekant, det stiveste og minst nøyaktige elementet.']],
  ['f-mesh','Elementkvalitet','Hvilken elementform gir best kvalitet?',
    ['qKvadrat','qLang','qSkjev','qSpiss'],
    ['Riktig: jo nærmere et kvadrat, med sideforhold nær 1 og vinkler nær 90°, jo bedre regner elementet.','Stort sideforhold (aspect ratio) gir dårlig nøyaktighet.','Skjeve elementer har vinkler langt fra 90°.','En svært kort side gir spisse og butte vinkler, nesten en trekant.']],
  ['f-kontakt','T-stub: hevarmkraft','En T-stub med tynn flens er boltet til underlaget og trekkes opp i steget. Hvilken deformasjon gir hevarmkrefter (prying)?',
    ['pHevarm','pStiv','pKanterOpp','pIngen'],
    ['Riktig: flensen bøyer seg, og ytterkantene presses ned mot underlaget. Den kontaktkraften må bolten bære i tillegg, så boltekraften blir større enn halve lasten.','En stiv flens løfter seg jevnt. Da er det ingen kontakt i kantene, og hver bolt tar bare halve lasten.','Her løfter kantene seg, så det er ingen kontaktkraft der.','Boltene forlenges alltid litt når det trekkes i steget, så flensen kan ikke ligge helt i ro.']],
  ['f-grunn','Last og forskyvning i lineær analyse','Hvilken kurve for last mot forskyvning får du fra en lineær statisk analyse?',
    ['lRett','lFlater','lStivner','lKnekk'],
    ['Riktig: stivheten er konstant, så dobbel last gir dobbel forskyvning.','En kurve som flater ut viser at stivheten synker, for eksempel fordi materialet flyter. Det krever ikke-lineær analyse.','En kurve som blir brattere viser økende stivhet, for eksempel når en kontakt lukker seg. Det er også ikke-lineært.','En knekk til flat kurve er idealisert flyt. En lineær analyse kjenner ikke flytegrensen.']],
  ['f-skall','Størst spenning ved hullet','Plate med hull i strekk. Hvor er spenningen størst?',
    ['hTopp','hSide','hEnde','hHjorne'],
    ['Riktig: ved hullkanten, på tvers av lastretningen. Kraftlinjene må gå rundt hullet og pakkes sammen der. For et lite hull er $K_t \\approx 3$.','Rett foran og bak hullet i lastretningen er spenningen lav, fordi kraftlinjene går rundt.','Langt fra hullet er spenningen bare den nominelle.','Hjørnene på platen er ikke påvirket av hullet.']],
  ['f-post','Hvor oppstår singulariteten?','Delen er L-formet. Hvilket ringet punkt gir en singularitet i en lineær analyse?',
    ['gInne','gYtre','gKant','gRadius'],
    ['Riktig: et skarpt innvendig hjørne har radius null, og spenningen går teoretisk mot uendelig.','Et utvendig hjørne er nesten spenningsløst, fordi kreftene ikke går ut i spissen.','En rett, fri kant har ingen geometrisk diskontinuitet.','Med radius får du en spenningskonsentrasjon med en endelig verdi, som konvergerer når meshet forfines.']],
  ['f-grunn','Geometri for skallelementer','Hvilken del passer best for skallelementer?',
    ['bPlate','bKloss','bStav'],
    ['Riktig: tykkelsen er liten mot de to andre målene. Platen modelleres som en flate med tykkelsen som egenskap.','En kompakt del har samme størrelsesorden i alle tre retninger. Den modelleres med solid.','En lang, slank del modelleres med bjelkeelementer.']],
  ['f-grunn','Geometri for bjelkeelementer','Hvilken del passer best for bjelkeelementer?',
    ['bStav','bPlate','bKloss'],
    ['Riktig: lengden er mye større enn tverrsnittsmålene. Delen modelleres som en linje med tverrsnittet som egenskap.','En tynn plate modelleres med skall.','En kompakt del modelleres med solid.']],
  ['f-bjelke','Hvor trengs Timoshenko?','Tre utkragere med last ytterst. For hvilken gir Euler-Bernoulli merkbart for liten nedbøyning, slik at Timoshenko må brukes?',
    ['cKort','cMiddels','cSlank'],
    ['Riktig: i en kort og høy bjelke står skjærdeformasjonen for en stor del av nedbøyningen. Euler-Bernoulli tar bare med bøyning.','Her er lengden omtrent fem ganger høyden. Skjærbidraget er lite.','I en slank bjelke dominerer bøyningen helt, og de to teoriene gir praktisk talt samme svar.']],
];
function stokk(id, n){ let h = 2166136261; for(const ch of id){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } const r = [...Array(n).keys()];
  for(let i=n-1;i>0;i--){ h ^= h<<13; h ^= h>>>17; h ^= h<<5; const j = Math.abs(h)%(i+1); [r[i], r[j]] = [r[j], r[i]]; } return r; }
B.sets.pVis = {navn:'Pugg: visuelle oppgaver', kort:'Visuelt', info:'Velg riktig figur: diagrammer, deformasjoner, mesh og randbetingelser', fag:'fem', pugg:true};
RAD.forEach((r, i)=>{ const id = 'pVis-'+(i+1), rk = stokk(id, r[3].length);
  B.questions.push({id, fag:'fem', oving:'pVis', nr:i+1, status:'riktig', maxp:1, topic:r[0], title:r[1], text:r[2], segs:[], fields:[{kind:'mc', opts:rk.map(j=>f(r[3][j])), why:rk.map(j=>r[4][j]), ans:rk.indexOf(0), i:1}], hints:[], explain:'',
    komp:'', forel:'', sitat:null, refs:[], steg:[], fig:null, base:null, src:SRC, egen:true, type:'Flervalg med figurer', pugg:true, vis:true, minutter:1});
  if(r[5]) FF[id] = {svg:r[5]}; });

// ---------- opprydding i kort der figuren var et utklipp som var vanskelig å lese
// Tatt ut: tabellen over knutepunktkapasiteter (fBjelke-7), feilestimat-plottene (fMesh-8), prosenttallene fra læreboka (fMesh-3) og skjermbildet av rotasjonsledd (fRand-4, dekkes av et eget flervalgskort).
const UT = new Set(['fBjelke-7','fMesh-8','fMesh-3','fRand-4']);
B.questions = B.questions.filter(q=>!UT.has(q.id));
const Q = id => B.questions.find(q=>q.id===id);
// Bjelkemodell mot virkelig knutepunkt
if(Q('fBjelke-6')){ Q('fBjelke-6').text = 'I bjelkemodellen møtes stavene i ett punkt, en node. I virkeligheten er diagonalene sveist mot veggen på gurten. Hva fanger **ikke** bjelkemodellen opp i knutepunktet?';
  FF['fBjelke-6'] = {svg:S6(tx(150,28,'Bjelkemodellen',K,'middle',16) + tx(450,28,'Virkeligheten',K,'middle',16) + li(300,15,300,245,G,1.2,'5 5')
    + li(40,190,260,190,K,3) + li(150,190,80,70,K,3) + li(150,190,220,70,K,3) + pkt(150,190,8) + tx(150,222,'node',G)
    + st('M330 170H570V215H330z',K,2.5,'#eef3f8') + st('M330 178H570M330 207H570',G,1.2,'none','stroke-dasharray="6 4"')
    + st('M408 170L360 80L386 66L440 170z',K,2.5,'#eef3f8') + st('M460 170L514 66L540 80L492 170z',K,2.5,'#eef3f8') + `<ellipse cx="450" cy="168" rx="72" ry="26" fill="none" stroke="${R}" stroke-width="3.5"/>` + tx(450,240,'gurt (hulprofil) med påsveiste diagonaler',G)),
    hjelp:'Samme knutepunkt, to ganger. Hva skjer i det ringede området som en node ikke kan vise?'}; }
// Konvergens for en stav
if(Q('fMesh-2')){ Q('fMesh-2').text = 'En stav har en spenning som endrer seg jevnt langs lengden (stiplet kurve). Første ordens elementer gir konstant spenning i hvert element (blå trinn). Hva skjer med FE-løsningen når antallet elementer øker?';
  const ex = x0 => st(kurve(s=>70+120*(1-s)*(1-s), x0, x0+150), K, 2, 'none', 'stroke-dasharray="6 5"'), ax = x0 => li(x0,200,x0+158,200,G,1.5) + li(x0,200,x0,50,G,1.5);
  const trinn = (x0, n) => { let d = ''; for(let i=0;i<n;i++){ const y = 70+120*(1-(i+0.5)/n)*(1-(i+0.5)/n), xa = x0+150*i/n, xb = x0+150*(i+1)/n; d += (i?'L':'M')+xa.toFixed(1)+' '+y.toFixed(1)+'L'+xb.toFixed(1)+' '+y.toFixed(1); } return st(d, BL, 3.2); };
  FF['fMesh-2'] = {svg:S6([[30,1],[220,2],[410,4]].map(p=>ax(p[0]) + ex(p[0]) + trinn(p[0], p[1]) + tx(p[0]+78,230,p[1]+(p[1]===1?' element':' elementer'),G)).join('') + tx(30,36,'spenning',G,'start',14)),
    hjelp:'Stiplet: den eksakte spenningen. Blå: FE-løsningen.'}; }
})();
