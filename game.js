{
const $=i=>document.getElementById(i),cv=$('c'),{PI,sin,cos,abs,min,max,hypot,atan2,sign}=Math,T=PI*2;
let g=cv.getContext('2d');const main=g;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,hash=n=>{const s=sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)},rnd=(a,b)=>a+Math.random()*(b-a);
const cache={};
function mix(a,b,t){const k=a+b+t;if(cache[k])return cache[k];const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),A=p(a),B=p(b);return cache[k]='#'+A.map((v,i)=>Math.round(lerp(v,B[i],t)).toString(16).padStart(2,'0')).join('')}

// ---- dil ----
const EN={"Kaptan": "Captain", "Son anda bile sıyrılır": "Escapes even at the last second", "Sihirbaz": "Wizard", "Zamanı daha çok yavaşlatır": "Slows time down more", "Rüzgâr": "Breeze", "Yana çok hızlı kaçar": "Very fast sidestep", "Kule": "Tower", "Şutu çok sert": "Very powerful shot", "Nostalji": "Retro", "Pası kesilmez": "Passes can’t be intercepted", "Havalı": "Showboat", "Yıldızları kendine çeker": "Pulls stars in", "Mahalle": "Neighborhood", "Kasaba": "Town", "Sahil": "Seaside", "Şehir": "City", "Büyük final": "Grand final", "gol": "goals", "çalım": "dribbles", "pas": "passes", "kıl payı": "close calls", "ateş": "hot streaks", "Forma": "Kit", "Kupa senin!": "The cup is yours!", "Devam": "Continue", "Bir daha": "Play again", "Yeni rekor!": "New record!", "İlk rekorun!": "Your first record!", "Omuz": "Shoulder", "Makas": "Step-over", "Beşlik": "Nutmeg", "Yandan": "Around", "Üstünden": "Hurdle", "Şapka": "Chip over", "Rulet": "Roulette", "Gökkuşağı": "Rainbow", "Eğ": "Tilt", "Sürükle": "Drag", "Yukarı fırlat": "Flick up", "Yana kaç": "Swipe aside", "Dokun": "Tap", "Fırlat": "Flick", "GOOL!": "GOAL!", "Etrafından dolan": "Go around", "Bir sağa bir sola": "One way, then the other", "Çizgiden çekil": "Get off the line", "Emin misin?": "Are you sure?", "Sıfırla": "Reset", "Sıfırlandı": "Done", "Oyna": "Play", "Oyun alanı": "Game area", "Duraklat": "Pause", "Ayarlar": "Settings", "Ana ekran": "Home", "Baştan başla": "Restart", "Bölümler": "Levels", "Sonsuz oyun": "Endless mode", "Takım": "Team", "Kapat": "Close", "Kontrol": "Controls", "Parmak": "Finger", "Eğme": "Tilt", "Eğme hassaslığı": "Tilt sensitivity", "Eğme burada açılamadı. Oyunu Chrome ya da Safari’de açıp izin ver.": "Tilt isn’t available here. Open the game in Chrome or Safari and allow motion.", "Zorluk": "Difficulty", "Kolay": "Easy", "Orta": "Medium", "Zor": "Hard", "Ses": "Sound", "Titreşim": "Vibration", "Hız efektleri": "Speed effects", "Nasıl oynanır": "How to play", "Gizlilik": "Privacy", "Dil": "Language", "Oyuncu parmağınla birlikte sağa sola koşar.": "Your player runs left and right with your finger.", "Pas verir. Kalenin önünde şut çeker, top parmağının yönüne gider.": "Passes the ball. In front of goal it shoots, and the ball goes where you flick.", "Son anda kaç": "Dodge at the last moment", "Rakip kayınca yana kaç, çalım puanı al. Topu kaptırırsan oyun biter.": "When a defender slides in, swipe aside to dribble past. Lose the ball and the game is over.", "Doğru adama pas ver": "Pick the right teammate", "Her arkadaşının ayrı bir özelliği var. Takım ekranından bakabilirsin.": "Every teammate has a special skill. See them on the Team screen.", "Yıldızları topla": "Collect stars", "Çubuk dolunca 5 saniye çalımlar kendiliğinden olur.": "Fill the bar and you dribble automatically for 5 seconds.", "Oynayarak öğren": "Learn by playing"};
// ---- ayarlar ----
const O=Object.assign({kit:0,c2:'joy',snd:1,vib:1,fx:1,hs:3,df:1,rek:0,gol:0,yl:[],gor:{}},(()=>{try{return JSON.parse(localStorage.zigoal||localStorage.calim||'{}')}catch{return{}}})());
if(!O.dil)O.dil=/^tr\b/i.test(navigator.language||'')?'tr':'en';
const en=()=>O.dil=='en',L_=s=>en()?EN[s]??s:s;
const save=()=>{try{localStorage.zigoal=JSON.stringify(O)}catch{}};
const KITS=[['#e8364f','#fff4e2'],['#ff9f1c','#5b2a4e'],['#7b4fd0','#fff4e2'],['#12a89d','#fff4e2'],['#fbfaf5','#e8364f'],['#f27fb0','#ffffff'],['#2e8b57','#ffd9a0'],['#23232c','#ff6b3d']],NEED=[0,0,0,0,5,12,25,45];
const FOE={top:'#2c4f9e',alt:'#f3f6ff',sock:'#2c4f9e'},KL=[
 {kit:{top:'#7a8f3a',alt:'#23232c',sock:'#7a8f3a',glove:'#f2e2c0'},skin:'#d99a6c',hair:'#4b2d1c',cut:0,biyik:1,sapka:'#3c4a1e',wd:1.08},
 {kit:{top:'#ff8a1f',alt:'#23232c',sock:'#ff8a1f',glove:'#ffffff'},skin:'#f0bf98',hair:'#e0b04e',cut:5,band:'#23232c',sc:1.03},
 {kit:{top:'#f4d13a',alt:'#1f3d4a',sock:'#f4d13a',glove:'#ff5fa8'},skin:'#7a4a2e',hair:'#17120f',cut:4,sc:1.02},
 {kit:{top:'#37b56d',alt:'#17301f',sock:'#37b56d',glove:'#ffd34d'},skin:'#d99a6c',hair:'#17120f',cut:6,beard:1,sc:1.05},
 {kit:{top:'#23232c',alt:'#23232c',sock:'#c9ccd6',glove:'#46e0c8'},skin:'#f5cdab',hair:'#c9ccd6',cut:7,sc:1.09,wd:1.08}],KEEP=KL[0].kit;
const mine=()=>({top:KITS[O.kit][0],alt:KITS[O.kit][1],sock:KITS[O.kit][0]});
const SKIN=['#f0bf98','#d99a6c','#a86b43','#7a4a2e','#f5cdab'],HAIR=['#2a1b16','#4b2d1c','#17120f','#8a5528','#c98d45'];

// ---- manzaralar ----
const TH=[
 {sky:['#ff8f63','#ffe3b0'],h:['#d98b74','#a8615f'],gr:['#79b650','#3f8c3a'],sun:[.7,.55,'#fff3c8'],cl:'#ffd9b8',kind:'dag'},
 {sky:['#3fa4ec','#d8f2ff'],h:['#93cba6','#5aa27a'],gr:['#82c558','#409540'],sun:[.22,.3,'#fffbe0'],cl:'#ffffff',kind:'tepe'},
 {sky:['#58c3e0','#fff0d0'],h:['#4fb3cc','#2f8fb0'],gr:['#86c25c','#439245'],sun:[.75,.45,'#fff6d2'],cl:'#ffffff',kind:'deniz'},
 {sky:['#f58fb4','#ffe9cf'],h:['#c98fb8','#94659c'],gr:['#7db85a','#43893f'],sun:[.35,.6,'#fff2d8'],cl:'#ffdbe4',kind:'sehir'},
 {sky:['#1d2560','#8a68a8'],h:['#4a4384','#2f2c64'],gr:['#5fae5a','#2c7a42'],sun:[.72,.28,'#fdf6da'],cl:'#6d5c9e',kind:'dag',night:1}];

// ---- takım: klişe tipler, her birinin tek bir özelliği var (hepsi uydurma) ----
const SQ=[
 {ad:'Kaptan',pw:'kalkan',oz:'Son anda bile sıyrılır',num:4,skin:'#d99a6c',hair:'#3a241a',cut:3,beard:1,bant:1,sc:1.03,wd:1.16,boot:'#23232c'},
 {ad:'Sihirbaz',pw:'zaman',oz:'Zamanı daha çok yavaşlatır',num:10,skin:'#a86b43',hair:'#241712',cut:4,sc:.97,wd:.97,boot:'#ffd34d'},
 {ad:'Rüzgâr',pw:'hiz',oz:'Yana çok hızlı kaçar',num:17,skin:'#f0bf98',hair:'#f3d36a',cut:7,sc:.92,wd:.9,boot:'#ff5fa8'},
 {ad:'Kule',pw:'sut',oz:'Şutu çok sert',num:9,skin:'#7a4a2e',hair:'#17120f',cut:1,long:1,sc:1.13,wd:1.05,boot:'#ffffff'},
 {ad:'Nostalji',pw:'pas',oz:'Pası kesilmez',num:8,skin:'#f5cdab',hair:'#8a5528',cut:8,biyik:1,short:1,low:1,sc:1,wd:1.03,boot:'#17120f'},
 {ad:'Havalı',pw:'yildiz',oz:'Yıldızları kendine çeker',num:99,skin:'#d99a6c',hair:'#5b3620',cut:6,band:'#fff',eld:'#ffffff',sc:1.01,wd:.98,boot:'#46e0c8'}];
const TIP={
 k:{},
 d:{ad:'Duvar',oz:'Arasından geçilmez. Pas ver ya da etrafından dolan.',sc:1.1,wd:1.32,cut:3,beard:1},
 g:{ad:'Gölge',oz:'Peşini bırakmaz. Bir yana git, birden öbür yana dön.',sc:.98,wd:.9,cut:5,band:'#ffd34d',long:1,beard:0},
 b:{ad:'Boğa',oz:'Düz koşar, duramaz. Yerdeki çizgiden çekil.',sc:1.08,wd:1.36,cut:7,biyik:1,beard:0,hair:'#17120f'}};
const DUN=[['Mahalle','k'],['Kasaba','kkd'],['Sahil','kdgg'],['Şehir','kgbb'],['Büyük final','kdgb']];
const HED={gol:['gol','gol at'],calim:['çalım','çalım at'],pas:['pas','pas ver'],kil:['kıl payı','kez kıl payı kurtul'],ates:['ateş','kez ateş gibi ol']};
const LV=[['gol',1],['gol',2],['calim',4],['gol',2],['gol',2],['pas',5],['calim',5],['gol',3],['gol',2],['ates',1],['calim',6],['gol',3],['gol',2],['kil',2],['calim',7],['gol',3],['gol',2],['calim',8],['kil',2],['gol',3]].map(([t,n],i)=>({t,n,d:i>>2,z:i*.12}));

let W=0,H=0,D=1,hor=0,F=0,zoom=1,bg=[],crowdTex=[];
let CAMH=3.0,back=5.3;const BACK=5.3,HALF=11,PX=4.8;
function size(){D=min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;hor=H*.32;bg=[]}
addEventListener('resize',size);size();
const off=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);return c};

function sky(i){if(bg[i])return bg[i];const t=TH[i],w=Math.round(W*1.4),h=Math.round(hor+H*.12);
 return bg[i]=off(w*D,h*D,x=>{x.scale(D,D);const hz=hor+H*.03;let G=x.createLinearGradient(0,0,0,hz);G.addColorStop(0,t.sky[0]);G.addColorStop(1,t.sky[1]);x.fillStyle=G;x.fillRect(0,0,w,h);
  if(t.night)for(let k=0;k<70;k++){x.globalAlpha=.3+.7*hash(k+9);x.fillStyle='#fff';x.beginPath();x.arc(hash(k)*w,hash(k+99)*hz*.7,.6+hash(k+5),0,T);x.fill()}x.globalAlpha=1;
  const sx=w*(.14+t.sun[0]*.72),sy=hz*t.sun[1],r=t.night?22:34;G=x.createRadialGradient(sx,sy,r*.5,sx,sy,r*6);G.addColorStop(0,t.sun[2]+'cc');G.addColorStop(1,t.sun[2]+'00');x.fillStyle=G;x.fillRect(0,0,w,h);x.fillStyle=t.sun[2];x.beginPath();x.arc(sx,sy,r,0,T);x.fill();
  for(let k=0;k<6;k++){const cx=hash(k*7+i)*w,cy=hz*(.12+hash(k*3+i)*.5),q=16+hash(k+i*5)*20;x.globalAlpha=.75;x.fillStyle=t.cl;x.beginPath();for(const[a,b,c]of[[-1.5,.1,.6],[-.6,-.25,.9],[.4,-.1,.75],[1.3,.15,.5]]){x.moveTo(cx+a*q+c*q,cy+b*q);x.arc(cx+a*q,cy+b*q,c*q,0,T)}x.rect(cx-2*q,cy+.1*q,3.7*q,.5*q);x.fill()}x.globalAlpha=1;
  const ridge=(base,amp,f,col,seed)=>{G=x.createLinearGradient(0,base-amp,0,hz);G.addColorStop(0,col);G.addColorStop(1,mix(col,t.sky[1],.45));x.fillStyle=G;x.beginPath();x.moveTo(0,h);for(let u=0;u<=w;u+=4){const v=u/w*f+seed;x.lineTo(u,base-amp*(.5+.28*sin(v*3.1)+.16*sin(v*7.3+1)+(t.kind=='dag'?.05*sin(v*17):0)))}x.lineTo(w,h);x.fill()};
  if(t.kind=='deniz'){G=x.createLinearGradient(0,hz-46,0,hz);G.addColorStop(0,t.h[0]);G.addColorStop(1,t.h[1]);x.fillStyle=G;x.fillRect(0,hz-46,w,h);x.fillStyle='#ffffff88';for(let k=0;k<34;k++)x.fillRect(hash(k)*w,hz-42+hash(k+3)*40,8+hash(k+8)*20,1.3);
   for(const p of[.3,.62]){const a=p*w,b=hz-36;x.fillStyle='#fff';x.beginPath();x.moveTo(a,b);x.lineTo(a,b-30);x.quadraticCurveTo(a+20,b-10,a+19,b);x.fill();x.fillStyle='#ffd7b0';x.beginPath();x.moveTo(a-3,b);x.lineTo(a-3,b-24);x.lineTo(a-14,b);x.fill();x.fillStyle='#a5503c';x.beginPath();x.moveTo(a-17,b+2);x.lineTo(a+22,b+2);x.lineTo(a+15,b+9);x.lineTo(a-11,b+9);x.fill()}}
  else if(t.kind=='sehir'){ridge(hz,60,5,t.h[0],2);for(let k=0,u=0;u<w;k++){const bw=16+hash(k)*22,bh=26+hash(k+40)*48;x.fillStyle=t.h[1];x.fillRect(u,hz-bh,bw+1,bh+40);x.fillStyle='#ffe2a8b0';for(let a=5;a<bw-5;a+=7)for(let b=7;b<bh-4;b+=9)if(hash(k*31+a*3+b)>.5)x.fillRect(u+a,hz-bh+b,3,4);u+=bw}}
  else{ridge(hz,t.kind=='dag'?hz*.42:hz*.25,3,t.h[0],1+i);ridge(hz+6,t.kind=='dag'?hz*.24:hz*.15,4.5,t.h[1],4+i)}
 })}
