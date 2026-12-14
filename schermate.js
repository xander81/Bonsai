// ===== schermate.js =====
// Tutte le schermate dell'app: home, test (domande, risultato, ripasso), accesso e profilo, forum.
// Contiene solo definizioni di funzione: usa lo stato e la grafica di app.js solo quando vengono disegnate,
// quindi può essere caricato prima di app.js.

// ==================================================================
// HOME
// ==================================================================
// Schermata iniziale: cielo, titolo ad arco, collina con la pianta e la sezione scura con le cinque piante.

// poi la sezione scura con le cinque schede.
function home(){
  const L=-ox/k,R=W-L,top=-oy/k,cx=W/2;
  cielo(L,top,R);
  if(wide){
    foglietto(470,135,220,VERVEINE,-.05,'Obiettivo','Ascoltare di più');
    foglietto(930,160,240,MENTHE,.06,'Feedback','Com’è andata la settimana?');
    foglietto(190,440,250,MENTHE,.04,'Riflessione','Chi ha fatto un buon lavoro?');
    foglietto(1000,450,230,PRATO,-.06,'Il test','30 domande, con fonti');
    foglietto(330,660,240,BRUME,-.03,'Da ricordare','Non è un voto');
    foglietto(810,650,240,MENTHE,.05,'Benessere','Rispettare le pause');
    plant(4,170,250,1.3);plant(2,1070,665,1.2);plant(1,585,665,1);
  }else{
    foglietto(108,120,200,MENTHE,-.06,'Feedback','Com’è andata?',.85);
    foglietto(290,150,200,PRATO,.07,'Il test','30 domande, con fonti',.8);
    foglietto(110,600,200,BRUME,.05,'Da ricordare','Non è un voto',.85);
    foglietto(285,650,200,MENTHE,-.06,'Benessere','Rispettare le pause',.8);
    plant(4,315,570,.8);plant(2,70,705,.8);
  }
  const yt=wide?285:240,fs=wide?78:44;
  txt('Come sta',cx,yt,fs,INK,400,CENTER,'Young Serif');evidenzia('il tuo bonsai?',cx,yt+fs*1.2,fs);
  txt("come l'Urban Health può aiutare l'HR",cx,wide?442:342,wide?24:17,INK,400,CENTER); // sottotitolo
  btn(done()?'Rifai il test':'Iniziamo',cx-115,wide?482:390,230,start,VERVEINE,INK);
  if(done())pill('Il mio risultato',cx-115,wide?546:454,230,MENTHE,()=>go('result'));
  txt('↓',cx,wide?736:750,28,INK,600,CENTER);hit(cx-30,wide?716:730,60,40,()=>target=H);
  // seconda sezione: perché il Bonsai
  noStroke();fill(CIELO);rect(L,H,R-L,H);
  const items=[['Tempo','I risultati non arrivano in una settimana.'],['Pazienza','Ogni persona ha il suo ritmo.'],['Attenzione','Contano le piccole cure di ogni giorno.'],['L’ambiente giusto','Regole chiare, fiducia e rispetto.']];
  const perche='Il Bonsai è una metafora. Un bonsai non cresce in fretta e non cresce da solo: così anche un’azienda e le persone che ci lavorano hanno bisogno di tempo, pazienza, attenzione e dell’ambiente giusto. L’Urban Health può facilitare il lavoro dei dipartimenti HR, qui scoprirai come.';
  const tu='Trenta situazioni di lavoro quotidiano. Rispondi d’istinto: alla fine scopri in quale tappa sei, da Terriccio a Bonsai. Non è un voto, è un punto di partenza.';
  const titolo=(t,x,y,size)=>txt(t,x,y,size,INK,400,LEFT,'Young Serif');
  if(wide){
    titolo('Perché il Bonsai?',80,H+140,52);para(perche,80,H+190,470,240,26);
    titolo('Servono quattro cose',660,H+140,36);
    items.forEach(([a,d],n)=>{const y=H+200+n*82;tick(672,y+10,VERVEINE,24);txt(a,700,y+9,22,INK,800);para(d,700,y+28,420,30,18)});
    titolo('E tu, a che punto sei?',80,H+575,36);para(tu,80,H+610,720,80,22);
  }else{
    titolo('Perché il Bonsai?',24,H+88,30);para(perche,24,H+115,342,160,18);
    titolo('Servono quattro cose',24,H+310,24);
    items.forEach(([a,d],n)=>{const y=H+344+n*56;tick(36,y+10,VERVEINE,22);txt(a,60,y+9,17,INK,800);para(d,60,y+24,306,24,14)});
    titolo('E tu, a che punto sei?',24,H+600,24);para(tu,24,H+626,342,90,16);
  }
  txt('↓',cx,H+(wide?728:744),28,INK,600,CENTER);hit(cx-30,H+(wide?708:724),60,40,()=>target=2*H);
  // terza sezione, spostata di un'altra schermata (anche le aree cliccabili)
  push();translate(0,H);ty+=H;
  // le illustrazioni: il "tavolo delle foto"
  noStroke();fill(PANNA);rect(L,H,R-L,H-top);
  if(wide){txt('Cinque modi',80,H+110,66,PANNA,400,LEFT,'Young Serif');txt('di crescere',80,H+185,66,PANNA,400,LEFT,'Young Serif');
    }
  else{txt('Cinque modi',24,H+78,36,PANNA,400,LEFT,'Young Serif');txt('di crescere',24,H+118,36,PANNA,400,LEFT,'Young Serif')}
  (wide?[[170,400],[385,530],[600,330],[815,530],[1030,390]]:[[100,228],[290,248],[100,400],[290,420],[195,586]]).forEach(([x,y],i)=>{
    push();translate(x,H+y+sin(millis()/800+i)*6);rotate([-.09,.07,-.04,.1,-.06][i]);const s=wide?1:.68;scale(s);
    card(-105,-120,210,240,MENTHE,20);card(-93,-108,186,170,LIMONADE,12);plant(i,0,20,1.15);txt(S[i][0],0,91,22,INK,800,CENTER);pop()});
  blob(wide?330:345,H+(wide?300:122),24,MENTHE,8);blob(wide?880:40,H+(wide?230:600),30,MENTHE);blob(wide?600:320,H+(wide?565:640),32,VERVEINE,6);
  btn('Fai il test',cx-115,H+(wide?670:690),230,start,VERVEINE,INK);
  txt('Privacy e cookie',cx,H+(wide?744:764),14,PANNA,600,CENTER);hit(cx-80,H+(wide?732:752),160,26,openCookie);
  pop();ty-=H;
}

