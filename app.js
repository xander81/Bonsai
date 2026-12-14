// ===== app.js =====
// Il motore dell'app: stato e salvataggio, avvio e layout, mattoncini grafici, eventi e ciclo di disegno.
// Va caricato per ultimo: la tabella delle schermate (main) usa le funzioni di schermate.js.

// ==================================================================
// STATO: palette, variabili, salvataggio, punteggio
// ==================================================================
// Palette dei colori, stato dell'app (schermata, risposte, forum), salvataggio nel browser e punteggio.

// ---------- PALETTE "lime, prato e cielo" ----------
// Per cambiare colori basta modificare i valori qui sotto.
const BRUME='#D3DEF4', MENTHE='#A5BDE9', LIMONADE='#F1F8CC', VERVEINE='#AAEE20', // azzurri, una tinta verde chiara e il lime
      VASO='#5F8EEF',    // azzurro ruscello: vasi
      PRATO='#AAEE20',   // verde prato: foglie, cornici delle risposte, barre e alcuni foglietti
      INK='#141414',     // nero: testo e linee
      SCHEDA=MENTHE,     // schede principali
      SPENTO='#C9D2C6',  // pallini non ancora raggiunti
      TENUE='#111111',   // testo secondario
      PANNA='#F3F5E6',   // panna, stessa sfumatura del fondo: schede e nuvole
      CIELO='#FAFBF1';   // fondo bianco caldo (sfumatura lime), tanto respiro
// STATO DEL LAYOUT
// W,H = misure logiche della tela; wide = computer; k = scala; ox,oy = margini;
// tx,ty,ts = spostamento di un gruppo, usato anche per le aree cliccabili;
// sy,target = scorrimento della home; drag,moved = distinguono trascinamento e tocco.
let W=390,H=780,wide=false,tx=0,ty=0,ts=1;

// k,ox,oy = scala e margini della tela; sy,target = scorrimento della home (attuale e desiderato);
// view = schermata corrente; hits = aree cliccabili del fotogramma; picks = risposta scelta per ogni domanda;
// order = ordine casuale delle risposte; at = domanda (o ripasso) corrente; logged = sessione finta, salvata nel browser finché non si preme «Esci»;
// open = discussione aperta nel forum (-1 = elenco); info = finestra «i» aperta; filtro = categoria del forum;
// born = istante in cui si è aperta la schermata (per le animazioni); inputs = campi di testo HTML; cnv = tela p5;
// signup = la schermata di accesso è in modalità «crea account»; dr.team serve anche lì;
// user = dati del profilo {nome, ruolo, azienda, team, col}; consent = scelta sui cookie {stat, mkt} (null = ancora da scegliere);
// cpop = pop-up aperto (0 nessuno, 1 dati e cookie, 2 scelte, 3 informativa); cfrom = pop-up da cui si è aperta l'informativa;
// tmp = scelte non ancora salvate nel pop-up; dr = bozza della schermata «I tuoi dati»; delAsk = attesa di conferma per eliminare i dati.
let k=1,ox=0,oy=0,sy=0,target=0,drag=null,moved=0,view='home',hits=[],picks=[],order=[],at=0,logged=false,open=-1,info=false,filtro='Tutte',born=0,inputs=[],cnv,signup=false,user={},consent=null,cpop=0,cfrom=1,tmp={stat:false,mkt:false},dr={team:-1,col:0},delAsk=false;
// Discussioni di esempio del forum dimostrativo: t = titolo, a = autore, c = categoria, r = risposte.
let posts=[{t:"Come date feedback a chi lavora da remoto?",a:"Giulia",c:"Feedback",r:["Quindici minuti ogni settimana, con l'agenda decisa dalla persona."]},{t:"Come comunicate la fascia retributiva negli annunci?",a:"Sara",c:"Selezione",r:[]},{t:"Come proteggete il tempo di disconnessione?",a:"Luca",c:"Benessere",r:["Messaggi programmati e un accordo scritto sulle fasce orarie."]}];
// pc(): categoria di una discussione (quelle salvate prima delle categorie finiscono in «Generale»).
const pc=p=>p.c||'Generale';
// carica(): recupera risposte e messaggi salvati. Usa getItem() di p5, che funziona solo
// dopo l'avvio di p5: per questo la chiama setup() e non lo script al caricamento.
// Accetta sia l'oggetto salvato da storeItem() sia il vecchio testo JSON scritto con localStorage.
function carica(){
  try{let d=getItem('pianta-p5');if(typeof d==='string')d=JSON.parse(d);
    if(d&&Array.isArray(d.picks)&&Array.isArray(d.posts)){picks=d.picks;posts=d.posts.map(p=>({...p,a:String(p.a||'').replace(/^Esempio · /,'')}));   // ripulisce anche le discussioni già salvate nel browser
    user=d.user||{};consent=d.consent||null;logged=!!d.logged}}catch(e){}
}
// save(): salva risposte, messaggi, profilo, cookie e sessione nel browser con storeItem() di p5 (se il browser lo consente).
const save=()=>{try{storeItem('pianta-p5',{picks,posts,user,consent,logged})}catch(e){}};
// prova = risposte del test in corso: diventano picks (il risultato salvato) solo quando è completo.
let prova=[];
// Test completato, punteggio totale e indice del livello raggiunto.
const done=()=>picks.length===Q.length;
// score(): somma i punti delle risposte date (ogni risposta vale da 0 a 3).
const score=()=>picks.reduce((t,p,i)=>t+Q[i][2][p][1],0);
// level(t): indice del livello (0 Terriccio … 4 Bonsai) per t punti, confrontando con le soglie di S.
// MAX: punteggio massimo, 3 punti per ogni domanda.
const MAX=Q.length*3;
const level=t=>S.reduce((a,s,i)=>t>=s[2]?i:a,0);