const CC=['#ffffff','#f6d7b8','#ffd34d','#ff8f8f','#8fc6ff','#d9b8ff','#f2efe6'];
function crowd(n){const k=O.kit+'_'+n;if(crowdTex[k])return crowdTex[k];return crowdTex[k]=off(1100,220,(x,w,h)=>{x.fillStyle='#3b3f57';x.fillRect(0,0,w,h);for(let r=0;r<9;r++){x.fillStyle=r%2?'#474c67':'#40455e';x.fillRect(0,r*24.5,w,25);for(let c=0;c<72;c++){const s=r*77+c,u=c*15.3+(r%2)*7+4,b=n&&hash(s+3)>.4?-5:0,v=r*24.5+10+b;if(hash(s+50)<.07)continue;x.fillStyle=hash(s)>.5?KITS[O.kit][0]:CC[s*7%7];x.beginPath();x.roundRect(u-5,v,10,14,4);x.fill();if(b){x.fillRect(u-7,v-7,2.5,10);x.fillRect(u+4.5,v-7,2.5,10)}x.fillStyle=SKIN[s*5%5];x.beginPath();x.arc(u,v-3,4,0,T);x.fill()}}})}

// ---- kamera ----
const cam={x:0,z:-BACK,roll:0};
const P=(x,y,z)=>{const d=z-cam.z,s=F/max(d,.4);return[W/2+(x-cam.x)*s,hor+(CAMH-y)*s,s,d]};
function quad(x1,x2,z1,z2,col,y=0){z1=max(z1,cam.z+1.6);if(z2<=z1)return;const a=P(x1,y,z1),b=P(x2,y,z1),c=P(x2,y,z2),d=P(x1,y,z2);g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.fill()}
function line(a,b,w,col){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}

// ---- insan çizimi: gerçek eklem noktaları, yumuşak uzuvlar ----
function cap(a,b,ra,rb,col,dk){const sa=a[2],sb=b[2],an=atan2(b[1]-a[1],b[0]-a[0]);
 const go=(k,ox,oy,c)=>{const A=ra*sa*k,B=rb*sb*k;g.fillStyle=c;g.beginPath();g.arc(a[0]+ox*ra*sa,a[1]+oy*ra*sa,A,an+PI/2,an+PI*1.5);g.arc(b[0]+ox*rb*sb,b[1]+oy*rb*sb,B,an-PI/2,an+PI/2);g.fill()};
 go(1,0,0,mix(col,dk,.3));go(.76,-.2,-.06,col)}