// ==================================================================
// TEST: nuovo test, domande, risultato con «i», ripasso
// ==================================================================
// Il test: nuovo test, una domanda alla volta, risultato con pulsante «i», ripasso delle risposte con fonti.

// Nuovo test: azzera le scelte e mescola l'ordine delle risposte.
const start=()=>{prova=[];order=Q.map(()=>[0,1,2,3].sort(()=>Math.random()-.5));at=0;go('quiz')};

// Una domanda alla volta, quattro risposte cliccabili.
function quiz(){
  const q=Q[at];top_(q[0],()=>at?(at--,go('quiz')):go('home'));
  for(let i=0;i<Q.length;i++){stroke(INK);strokeWeight(1.5);fill(i<=at?VERVEINE:SPENTO);circle(wide?800+i*(370/(Q.length-1)):29+i*(332/(Q.length-1)),wide?46:86,i===at?11:7)}
  if(wide){card(244,96,440,644,INK,34);card(276,128,110,34,VERVEINE,17);txt((at+1)+' di '+Q.length,331,145,16,INK,600,CENTER);para(q[1],278,220,372,400,46,'#fff',800);fill(BRUME);circle(610,665,130);plant(at<10?1:at<20?2:3,610,700,1.2)}
  else{card(24,106,342,188,INK,30);card(44,124,88,28,VERVEINE,14);txt((at+1)+' di '+Q.length,88,138,14,INK,600,CENTER);para(q[1],46,170,298,108,26,'#fff',600)}
  order[at].forEach((o,n)=>{const [x,y,w,h]=wide?[704+(n%2)*244,96+floor(n/2)*328,232,316]:[24,310+n*112,342,100];
    const on=prova[at]===o;card(x,y,w,h,on?INK:PRATO,26);
    if(wide){card(x+14,y+14,w-28,h-72,'#fff',18);para(q[2][o][0],x+30,y+34,w-60,h-110,23);tick(x+w-34,y+h-30,on?VERVEINE:'#fff',32)}
    else{card(38,y+12,266,76,'#fff',18);para(q[2][o][0],50,y+20,244,62,17);tick(335,y+50,on?VERVEINE:'#fff')}
    hit(x,y,w,h,()=>{prova[at]=o;if(++at<Q.length)go('quiz');else{picks=prova;at=0;save();go('result')}})});
}