// ==================================================================
// LAYOUT: avvio (setup), adattamento alla finestra, campi di testo, cambio schermata
// ==================================================================
// Avvio (setup), adattamento alla finestra (computer/telefono), posizione dei campi di testo e cambio schermata.

// AVVIO: p5 esegue setup() una sola volta, quando la pagina è caricata.
async function setup(){
  carica();                                    // 1. recupera risposte, messaggi, profilo, sessione e scelta sui cookie (storeItem/getItem)
  if(!consent)cpop=1;                          //    senza scelta salvata si apre il pop-up su dati e cookie
  cnv=createCanvas(W,H);cnv.parent('m');       // 2. tela p5 dentro <main id="m">
  cnv.elt.setAttribute('role','img');cnv.elt.setAttribute('aria-label','App Growthmaker: come sta il tuo bonsai?'); // accessibilità
  inputs=[0,1,2,3,4].map(()=>createInput('').parent('m')); // 3. cinque campi HTML: nome/ruolo/azienda (profilo e nuovo account), email/password (accesso), messaggio nel forum
  registraEventi();                            // 4. clic, trascinamento (vedi main.js)
  fit();                                       // 5. sceglie il layout e scala la tela alla finestra
  // 6. aspetta i font (Figtree e Young Serif, da Google Fonts: p5 non può caricarli con loadFont perché sono CSS)
  try{await Promise.all([400,600,800].map(w=>document.fonts.load(w+' 16px Figtree')).concat(document.fonts.load('16px "Young Serif"')))}catch(e){}
}
// ADATTAMENTO: sceglie il layout (computer o telefono) e scala la tela.
function windowResized(){fit()}
// fit(): sceglie il layout (wide = computer 1200×760, altrimenti telefono 390×780), calcola scala e margini e ridimensiona la tela.
function fit(){
  wide=windowWidth>=760&&windowHeight>=480&&windowWidth>windowHeight*1.05;W=wide?1200:390;H=wide?760:780;
  k=min(windowWidth/W,windowHeight/H);ox=(windowWidth-W*k)/2;oy=(windowHeight-H*k)/2;resizeCanvas(windowWidth,windowHeight);sy=target=0;place();
}
// Posiziona i campi HTML sopra la tela, seguendo la stessa scala del disegno. Restano nascosti mentre c'è un pop-up.
function place(){
  const [gx,gy,gs]=frame();
  inputs.forEach((i,n)=>{
    const f=view==='forum',e=view==='edit',lg=view==='login',su=lg&&signup;
    const on=!cpop&&(su||(e&&n<3)||(lg&&n<2)||(f&&n===0));
    i.elt.style.display=on?'block':'none';if(!on)return;
    let x,y,w,h=52;
    if(su){x=wide?541:24;y=82+n*60;w=342;h=48}
    else if(e){x=wide?244:24;y=wide?148+n*94:116+n*84;w=wide?540:342}
    else if(f){x=wide?244:24;y=632;w=wide?(open<0?530:872):278}
    else{x=wide?541:24;y=360+n*66;w=342}
    Object.assign(i.elt.style,{left:(ox+(gx+x*gs)*k)+'px',top:(oy+(gy+y*gs)*k)+'px',width:w*gs*k+'px',height:h*gs*k+'px',fontSize:16*gs*k+'px'});
    // tipo e suggerimento di ogni campo: nel nuovo account sono tutti e cinque, nell'accesso solo email e password
    const profilo=['Nome e cognome','Ruolo (es. HR Manager)','Azienda'],accesso=['Email (va bene tutto)','Password (va bene tutto)'];
    const m=su?n-3:lg?n:-1;                     // 0 = email, 1 = password, negativo = altro campo
    i.attribute('type',m===1?'password':'text');
    i.attribute('placeholder',f?(open<0?'Scrivi in '+(filtro==='Tutte'?'Generale':filtro):'Scrivi una risposta'):m<0?profilo[n]:accesso[m]);
    i.attribute('aria-label',i.elt.placeholder);
  });
}
// Cambia schermata e riporta lo scorrimento in cima.
function go(v){view=v;info=false;delAsk=false;sy=target=0;born=millis();inputs.forEach(i=>i.value(''));place()}