let pdt=0;const smax=(a,b)=>{const d=a-b;return (a+b+Math.sqrt(d*d+.004))/2};
function soft(o,key,v,k=24){const S=o.sm??={},a=S[key];if(!a)return S[key]=v.slice();const q=1-Math.exp(-pdt*k);for(let i=0;i<v.length;i++)a[i]+=(v[i]-a[i])*q;return a}
function man(o){const yw=o.yaw+(o.ek||0),cy=cos(yw),sy=sin(yw),ro=o.rot||0,cr=cos(ro),sr=sin(ro),lift=o.lift||0,lean=o.lean||0,fw=lerp(o.fwd??.16,-.62,o.kay||0),sc=o.sc||1,wd=o.wd||1,rw=1+(wd-1)*.55,DK=TH[th].night?'#0c1030':'#3a1a3a';
 const s0=P(o.x,0,o.z);if(s0[3]<3.2)return;const al=clamp((s0[3]-3.2)/.5,0,1);if(s0[0]<-s0[2]*2||s0[0]>W+s0[2]*2)return;
 const J=(lx,y,lz)=>{lx*=wd;let dx=lx*cy+lz*sy+y*lean,dz=-lx*sy+lz*cy,yy=y;if(ro){const q=y-.9;dx=lx*cr*cy+q*sr;yy=.9-lx*cy*sr+q*cr}const p=P(o.x+dx*sc,yy*sc+lift,o.z+dz*sc);p[2]*=sc*rw;return p};
 // gölge
 g.globalAlpha=al*.26;g.fillStyle='#0a2a14';g.beginPath();g.ellipse(s0[0]+s0[2]*.22,s0[1],s0[2]*(ro?.8:.5),s0[2]*.11,0,0,T);g.fill();g.globalAlpha=al;
 const A=o.amp??1,ph=o.ph||0,legs=[0,1].map(i=>{const p=ph+i*PI,sd=i?1:-1;let h=(.16+.74*sin(p))*A,k=.14+(.1+1.5*((1+cos(p+.35))/2)**2.3)*A;if(o.kick!=null&&i==1){h=lerp(-.9,1.25,o.kick);k=lerp(1.5,.15,o.kick)}if(o.topuk){h=lerp(h,i?-.55:-.2,o.topuk);k=lerp(k,i?1.9:.5,o.topuk)}if(o.havada){h=lerp(h,i?1.15:-.5,o.havada);k=lerp(k,i?1.5:1.3,o.havada)}if(o.acik){h=lerp(h,.12,o.acik);k=lerp(k,.22,o.acik)}if(o.kay){const ld=i==((o.ls||1)>0?1:0);h=lerp(h,ld?1.44:1.52,o.kay);k=lerp(k,ld?.05:2.25,o.kay)}if(o.dive){const ld=(i?-1:1)==o.dd;h=lerp(h,ld?.1:.8,o.dive);k=lerp(k,ld?.2:1.5,o.dive)}if(o.crouch){h=(o.cok?1.05:.55)+sin(time*3)*.05;k=(o.cok?1.95:1)+sin(time*3)*.09}const q=soft(o,'l'+i,[h,k,(o.ac?.[i]||0)+(o.acik||0)*.24],o.kick!=null||o.ac?44:36);h=q[0];k=q[1];return{i,sd,h,k,w:q[2]}});
 const drop=l=>.46*cos(l.h)+.45*cos(l.h-l.k)+.05;let hy=soft(o,'y',[smax(drop(legs[0]),drop(legs[1]))-.03+.035*A*(1-cos(2*ph+.4))],30)[0];const sway=.022*sin(ph)*A,brt=(1-min(1,A))*sin(time*2.2+o.num)*.008;
 const tors=(y)=>(y)*fw; // öne eğim
 const K=o.kit,pts=legs.map(l=>{const hx=l.sd*.095+sway,hp=[hx,hy+l.sd*.012*sin(ph)*A,.035*l.sd*-sin(ph)*A],kx=sway*.5+l.sd*(.1+l.w*.55+(o.crouch?.13:0)),kn=[kx,hy-.46*cos(l.h),.46*sin(l.h)],a=l.h-l.k,an=[l.sd*(.085+l.w+(o.crouch?.14:0)),kn[1]-.45*cos(a),kn[2]+.45*sin(a)],to=[an[0]+l.sd*.02,an[1]+.17*sin(a)*.9-.03,an[2]+.2*cos(a)];return{l,hp:J(...hp),kn:J(...kn),an:J(...an),to:J(...to),md:J(lerp(hx,kx,o.short?.4:.62),lerp(hy,kn[1],o.short?.4:.62),kn[2]*(o.short?.4:.62))}}).sort((a,b)=>b.kn[3]+b.an[3]-a.kn[3]-a.an[3]);
 const sh=hy+.5+brt,tw=.07*sin(ph)*A,arms=[0,1].map(i=>{const sd=i?1:-1,p=ph+i*PI,S=[sd*.205,sh-.03,tors(.5)+tw*sd];let E,N;if(o.up){const w=sin(o.t*9+i)*.06;E=[sd*.36,sh+.2,.05];N=[sd*(.42+w),sh+.48,.1]}else if(o.dive){E=[sd*.2,sh+.24,.06];N=[sd*.09,sh+.52,.12]}else if(o.tut!=null){const y=o.tut;E=[sd*.27,lerp(sh-.03,y,.5)-.06,S[2]+.2];N=[sd*.09,y,S[2]+.42]}else if(o.kay>.4){const ld=i==((o.ls||1)>0?1:0);E=ld?[sd*.4,sh-.14,S[2]+.12]:[sd*.36,sh-.22,S[2]-.12];N=ld?[sd*.58,sh-.02,S[2]+.3]:[sd*.42,sh-.46,S[2]-.2]}else if(o.den){E=[sd*.38,sh-.2,S[2]-.04];N=[sd*.54,sh-.3,S[2]+.12]}else if(o.crouch){E=[sd*.38,sh-.2,.16];N=[sd*.5,sh-.16,.4]}else{const u=-(.05+.75*sin(p))*A,f=u+lerp(.35,1.5,A);E=[sd*.315,sh-.03-.28*cos(u),S[2]+.28*sin(u)];N=[sd*(.3-.05*A),E[1]-.25*cos(f),E[2]+.25*sin(f)]}{const q=soft(o,'a'+i,[...S,...E,...N],o.dive?30:20);return{i,S:J(q[0],q[1],q[2]),E:J(q[3],q[4],q[5]),N:J(q[6],q[7],q[8])}}});
 const tz=J(0,sh-.25,tors(.25))[3];
 const arm=a=>{cap(a.E,a.N,.044,.035,o.long?K.top:o.skin,DK);const n=a.N;g.fillStyle=K.glove||o.eld||o.skin;g.beginPath();g.arc(n[0],n[1],n[2]*(K.glove?.085:.047),0,T);g.fill();if(K.glove){g.fillStyle=mix(K.glove,DK,.25);g.beginPath();g.arc(n[0]+n[2]*.03,n[1]+n[2]*.035,n[2]*.045,0,T);g.fill()}const at=k=>[lerp(a.S[0],a.E[0],k),lerp(a.S[1],a.E[1],k),lerp(a.S[2],a.E[2],k)];cap(a.S,a.E,.05,.042,o.long?K.top:o.skin,DK);if(!o.long)cap(at(.5),at(.66),.06,.06,K.alt,DK);cap(a.S,at(.54),.068,.06,K.top,DK);if(o.bant&&a.i==0)cap(at(.3),at(.48),.076,.072,'#ffd34d',DK)};
 for(const a of arms)if(a.E[3]>=tz)arm(a);
 for(const q of pts){cap(q.an,q.to,.05,.034,o.boot||'#f7f7f7',DK);cap(q.kn,q.an,.062,.043,o.skin,DK);const m=[lerp(q.kn[0],q.an[0],o.low?.62:.22),lerp(q.kn[1],q.an[1],o.low?.62:.22),lerp(q.kn[2],q.an[2],o.low?.62:.22)];cap(m,q.an,.062,.045,K.sock,DK);cap(q.hp,q.kn,.092,.062,o.skin,DK);cap(q.hp,q.md,.105,.098,K.alt,DK)}
 const poly=(ps,w,fill)=>{g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.lineJoin='round';g.lineWidth=w*ps[0][2];g.fillStyle=g.strokeStyle=fill;g.fill();g.stroke()};
 const wa=[J(-.075,hy+.05,.01),J(.075,hy+.05,.01)];poly([wa[0],wa[1],J(.08,hy-.03,0),J(-.08,hy-.03,0)],.13,mix(K.alt,DK,.12));
 const SL=J(-.17,sh-.035,tors(.5)-tw),SR=J(.17,sh-.035,tors(.5)+tw),G=g.createLinearGradient(min(SL[0],SR[0])-s0[2]*.08,0,max(SL[0],SR[0])+s0[2]*.1,0);G.addColorStop(0,mix(K.top,'#ffffff',.14));G.addColorStop(.45,K.top);G.addColorStop(1,mix(K.top,DK,.38));
 const nk=J(0,sh+.03,tors(.55)),hd=J(0,sh+.2,tors(.72));
 const torso=()=>{poly([SL,SR,J(.085,hy+.13,.03),J(.075,hy+.06,.01),J(-.075,hy+.06,.01),J(-.085,hy+.13,.03)],.125,G)};
 torso();
 if(cy>.3&&s0[2]>22){const m=J(0,sh-.17,tors(.3)-.06),q=s0[2]*.23;g.save();g.translate(m[0],m[1]);g.transform(1,0,-lean,1,0,0);g.fillStyle=K.alt;g.font=`900 ${q}px Outfit,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(o.num,0,0);g.restore()}
 cap(nk,hd,.062,.058,o.skin,DK);
 const r=.116*hd[2]/rw,hx=hd[0],hyy=hd[1],bk=cy>0?1:-1,HC=mix(o.hair,DK,.25);g.save();g.translate(hx,hyy);g.rotate(ro||lean*.7);
 const c=o.cut||0,SK=o.skin,HL=mix(o.hair,'#ffffff',.16),el=(x,y,a,b,col,ro=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x*r,y*r,a*r,b*r,ro,0,T);g.fill()};
 const kivir=()=>{for(let i=0;i<11;i++){const a=PI*.82+i/10*PI*1.36;el(cos(a)*1.02,-.3+sin(a)*.98,.42,.42,HC)}el(0,-.45,1.12,1.02,HC);for(let i=0;i<5;i++)el(-.62+i*.27,-.95+abs(i-2)*.12,.17,.15,HL)};
 const uzun=()=>{g.fillStyle=HC;g.beginPath();g.moveTo(-r,-r*.2);g.quadraticCurveTo(-r*1.3,r*.9,-r*.95,r*1.65);g.quadraticCurveTo(0,r*1.95,r*.95,r*1.65);g.quadraticCurveTo(r*1.3,r*.9,r,-r*.2);g.fill();el(0,-.15,1.04,1.1,HC)};
 if(bk<=0){if(c==4)kivir();if(c==5)uzun();if(c==8)for(const e of[-1,1])el(e*.88,.75,.3,.75,HC,e*-.18)}
 for(const e of[-1,1])el(e*.93*abs(cy)-sy*.1,.12,.17,.26,mix(SK,DK,.18));
 el(0,.06,.9,1.14,SK);
 if(bk>0){
  if(c==3){el(0,-.05,.9,1.06,SK);el(-.3,-.5,.34,.26,mix(SK,'#ffffff',.35),-.4);if(o.beard){el(-.8,.55,.13,.3,HC,.3);el(.8,.55,.13,.3,HC,-.3)}}
  else if(c==4)kivir();
  else if(c==5){uzun();g.strokeStyle=HL;g.lineWidth=r*.09;g.lineCap='round';for(const k of[-.5,-.1,.35]){g.beginPath();g.moveTo(k*r,-r*.4);g.quadraticCurveTo(k*1.3*r,r*.6,k*1.1*r,r*1.4);g.stroke()}}
  else if(c==7){el(0,-.02,.92,1.03,mix(SK,o.hair,.28));el(0,-.42,.36,.95,HC);for(let i=0;i<4;i++)el(0,-1.38+i*.3,.2+i*.04,.24,i%2?HC:HL)}
  else{const low=c==1?.2:c==8?1.0:.5;el(0,0,.93,1.02,mix(SK,o.hair,.55));if(c==8){g.fillStyle=HC;g.beginPath();g.moveTo(-r*.8,0);g.quadraticCurveTo(-r*.95,r*1.2,-r*.62,r*1.75);g.lineTo(-r*.3,r*1.5);g.lineTo(0,r*1.85);g.lineTo(r*.3,r*1.5);g.lineTo(r*.62,r*1.75);g.quadraticCurveTo(r*.95,r*1.2,r*.8,0);g.fill()}
   g.fillStyle=HC;g.beginPath();g.ellipse(0,-r*.12,r*.98,r*1.1,0,PI*.97,PI*2.03);g.quadraticCurveTo(r*.8,r*low,0,r*(low+.06));g.quadraticCurveTo(-r*.8,r*low,-r*.97,-r*.02);g.fill();el(-.28,-.5,.5,.4,HL,-.4);
   if(c==2)for(let i=-3;i<4;i++)el(i*.27,-(1.13-abs(i)*.09),.24,.24,HC);if(c==6){el(0,-.98,.46,.42,HC);el(-.12,-1.1,.2,.14,HL,-.4);el(0,-.6,.3,.09,K.alt)}}
 }else{
  if(c==3)el(-.25,-.68,.34,.2,mix(SK,'#ffffff',.35),-.3);
  else if(c==7){el(0,-.95,.34,.5,HC);el(-.06,-1.15,.16,.24,HL)}
  else{if(c==6)el(0,-1.2,.42,.36,HC);g.fillStyle=o.hair;g.beginPath();g.ellipse(0,-r*.12,r*.97,r*(c==1?1.02:1.08),0,PI*.98,PI*2.02);const f=c==1?-.78:c==4?-.45:-.62;g.quadraticCurveTo(r*.55,r*f,0,r*(f+.1));g.quadraticCurveTo(-r*.55,r*f,-r*.95,-r*.1);g.fill();if(c==4)for(let i=-3;i<4;i++)el(i*.28,-.72-(3-abs(i))*.1,.24,.22,o.hair)}
  if(o.beard){g.fillStyle=mix(o.hair,SK,.2);g.beginPath();g.moveTo(-r*.88,r*.15);g.quadraticCurveTo(-r*.8,r*1.25,0,r*1.32);g.quadraticCurveTo(r*.8,r*1.25,r*.88,r*.15);g.quadraticCurveTo(r*.6,r*.5,r*.42,r*.36);g.quadraticCurveTo(0,r*.18,-r*.42,r*.36);g.quadraticCurveTo(-r*.6,r*.5,-r*.88,r*.15);g.fill()}
  if(r>4){g.lineCap='round';g.strokeStyle=c==3?'#4a3226':mix(o.hair,DK,.2);g.lineWidth=r*(o.kiz?.17:.13);const kz=o.kiz?.12:-.03;for(const e of[-1,1]){g.beginPath();g.moveTo(e*r*.18,-r*(.17-kz));g.lineTo(e*r*.54,-r*.2);g.stroke();el(e*.36,.1,.1,.15,'#2a1b20');el(e*.33,.05,.035,.04,'#fff')}
   el(0,.3,.1,.07,mix(SK,DK,.2));g.strokeStyle=o.beard?'#f0b7a4':'#8a3b35';g.lineWidth=r*.1;g.beginPath();g.arc(0,r*.42,r*.3,.25,PI-.25);g.stroke();
   if(o.biyik){el(-.24,.4,.3,.13,mix(o.hair,DK,.2),.25);el(.24,.4,.3,.13,mix(o.hair,DK,.2),-.25)}}
 }
 if(o.sapka){g.fillStyle=o.sapka;g.beginPath();g.ellipse(0,-r*.42,r*1.02,r*.86,0,PI,T);g.fill();if(bk<0)el(0,-.42,.92,.2,mix(o.sapka,'#000000',.25))}
 if(o.band){g.strokeStyle=o.band;g.lineWidth=r*.24;g.lineCap='butt';g.beginPath();g.ellipse(0,-r*.3,r*.94,r*(bk>0?.2:.24),0,bk>0?0:PI,bk>0?PI:T,false);g.stroke()}
 g.restore();
 for(const a of arms)if(a.E[3]<tz)arm(a);
 g.globalAlpha=1}

const ICO=[];{const f=(1+5**.5)/2,n=hypot(1,f);for(const a of[-1,1])for(const b of[-f,f])ICO.push([0,a/n,b/n],[a/n,b/n,0],[b/n,0,a/n])}
function ballDraw(b){const p=P(b.x,b.y+.13,b.z),r=.135*p[2];if(p[3]<1.3)return;const s=P(b.x,0,b.z);g.fillStyle='#0a2a1440';g.beginPath();g.ellipse(s[0]+r*.4,s[1],r*1.1,r*.35,0,0,T);g.fill();
 const G=g.createRadialGradient(p[0]-r*.35,p[1]-r*.4,r*.1,p[0],p[1],r);G.addColorStop(0,'#fff');G.addColorStop(.7,'#f1efe9');G.addColorStop(1,'#b9b3b8');g.fillStyle=G;g.beginPath();g.arc(p[0],p[1],r,0,T);g.fill();g.save();g.beginPath();g.arc(p[0],p[1],r,0,T);g.clip();g.fillStyle='#2b2633';
 for(const v of ICO){const c=cos(b.spin),q=sin(b.spin),y=v[1]*c-v[2]*q,z=v[1]*q+v[2]*c;if(z>-.05)continue;const a=atan2(y,v[0]);g.beginPath();g.ellipse(p[0]+v[0]*r,p[1]-y*r,r*.3*max(.25,-z),r*.3,-a,0,T);g.fill()}g.restore()}

// ---- oyun durumu ----
let th=0,mode='menu',st='run',att=0,res=[],me,mates=[],foes=[],kp,ball={x:0,y:0,z:0,spin:0},pass=null,shot=null,goalZ=84,aim={x:0,y:1},tS=0,steer=0,want=0,time=0,cheer=0,conf=[],offX=0,offZ=0,net=0,fade=0,slow=1,hint=0,V=8,juke=0,vx=0,dash=0,dashD=1,cd=0,combo=0,best=0,boost=0,ts=1,flash=0,shake=0,spin=0,lv=0,lives=1,score=0,fire=0,power=0,txp=0,stars=[],pops=[],trail=[],bits=[],wh=[],teach=0;
const person=(kit,x,z,yaw,e)=>({kit,x,z,yaw,ph:rnd(0,T),amp:1,lean:0,skin:SKIN[Math.random()*5|0],hair:HAIR[Math.random()*5|0],beard:Math.random()<.4,cut:Math.random()*3|0,num:2+(Math.random()*21|0),...e});
const oyn=i=>({beard:0,...SQ[i],si:i}),foe=(t,x,z,e)=>person(FOE,x,z,PI,{tp:t,num:t=='b'?6:2+(Math.random()*4|0),kiz:t!='k',...TIP[t],...e});
let lvl=-1,st8={},son=-1;
function newMate(z,side){const v=[me,...mates].filter(Boolean).map(m=>m.si);let f=SQ.map((q,i)=>i).filter(i=>!v.includes(i)&&i!=son);if(!f.length)f=[0,1,2,3,4,5].filter(i=>i!=me?.si);const i=son=f[Math.random()*f.length|0];return person(mine(),side*rnd(2.6,3.6),z,0,{side,sw:rnd(0,T),...oyn(i)})}
function attack(){st='run';tS=0;const L=mode=='play'&&lvl>=0?LV[lvl]:null;th=(mode=='menu'?th:L?L.d:att)%TH.length;lv=L?L.z+min(att*.08,.5):min(att*.6,5);V=[10.4,11.6,12.6][O.df]+lv*.7;const tl=mode=='menu'?'k':L?DUN[L.d][1]:'k'+(att>0?'kd':'')+(att>1?'g':'')+(att>2?'b':'');goalZ=mode=='play'&&!O.ders?128:tl.includes('g')?(L?112:128):L?98:114;pass=shot=null;net=0;offX=offZ=0;conf=[];zoomT=1;vx=boost=txp=steer=0;ts=1;trail=[];bits=[];stars=[];pops=[];chip();
 mates=[];me=null;son=-1;me=person(mine(),0,0,0,oyn(mode=='menu'?1:Math.random()*6|0));
 mates=[newMate(9,Math.random()<.5?-1:1)];foes=[];kp=person(KL[th].kit,0,goalZ-.6,PI,{amp:0,crouch:1,num:1,beard:0,long:1,...KL[th],tx:0,tt:0,vx:0});
 let z=mode=='play'&&!O.ders?74:32,lx=0,sx=0;while(z<goalZ-27){let x=rnd(-3,3);let t=tl[Math.random()*tl.length|0],ek=0;if(!foes.length&&L&&lvl%4==0&&L.d)t=tl[tl.length-1];if(!O.ders&&mode=='play')t='k';if(t=='g'&&z>goalZ-66)t='k';
  if(t=='d')x*=.5;if(t=='d')foes.push(foe('d',x-.95,z,{o:-.95}),foe('d',x+.95,z,{o:.95,num:3,beard:0,ik:1}));else{foes.push(foe(t,x,z));if(t=='g')ek=17;if(t=='b'&&lv>2.5&&Math.random()<.4){foes.push(foe('k',-x*.6,z-12))}}
  const nx=clamp(rnd(-3,3),lx-3.6,lx+3.6);for(let i=0;i<5;i++)stars.push({x:lerp(lx,nx,(1-cos(i/4*PI))/2),z:z-14+i*2.2});lx=nx;z+=rnd(15.5,18.5)-lv*.45+ek}
 cam.x=0;cam.z=-BACK}
let zoomT=1;
function pts_(n,t,x=me.x,z=me.z){if(fire>0)n*=2;score+=n;const e=$('puan');if(lvl<0)e.textContent=score;if(n>4){e.style.animation='none';e.offsetWidth;e.style.animation=''}if(lvl<0&&n>4)pops.push({t:0,x,z,s:'+'+n,b:1});hud()}
function hud(){if(lvl<0){$('hed').textContent='';return}const L=LV[lvl];$('puan').textContent=min(L.n,st8[L.t]||0)+'/'+L.n;$('hed').textContent=L_(HED[L.t][0])}
function say8(k){st8[k]=(st8[k]||0)+1;hud();const L=LV[lvl];if(L&&k==L.t&&st8[k]>=L.n&&k!='gol'&&st=='run'){mvBit();st='win';tS=0;me.yaw=0;foes.forEach(f=>f.out=1);coach=0;sfx('goal');cheer=1;party()}}
function pw(){$('guc').style.transform=`scaleX(${fire>0?fire/5:min(1,power/16)})`;document.body.classList.toggle('ates',fire>0)}
let sayT;function say(t,k,d=1100){const e=$('say');e.textContent=t;e.className='on'+(k?' k':'');clearTimeout(sayT);sayT=setTimeout(()=>e.className=k?'k':'',d)}
function setMode(m){mode=m;if(m!='play'){coach=0;tip()}document.body.dataset.m=m}
function start(){want=steer=0;att=0;best=0;lives=1;score=0;st8={};fire=power=0;combo=0;paused=false;setMode('play');$('puan').textContent=0;$('say').className='';attack();pw();hud();amb();sfx('whistle');coach=O.ders?0:1;ct=0;tip()}
function next(){if(mode=='menu'){attack();return}if(lvl>=0&&(st8[LV[lvl].t]||0)>=LV[lvl].n)return bitir(1);if(lives<=0)return lvl>=0?bitir(0):finish();att++;attack();fade=.8}
const kilit=()=>{const k=NEED.findIndex(n=>n>O.gol);return k<0?L_('Forma'):en()?`New kit in ${NEED[k]-O.gol} more goals`:`${NEED[k]-O.gol} golde yeni forma`};
const yil=n=>[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<n?'v':''}"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z"/></svg>`).join('');
function bitir(ok){st='rest';const n=ok?max(1,3-(st8.kac||0)):0,L=LV[lvl];if(ok)O.yl[lvl]=max(O.yl[lvl]||0,n);save();setMode('end');$('say').className='';document.body.classList.remove('ates');fire=0;cheer=ok?1:0;const f=ok&&lvl==LV.length-1;
 $('msg').className=ok?'y':'';$('msg').textContent=f?L_('Kupa senin!'):(en()?'Level ':'Bölüm ')+(lvl+1);$('skor').innerHTML=ok?`<div class="yil">${yil(n)}</div>`:`<div class="az">${min(L.n,st8[L.t]||0)}/${L.n} <small>${L_(HED[L.t][0])}</small></div>`;$('again').textContent=L_(ok&&!f?'Devam':'Bir daha');nxt=ok&&!f?lvl+1:lvl;endT=performance.now();if(ok)party()}
let nxt=0;
function finish(){st='rest';$('again').textContent=L_('Bir daha');nxt=-1;const yeni=score>O.rek,old=O.rek;if(yeni)O.rek=score;save();setMode('end');$('say').className='';document.body.classList.remove('ates');fire=0;cheer=yeni?1:0;$('msg').textContent=yeni?L_(old?'Yeni rekor!':'İlk rekorun!'):old-score<=60?(en()?`${old-score} short of your record!`:`Rekora ${old-score} kaldı!`):(en()?'Record ':'Rekor ')+O.rek;$('msg').className=yeni?'y':'';
 let c=0;const t0=performance.now();const f=()=>{const q=min(1,(performance.now()-t0)/600);$('skor').textContent=Math.round(score*(1-(1-q)**3));if(q<1&&mode=='end')requestAnimationFrame(f)};f();
 endT=performance.now();if(yeni)party()}
let endT=0;
// Her oyuncunun imza hareketi ilk sırada; ikincisi araya girer.
const HRK={kalkan:['omuz','makas'],zaman:['besik','makas'],hiz:['yan','atla'],sut:['sapka','yan'],pas:['rulet','makas'],yildiz:['gokkusagi','besik']},
 HAD={omuz:'Omuz',makas:'Makas',besik:'Beşlik',yan:'Yandan',atla:'Üstünden',sapka:'Şapka',rulet:'Rulet',gokkusagi:'Gökkuşağı'};
const eas=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},tepe=(t,a,b)=>eas(t/a)*(1-eas((t-b)/(1-b)));
const niyet=()=>O.c2=='tilt'||want?(abs(want)>.42?sign(want):0):abs(itm)>24?sign(itm):0;
function calim(f,side,fx=f.x){itm=0;if(f.lun!=null||f.tp=='k'){f.ld=(f.ld||0)*.15;fx=f.x}if(f.tp=='b')fx=f.x+(fx-f.x)*.6;const h=HRK[me.pw];me.hn=(me.hn||0)+1;let n=h[(me.hn-1)%2];if(f.tp=='d'&&!['sapka','gokkusagi'].includes(n))n='yan';if(n=='atla'&&f.lun==null)n='yan';
 f.mv=n;me.mv={n,f,side,fx,t:0,x:ball.x,z:ball.z};sfx('kick');buzz(12);const e=$('ad');e.textContent=L_(HAD[n]);e.classList.remove('on');e.offsetWidth;e.classList.add('on')}