// Risultato con coriandoli, prossimo passo e due pulsanti per creare un account (o accedere).
function result(){
  const t=score(),i=level(t),answers=()=>{at=0;go('answers')},toAcc=n=>n?openSignup():openLogin();top_('Il tuo risultato',()=>go('home'));
  if(wide){
    card(244,96,460,644,INK,34);burst(474,330);plant(i,474,385,1.7);txt(S[i][0],474,530,52,'#fff',800,CENTER);txt(t+' punti su '+MAX,474,585,22,VERVEINE,600,CENTER);infoBtn(574,585);
    para(S[i][3],736,110,420,140,28,PANNA,600);
    card(724,262,456,158,VERVEINE);txt('Prossimo passo',752,294,22,INK,800);para(S[i][4],752,316,400,96,20);
    card(724,436,456,236,BRUME);
    if(logged){txt('Salvato nel tuo profilo',752,470,24,INK,800);para('Trovi il risultato e la tua crescita nel profilo.',752,494,400,90,19);btn('Vai al profilo',744,600,412,()=>go('profile'))}
    else{txt('Salva la tua crescita',752,470,24,INK,800);para('Crea un account per conservare il risultato, rifare il test quando vuoi e seguire i tuoi progressi.',752,494,400,90,19);
      btn('Crea account',744,600,204,()=>toAcc(true));btn('Accedi',960,600,196,()=>toAcc(false),VERVEINE,INK)}
    btn('Risposte e fonti',724,688,456,answers);if(info)infoPanel(324,112,776,590,t,22);
  }else{
    card(24,76,342,264,INK,34);burst(195,183);plant(i,195,225,1.5);txt(S[i][0],195,296,34,'#fff',800,CENTER);txt(t+' punti su '+MAX,195,326,16,VERVEINE,600,CENTER);infoBtn(268,326);
    para(S[i][3],24,350,342,66,16,PANNA);card(24,424,342,96,VERVEINE);txt('Prossimo passo',44,442,16,INK,800);para(S[i][4],44,456,302,58,15);
    if(logged){para('Il risultato è nel tuo profilo.',24,530,342,38,14,PANNA,600);btn('Vai al profilo',24,574,342,()=>go('profile'),VERVEINE,INK)}
    else{para('Crea un account per salvare il risultato e seguire i tuoi progressi.',24,528,342,40,14,PANNA,600);
      btn('Crea account',24,574,166,()=>toAcc(true),VERVEINE,INK);btn('Accedi',200,574,166,()=>toAcc(false),MENTHE,INK)}
    btn('Risposte e fonti',24,640,342,answers);if(info)infoPanel(24,96,342,580,t,15);
  }
}

// Ripasso: tua risposta, risposta migliore, spiegazione e fonte.
function answers(){
  const q=Q[at],p=q[2][picks[at]];top_('Domanda '+(at+1)+' di '+Q.length,()=>go('result'));
  const block=(title,body,x,y,w,h,c)=>{card(x,y,w,h,c);txt(title,x+22,y+26,wide?18:15,INK,800);para(body,x+22,y+46,w-44,h-54,wide?23:17)};
  if(wide){card(244,96,460,200,INK);para(q[1],272,122,404,150,32,'#fff',600)}else{card(24,78,342,104,INK);para(q[1],44,94,302,76,22,'#fff',600)}
  block('La tua risposta · '+p[1]+'/3',p[0],...(wide?[244,312,460,170]:[24,194,342,108]),PANNA);
  block('Risposta migliore',q[2][0][0],...(wide?[244,498,460,170]:[24,312,342,108]),VERVEINE);
  const [x,y,w,h]=wide?[724,96,456,572]:[24,430,342,196];card(x,y,w,h,BRUME);
  para(q[3],x+22,y+24,w-44,h-90,wide?28:17);para(q[4],x+22,y+h-68,w-44,34,13,INK,600);
  txt('Apri la fonte ↗',x+22,y+h-18,16,INK,800);hit(x+10,y+h-36,200,36,()=>window.open(q[5],'_blank','noopener'));
  const by=wide?688:648;
  if(at)btn('Indietro',wide?724:24,by,wide?220:164,()=>{at--;go('answers')},MENTHE,INK);
  btn(at<Q.length-1?'Avanti':'Fine',wide?960:202,by,wide?220:164,()=>at<Q.length-1?(at++,go('answers')):go('result'));
}

// Risultato: pulsante «i» e finestra che spiega cosa significa.
function infoBtn(x,y){fill(PANNA);stroke(INK);strokeWeight(2);circle(x,y,28);txt('i',x,y-1,17,INK,800,CENTER);hit(x-18,y-18,36,36,()=>info=true)}
// infoPanel(): finestra che spiega il risultato. Oscura lo sfondo, mostra il testo e si chiude con «Chiudi» o toccando fuori.
function infoPanel(x,y,w,h,t,sz){
  card(-400,-400,2400,1800,'rgba(20,30,60,.85)',0);hit(-400,-400,2400,1800,()=>info=false);
  card(x,y,w,h,PANNA,30);hit(x,y,w,h,blocca);txt('Come leggere il risultato',x+24,y+38,sz+6,INK,800);
  const lv=S.map((s,n)=>s[0]+' '+s[2]+'–'+(n<4?S[n+1][2]-1:MAX)).join(' · ');
  const bl=[['Le domande sono '+Q.length+' e ogni risposta vale da 0 a 3 punti, quindi il massimo è '+MAX+'. Tu hai fatto '+t+' punti.',2],['Le cinque piante sono cinque tappe: '+lv+'. Non è un voto e nessuna tappa è sbagliata.',3],['Mostra come si presentano oggi le tue abitudini di cura delle persone, non chi sei né come funziona la tua azienda. Il «prossimo passo» è un solo gesto per salire di tappa.',3],['È uno spunto di riflessione, non una valutazione professionale o psicologica.',1.5]];
  const tot=bl.reduce((a,b)=>a+b[1],0),av=h-148;let yy=y+66;
  bl.forEach(([d,f])=>{const hh=av*f/tot;para(d,x+24,yy,w-48,hh-8,sz,INK);yy+=hh});
  btn('Chiudi',x+w/2-90,y+h-72,180,()=>info=false);
}