// ==================================================================
// GRAFICA: schede, testi, pulsanti, piante, nuvole, cielo, menu
// ==================================================================
// Mattoncini grafici riusati ovunque: schede, testi, pulsanti, aree cliccabili, piante, nuvole, cielo e menu.

// ---------- mattoncini ----------
// MATTONCINI: schede, testi e aree cliccabili riusati ovunque.
// Schede morbide: niente bordi, angoli tondi e un'ombra appena accennata.
function card(x,y,w,h,c,r=24){
  push();noStroke();
  if(!c.startsWith('rgba')){drawingContext.shadowColor='rgba(20,20,20,.10)';drawingContext.shadowBlur=14;drawingContext.shadowOffsetY=4}
  fill(c===INK?SCHEDA:c);rect(x,y,w,h,c.startsWith('rgba')?0:min(r,h/2,h<60?26:18));
  pop();
}
// txt(): scrive una riga di testo con colore, peso, allineamento e font; è la base di tutti i testi.
function txt(s,x,y,size,c=INK,wt=400,al=LEFT,font='Figtree'){if([PANNA,'#fff',VERVEINE].includes(c))c=INK;noStroke();fill(c);textFont(font);textStyle(NORMAL);textWeight(font==='Young Serif'?400:wt);textSize(size);textAlign(al,CENTER);text(s,x,y)}
// testo a capo: rimpicciolisce finché entra
function para(s,x,y,w,h,size,c=INK,wt=400){
  textFont('Figtree');textWeight(wt);let lines;
  for(;;size--){textSize(size);lines=[''];
    for(const word of String(s).split(' ')){const i=lines.length-1,t=lines[i]?lines[i]+' '+word:word;
      if(textWidth(t)>w&&lines[i])lines.push(word);else lines[i]=t}
    if(lines.length*size*1.25<=h||size<=10)break}
  lines.slice(0,floor(h/(size*1.25))).forEach((l,i)=>txt(l,x,y+size*.65+i*size*1.25,size,c,wt));
}
// hit() registra un'area cliccabile per questo fotogramma;
// group() sposta e scala un blocco intero, comprese le sue aree.
function hit(x,y,w,h,fn,proprio){hits.push([tx+x*ts,ty+y*ts,w*ts,h*ts,fn,proprio])}
// HOVER: punta = posizione del mouse in coordinate logiche (null con il tocco o fuori dalla tela);
// sopra = area sotto il mouse, sfuma = quanto è già comparso l'effetto (da 0 a 1).
// blocca è la funzione delle aree che fermano i clic senza fare nulla: non si evidenziano.
let punta=null,sopra='',sfuma=0;
const blocca=()=>{};
// hover(): evidenzia l'area cliccabile in cima sotto il mouse e mostra il cursore a manina.
function hover(){
  let h=punta&&drag===null&&[...hits].reverse().find(([x,y,w,h])=>punta[0]>=x&&punta[1]>=y&&punta[0]<=x+w&&punta[1]<=y+h);
  if(h&&(h[4]===blocca||h[2]>W))h=null;          // barre, pannelli e sfondi che chiudono le finestre
  cnv.elt.style.cursor=h?'pointer':'default';
  if(!h||h[5]){sopra='';return}                  // h[5]: l'area disegna da sé il proprio effetto
  const [x,y,w,a]=h,id=[x,y,w,a].map(round).join();
  if(id!==sopra){sopra=id;sfuma=0}
  sfuma=lerp(sfuma,1,.25);
  push();fill(20,20,20,18*sfuma);stroke(20,20,20,220*sfuma);strokeWeight(2);rect(x,y,w,a,a<60?a/2:18);pop();
}
// group(): sposta e scala un blocco intero (sul computer le schermate sono ridotte al 90%) e adatta anche le aree cliccabili.
function group(x,y,s,fn){push();translate(x,y);scale(s);tx=x;ty=y;ts=s;fn();tx=ty=0;ts=1;pop()}
// Pulsante a pillola.
function btn(label,x,y,w,fn,bg=INK,fg='#fff'){card(x,y,w,52,bg,26);txt(label,x+w/2,y+26,17,fg,600,CENTER);hit(x,y,w,52,fn)}
// top_(): barra di ogni schermata interna: freccia «indietro» e titolo.
function top_(title,back){const x=wide?264:40;card(x-18,26,36,36,PANNA);txt('←',x,42,20,INK,800,CENTER);hit(x-18,26,36,36,back);txt(title,wide?x+32:W/2,44,wide?26:19,PANNA,800,wide?LEFT:CENTER)}
// tick(): pallino con la spunta (risposta scelta, livello raggiunto).
function tick(x,y,c=VERVEINE,r=26){fill(c);stroke(INK);strokeWeight(1.5);circle(x,y,r);stroke(INK);strokeWeight(1.8);noFill();line(x-6,y,x-2,y+5);line(x-2,y+5,x+7,y-5);noStroke()}
// half(): mezzo cerchio ruotato, usato per le colline e le decorazioni.
function half(x,y,d,c,a){push();translate(x,y);rotate(a);stroke(INK);strokeWeight(1.8);fill(c);arc(0,0,d,d,0,PI,PIE);pop()}
// Illustrazioni originali: gli stessi tracciati SVG del primo sito (riquadro 200×150).
// (x,y) = centro del bordo superiore del vaso; grey = livello non ancora raggiunto.
function plant(i,x,y,s,grey){
  push();translate(x,y);scale(s*.76);translate(-100,-114);stroke(grey?'#999':INK);strokeWeight(1.8);
  const green=grey?'#bbb':PRATO;
  const pad=(px,py,w)=>{fill(green);rect(px-w/2,py-9,w,18,9)};
  // wood(spessore, disegno): rami con tratto tondo, disegnati con le curve bezier() e le line() di p5.
  // push()/pop() ripristinano lo stile, quindi i riempimenti (foglie, vaso) non cambiano.
  const wood=(w,fn)=>{push();noFill();stroke(grey?'#999':INK);strokeWeight(w);strokeCap(ROUND);fn();pop()};
  if(i===0){fill(green);circle(84,108,8);circle(100,103,12);circle(117,108,8)}
  if(i===1){push();translate(100,105);rotate(-25*PI/180);fill(green);ellipse(0,0,24,16);pop()}
  if(i===2){wood(5,()=>bezier(100,113,97.33,104.33,97.33,95.33,100,86));pad(86,84,28);pad(114,78,28)}
  if(i===3){wood(6,()=>{bezier(100,113,90,96,112,86,100,68);line(100,68,100,46)});wood(4,()=>line(101,86,128,76));pad(132,74,38);pad(80,66,38);pad(100,44,50)}
  if(i===4){wood(9,()=>{bezier(100,113,74,96,130,88,108,70);bezier(108,70,86,52,88,52,102,38)});wood(5,()=>{line(96,90,62,66);line(112,74,142,72)});pad(146,70,48);pad(58,60,60);pad(104,32,78)}
  fill(grey?'#999':VASO);quad(50,114,150,114,140,144,60,144);
  pop();
}
// frame(): posizione e scala del contenuto sotto l'intestazione (stessa su tutte le schermate interne).
// Computer: 90% con margine in alto di 80. Telefono: 92% con margine in alto di 58. Serve anche a place().
const frame=()=>wide?[-41,80,.9]:[15.6,58,.92];
// Menu: intestazione costante su ogni schermata e su entrambi i layout.
// A sinistra il logo, in alto a destra i pulsanti Test, Forum e Profilo.
const navf=[0,0,0,0,0];   // sfumatura dell'hover: Test, Forum, Profilo, Link, logo
function nav(){
  const items=[['Test','home'],['Forum','forum'],['Profilo','profile'],['Link','links']];
  const bw=wide?104:56,bh=wide?40:32,gap=wide?4:2,y=wide?20:12,x0=W-(wide?44:10)-items.length*bw-(items.length-1)*gap;
  // header lime a tutta larghezza; l'area cliccabile vuota blocca ciò che scorre sotto
  const L=-ox/k,top=-oy/k,hh=wide?72:56;
  noStroke();fill(VERVEINE);rect(L,top,W-2*L,hh-top);hit(L,top,W-2*L,hh-top,blocca);
  // hover dell'intestazione: sfondo #FAFBF0 che compare in modo graduale; logo e pulsanti hanno ognuno la propria sfumatura
  const bs=wide?16:13,under=(rx,ry,rw,rh)=>!!(punta&&!cpop&&drag===null&&punta[0]>=rx&&punta[0]<=rx+rw&&punta[1]>=ry&&punta[1]<=ry+rh);
  const bg=(i,rx,ry,rw,rh,su)=>{const st=min(deltaTime,50)/300;navf[i]=constrain(navf[i]+(su?st:-st),0,1);const e=navf[i]*navf[i]*(3-2*navf[i]);   // 0,3 secondi, con partenza e arrivo dolci
    if(e>.005){push();noStroke();fill(250,251,240,255*e);rect(rx,ry,rw,rh,rh/2);pop()}return e};
  // logo: «Growthmaker» a riposo, al passaggio diventa «pagina principale» con lo stesso stile dei pulsanti
  const lx=wide?44:14,ls=wide?27:19,lp=wide?14:10;
  push();textFont('Young Serif');textWeight(400);textSize(ls);const w1=textWidth('Growthmaker');textFont('Figtree');textWeight(600);textSize(bs);const w2=textWidth('pagina principale');pop();
  const rx=lx-lp,lw=min(max(w1,w2)+lp*2,x0-gap-rx),f=bg(4,rx,y,lw,bh,under(rx,y,lw,bh));
  txt('Growthmaker',lx,y+bh/2,ls,'rgba(20,20,20,'+(1-f)+')',400,LEFT,'Young Serif');
  if(f>.005)txt('pagina principale',rx+lw/2,y+bh/2,bs,'rgba(20,20,20,'+f+')',600,CENTER);
  hit(rx,y,lw,bh,()=>{open=-1;go('home')},true);
  items.forEach(([l,v],i)=>{const x=x0+i*(bw+gap),on=view===v||(v==='home'&&['quiz','result','answers'].includes(view))||(v==='profile'&&view==='edit');
    bg(i,x,y,bw,bh,under(x,y,bw,bh));
    if(on)card(x,y,bw,bh,'#FFFFFF');txt(l,x+bw/2,y+bh/2,bs,INK,600,CENTER);
    hit(x,y,bw,bh,()=>{open=-1;if(v!=='home'&&v!=='links'&&!logged)openSignup();else go(v)},true)});   // senza sessione: nuovo account
}
// pill(): pulsante piccolo a pillola, usato per «Il mio risultato».
const pill=(l,x,y,w,bg,fn)=>{card(x,y,w,46,bg,23);txt(l,x+w/2,y+23,16,INK,800,CENTER);hit(x,y,w,46,fn)};
// art(): illustrazione di riserva con colline e pianta; al momento nessuna schermata la usa.
function art(){
  const b=i=>sin(millis()/450+i)*7;
  half(238,108+b(0),190,INK,.3);half(142,206+b(1),208,VERVEINE,-.15);half(236,212+b(1),150,INK,1.9);half(178,372+b(2),216,MENTHE,PI-.12);
  [[58,90,22,MENTHE],[336,226,14,INK],[50,320,20,VERVEINE],[338,370,28,PANNA]].forEach(([x,y,d,c],i)=>{fill(c);circle(x,y+b(i+3),d)});
  plant(4,180,354+b(2),.85);
}
// burst(): coriandoli che si aprono per un secondo quando compare il risultato.
function burst(cx,cy){const age=min((millis()-born)/1000,1);for(let n=0;n<28;n++){const a=n*2.4,r=age*(90+n*4);fill([VERVEINE,MENTHE,BRUME,PANNA][n%4]);circle(cx+cos(a)*r*.8,cy+sin(a)*r*.45,6+n%3*4)}fill(PANNA);circle(cx,cy-8,190)}
// Elementi decorativi animati: nuvole e forme colorate.
// blob(): forma decorativa animata (quadrato arrotondato, oppure fiore se n > 0 petali).
function blob(x,y,r,c,n){push();translate(x,y+sin(millis()/700+x)*7);rotate(millis()/4000+x);stroke(INK);strokeWeight(1.8);fill(c);if(n){circle(0,0,r*1.5);for(let i=0;i<n;i++)circle(cos(i*TWO_PI/n)*r*.7,sin(i*TWO_PI/n)*r*.7,r*.7)}else rect(-r,-r,r*2,r*2,r*.8);pop()}
// Titolo ad arco: ogni lettera è disegnata e inclinata singolarmente.
// evidenzia(): titolo in corsivo con una pennellata lime dietro.
function evidenzia(s,cx,y,size){
  push();textFont('Young Serif');textWeight(400);textSize(size);const w=textWidth(s);
  noStroke();fill(VERVEINE);quad(cx-w/2-12,y-size*.12,cx+w/2+10,y-size*.22,cx+w/2+14,y+size*.42,cx-w/2-8,y+size*.48);
  textStyle(ITALIC);textAlign(CENTER,CENTER);fill(INK);text(s,cx,y);pop();
}
// foglietto(): scheda decorativa inclinata che ondeggia piano, con etichetta e testo.
function foglietto(x,y,w,c,a,tag,testo,s=1){
  push();translate(x,y+sin(millis()/900+x)*4);rotate(a);scale(s);card(-w/2,-48,w,96,c,16);
  txt(tag,-w/2+16,-24,12,INK,600);para(testo,-w/2+16,-10,w-32,54,19);pop();
}
// cielo(): tinta piatta; la fascia sopra il margine (top) evita vuoti sui bordi.
function cielo(L,top,R){noStroke();fill(CIELO);rect(L,top,R-L,H-top)}