function mvBit(o=me){if(o==me)txp=me.x;o.mv=null;o.ek=0;o.lift=0;o.ac=null;o.topuk=o.havada=0;o.den=0;if(o.kt==null)o.kick=null}
// topu ve bedeni hareketin zamanına göre yönetir
function mvAdim(dt){const m=me.mv,f=m.f,S=m.side,n=m.n;m.t+=dt;const T1={gokkusagi:.17,sapka:.16}[n]||.13,T2=.27,t=m.t,D=T1+T2,p=t/D,ax=me.x+.2+vx*.03,az=me.z+.62;
 if(n=='rulet'||n=='makas'||n=='omuz'||n=='atla'){
  if(n=='rulet'){const a=eas(p)*T*-S;me.ek=-a;me.den=1;const q=.52+.12*sin(p*PI);ball.x=me.x+sin(-a+.35)*q*.9;ball.z=me.z+cos(-a+.35)*q;ball.y=0;ball.spin-=dt*9}
  if(n=='makas'){const w=p*T*1.5;me.ac=[max(0,sin(w))*.42,max(0,-sin(w))*.42];me.ek=sin(w)*.32;me.den=.8;ball.x+=(me.x+(p>.62?S*.3:0)-ball.x)*min(1,dt*16);ball.z=me.z+.66;ball.y=0;ball.spin-=dt*7}
  if(n=='omuz'){const w=tepe(p,.3,.6);me.ek=S*.8*w;me.lean+=(-S*.22*w-me.lean)*min(1,dt*14);me.den=w>.4?1:0;ball.x+=(me.x+S*.5*w+.12-ball.x)*min(1,dt*18);ball.z=me.z+.4;ball.y=0;ball.spin-=dt*8;if(f.it==null&&p>.28){f.it=0;shake=.7;dust(f.x,f.z,10);sfx('kick')}}
  if(n=='atla'){const w=sin(min(1,p)*PI);me.lift=w*.5;me.havada=min(1,w*1.3);me.den=1;ball.x+=(me.x+.24-ball.x)*min(1,dt*14);ball.z=me.z+.66;ball.y=w*.85;ball.spin-=dt*10}
 }else{
  const ust=n=='sapka'||n=='gokkusagi',mx=n=='yan'?f.x-S*1.05:f.x,h=n=='gokkusagi'?2.2:1.85;
  if(n=='gokkusagi'){me.topuk=tepe(p,.12,.32);if(!m.b){m.b=1;m.z=me.z-.3;m.x=me.x+.12}m.z+=0}
  else{me.kick=t<.16?clamp(t/.09,0,1):null;}
  if(ust)me.den=p<.7?1:0;
  if(t<T1){const q=t/T1;ball.x=lerp(m.x,mx,q);ball.z=lerp(m.z,f.z,q);ball.y=ust?h*sin(q*PI/2):0;m.cx=ball.x;m.cz=f.z}
  else{const q=(t-T1)/T2;ball.x=lerp(m.cx,ax,q);ball.z=max(ball.z-1,lerp(m.cz,az,q));ball.y=ust?h*cos(min(1,q)*PI/2):0}
  ball.spin-=dt*(ust?20:26);
  if(n=='besik')f.acik=min(1,(f.acik||0)+dt*14);}
 if(m.t>=D){mvBit();dust(me.x,me.z,6)}}
function tryPass(){if(me.mv)mvBit();const m=mates.find(m=>m.z-me.z>3&&m.z-me.z<17);if(!m)return;pass={t:0,m,guv:me.pw=='pas',fx:ball.x,fz:ball.z,d:.36+(m.z-me.z)*.011};sfx('kick');buzz(10);me.kt=0;trail=[];const f=foes.find(f=>!f.out&&f.z-me.z<4.6&&f.z>me.z&&abs(f.x-me.x)<2);pass.hot=!!f;if(f){f.out=1;f.cnt=1}pass.cv=(m.x>me.x?1:-1)*.9;ts=.6;if(coach==2){coach=2.5;tip()}}
function party(){for(let i=0;i<110;i++)conf.push({x:rnd(0,W),y:rnd(-H*.6,0),v:rnd(150,340),a:rnd(0,T),w:rnd(3,8),c:[KITS[O.kit][0],'#ffd34d','#ffffff','#8fc6ff','#ff9fc0'][i%5]})}
function kick(dx,dy){if(mode!='play'||paused||coach==1||coach==3)return;if(st=='run'&&!pass)tryPass();else if(st=='shot'&&tS>.12){const b=P(ball.x,.1,ball.z),q=P(0,1,goalZ);aimAt(q[0]+dx/max(8,-dy)*(b[1]-q[1])*.82,clamp(hypot(dx,dy)/60,.4,2.1))}}
function aimAt(sx,y){const q=P(0,1,goalZ),x=(sx-W/2)/q[2]+cam.x,a=abs(x);shoot(a<3.3?x:a<5.6?sign(x)*3.25:sign(x)*5,y,a>=5.6)}
function tap(x,y){if(mode!='play'||paused||coach==1||coach==3)return;if(st=='run'&&!pass)tryPass();else if(st=='shot'&&tS>.3){if(O.c2=='tilt')shoot(aim.x,aim.y);else{const q=P(0,2.44,goalZ),b=P(0,0,goalZ);if(y<b[1]+60)aimAt(x,clamp((b[1]-y)/q[2],.35,2.1))}}}
let paused=false,coach=0,ct=0;
function tip(){const T_=O.c2=='tilt',t={1:T_?'Eğ':'Sürükle',2:'Yukarı fırlat',3:T_?'Eğ':'Yana kaç',5:T_?'Dokun':'Fırlat'}[mode=='play'?coach:0];$('tip').hidden=!t;$('tipS').textContent=t?L_(t):'';$('hand').className.baseVal={1:'yan',2:'yuk',3:'kac',5:'yuk'}[coach]||''}
function coachStop(){if(!coach||mode!='play')return false;if(coach==1){if(O.c2=='tilt'&&abs(want)>.25)ct+=2;if(ct>130||me.z>24){coach=1.5;tip()}return false}
 if(st=='run'){if(coach==1.5&&!pass&&mates.some(m=>!m.old&&m.z-me.z>5&&m.z-me.z<13)){coach=2;tip()}
 if((coach==2.5||coach==1.5)&&foes.some(f=>f.lun>.05&&!f.don)){coach=3;ct=0;tip()}if(coach==3&&(ct>26||O.c2=='tilt'&&abs(want)>.45)){coach=4;tip()}}
 if(st=='shot'&&coach>1&&coach<5&&tS>.15){coach=5;tip()}return coach==2||coach==3||coach==5}
const chip=()=>{const e=$('chip');e.textContent='x'+combo;e.hidden=combo<2;if(combo>1){e.style.animation='none';e.offsetWidth;e.style.animation=''}};
function plus(){combo++;best=max(best,combo);chip();cheer=max(cheer,min(1,.35+combo*.15))}
function dust(x,z,n,c){for(let i=0;i<n;i++)bits.push({x:x+rnd(-.2,.2),y:.05,z:z+rnd(-.2,.2),a:rnd(-2,2),b:rnd(1,3.4),c:c||(i%3?'#4f9a3e':'#a9d47c'),t:rnd(.4,.8)})}
function shoot(x,y,out){if(coach==5){coach=0;O.ders=1;save();tip()}const d=x-kp.x,D=abs(d),S=sign(d)||1,reach=min(3.9,2.7+[-.4,0,.25][O.df]+lv*.32)-(me.pw=='sut'?.7:0),ok=!out&&D>reach-(y>1.7?.5:0);
 // kaleci, elleri topun geçeceği noktaya gelecek şekilde uçar
 const a=clamp((D-.4)/1.1,0,1),th_=1.32*a,hx=ok?x-S*(.35+.25*Math.random()):x,hy=y+.05;
 shot={t:0,fx:ball.x,fz:ball.z,x,y,out,ok,dir:S,a,k0:kp.x,rt:S*th_,kx:a>0?hx-S*1.2*sin(th_):hx,kl:a>0?clamp(hy-.9-1.2*cos(th_),-.72,.75):0,tut:D<reach*.55||Math.random()<.4};kp.dd=S;st='fly';sfx('shot');buzz(20)}
const elK=()=>[kp.x+sin(kp.rot||0)*1.2,max(.13,.9+(kp.lift||0)+cos(kp.rot||0)*1.2),kp.z-.3];
// bekleyiş: küçük adımlarla yer değiştirir, açıyı daraltmak için öne çıkar
function kaleci(dt){kp.tt-=dt;if(kp.tt<=0){let n=rnd(-1.75,1.75);if(abs(n-kp.tx)<.9)n=-sign(kp.tx||1)*rnd(.5,1.7);kp.tx=n;kp.tt=rnd(.4,.75)-lv*.03}
 kp.vx+=(clamp((kp.tx-kp.x)*5,-1,1)*(3+lv*.35)-kp.vx)*min(1,dt*11);kp.x+=kp.vx*dt;kp.z+=(goalZ-1.7-kp.z)*min(1,dt*1.4);kp.ph+=dt*(9+abs(kp.vx)*3);const w=min(1,abs(kp.vx)/2.5);kp.ac=[max(0,sin(kp.ph))*.2*w,max(0,-sin(kp.ph))*.2*w];kp.lift=abs(sin(kp.ph*.5))*.05;kp.lean=kp.vx*.025}