// ==================================================================
// ACCESSO FINTO E PROFILO
// ==================================================================
// Accesso finto e profilo di prova.

// Nuovo account: i campi partono con i dati già salvati in questo browser, se ce ne sono.
const openSignup=()=>{signup=true;go('login');dr={team:user.team>=0?user.team:-1,col:user.col||0};fillUser()};
const openLogin=()=>{signup=false;go('login')};
// Apre la sessione finta, la salva e mostra il profilo.
const enter=()=>{logged=true;signup=false;save();go('profile')};

// Accesso FINTO: email e password non vengono lette né salvate.
function login(){
  if(signup){register();return}
  const c=wide?712:195;top_('Accedi',()=>go('home'));half(c,190,180,VERVEINE,0);half(c,188,180,MENTHE,PI);plant(2,c,212,1.3);
  txt('Che bello vederti!',c,320,32,PANNA,800,CENTER);
  btn('Entra',c-171,500,342,enter);
  para('Accesso finto: puoi lasciare tutto vuoto. Non usare password vere.',c-145,576,300,50,15,PANNA);
  txt('Non hai un account? Crea account',c,650,15,PANNA,800,CENTER);hit(c-140,636,280,28,openSignup);
  txt('Privacy e cookie',c,694,14,PANNA,600,CENTER);hit(c-70,680,140,28,openCookie);
}

// Crea account: nome, ruolo, azienda e team finiscono nel profilo di prova (campi disegnati da place() in app.js).
function register(){
  const c=wide?712:195,x=c-171;top_('Crea account',()=>go('home'));
  if(wide){plant(4,390,330,1.3);txt('Benvenuto!',390,460,32,PANNA,800,CENTER)}
  txt('Dimensione del team',x,398,15,PANNA,800);
  TEAMS.forEach((t,n)=>{const bx=x+n*116,on=dr.team===n;card(bx,412,110,38,on?VERVEINE:SCHEDA,19);txt(t,bx+55,431,12,INK,on?800:600,CENTER);hit(bx,412,110,38,()=>dr.team=n)});
  btn('Crea account',x,474,342,()=>{user=readUser();enter()},VERVEINE,INK);
  para('Registrazione finta: puoi lasciare tutto vuoto. Email e password non vengono salvate: non usare password vere.',c-160,542,320,58,14,PANNA);
  txt('Hai già un account? Accedi',c,630,15,PANNA,800,CENTER);hit(c-120,616,240,28,openLogin);
  txt('Privacy e cookie',c,674,14,PANNA,600,CENTER);hit(c-70,660,140,28,openCookie);
}

// Profilo di prova: senza un test completo mostra «N/A» e invita a farlo.
function profile(){
  const real=done(),t=real?score():0,i=real?level(t):-1,x=wide?244:24,w=wide?936:342;
  const has=!!(user.nome||user.ruolo||user.azienda),nm=cut(user.nome||(has?'Senza nome':'Alex Bianchi'),wide?40:18);
  const sub=cut(has?([user.ruolo,user.azienda].filter(Boolean).join(' · ')||'Aggiungi ruolo e azienda'):'HR Manager · profilo di prova',wide?60:26);
  stroke(INK);strokeWeight(3);fill(avc()[user.col||0]);circle(x+28,50,56);txt(has?ini(user.nome||''):'AB',x+28,50,20,INK,800,CENTER);txt(nm,x+68,34,21,PANNA,800);txt(sub,x+68,57,14,PANNA);
  if(user.team>=0)txt('Team: '+TEAMS[user.team],x+68,79,12,PANNA);
  txt('Modifica',x+w,34,14,PANNA,600,RIGHT);hit(x+w-70,20,74,28,openEdit);
  txt('Esci',x+w,62,14,PANNA,600,RIGHT);hit(x+w-46,50,50,26,()=>{logged=false;save();go('home')});
  const gh=wide?220:168;card(x,98,w,gh,INK,30);txt('La tua crescita',x+20,128,21,'#fff',800);
  S.forEach((s,n)=>{const sw=wide?164:58,sh=wide?150:100,sx=wide?x+26+n*180:38+n*64;card(sx,150,sw,sh,'#fff',29);plant(n,sx+sw/2,150+sh*.64,wide?.75:.42,n>i);
    if(wide)txt(s[0],sx+sw/2,284,15,INK,600,CENTER);if(n<=i)tick(sx+sw-(wide?24:29),wide?172:232,VERVEINE,22)});
  const ty=wide?336:280,tw=wide?220:164,th=wide?404:160;
  const x2=x+tw+(wide?16:14);
  if(real){
    card(x,ty,tw,th,LIMONADE,28);plant(i,x+tw/2,ty+th*.66,wide?1.4:.95);txt(S[i][0],x+tw/2,ty+th-18,18,INK,800,CENTER);
    card(x2,ty,tw,th,MENTHE,28);txt(t,x2+tw/2,ty+th/2-20,wide?100:58,INK,800,CENTER);txt('punti su '+MAX,x2+tw/2,ty+th-50,16,INK,600,CENTER);
  }else{                                       // una sola scheda larga con l'invito al test
    const fw=x2+tw-x,cx=x+fw/2;card(x,ty,fw,th,LIMONADE,28);
    txt('N/A',cx,ty+(wide?130:40),wide?100:48,INK,800,CENTER);
    txt('Non hai ancora fatto il test.',cx,ty+(wide?232:84),wide?22:16,INK,600,CENTER);
    btn('Fai il test',cx-115,ty+(wide?290:100),230,start,VERVEINE,INK);
  }
  const [ax,ay,aw,ah]=wide?[716,336,464,404]:[24,454,342,236],gap=wide?62:34;card(ax,ay,aw,ah,'#fff',28);txt('Aree',ax+20,ay+28,21,INK,800);txt(real?'valori di esempio':'disponibili dopo il test',ax+aw-20,ay+28,13,'#667',400,RIGHT);
  [['Ascolto',.9],['Feedback',.7],['Crescita',.55],['Equità',.8],['Benessere',.4]].forEach(([l,v],n)=>{const y=ay+66+n*gap;
    txt(l,ax+20,y,14);if(!real){txt('N/A',ax+110,y,14,INK,600);return}card(ax+110,y-7,(aw-130)*v*min(1,(millis()-born)/700),14,n%2?VASO:PRATO,7)});
}