// ==================================================================
// EVENTI E DISEGNO: tabella schermate, clic, rotella, tastiera, draw
// ==================================================================
// Collega tutto: tabella delle schermate, eventi p5 (clic, rotella, tastiera) e ciclo di disegno.
// Va caricato per ultimo: usa le funzioni di tutti gli altri file.

// Tabella delle schermate: ogni voce è la funzione che disegna quella schermata.
const screens={home,quiz,result,answers,login,profile,edit,forum,links:linksTab};

// registraEventi(): chiamata da setup(). Collega clic e trascinamento sulla tela.
function registraEventi(){
  // CLIC / TOCCO: cnv.mouseClicked() è l'evento p5 della sola tela (non scatta sui campi di testo).
  // Converte il punto in coordinate logiche e attiva l'ultima area cliccabile (hits) che lo contiene,
  // ma solo se il dito/mouse non si è mosso (moved) per scorrere la home.
  cnv.mouseClicked(e=>{const r=cnv.elt.getBoundingClientRect(),x=(e.clientX-r.left-ox)/k,y=(e.clientY-r.top-oy)/k;
    const h=[...hits].reverse().find(h=>x>=h[0]&&y>=h[1]&&x<=h[0]+h[2]&&y<=h[1]+h[3]);if(h&&moved<8)h[4]()});
  // TRASCINAMENTO della home: p5 non ha un evento unico per mouse e tocco, quindi qui si usano i
  // pointer events del browser. moved somma lo spostamento per distinguere trascinamento e tocco.
  cnv.elt.addEventListener('pointerdown',e=>{drag=e.clientY;moved=0});
  // HOVER: solo con mouse o penna, sul tocco non esiste.
  cnv.elt.addEventListener('pointermove',e=>{const r=cnv.elt.getBoundingClientRect();punta=e.pointerType==='touch'?null:[(e.clientX-r.left-ox)/k,(e.clientY-r.top-oy)/k]});
  cnv.elt.addEventListener('pointerleave',()=>punta=null);
  cnv.elt.addEventListener('pointermove',e=>{if(drag===null||view!=='home'||cpop)return;const d=(drag-e.clientY)/k;moved+=abs(d);target=sy=constrain(sy+d,0,2*H);drag=e.clientY});
  ['pointerup','pointercancel'].forEach(n=>window.addEventListener(n,()=>drag=null));
}
// mouseWheel(): evento p5 della rotella; scorre la home verso la seconda sezione.
function mouseWheel(e){if(view==='home'&&!cpop)target=constrain(target+e.delta/k,0,2*H)}
// keyPressed(): evento p5 della tastiera; Invio nel campo del forum pubblica il messaggio.
// Si confronta key con 'Enter' (in p5 2.x la costante ENTER è il nome del tasto, non il codice 13).
function keyPressed(){if(key==='Enter'&&view==='forum'&&document.activeElement===inputs[0].elt)send()}

// CICLO DI DISEGNO: p5 lo ripete a ogni fotogramma. Le aree cliccabili si ricreano ogni volta.
function draw(){
  // 1. pulisce lo sfondo e applica scala e margini (la tela è sempre grande quanto la finestra)
  hits=[];background(CIELO);push();translate(ox,oy);scale(k);
  // 2. la home scorre in verticale (sy segue target con lerp) e ha il menu sopra; le altre schermate hanno blob decorativi e lo stesso menu
  if(view==='home'){sy=lerp(sy,target,.2);push();translate(0,-sy);ty=-sy;home();ty=0;pop();nav()}
  else{
    // menu sempre in alto a destra; la schermata è ridotta e spostata sotto l'intestazione (frame) su computer e telefono
    const [gx,gy,gs]=frame();nav();group(gx,gy,gs,screens[view])}
  if(cpop)popup();   // il pop-up su dati e cookie sta sopra a tutto
  hover();           // effetto sull'area cliccabile sotto il mouse
  pop();
}