// havada kalmaz: düşer, yere değince biraz kayar
function kpDus(dt){const L=-.68*abs(sin(kp.rot||0));kp.vl=(kp.vl||0)-dt*13;kp.lift+=kp.vl*dt;if(kp.lift<=L){if(!kp.yer&&L<-.2){dust(kp.x,kp.z,12);kp.yer=1}kp.lift=L;kp.vl=0}kp.x+=shot.dir*shot.a*dt*2.2*max(0,1-tS*2.2)}

// ---- güncelleme ----
function step(rd){let near=null;if(st=='run'&&mode=='play'&&!pass)for(const f of foes){const d=f.z-me.z;if(!f.out&&d>-.2&&d<12.5&&(f.tp!='g'||f.cl)&&(f.tp!='d'||d<4)&&abs(f.x-me.x)<2.6&&(!near||d<near.z-me.z))near=f}
 const tt=near?[.72,.85,1][O.df]-(me.pw=='zaman'?.16:0):1;const yv=me.mv&&st=='run'&&mode=='play'?(me.mv.t<.1?.5:.7):tt;ts+=(yv-ts)*min(1,rd*(yv<ts?16:11));let dt=rd*ts;
 const DF=[{t:-.12,s:.82,k:-.12,p:.6},{t:0,s:1,k:0,p:.8},{t:.13,s:1.13,k:.12,p:1}][O.df];if(coachStop())dt=0;
 flash=max(0,flash-rd*2.2);shake=O.fx?max(0,shake-rd*4):0;cd=max(0,cd-dt);boost=max(0,boost-dt*.9);
 for(const b of bits){b.t-=dt;b.x+=b.a*dt;b.y+=b.b*dt;b.b-=9*dt}bits=bits.filter(b=>b.t>0&&b.y>-.1);
 trail.push([ball.x,ball.y,ball.z]);if(trail.length>16)trail.shift();
 itm*=Math.exp(-rd*9);time+=rd;fade=max(0,fade-rd*4.5);if(fire>0){fire=max(0,fire-dt);if(fire==0)power=0;pw()}
 for(const p of pops)p.t+=rd;pops=pops.filter(p=>p.t<.9);
 if(mode=='menu')want=sin(time*.9)*.35;
 steer+=(want-steer)*min(1,dt*11);const mv=mode=='menu'?0:1;
 zoom+=(zoomT*(st=='run'?1-boost*.07-min(combo,5)*.012+(me.mv?.07:0):1)-zoom)*min(1,rd*3.6);
 const run=(o,v)=>{o.z+=v*dt*cos(o.yaw);o.ph+=dt*(5.2+v*.72);o.amp+=(clamp(v/7,0,1.05)-o.amp)*min(1,dt*6)};
 if(st=='run'){const v=(V+boost*2+(fire>0?2.6:0))*(1+min(combo,5)*.03),ld=dt?lerp(rd,dt,.45):0;if(O.c2=='tilt'||want||!mv){vx+=(steer*(mv?5.4:3)-vx)*min(1,ld*10);me.x=clamp(me.x+vx*ld,-PX,PX);txp=me.x;if(me.mv&&me.mv.t<.3&&mv){const c=me.mv,h=c.fx+c.side*1.1;me.x+=clamp((h-me.x)*11,-9,9)*ld}}else{if(me.mv&&me.mv.t<.3){const c=me.mv,S=c.side,a=c.fx+S*.92,b=c.fx+S*1.15;txp=clamp(txp,max(-PX,min(a,b)),min(PX,max(a,b)))}const q=clamp((txp-me.x)*(me.pw=='hiz'?13:11),-(me.mv?10:me.pw=='hiz'?9.5:7.5),me.mv?10:me.pw=='hiz'?9.5:7.5);vx+=(q-vx)*(1-Math.exp(-ld*30));me.x=clamp(me.x+vx*ld,-PX,PX)}
  {const y=me.yaw;me.yaw=0;run(me,v);me.yaw=y+(Math.atan2(vx,max(5,v))*.8-y)*(1-Math.exp(-ld*9))}me.lean+=(vx*.02-me.lean)*(1-Math.exp(-ld*8));
  if(me.pw=='yildiz')for(const q of stars)if(q.z-me.z<8&&q.z>me.z-1)q.x+=(me.x-q.x)*min(1,dt*7);
  for(const q of stars)if(!q.got&&abs(q.z-ball.z)<.8&&abs(q.x-me.x)<.95&&mode=='play'){q.got=1;starN=time-starT<1.2?starN+1:0;starT=time;sfx('star');pts_(1,'',q.x,q.z);if(fire<=0){power++;if(power>=16){fire=5;boost=1;say8('ates');flash=.6;sfx('fire');buzz([20,30,60])}pw()}}stars=stars.filter(q=>!q.got&&q.z>cam.z);
  for(const m of mates){const lead=m.z-me.z,vv=m.old?V*.6:lead>11?v*.72:lead<8?v*1.12+.3:v;m.sw+=dt;if(!m.old){const tx=clamp(clamp(m.side*3.1+sin(m.sw*.8)*1.1,me.x-2.9,me.x+2.9),-PX,PX);const dx=m.vx=(m.vx||0)+(clamp(tx-m.x,-1,1)*3.6-(m.vx||0))*min(1,dt*5);m.x+=dx*dt;m.lean=dx*.02;m.yaw=0;m.vz=(m.vz??vv)+(vv-(m.vz??vv))*min(1,dt*4);run(m,m.vz);m.yaw=Math.atan2(dx,6)}else run(m,vv)}
  if(!mates.some(m=>!m.old)&&!pass)mates.push(newMate(me.z+20,me.x>1?-1:me.x<-1?1:Math.random()<.5?-1:1));mates=mates.filter(m=>m.z>cam.z-1);
  // rakipler
  for(const f of foes){const d=f.z-me.z;if(d>34||d<-5)continue;if(f.out){f.amp=max(0,f.amp-dt*3);f.lean*=.9;continue}
   const adx=()=>abs(f.x-me.x),git=(tx,sp,k)=>{f.vx=(f.vx||0)+(clamp((tx-f.x)*2.5,-1,1)*sp-(f.vx||0))*min(1,dt*k);f.x+=f.vx*dt;f.lean=f.vx*.02},ong=me.x+clamp(vx*.18,-1.3,1.3);
   if(!mv)run(f,2.2);
   else if(f.lun!=null){f.lun+=dt;const q0=min(1,f.lun*4.2),q=q0*q0*(3-2*q0);f.x+=f.ld*dt*max(0,7-f.lun*13.3);f.z-=dt*(f.mv?1.4:3.2)*(f.lun<.7?1:0);const dik=f.mv=='besik'||f.mv=='omuz'?1:0;f.dk=(f.dk||0)+(dik-(f.dk||0))*min(1,dt*18);f.kay=eas(f.lun/.2)*(1-f.dk);f.rot=0;f.yaw+=(PI-f.ls*1.2*f.kay-f.yaw)*min(1,dt*14);f.lift=-.13*f.kay;f.amp=max(.15,f.amp-dt*4);if(!dik&&Math.random()<.6)dust(f.x+f.ls*.4,f.z-.4,1)}
   else if(f.tp=='d'){git(ong+f.o,(d<20?1.5+lv*.15:.5)*DF.s,7);f.yaw=PI;run(f,1.1);f.yaw=PI-Math.atan2(f.vx,4)}
   else if(f.tp=='g'){if(f.sh==null){git(ong,(d<20?5:.6)*DF.s,7);f.yaw=PI;run(f,2.6);if(d<3.4&&!pass){f.sh=0}}
    else{f.sh+=dt;git(me.x,(7.2+lv*.25)*DF.s,3.4);const hiz=f.cl?v-3.6:v+(3.1-d)*3;f.z+=hiz*dt;f.ph-=dt*9.5;f.amp+=(.85-f.amp)*min(1,dt*6);f.yaw=PI-clamp(f.vx*.07,-.5,.5);if(f.sh>1.25-lv*.05&&!f.cl&&!pass){f.cl=1;f.eng=1;itm=0;f.lt=0;sfx('slide')}if(f.cl)f.lt+=dt}}
   else if(f.tp=='b'){if(f.hx==null){git(ong,(d<32?6:.5)*DF.s,8);f.yaw=PI;f.amp=.45;f.ph+=dt*13;if(d<22&&Math.random()<.25)dust(f.x,f.z,1);if(d<16+lv*.3&&!pass){f.hx=clamp(ong,-PX,PX);f.x0=f.x;f.z0=f.z;f.zl=d;f.eng=1;itm=0;f.lt=0;sfx('slide')}}
    else{f.lt+=dt;f.fwd=.42;const k=clamp((f.z0-f.z)/max(1,f.zl*.62),0,1);f.x=lerp(f.x0,f.hx,k*k*(3-2*k));f.yaw=PI;run(f,(6.4+lv*.4)*(f.mv?.45:1));if(Math.random()<.6)dust(f.x,f.z+.3,1)}}
   else{git(ong+(f.o||0),(d<20?5.4+lv*.3:.8)*DF.s,9);f.yaw=PI;run(f,2.2+lv*.2);f.yaw=PI-Math.atan2(f.vx,4);
    if(d<[13.5,12,10.5][O.df]&&!f.eng&&!pass&&adx()<3.4){f.eng=1;itm=0}if(f.eng)f.fwd=.16+.2*min(1,(10.5-d)/4);
    if(d<4.7&&!pass&&adx()<3){const q=clamp(me.x+vx*.2-f.x,-2,2);f.lun=0;f.eng=1;f.ld=q/1.35;f.ls=sign(q)||1;sfx('slide')}}
   if(f.it!=null){f.it+=dt;const q=eas(f.it/.3);f.x-=(me.mv?.side||1)*dt*3*(1-q);f.itS??=-(me.mv?.side||1);f.r0??=f.rot;f.rot=lerp(f.r0,f.itS*.95,q);f.lift=-.45*max(abs(f.rot)/1.3,q*.8)}
   const ax=adx(),R=(me.pw=='kalkan'?.72:1)*(f.tp=='d'?[.62,.74,.84][O.df]:f.tp=='b'?[.78,.88,.95][O.df]:f.tp=='g'?[.52,.6,.66][O.df]:f.lun!=null?[.52,.68,.78][O.df]:.54);
   if(fire>0&&f.eng&&!f.niy)f.niy=sign(me.x-f.x)||1;
   if(f.eng&&!f.niy&&f.tp!='g'&&d>.8)f.niy=niyet();
   if(mv&&!pass&&!me.mv&&!f.mv&&!f.cnt&&d<(f.tp=='b'?6.4:4.7)&&d>.35&&(f.eng||f.tp=='d'&&f.ik)){const l=f.lun,fx=l!=null?f.x+(l<.526?f.ld*(7-l*13.3)**2/26.6:0):f.hx!=null?f.hx:f.x,q=me.x-fx,q2=me.x-f.x;if(abs(q)>R+.1&&abs(q2)>R*.75&&(f.tp!='d'||abs(q)>R+.25)&&(f.tp!='g'||f.cl)&&abs(q2)>.35&&sign(q)==sign(q2))calim(f,sign(q2),fx);
    else if(f.eng&&d>(me.pw=='kalkan'?.8:1.1)&&(f.tp!='g'||f.cl)){let S=f.niy||niyet();if(S&&abs(q2)>.45)S=sign(q2);if(S&&fx+S*1.1>PX)S=-1;if(S&&fx+S*1.1<-PX)S=1;if(S&&(f.tp!='g'||fire>0||S*(f.vx||0)<1.2))calim(f,S,fx)}}
   if(mv&&!pass&&!f.mv&&d<1&&d>-.25&&ax<R){lose(1);f.steal=1;f.rs=f.rot||0;dust(me.x,me.z,14);sfx('kick');shake=1;break}
   if(mv&&!pass&&f.tp!='d'&&(f.mv||f.cnt)&&d<.9&&d>-.9){const e=(f.lun!=null?.85:.7)-abs(me.x-f.x);if(e>0){const S=me.mv?.f==f?me.mv.side:sign(me.x-f.x)||1;f.x-=S*e*min(1,dt*16)}}
   if(d<-.25){if(f.lun==null)f.out=1;else if(!f.don){f.don=1;f.amp=.4}
    if(!f.cnt){f.cnt=1;if(mv&&!pass&&(f.eng||f.tp=='d'&&f.ik)){if(!f.mv&&!me.mv)calim(f,sign(me.x-f.x)||1);plus();const kil=f.tp!='d'&&ax<1.15;pts_(10*min(combo,5)+(kil?5:0),kil?'Kıl payı':f.tp=='d'?'Duvarı aştın':'');flash=.4;boost=1;shake=.8;sfx('ooh');buzz([15,25,30]);if(kil)say8('kil');if(st=='run')say8('calim');if(st!='run')break}}
    if(f.don&&f.lun>.9)f.amp=max(0,f.amp-dt)}}
  if(foes.some(f=>f.gone))foes=foes.filter(f=>!f.gone);
  if(!mv&&me.z>goalZ-30)attack();
  if(me.z>goalZ-21&&!pass&&st=='run'){mvBit();st='shot';tS=0;zoomT=1.4;me.yaw=0;vx=0;aim.x=0;kph=rnd(0,T);mates.forEach(m=>m.old=1);}
 }else if(st=='shot'){tS+=dt;run(me,4.6);me.lean*=.9;me.x+=(clamp(me.x,-.5,.5)-me.x)*min(1,rd*7);aim.x=clamp(aim.x+steer*6.5*dt,-3.4,3.4);aim.y=1.2+.85*sin(tS*3.1);kaleci(dt);mates.forEach(m=>{m.x+=(sign(m.x||1)*5.8-m.x)*min(1,rd*4);run(m,1.5)});if(me.z>goalZ-11.5&&coach!=5)shoot(kp.x>0?-1:1,1)}
 else if(st=='fly'){const s=shot;s.t+=dt/.44;me.kick=clamp(s.t*3.2,0,1);me.amp=.3;const t=min(s.t,1);ball.x=lerp(s.fx,s.x,t);ball.z=lerp(s.fz,s.ok||s.out?goalZ:kp.z-.3,t);ball.y=max(0,lerp(0,s.y-.13,t)+sin(t*PI)*.45);ball.spin-=dt*22;
  const q=clamp((s.t-.16)/.84,0,1),e=1-(1-q)**1.7;kp.ac=null;kp.lean*=.8;kp.x=lerp(s.k0,s.kx,e);if(s.a>0){kp.crouch=q<.12;kp.cok=q<.12;kp.dive=eas(q/.4);kp.rot=s.rt*eas(q/.85);kp.lift=lerp(0,s.kl,e)+sin(q*PI)*.12;kp.vl=1}else{kp.crouch=1;kp.cok=s.y<.75;kp.tut=lerp(1.1,max(.3,s.y),eas(q*1.6))}
  if(s.t>=1){tS=0;if(s.ok){st='goal';net=1;cheer=1;O.gol++;say8('gol');const nk=NEED.indexOf(O.gol);save();pts_(50,'',s.x,goalZ);say(L_('GOOL!'),0,1500);if(nk>3)label();sfx('goal');buzz([40,40,90]);party()}else{st='miss';st8.kac=(st8.kac||0)+1;if(!s.out){sfx('kick');buzz(25);dust(ball.x,kp.z,4)}s.v=s.tut?null:[s.dir*rnd(3.5,6),2.6,-rnd(3,5)];sfx('ooh')}}}
 else if(st=='goal'){tS+=dt;net=max(0,net-dt*.8);kpDus(dt);ball.z=min(goalZ+1.5,ball.z+dt*8);ball.y=max(0,ball.y-dt*(1+tS*7));me.kick=null;me.up=1;me.t=time;me.yaw+=(PI-me.yaw)*min(1,dt*7);me.amp*=.9;me.lean=0;me.lift=abs(sin(time*6))*.16;mates.forEach(m=>{m.up=1;m.t=time;run(m,3)});if(tS>1.55)next()}
 else if(st=='miss'){tS+=dt;kpDus(dt);if(shot.out){ball.z+=dt*14;ball.x+=shot.dir*3*dt;ball.y=max(0,ball.y-dt*3)}else if(shot.v){const b=shot.v;b[1]-=dt*11;ball.x+=b[0]*dt;ball.y+=b[1]*dt;ball.z+=b[2]*dt;ball.spin+=dt*14;if(ball.y<0){ball.y=0;b[1]*=-.5;b[0]*=.7;b[2]*=.7}}else{const e=shot.a>0?elK():[kp.x,kp.tut+.02,kp.z-.42];ball.x=e[0];ball.y=e[1]-.13;ball.z=e[2]}me.kick=null;run(me,max(0,2-tS*2));if(tS>1)next()}
 else if(st=='lost'){tS+=dt;mates.forEach(m=>run(m,V*.4*max(0,1-tS)));const f=foes.find(f=>f.steal);
  if(dst){const S=dst.S,q=eas(tS/.42),b=max(0,1-tS*3.2);me.z+=dt*4.5*b;me.x=clamp(me.x+S*2.6*b*dt,-PX,PX);me.den=1;me.rot=S*1.3*q;me.lift=-.58*q+sin(min(1,tS/.42)*PI)*.12;me.amp=max(.12,me.amp-dt*4);me.lean*=.9;
   if(f){if(f.lun!=null){f.x-=S*b*2*dt;f.amp=max(0,f.amp-dt*2);ball.x+=(-S*5.5*max(0,1-tS*.8))*dt;ball.z+=dt*2.2*max(0,1-tS)}else{f.rot=0;f.yaw+=(PI+S*1.35-f.yaw)*min(1,dt*9);f.x-=S*dt*(1.2+3.6*eas(tS/.3));f.z+=dt*.5;f.ph+=dt*10;f.amp=.8;ball.x+=(f.x-S*.6-ball.x)*min(1,dt*10);ball.z+=(f.z-.25-ball.z)*min(1,dt*10)}}}
  else{run(me,max(0,V*(1-tS*1.8)));if(f){f.yaw+=(PI+1.2-f.yaw)*min(1,dt*7);f.ph+=dt*10;f.amp=.8;f.x-=dt*3.4;ball.x+=(f.x-.6-ball.x)*min(1,dt*10);ball.z+=(f.z-.25-ball.z)*min(1,dt*10)}}
  ball.y=max(0,ball.y-dt*4);ball.spin+=dt*9;if(tS>.95)next()}
 else if(st=='win'){tS+=dt;me.up=1;me.t=time;{const y=me.yaw;me.yaw=0;run(me,max(0,V*(1-tS)));me.yaw=y}me.yaw+=(PI-me.yaw)*min(1,dt*5);mates.forEach(m=>{m.up=1;m.t=time;run(m,2)});ball.z=me.z+.6;ball.x+=(me.x+.3-ball.x)*min(1,dt*8);ball.y=0;if(tS>1.3)bitir(1)}
 else if(st=='rest'){me.up=1;me.t=time;me.amp=0}
 for(const o of[me,...mates])if(o.kt!=null){o.kt+=dt/.26;o.kick=st=='fly'?o.kick:min(1,o.kt);if(o.kt>=1.15){o.kt=null;if(st!='fly')o.kick=null}}
 // top
 if(st=='run'||st=='shot'){if(pass){const p=pass;p.t+=dt/p.d;const t=min(1,p.t);ball.x=lerp(p.fx,p.m.x+.22,t)+sin(t*PI)*p.cv;ball.z=lerp(p.fz,p.m.z+.6,t);ball.y=sin(t*PI)*.18;ball.spin-=dt*26;
   for(const f of foes)if(!f.out&&t<.9&&abs(f.z-ball.z)<.7&&fire<=0&&!p.guv&&abs(f.x-ball.x)<DF.p){pass=null;f.steal=1;lose('Araya girdi!');break}
   if(pass&&t>=1){offX=cam.x-p.m.x;offZ=cam.z-(p.m.z-BACK);me.old=1;mvBit();const o=me;me=p.m;mates=mates.filter(m=>m!=p.m);mates.push(o);pass=null;cheer=max(cheer,.35);sfx('touch');buzz(12);me.lift=0;me.up=0;vx=0;txp=me.x;boost=.8;pts_(p.hot?15:5,p.hot?'Son anda':'');say8('pas');flash=p.hot?.5:.2;dust(me.x,me.z,8);if(p.hot){plus();sfx('ooh')}foes.forEach(f=>{if(f.z<me.z-.2)f.out=1})}
  }else if(me.mv&&st=='run')mvAdim(dt);else{const k=sin(me.ph*1);ball.x+=(me.x+.22*sign(cos(me.ph*.5)||1)+vx*.055-ball.x)*min(1,dt*11);{const z=me.z+.52+.3*k*k;ball.z=abs(z-ball.z)>1?z:z+(ball.z-z)*Math.exp(-dt*14)}ball.y=max(0,ball.y-dt*6);ball.spin-=dt*13}}
 cheer=max(0,cheer-dt*(st=='goal'||mode=='end'?.05:.6));
 // kamera
 const e=Math.exp(-dt*4.2);offX*=e;offZ*=e;const tx=st=='shot'||st=='fly'||st=='goal'||st=='miss'?(st=='goal'?me.x:0):st=='win'?me.x:me.mv&&me.mv.t<.4?me.x*.6+me.mv.f.x*.4:me.x*.86;cam.bx=(cam.bx??0)+(tx-(cam.bx??0))*(offX?1:min(1,dt*9));cam.x=lerp(cam.x,tx,1-Math.exp(-(dt?rd:0)*7.5));const gl=(st=='goal'||st=='win')&&tS>.25;back+=((mode=='menu'?8.4:gl?3.75:BACK)-back)*min(1,rd*4);CAMH+=((gl?2.05:3)-CAMH)*min(1,rd*4);cam.z=me.z-back+offZ;
 cam.roll+=((st=='run'?clamp(vx*.003,-.026,.026):0)-cam.roll)*min(1,rd*5);
 for(const c of conf){c.y+=c.v*rd;c.a+=dt*5;c.x+=sin(c.a)*30*dt}
 if(crowdG)crowdG.gain.value=O.snd&&mode!='menu'?.035+cheer*.16+combo*.01:0}