// ==================================================================
// DATI PERSONALI, PRIVACY E COOKIE
// ==================================================================
// Schermata «I tuoi dati» (nome, ruolo, azienda, team, colore) e pop-up su trattamento dei dati e cookie.
// Tutto è dimostrativo: i dati restano nel browser (storeItem di p5) e nessun cookie di tracciamento viene attivato.

const avc=()=>[MENTHE,VERVEINE,LIMONADE,VASO];                                   // colori scelti per il profilo
const ini=s=>s.trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||'?'; // iniziali
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;                                // accorcia un testo troppo lungo
const setPop=v=>{cpop=v;place()};                                                // apre/chiude un pop-up e nasconde i campi HTML
const openCookie=()=>{tmp={stat:!!(consent&&consent.stat),mkt:!!(consent&&consent.mkt)};cfrom=2;setPop(2)};
// Apre «I tuoi dati» con i valori già salvati nei campi.
const openEdit=()=>{go('edit');dr={team:user.team>=0?user.team:-1,col:user.col||0};fillUser()};
// fillUser() copia il profilo nei primi tre campi; readUser() fa il percorso inverso.
const fillUser=()=>['nome','ruolo','azienda'].forEach((key,n)=>inputs[n].value(user[key]||''));
const readUser=()=>{const [nome,ruolo,azienda]=[0,1,2].map(n=>inputs[n].value().trim().slice(0,40));return {nome,ruolo,azienda,team:dr.team,col:dr.col}};
const saveUser=()=>{user=readUser();save();go('profile')};
// Elimina tutto ciò che l'app ha salvato nel browser e ricarica la pagina (il pop-up sui cookie riappare).
function wipe(){
  try{removeItem('pianta-p5')}catch(e){}
  try{localStorage.removeItem('pianta-p5');localStorage.removeItem('pianta-p5p5TypeID')}catch(e){}
  location.reload();
}

// I tuoi dati: tre campi di testo (disegnati da place() in app.js), team, colore e anteprima.
function edit(){
  top_('I tuoi dati',()=>go('profile'));
  const L=['Nome e cognome','Ruolo','Azienda'],nm=inputs[0].value(),sb=[inputs[1].value(),inputs[2].value()].filter(Boolean).join(' · ');
  if(wide){
    L.forEach((l,n)=>txt(l,244,130+n*94,17,PANNA,800));
    txt('Dimensione del team',244,430,17,PANNA,800);
    TEAMS.forEach((t,n)=>{const x=244+n*184,on=dr.team===n;card(x,448,176,44,on?VERVEINE:SCHEDA,22);txt(t,x+88,470,15,on?INK:'#fff',600,CENTER);hit(x,448,176,44,()=>dr.team=n)});
    txt('Colore del profilo',244,530,17,PANNA,800);
    avc().forEach((c,n)=>{const x=244+n*60;fill(c);noStroke();circle(x+22,582,40);if(dr.col===n){push();noFill();stroke(INK);strokeWeight(4);circle(x+22,582,52);pop()}hit(x,558,44,48,()=>dr.col=n)});
    card(820,96,360,300,INK,30);fill(avc()[dr.col]);stroke(INK);strokeWeight(3);circle(1000,180,96);txt(ini(nm),1000,180,34,INK,800,CENTER);
    txt(cut(nm||'Il tuo nome',22),1000,262,22,'#fff',800,CENTER);txt(cut(sb||'Ruolo · Azienda',34),1000,292,15,PANNA,400,CENTER);
    txt(dr.team>=0?'Team: '+TEAMS[dr.team]:'Team non indicato',1000,324,14,VERVEINE,600,CENTER);
    btn('Salva',820,412,360,saveUser,VERVEINE,INK);btn('Privacy e cookie',820,476,360,openCookie,MENTHE,INK);
    btn(delAsk?'Tocca ancora per confermare':'Elimina i miei dati',820,540,360,()=>delAsk?wipe():(delAsk=true),BRUME,INK);
    para('I dati restano solo in questo browser. Puoi cancellarli quando vuoi.',820,610,360,50,15,PANNA);
  }else{
    L.forEach((l,n)=>txt(l,24,100+n*84,15,PANNA,800));
    txt('Dimensione del team',24,356,15,PANNA,800);
    TEAMS.forEach((t,n)=>{const x=24+n*116,on=dr.team===n;card(x,372,110,38,on?VERVEINE:SCHEDA,19);txt(t,x+55,391,12,on?INK:'#fff',600,CENTER);hit(x,372,110,38,()=>dr.team=n)});
    txt('Colore del profilo',24,432,15,PANNA,800);
    avc().forEach((c,n)=>{const x=24+n*52;fill(c);noStroke();circle(x+18,470,34);if(dr.col===n){push();noFill();stroke(INK);strokeWeight(3);circle(x+18,470,44);pop()}hit(x,448,40,44,()=>dr.col=n)});
    btn('Salva',24,500,342,saveUser,VERVEINE,INK);btn('Privacy e cookie',24,562,166,openCookie,MENTHE,INK);
    btn(delAsk?'Conferma?':'Elimina dati',200,562,166,()=>delAsk?wipe():(delAsk=true),BRUME,INK);
    txt('I dati restano solo in questo browser.',195,636,13,PANNA,400,CENTER);
  }
}

// Interruttore del pop-up cookie (fn assente = sempre attivo).
const sw=(x,y,on,fn)=>{card(x,y,54,30,on?VERVEINE:'#C5D3CF',15);noStroke();fill(on?INK:'#fff');circle(on?x+39:x+15,y+15,22);if(fn)hit(x-6,y-6,66,42,fn)};

// Pop-up su trattamento dei dati e cookie: 1 = scelta iniziale, 2 = scelte dettagliate, 3 = informativa.
// Finché non c'è una scelta salvata (consent) non si chiude toccando fuori.
function popup(){
  card(-2000,-2000,5000,5000,'rgba(20,30,60,.88)',0);hit(-2000,-2000,5000,5000,()=>{if(consent)setPop(0)});
  const [x,y,w,h]=wide?[300,70,600,620]:[20,66,350,640],p=x+28,iw=w-56,by=y+h-82;
  card(x,y,w,h,PANNA,34);hit(x,y,w,h,blocca);
  const title=s=>txt(s,p,y+50,wide?32:26,INK,400,LEFT,'Young Serif');
  const link=(s,yy,fn)=>{txt(s,p,yy,15,INK,800);hit(p-6,yy-14,iw+12,28,fn)};
  if(cpop===1){
    title('Dati e cookie');
    para('Per funzionare, Growthmaker salva nel tuo browser le risposte al test, i dati del profilo e i messaggi del forum. I cookie di statistiche e di marketing sono facoltativi e restano spenti finché non li accetti. Puoi cambiare scelta quando vuoi da Profilo › I tuoi dati › Privacy e cookie.',p,y+84,iw,wide?290:300,wide?22:18);
    link('Leggi l’informativa sul trattamento dei dati ↗',wide?y+410:y+410,()=>{cfrom=1;setPop(3)});
    const set=(s,m)=>()=>{consent={stat:s,mkt:m};save();setPop(0)},more=()=>{tmp={stat:false,mkt:false};setPop(2)};
    if(wide){const bw=(iw-24)/3;btn('Solo necessari',p,by,bw,set(false,false),MENTHE,INK);btn('Personalizza',p+bw+12,by,bw,more,BRUME,INK);btn('Accetta tutto',p+2*(bw+12),by,bw,set(true,true),VERVEINE,INK)}
    else{const b0=y+h-28-172;btn('Solo necessari',p,b0,iw,set(false,false),MENTHE,INK);btn('Personalizza',p,b0+60,iw,more,BRUME,INK);btn('Accetta tutto',p,b0+120,iw,set(true,true),VERVEINE,INK)}
  }else if(cpop===2){
    title('Le tue scelte');
    const rows=[['Necessari','Salvano nel browser risposte, profilo e messaggi. Senza, l’app non funziona.',true,null],
      ['Statistiche','Ci direbbero quali schermate funzionano meglio. In questa demo non raccolgono nulla.',tmp.stat,()=>tmp.stat=!tmp.stat],
      ['Marketing','Servirebbero a proporti contenuti su misura. In questa demo non raccolgono nulla.',tmp.mkt,()=>tmp.mkt=!tmp.mkt]],rh=wide?110:112;
    rows.forEach(([l,d,on,fn],n)=>{const yy=y+84+n*rh;txt(l,p,yy+12,wide?21:19,INK,800);sw(x+w-28-54,yy-3,on,fn);para(d,p,yy+30,iw-76,rh-38,wide?17:15)});
    link('Leggi l’informativa sul trattamento dei dati ↗',y+84+3*rh+22,()=>{cfrom=2;setPop(3)});
    const bw=(iw-12)/2;btn(consent?'Annulla':'Indietro',p,by,bw,()=>setPop(consent?0:1),BRUME,INK);
    btn('Salva',p+bw+12,by,bw,()=>{consent={stat:tmp.stat,mkt:tmp.mkt};save();setPop(0)},VERVEINE,INK);
  }else{
    title('Informativa sui dati');
    const bl=[['Titolare','In un sito reale qui comparirebbero ragione sociale, sede e contatti del titolare e del DPO. Questo è un prototipo.',1.2],
      ['Quali dati','Nome, ruolo, azienda, dimensione del team, risposte al test e messaggi del forum: solo ciò che inserisci tu.',1.1],
      ['Perché','Per mostrarti profilo, risultato e forum. Base giuridica: la tua richiesta e il tuo consenso (art. 6 GDPR). I cookie facoltativi solo con consenso.',1.6],
      ['Dove e per quanto','Solo in questo browser, finché non li elimini: nessun dato viene inviato a un server. Caratteri e librerie sono serviti dallo stesso sito, senza servizi esterni.',1.7],
      ['I tuoi diritti','Puoi vedere, correggere o cancellare i dati (artt. 15-17 GDPR) da Profilo › I tuoi dati, e cambiare i cookie quando vuoi.',1.4],
      ['Nota','Testo dimostrativo: prima della pubblicazione va rivisto da un consulente legale.',.9]];
    const tot=bl.reduce((a,b)=>a+b[2],0),av=h-170;let yy=y+78;
    bl.forEach(([t,d,f])=>{const hh=av*f/tot;txt(t,p,yy+8,wide?17:15,INK,800);para(d,p,yy+22,iw,hh-26,wide?17:14);yy+=hh});
    btn('Chiudi',p,by,iw,()=>setPop(cfrom),VERVEINE,INK);
  }
}