function lose(dus){if(st=='lost')return;mvBit();dus=dus==1;const fk=dus?foes.slice().sort((a,b)=>hypot(a.x-me.x,a.z-me.z)-hypot(b.x-me.x,b.z-me.z))[0]:null;dst=dus?{S:sign(me.x-fk.x)||1,x:ball.x,z:me.z}:null;st='lost';tS=0;ts=1;me.yaw=0;combo=0;lives--;chip();sfx('ooh');buzz(40)}
let last=0,rdt=0,itm=0,dst=null,starN=0,starT=0,kph=0;
const buzz=p=>{try{O.vib&&navigator.vibrate?.(p)}catch{}};

// ---- çizim ----
function draw(){pdt=paused?0:min(.04,rdt*ts)*(coach==2||coach==3||coach==5?0:1);const t=TH[th];F=H*.75*zoom;g=main;g.setTransform(D,0,0,D,0,0);g.save();const rs=1+abs(cam.roll)*max(1,H/W)*1.1;g.translate(W/2,H*.6);g.rotate(cam.roll);g.scale(rs,rs);g.translate(-W/2+sin(time*70)*shake*1.3,-H*.6+cos(time*55)*shake*1);
 const far=goalZ+14,s=sky(th);g.drawImage(s,-W*.2-clamp(cam.x*3,-W*.15,W*.15),-H*.06,W*1.4,s.height/D);
 // zemin
 const hy=hor;let G=g.createLinearGradient(0,hy,0,H);G.addColorStop(0,mix(t.gr[0],t.sky[1],.35));G.addColorStop(.25,t.gr[0]);G.addColorStop(1,t.gr[1]);g.fillStyle=G;g.fillRect(-W*.2,hy+CAMH*F/(far-cam.z),W*1.4,H*1.2);
 // tribün
 const e1=P(-24,.8,far),e2=P(24,8,far);g.drawImage(crowd(cheer>.25&&(time*7|0)%2?1:0),e1[0],e2[1],e2[0]-e1[0],e1[1]-e2[1]);
 const rf1=P(-25,9.4,far-3),rf2=P(25,9.4,far-3);G=g.createLinearGradient(0,rf1[1],0,rf1[1]+rf1[2]*1.4);G.addColorStop(0,'#fff6ea');G.addColorStop(1,'#d8c9cf');g.fillStyle=G;g.beginPath();g.moveTo(rf1[0],rf1[1]);g.lineTo(rf2[0],rf2[1]);g.lineTo(e2[0],e2[1]);g.lineTo(e1[0],e2[1]);g.fill();
 for(const sd of[-1,1]){const n=cam.z+3,c=[P(sd*15,.9,n),P(sd*15,.9,far),P(sd*24,7.4,far),P(sd*24,7.4,n)];g.fillStyle='#40455e';g.beginPath();c.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill();
  for(let z=Math.floor(far/1.7)*1.7;z>cam.z+8;z-=1.7)for(let r=5;r>=0;r--){const h=hash(z*3.1+r*17+sd),p=P(sd*(15.6+r*1.45),1.5+r*1.05+(cheer>.25?abs(sin(time*8+h*6))*.35*cheer:0),z);if(p[0]<-20||p[0]>W+20||h<.08)continue;const q=p[2]*.5;g.fillStyle=h>.5?KITS[O.kit][0]:CC[h*70%7|0];g.fillRect(p[0]-q/2,p[1],q,q*1.3);g.fillStyle=SKIN[h*50%5|0];g.beginPath();g.arc(p[0],p[1]-q*.25,q*.4,0,T);g.fill()}
  const a=[P(sd*13.4,0,n),P(sd*13.4,0,far-3),P(sd*13.4,.95,far-3),P(sd*13.4,.95,n)];for(let z=Math.floor((far-3)/6)*6;z>cam.z-3;z-=6){const z1=max(z,cam.z+2),z2=min(z+6,far-3);if(z2<=z1)continue;const q=[P(sd*13.4,0,z1),P(sd*13.4,0,z2),P(sd*13.4,.95,z2),P(sd*13.4,.95,z1)];g.fillStyle=['#fff4e2',KITS[O.kit][0],'#ffd34d','#2c4f9e'][((z/6)%4+4)%4];g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()}}
 for(let i=-4;i<4;i++){const a=P(i*3.35,0,far-3),b=P(i*3.35+3.35,.95,far-3);g.fillStyle=['#fff4e2',KITS[O.kit][0],'#ffd34d','#2c4f9e'][(i+4)%4];g.fillRect(a[0],b[1],b[0]-a[0]+.5,a[1]-b[1])}
 for(const x of[-21,21]){const a=P(x,8,far),b=P(x,15,far),r=b[2];g.strokeStyle='#8d8696';g.lineWidth=r*.3;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.fillStyle='#5d5868';g.fillRect(b[0]-r*1.7,b[1]-r*1.1,r*3.4,r*2);g.fillStyle='#fffbe2';for(let i=0;i<8;i++){g.beginPath();g.arc(b[0]-r*1.2+(i%4)*r*.8,b[1]-r*.6+(i>>2)*r,r*.33,0,T);g.fill()}if(t.night){G=g.createRadialGradient(b[0],b[1],0,b[0],b[1],r*9);G.addColorStop(0,'#fff8d088');G.addColorStop(1,'#fff8d000');g.fillStyle=G;g.fillRect(b[0]-r*9,b[1]-r*9,r*18,r*18)}}
 // çim şeritleri ve çizgiler
 for(let z=Math.floor(cam.z/5.5)*5.5;z<goalZ+2;z+=5.5)if(Math.round(z/5.5)%2)quad(-13.3,13.3,z,min(z+5.5,goalZ+4),'#ffffff17');
 for(let x=-2;x<2;x++)if(x%2)quad(x*5.5,x*5.5+5.5,cam.z,goalZ,'#0a401510');
 const ln='#ffffffd0';for(const x of[-HALF,HALF])quad(x-.06,x+.06,cam.z,goalZ,ln);const hl=(z,a,b)=>quad(a,b,z-.07,z+.07,ln);hl(0,-HALF,HALF);hl(goalZ,-HALF,HALF);hl(goalZ/2,-HALF,HALF);hl(goalZ-16.5,-9.5,9.5);hl(goalZ-5.5,-5.5,5.5);for(const[x,d]of[[9.5,16.5],[5.5,5.5]])for(const q of[-1,1])quad(q*x-.06,q*x+.06,goalZ-d,goalZ,ln);
 for(const[c,r,a,b]of[[goalZ/2,6,0,T],[goalZ-11,7.3,PI*1.22,PI*1.78]]){g.strokeStyle=ln;let pen=0;g.beginPath();let w=1;for(let i=0;i<=40;i++){const q=lerp(a,b,i/40),z=c+sin(q)*r;if(z<cam.z+2){pen=0;continue}const p=P(cos(q)*r,0,z);pen?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);pen=1;w=p[2]}g.lineWidth=max(1,F/max(3,c-cam.z)*.07);g.stroke()}
 // çim dokusu
 for(let j=Math.ceil(cam.z+2.2);j<cam.z+17;j++)for(let i=-13;i<14;i++){const h=hash(i*13.7+j*3.3);if(h<.35)continue;const p=P(i+h*.9,0,j+hash(h*99));if(p[0]<-20||p[0]>W+20||p[3]<2)continue;const q=p[2]*.07,al=clamp((17-p[3])/10,0,1);g.strokeStyle=h>.68?'#ffffff':'#0b3d14';g.globalAlpha=al*.28;g.lineWidth=max(1,p[2]*.014);g.beginPath();g.moveTo(p[0]-q*.5,p[1]);g.lineTo(p[0]-q,p[1]-q);g.moveTo(p[0],p[1]);g.lineTo(p[0]+q*.1,p[1]-q*1.4);g.moveTo(p[0]+q*.5,p[1]);g.lineTo(p[0]+q,p[1]-q*.9);g.stroke()}g.globalAlpha=1;
 // pas işareti
 const M=mode=='play'&&st=='run'&&!pass&&mates.find(m=>!m.old&&m.z-me.z>3&&m.z-me.z<17);
 const open=opn=M&&!foes.some(f=>{if(f.out||f.z<ball.z+.4||f.z>M.z)return 0;const q=(f.z-ball.z)/(M.z-ball.z);return abs(lerp(ball.x,M.x,q)+sin(q*PI)*(M.x>me.x?.9:-.9)-f.x)<1.05});
 if(M){const p=P(M.x,0,M.z);g.strokeStyle=open?'#fff':'#ffffff55';g.lineWidth=max(2,p[2]*.07);g.beginPath();g.ellipse(p[0],p[1],p[2]*.75,p[2]*.75*.2,0,0,T);g.stroke();g.setLineDash([7,9]);g.lineDashOffset=-time*50;g.globalAlpha=.65;g.lineWidth=3;const b=P(ball.x,.05,ball.z);g.beginPath();g.moveTo(b[0],b[1]);g.lineTo(p[0],p[1]);g.stroke();g.setLineDash([]);g.globalAlpha=1}
 for(const f of foes)if(f.tp=='b'&&!f.out&&mode=='play'&&f.z-me.z<24&&f.z>me.z){const kes=f.hx!=null,tx=kes?f.hx:clamp(me.x,-PX,PX),n=12;g.fillStyle=kes?'#ffd34d':'#ffffff';g.globalAlpha=kes?.62:.26;const z0=max(me.z-1.5,cam.z+2),pt=(k,w)=>{const z=lerp(f.z,z0,k),q=clamp(k/.62,0,1);return P(lerp(kes?f.x:f.x,tx,q*q*(3-2*q))+w,.01,z)};g.beginPath();for(let i=0;i<=n;i++){const p=pt(i/n,-.55);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}for(let i=n;i>=0;i--){const p=pt(i/n,.55);g.lineTo(p[0],p[1])}g.fill();g.globalAlpha=1}
 for(const f of foes)if(f.tp=='g'&&f.cl&&!f.out){const p=P(f.x,0,f.z);g.strokeStyle='#ffd34d';g.lineWidth=max(3,p[2]*.07);g.beginPath();g.ellipse(p[0],p[1],p[2]*(.75+sin(time*18)*.1),p[2]*.17,0,0,T);g.stroke()}
 for(const f of foes)if(f.lun!=null&&!f.don&&f.lun<.5){const p=P(f.x,0,f.z);g.strokeStyle='#ffd34d';g.lineWidth=max(3,p[2]*.06);g.globalAlpha=1-f.lun*2;g.beginPath();g.ellipse(p[0],p[1],p[2]*(.6+f.lun*.7),p[2]*(.13+f.lun*.15),0,0,T);g.stroke();g.globalAlpha=1}
 if(mode=='play'&&(pass||me.mv||fire>0||boost>.2||st=='fly'||combo>2)){const c=fire>0||combo>2?'#ffb52e':'#ffffff';g.lineCap='round';g.strokeStyle=c;for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];if(min(a[2],b[2])<cam.z+1.5||hypot(a[0]-b[0],a[2]-b[2])>3)continue;const p=P(a[0],a[1]+.13,a[2]),q=P(b[0],b[1]+.13,b[2]);g.globalAlpha=i/trail.length*.75;g.lineWidth=q[2]*.2*i/trail.length;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}g.globalAlpha=1}
 // nesneler uzaktan yakına
 const L=[...stars.map(q=>({z:q.z,f:()=>starDraw(q)})),{z:goalZ+1.9,f:netDraw},{z:goalZ,f:posts},{z:ball.z,f:()=>ballDraw(ball)}];for(const o of[me,kp,...mates,...foes])if(o.z>cam.z+1)L.push({z:o.z,f:()=>man(o)});L.sort((a,b)=>b.z-a.z).forEach(o=>o.f());
 if(M){const p=P(M.x,2.35+abs(sin(time*5))*.15,M.z),r=max(9,p[2]*.24);g.fillStyle=open?'#ffd34d':'#8b8f86';g.strokeStyle='#fff';g.lineWidth=r*.3;g.lineJoin='round';g.beginPath();g.moveTo(p[0]-r,p[1]-r);g.lineTo(p[0]+r,p[1]-r);g.lineTo(p[0],p[1]+r*.35);g.closePath();g.stroke();g.fill();}
 for(const b of bits){const p=P(b.x,b.y,b.z);if(p[3]<1.5)continue;g.fillStyle=b.c;const q=p[2]*.045;g.fillRect(p[0]-q/2,p[1]-q,q,q*1.6)}
 for(const o of pops){const p=o.o?P(o.o.x,2.35,o.o.z):P(o.x,1.9+o.t*1.3,max(o.z,cam.z+3)),z=o.k?clamp(H*.026,17,24):o.b?clamp(H*.036,22,34):clamp(H*.022,15,20);g.globalAlpha=min(1,(.9-o.t)*3);g.font=`900 ${z}px Outfit,sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle='#17301fb0';{const w=g.measureText(o.s).width/2+12;p[0]=clamp(p[0],w,W-w)}g.strokeText(o.s,p[0],p[1]);g.fillStyle=o.b||o.k?'#ffe27a':'#fff';g.fillText(o.s,p[0],p[1]);g.globalAlpha=1}
 if(st=='shot'&&O.c2=='tilt'){const p=P(aim.x,aim.y,goalZ),r=max(13,p[2]*.5);g.strokeStyle='#17301f';g.lineWidth=7;g.beginPath();g.arc(p[0],p[1],r,0,T);g.stroke();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle=KITS[O.kit][0];g.beginPath();g.arc(p[0],p[1],r*.3,0,T);g.fill();const q=clamp((me.z-goalZ+21)/9.5,0,1);g.strokeStyle='#ffd34d';g.beginPath();g.arc(p[0],p[1],r+7,-PI/2,-PI/2+T*(1-q));g.stroke()}
 g.restore();
 for(const c of conf){if(c.y>H||c.y<0)continue;g.save();g.translate(c.x,c.y);g.rotate(c.a);g.fillStyle=c.c;g.fillRect(-c.w/2,-c.w*.8,c.w,c.w*1.6*abs(cos(c.a*1.3)));g.restore()}
 const sl=max(boost*.8,fire>0?1:0,pass?.8:0);if(O.fx&&sl>.15&&mode=='play'){g.strokeStyle=fire>0?'#ffd34d':'#fff';g.lineCap='round';for(let i=0;i<26;i++){const a=hash(i)*T,q=(time*2.6+hash(i+50))%1,R=hypot(W,H)*.5,r1=R*(.62+q*.4),x=cos(a),y=sin(a);g.globalAlpha=sl*.32*(1-q);g.lineWidth=1.5+hash(i+9)*3;g.beginPath();g.moveTo(W/2+x*r1,H*.5+y*r1);g.lineTo(W/2+x*(r1+R*.2),H*.5+y*(r1+R*.2));g.stroke()}g.globalAlpha=1}
 if(ts<.8&&st=='run'){const G=g.createRadialGradient(W/2,H*.55,min(W,H)*.45,W/2,H*.55,hypot(W,H)*.6);G.addColorStop(0,'#17301f00');G.addColorStop(1,'#17301f80');g.globalAlpha=(1-ts)*1.4>1?1:(1-ts)*1.4;g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=1}
 if(flash>0){g.fillStyle=`rgba(255,250,225,${flash*.38})`;g.fillRect(0,0,W,H)}
 if(fade>0){g.fillStyle=`rgba(255,246,228,${fade})`;g.fillRect(0,0,W,H)}}
function starDraw(q){const p=P(q.x,.62+sin(time*4+q.z)*.07,q.z);if(p[3]<2||p[3]>34)return;const r=p[2]*.25,w=cos(time*3.5+q.z*.4),s=P(q.x,0,q.z);g.fillStyle='#0a2a1433';g.beginPath();g.ellipse(s[0],s[1],r*.7,r*.18,0,0,T);g.fill();const f=(k,c)=>{g.fillStyle=g.strokeStyle=c;g.lineJoin='round';g.lineWidth=r*.28*k;g.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,R=r*k*(i%2?.5:1);g.lineTo(p[0]+cos(a)*R*w,p[1]+sin(a)*R)}g.closePath();g.fill();g.stroke()};f(1,'#e79a16');f(.8,'#ffd84d')}
function netDraw(){const z=goalZ+1.9,w=3.66,b=i=>net*sin(net*14)*.0;g.strokeStyle='#ffffff90';g.lineWidth=max(.7,P(0,0,z)[2]*.02);g.beginPath();const bul=(x,y)=>{const d=net?hypot(x-(shot?.x||0),y-(shot?.y||0)):9;return net*max(0,1.6-d)*1.1};
 const pt=(x,y,zz)=>{const q=P(x,y,zz+bul(x,y));return q};
 for(let x=-w;x<=w+.01;x+=w/9)for(let y=0;y<=2;y+=.5){const p=pt(x,y,z);y?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);if(y==2){const q=P(x,2.44,goalZ);g.lineTo(q[0],q[1])}}
 for(let y=0;y<=2;y+=.4)for(let x=-w;x<=w+.01;x+=w/9){const p=pt(x,y,z);x>-w?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}
 for(const q of[-w,w])for(let y=0;y<=2.4;y+=.4){const a=P(q,y,goalZ),c=P(q,y*.82,z);g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1])}g.stroke()}
function posts(){const a=P(-3.72,0,goalZ),b=P(-3.72,2.5,goalZ),c=P(3.72,2.5,goalZ),d=P(3.72,0,goalZ);g.lineJoin='round';for(const[w,col]of[[.17,'#b9b4c4'],[.12,'#ffffff']]){g.strokeStyle=col;g.lineWidth=max(1.5,a[2]*w);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.stroke()}}

function portre(o,w=150,h=150){const k=[W,H,hor,F,CAMH,cam.x,cam.z,pdt];const c=off(w*2,h*2,x=>{x.scale(2,2);g=x;W=w;H=h;hor=h*.5;cam.x=0;cam.z=-6;F=h*6.7;CAMH=1.5*(o.sc||1);pdt=0;man({ph:.7,amp:.12,lean:0,num:1,x:0,z:0,yaw:PI-.28,...o,sm:null})});[W,H,hor,F,CAMH,cam.x,cam.z,pdt]=k;g=main;return c.toDataURL()}
// ---- ses (müzik yok) ----
let ac,noise,crowdG;
function amb(){try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;for(const[f,q,v]of[[480,.6,1],[1100,.9,.45]]){const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;s.loop=true;s.playbackRate.value=.7+v*.2;b.type='bandpass';b.frequency.value=f;b.Q.value=q;const k=ac.createGain();k.gain.value=v;crowdG??=(()=>{const c=ac.createGain();c.gain.value=0;c.connect(ac.destination);return c})();s.connect(b).connect(k).connect(crowdG);s.start()}}ac.resume()}catch{}}
function tone(f,f2,d,v,type='sine',at=0){const o=ac.createOscillator(),k=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(k).connect(ac.destination);o.start(t);o.stop(t+d)}
function puff(f,d,v){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),k=ac.createGain(),t=ac.currentTime;s.buffer=noise;b.type='bandpass';b.frequency.value=f;k.gain.setValueAtTime(v,t);k.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(k).connect(ac.destination);s.start(t,Math.random());s.stop(t+d)}
function sfx(n){if(!ac||!O.snd||mode=='menu')return;try{if(n=='kick'||n=='touch'){tone(170,60,.12,n=='kick'?.4:.2);puff(1400,.05,.2)}if(n=='shot'){tone(210,45,.2,.6);puff(900,.09,.4)}if(n=='dash'){puff(1900,.22,.35);tone(260,720,.16,.07)}if(n=='star')tone(660*2**(min(starN,12)*2/12),700*2**(min(starN,12)*2/12),.14,.1,'triangle');if(n=='fire'){tone(300,900,.35,.16,'triangle');puff(1200,.6,.4)}if(n=='slide')puff(2600,.3,.16);if(n=='ooh')puff(650,.7,.22);if(n=='goal'){puff(700,2.2,.5);puff(1300,1.8,.3)}if(n=='whistle'){tone(2300,2250,.12,.06,'triangle');tone(2300,2200,.4,.06,'triangle',.16)}}catch{}}

// ---- kontrol ----
let seen=0,noT=false,perm=null,tilting=false;let opn=false;
async function sensor(){if(O.c2!='tilt'){tilting=false;return}if(!seen&&!noT){try{if(perm)await perm.request(['motion']);const q=window.DeviceOrientationEvent?.requestPermission;if(q)await q.call(DeviceOrientationEvent);for(let i=0;i<10&&!seen;i++)await new Promise(r=>setTimeout(r,100))}catch{}if(!seen)noT=true}tilting=!!seen;if(!tilting){O.c2='joy';save()}label();if(tilting)try{await document.documentElement.requestFullscreen?.();await screen.orientation?.lock?.('portrait')}catch{}}
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;seen++;if(!tilting||O.c2!='tilt'||mode!='play')return;const r=PI/180,b=e.beta*r,c=e.gamma*r,an=screen.orientation?.angle??0,dn=an==90?sin(b):an==270?-sin(b):cos(b)*sin(c),q=Math.asin(clamp(dn,-1,1))/r;want=clamp((abs(q)<1.5?0:q-sign(q)*1.5)/(31-O.hs*4),-1,1)});
const CL=window.claude?.use?claude:null;if(CL)CL.use('permissions').then(async p=>{perm=p;try{if(p&&await p.state('motion')=='unavailable'){noT=true;if(O.c2=='tilt')O.c2='joy';label()}}catch{}}).catch(()=>{});
// tek parmak: sürükle = koş, yukarı fırlat = vur, dokun = pas ya da kaleye şut
let G=null;
cv.addEventListener('pointerdown',e=>{if(mode!='play'||G)return;G={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),h:[],m:0};txp=me.x;try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(!G||e.pointerId!=G.id||mode!='play'||paused)return;const n=performance.now(),dx=e.clientX-G.x,dy=e.clientY-G.y;G.x=e.clientX;G.y=e.clientY;G.m=max(G.m,hypot(e.clientX-G.x0,e.clientY-G.y0));G.h.push([n,e.clientX,e.clientY]);while(n-G.h[0][0]>110)G.h.shift();
 const h=G.h[0],fx=e.clientX-h[1],fy=e.clientY-h[2],up=-fy>38&&(-fy>abs(fx)*(st=='shot'?.35:1.1));
 if(up&&!G.k){G.k=1;kick(fx,fy);return}if(G.k&&fy>-4)G.k=0;
 if(O.c2!='tilt'&&st=='run'&&!G.k&&abs(dx)>=abs(dy)*.6){ct+=abs(dx);itm+=dx;if(coach!=2)txp=clamp(clamp(txp+dx/(F/back)*1.5,me.x-1.15,me.x+1.15),-PX,PX)}});
const up_=e=>{if(!G||e.pointerId!=G.id)return;const q=G;G=null;if(e.type=='pointerup'&&q.m<12&&performance.now()-q.t<350)tap(e.clientX,e.clientY)};cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
const keys={},kk=()=>{want=(keys.ArrowRight||0)-(keys.ArrowLeft||0);if(want)ct+=60};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||mode!='play')return;if(e.key==' '||e.key=='ArrowUp'){e.preventDefault();if(!e.repeat){if(st=='shot')kick(want*90,-60);else kick(0,-60)}}if(e.key=='Escape')pause(!paused);if(e.key=='ArrowLeft'||e.key=='ArrowRight'){keys[e.key]=1;kk()}});addEventListener('keyup',e=>{if(keys[e.key]){keys[e.key]=0;kk()}});
function pause(p){if(mode!='play')return;paused=p;$('mola').classList.toggle('on',p);G=null;if(crowdG&&p)crowdG.gain.value=0}

const sv=(p,f)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const SW={oS:'snd',oV:'vib',oF:'fx'};
// sabit yazılar: Türkçe aslı saklanır, seçili dile çevrilir (gizlilik metni kendi içinde iki dilli)
const SBT=[];function dilYaz(){if(!SBT.length){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const k=n.data.trim();if(k&&EN[k]&&!n.parentNode.closest('#privI,script'))SBT.push([n,k])}document.querySelectorAll('[aria-label]').forEach(e=>{if(EN[e.getAttribute('aria-label')])SBT.push([e,e.getAttribute('aria-label')])})}
 for(const[n,k]of SBT)n.nodeType==3?n.data=L_(k):n.setAttribute('aria-label',L_(k));document.documentElement.lang=O.dil;document.querySelectorAll('[data-dil]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dil==O.dil))}
function label(){dilYaz();
 for(const k in SW)$(k).setAttribute('aria-checked',!!O[SW[k]]);
 document.querySelectorAll('[data-c2]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c2==O.c2));document.querySelectorAll('[data-df]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.df==O.df));$('oH').value=O.hs;$('rH').hidden=O.c2!='tilt';
 $('kits').innerHTML=KITS.map((k,i)=>{const l=NEED[i]>O.gol;return`<button data-k="${i}" class="${l?'kil':''}" aria-pressed="${i==O.kit}" aria-label="${L_('Forma')} ${i+1}${l?en()?', locked':', kilitli':''}">${shirt(i)}</button>`}).join('')}
function shirt(i){const k=KITS[i];return`<svg viewBox="0 0 40 38" aria-hidden="true"><path d="M13 3L3 8.500 6.500 17l4-1.500V35h19V15.500l4 1.500L37 8.500 27 3c-1.500 3.200-4 4.500-7 4.500S14.500 6.200 13 3z" fill="${k[0]}" stroke="#17301f2e" stroke-width="1.200" stroke-linejoin="round"/><path d="M13 3c1.500 3.200 4 4.500 7 4.500S25.500 6.200 27 3l-2.200-1.200c-1 2.200-2.700 3-4.800 3s-3.800-.8-4.800-3zM4.300 11.700L6.500 17l4-1.500-2-5.600zM35.700 11.700L33.500 17l-4-1.500 2-5.600z" fill="${k[1]}"/></svg>`}
let kt;$('kits').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const i=+b.dataset.k;clearTimeout(kt);if(NEED[i]>O.gol){$('kitS').textContent=(en()?`Unlocks after ${NEED[i]-O.gol} more goals`:`${NEED[i]-O.gol} gol daha atınca açılır`);kt=setTimeout(()=>$('kitS').textContent=kilit(),2200);return}O.kit=i;save();label();me.kit=mine();mates.forEach(m=>m.kit=mine());takim()};
for(const k in SW)$(k).onclick=()=>{O[SW[k]]=O[SW[k]]?0:1;save();label();if(k=='oV')buzz(30)};
document.querySelectorAll('[data-dil]').forEach(b=>b.onclick=()=>{O.dil=b.dataset.dil;save();label()});
document.querySelectorAll('[data-df]').forEach(b=>b.onclick=()=>{O.df=+b.dataset.df;save();label()});
document.querySelectorAll('[data-c2]').forEach(b=>b.onclick=async()=>{O.c2=b.dataset.c2;$('noT').hidden=true;if(O.c2=='tilt'){noT=false;await sensor();if(!tilting){O.c2='joy';$('noT').hidden=false}}want=0;save();label()});
$('oH').oninput=e=>{O.hs=+e.target.value;save()};
const opn_=id=>()=>{$(id).showModal();$(id).scrollTop=0};$('gear').onclick=$('gear2').onclick=opn_('ayar');$('toPriv').onclick=opn_('priv');$('toHow').onclick=opn_('nasil');
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target==d||e.target.closest('[data-x]'))d.close()}));
let wt;$('wipe').onclick=()=>{const b=$('wipe');if(!b.dataset.sor){b.dataset.sor=1;b.textContent=L_('Emin misin?');wt=setTimeout(()=>{delete b.dataset.sor;b.textContent=L_('Sıfırla')},3000);return}clearTimeout(wt);delete b.dataset.sor;b.textContent=L_('Sıfırlandı');setTimeout(()=>b.textContent=L_('Sıfırla'),1500);try{localStorage.removeItem('zigoal');localStorage.removeItem('calim')}catch{}Object.assign(O,{kit:0,c2:'joy',snd:1,vib:1,fx:1,hs:3,df:1,ders:0,rek:0,gol:0,yl:[],gor:{}});label();me.kit=mine();mates.forEach(m=>m.kit=mine())};
$('ogren').onclick=()=>{O.ders=0;lvl=0;save();document.querySelectorAll('dialog[open]').forEach(d=>d.close());go()};
const acik=()=>{let n=0;while(n<LV.length&&O.yl[n])n++;return n};
const go=async()=>{amb();$('mola').classList.remove('on');await sensor();start()};
// bölüm başlar; ilk kez gelen rakip küçük bir portreyle tanıtılır, oyun durmaz
function giris(i){lvl=i;go().then(()=>{const Y=i>=0&&{1:'d',2:'g',3:'b'}[LV[i].d];if(!Y||O.gor[Y]||mode!='play')return;O.gor[Y]=1;save();$('yeniF').src=portre({kit:FOE,skin:'#d99a6c',hair:'#3a241a',kiz:1,num:6,...TIP[Y]});$('yeniS').textContent=L_({d:'Etrafından dolan',g:'Bir sağa bir sola',b:'Çizgiden çekil'}[Y]);const e=$('yeni');e.classList.remove('on');e.offsetWidth;e.classList.add('on')})}
function harita(){const n=acik();$('bolL').innerHTML=DUN.map(([ad],d)=>`<section style="background:linear-gradient(${TH[d].sky[0]},${mix(TH[d].sky[0],TH[d].sky[1],.75)} 70%,${TH[d].gr[0]} 70%)"><h3>${L_(ad)}</h3><div>${[0,1,2,3].map(k=>{const i=d*4+k,a=i<=n;return`<button data-b="${i}" ${a?'':'disabled'} class="${i==n?'sira':''}" aria-label="${en()?'Level':'Bölüm'} ${i+1}${a?'':en()?', locked':', kilitli'}"><b>${i+1}</b><span class="yil">${a&&i<n?yil(O.yl[i]):''}</span></button>`}).join('')}</div></section>`).join('')}
function takim(){$('takL').innerHTML=SQ.map(q=>`<li><img alt="" src="${portre({beard:0,...q,kit:mine()})}"><span><b>${L_(q.ad)}</b>${L_(q.oz)}</span></li>`).join('')}
$('bol').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b&&!b.disabled){$('bol').close();giris(+b.dataset.b)}});
$('mBol').onclick=()=>{harita();$('bol').showModal();$('bol').querySelector('.sira')?.scrollIntoView({block:'center'})};$('mSon').onclick=()=>giris(-1);$('mTak').onclick=()=>{$('kitS').textContent=kilit();takim();$('takim').showModal();$('takim').scrollTop=0};
$('play').onclick=()=>giris(min(acik(),LV.length-1));$('bastan').onclick=go;$('again').onclick=()=>nxt==lvl?go():giris(nxt);$('end').onclick=e=>{if(e.target.closest('button')||performance.now()-endT<900)return;$('again').click()};
$('dur').onclick=()=>pause(true);$('devam').onclick=()=>pause(false);
const home=()=>{lvl=-1;paused=false;$('mola').classList.remove('on');setMode('menu');$('say').className='';want=0;fire=0;document.body.classList.remove('ates');label();th=(th+1)%TH.length;attack()};$('eh').onclick=$('cik').onclick=home;
label();attack();
function loop(n){const dt=min(.04,(n-last)/1000||0);last=n;rdt=dt;if(!document.hidden){if(!paused)step(dt);draw()}requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){ac?.suspend();pause(true)}else ac?.resume()});
// Android geri tuşu: pencereyi kapat, durdur ya da ana ekrana dön; yapacak iş yoksa false
window.geri=()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){d.close();return true}if(mode=='play'){paused?home():pause(true);return true}if(mode=='end'){home();return true}return false};
requestAnimationFrame(loop);
}