// ==================================================================
// FORUM
// ==================================================================
// Forum dimostrativo: elenco con categorie e annunci a lato, singola discussione, pubblicazione di messaggi e risposte.

// Forum dimostrativo: elenco delle discussioni o singola discussione.
function forum(){
  if(open<0){
    top_('Parliamone',()=>go('home'));
    const list=posts.map((p,i)=>[p,i]).filter(([p])=>filtro==='Tutte'||pc(p)===filtro).slice(0,wide?4:3);
    list.forEach(([p,i],n)=>{const [x,y,w,h]=wide?[244,96+n*132,600,120]:[24,156+n*132,342,120],nr=p.r.length;
      card(x,y,w,h,[VERVEINE,PANNA,MENTHE,BRUME][n%4],26);card(x+12,y+12,w-24,h-50,'#fff',18);
      para(p.t,x+26,y+(wide?22:18),w-52,h-62,wide?24:18,INK,600);txt(p.a,x+16,y+h-19,13,INK,600);txt(pc(p)+' · '+nr+(nr===1?' risposta':' risposte')+' ↗',x+w-16,y+h-19,13,INK,800,RIGHT);
      hit(x,y,w,h,()=>{open=i;go('forum')})});
    if(!list.length)para('Ancora nessun messaggio in questa categoria. Scrivi tu il primo!',wide?244:24,wide?110:170,wide?600:342,60,20,PANNA,600);
    if(wide)sidebar();else strip();
  }else{
    const p=posts[open],x=wide?244:24,w=wide?936:342;top_('Discussione',()=>{open=-1;go('forum')});
    card(x,82,w,130,INK);para(p.t,x+20,100,w-40,96,wide?32:23,'#fff',600);
    p.r.slice(-4).forEach((r,i)=>{const y=226+i*98;card(x,y,w,86,i%2?PANNA:VERVEINE,22);para(r,x+20,y+14,w-40,62,wide?20:16)});
  }
  btn('+',wide?(open<0?792:1128):314,632,52,send);txt(wide?'Scrivi qui sotto e premi + o Invio. Demo: i messaggi restano in questo browser.':'Demo: i messaggi restano in questo browser.',wide?(open<0?544:712):195,694,12,PANNA,400,CENTER);
}

// Forum: colonna laterale (computer) o riga di categorie e annuncio (telefono).
function sidebar(){
  const x=864,w=316;
  card(x,96,w,316,INK,26);txt('Annunci',x+20,128,21,'#fff',800);
  ANN.forEach(([g,t,d],n)=>{const y=162+n*84;txt(g,x+20,y,12,VERVEINE,800);txt(t,x+20,y+22,16,'#fff',800);txt(d,x+20,y+44,13,PANNA,400)});
  card(x,428,w,312,PANNA,26);txt('Categorie',x+20,460,21,INK,800);
  CATS.forEach((c,n)=>{const y=486+n*41,on=c===filtro,m=c==='Tutte'?posts.length:posts.filter(p=>pc(p)===c).length;
    if(on)card(x+10,y,w-20,36,LIMONADE,18);txt(c,x+24,y+18,16,INK,on?800:600);txt(m,x+w-24,y+18,14,INK,600,RIGHT);hit(x+10,y,w-20,36,()=>{filtro=c;go('forum')})});
}
// strip(): versione per telefono della colonna laterale: sei pulsanti di categoria e una striscia con l'annuncio in evidenza.
function strip(){
  CATS.forEach((c,n)=>{const x=24+n%3*116,y=76+floor(n/3)*38,on=c===filtro;card(x,y,110,32,on?VERVEINE:SCHEDA,16);txt(c,x+55,y+16,13,on?INK:PANNA,800,CENTER);hit(x,y,110,32,()=>{filtro=c;go('forum')})});
  card(24,552,342,66,INK,22);txt('In evidenza',44,572,12,VERVEINE,800);txt('Webinar sul feedback · giovedì 17:30',44,596,15,'#fff',600);
}

// Pubblica una nuova domanda o una risposta.
function send(){
  const v=inputs[0].value().trim();if(!v){inputs[0].elt.focus();return}
  if(open<0)posts.unshift({t:v.slice(0,120),a:user.nome||'Tu',c:filtro==='Tutte'?'Generale':filtro,r:[]});else posts[open].r.push(v.slice(0,200));
  save();go('forum');
}
// ==================================================================
// LINK
// ==================================================================
// Scheda «Link»: tre riquadri che si sollevano al passaggio del mouse.
// url vuoto = segnaposto: per attivare LinkedIn basta scrivere qui l'indirizzo.
const LINKS=[
  {nome:'Instagram',voce:'@growthmaker_HR',testo:'Seguici su Instagram.',url:'https://www.instagram.com/growthmaker_HR',colore:'#AAEE20',pianta:2},
  {nome:'Cattedra\nUNESCO',voce:'Urban Health',testo:'Il sito della UNESCO Chair on Urban Health.',url:'https://urbanhealthunescochair.org',colore:'#A5BDE9',pianta:4},
  {nome:'LinkedIn',voce:'In arrivo',testo:'Qui comparirà il nostro profilo.',url:'',colore:'#D3DEF4',pianta:1}];
const alzata=[0,0,0];   // quanto è sollevato ogni riquadro (da 0 a 1)

function linksTab(){
  top_('I nostri link',()=>go('home'));
  LINKS.forEach((l,n)=>{
    const [x,y,w,h]=wide?[244+n*320,140,296,420]:[24,86+n*196,342,180];
    const su=!!(l.url&&punta&&!cpop&&punta[0]>=tx+x*ts&&punta[0]<=tx+(x+w)*ts&&punta[1]>=ty+y*ts&&punta[1]<=ty+(y+h)*ts);
    const a=alzata[n]=lerp(alzata[n],su?1:0,.2);
    push();translate(0,-10*a);
    if(l.url){card(x,y,w,h,l.colore,28);if(a>.01){noFill();stroke(20,20,20,255*a);strokeWeight(2.5);rect(x,y,w,h,18)}}
    else{push();fill(PANNA);stroke(INK);strokeWeight(1.5);drawingContext.setLineDash([8,8]);rect(x,y,w,h,18);pop()}
    if(wide){
      plant(l.pianta,x+w/2,y+150-8*a,1.15+.15*a,!l.url);
      const nr=l.nome.split('\n'),dy=nr.length>1?14:0;nr.forEach((r,i)=>txt(r,x+24,y+230-(nr.length>1?16:0)+i*34,30,INK,400,LEFT,'Young Serif'));txt(l.voce,x+24,y+270+dy,15,INK,800);para(l.testo,x+24,y+290+dy,w-48,50,17);
    }else{
      plant(l.pianta,x+w-58,y+88-6*a,.65+.08*a,!l.url);
      const nr=l.nome.split('\n'),dy=nr.length>1?10:0;nr.forEach((r,i)=>txt(r,x+20,y+(nr.length>1?28:36)+i*26,22,INK,400,LEFT,'Young Serif'));txt(l.voce,x+20,y+68+dy,13,INK,800);para(l.testo,x+20,y+84+dy,w-140,40,14);
    }
    if(l.url){const bx=x+(wide?24:20),by=y+h-(wide?62:48),bw=(wide?110:96)+24*a;
      card(bx,by,bw,36,'#FFFFFF',18);txt('Apri ↗',bx+bw/2,by+18,15,INK,800,CENTER)}
    pop();
    if(l.url)hit(x,y,w,h,()=>window.open(l.url,'_blank','noopener'),true);
  });
}