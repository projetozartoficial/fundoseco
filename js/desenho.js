'use strict';
/* ==========================================================
   desenho.js: toda a arte do jogo, feita em código.
   Os desenhos viram pixel art em fazSprite(): baixa resolução,
   borda dura e contorno escuro.
   ========================================================== */
const P=(g,c,fn)=>{g.beginPath();fn(g);g.fillStyle=c;g.fill()},L=(g,c,w,fn)=>{g.beginPath();fn(g);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()};
const E=(g,c,x,y,a,b=a)=>P(g,c,q=>q.ellipse(x,y,a,b,0,0,7)),Q=(g,c,x,y,w,h,r=0)=>P(g,c,q=>q.roundRect(x,y,w,h,r));
function pessoa(g,h,t=0,golpe=0){ // pés em 0,0; olha para a direita; ~70 de altura
 const p=Math.sin(t*9)*5,T='#0a2327';
 L(g,T,7,q=>{q.moveTo(-6,-20);q.lineTo(-7-p,-2);q.moveTo(6,-20);q.lineTo(7+p,-2)});
 L(g,'#e9dcc4',5,q=>{q.moveTo(-8-p,-2);q.lineTo(-3-p,-2);q.moveTo(6+p,-2);q.lineTo(11+p,-2)});
 Q(g,h.cor,-14,-46,28,30,10);g.save();g.beginPath();g.roundRect(-14,-46,28,30,10);g.clip();Q(g,'#0003',-16,-48,12,36);g.restore();
 L(g,'#f4a98a',5,q=>{q.moveTo(-14,-26);q.lineTo(14,-26)});
 const y=-56;
 if(h.cab=='coque')E(g,'#2b1a18',-13,y-7,7);
 if(h.cab=='onda'){P(g,h.cor,q=>{q.moveTo(-18,-44);q.bezierCurveTo(-26,-84,12,-92,18,-70);q.bezierCurveTo(8,-76,2,-68,8,-60);q.lineTo(10,-44)});L(g,'#fff',3,q=>{q.moveTo(-14,-66);q.bezierCurveTo(-8,-84,10,-84,17,-71)})}
 E(g,h.pele,0,y,13);E(g,'#0002',-6,y+1,7,11);
 if(h.cab=='coque')P(g,'#2b1a18',q=>q.arc(0,y-1,14,Math.PI*.95,Math.PI*1.85));
 if(h.cab=='lenco'){P(g,'#ecf24d',q=>q.arc(0,y-2,14,Math.PI*.95,Math.PI*2.02));P(g,'#ecf24d',q=>{q.moveTo(-11,y-4);q.lineTo(-23,y+1);q.lineTo(-13,y+4)})}
 if(h.cab=='palha'){E(g,'#e8c36a',0,y-7,21,5);P(g,'#f0d389',q=>q.arc(0,y-7,12,Math.PI,0));L(g,'#a8433a',3,q=>{q.moveTo(-11,y-9);q.lineTo(11,y-9)})}
 if(h.cab=='gorro'){P(g,'#d9483b',q=>q.arc(0,y-3,14,Math.PI,0));Q(g,'#f3faf7',-15,y-6,30,5,2)}
 if(h.cab=='barba'){P(g,'#e8e8e0',q=>{q.moveTo(-9,y+3);q.quadraticCurveTo(4,y+30,14,y+3)});P(g,T,q=>q.arc(0,y-4,14,Math.PI,0));Q(g,T,4,y-6,15,4,2)}
 if(h.cab=='capuz'){P(g,h.cor,q=>{q.moveTo(-16,y+12);q.bezierCurveTo(-22,y-24,10,y-28,15,y-6);q.quadraticCurveTo(2,y-10,1,y+12)});g.save();g.globalAlpha=.25;P(g,'#000',q=>{q.moveTo(-16,y+12);q.bezierCurveTo(-21,y-16,-10,y-20,-6,y-20);q.lineTo(-6,y+12)});g.restore()}
 if(h.cab=='escafandro'){E(g,h.cor,0,y-1,19);E(g,'#0003',-7,y,10,16);E(g,'#f6dc8d',5,y-1,12);E(g,'#143f47',6,y-1,9);L(g,'#bdf0ee',2,q=>q.arc(6,y-1,6,3.6,4.8));for(const a of[0,1.6,3.1,4.7])E(g,h.cor,5+Math.cos(a)*10.5,y-1+Math.sin(a)*10.5,1.5)}
 else{E(g,T,5,y,1.8,2.4);E(g,T,10.5,y,1.6,2.4)}
 g.save();g.translate(8,-36);g.rotate(-golpe*.9);g.translate(golpe*9,0);
 L(g,h.cor,7,q=>{q.moveTo(-6,0);q.lineTo(9,5)});E(g,h.pele,10,5,4);
 if(h.mao=='arpao'){L(g,'#e9dcc4',3,q=>{q.moveTo(-10,14);q.lineTo(32,-6)});P(g,'#dfe9e8',q=>{q.moveTo(28,-9);q.lineTo(42,-11);q.lineTo(32,0)})}
 if(h.mao=='lampiao'){E(g,'#ecf24d44',18,14,15);Q(g,'#ecf24d',13,8,10,13,3);L(g,T,2,q=>{q.moveTo(13,8);q.lineTo(23,8);q.moveTo(13,21);q.lineTo(23,21);q.moveTo(14,8);q.quadraticCurveTo(18,-2,22,8)})}
 if(h.mao=='rede'){L(g,'#e9dcc4',3,q=>{q.moveTo(4,12);q.lineTo(22,-10)});L(g,'#f3faf7',1.5,q=>{q.ellipse(27,-15,9,7,-.8,0,7);q.moveTo(20,-18);q.lineTo(32,-10);q.moveTo(24,-22);q.lineTo(30,-7);q.moveTo(19,-12);q.lineTo(35,-19)})}
 if(h.mao=='pa'){L(g,'#a87647',4,q=>{q.moveTo(2,18);q.lineTo(20,-8)});P(g,'#dfe9e8',q=>q.ellipse(24,-14,6,9,.6,0,7))}
 if(h.mao=='cajado'){L(g,'#a87647',4,q=>{q.moveTo(12,34);q.lineTo(12,-20);q.arc(18,-20,6,Math.PI,0)})}
 if(h.mao=='mapa'){Q(g,'#f3faf7',6,-4,22,17,2);L(g,'#d9483b',2,q=>{q.moveTo(10,8);q.lineTo(15,2);q.lineTo(19,7);q.lineTo(24,0)})}
 if(h.mao=='ancora'){L(g,'#c4d2d3',5,q=>{q.moveTo(18,-20);q.lineTo(18,18);q.moveTo(10,-10);q.lineTo(26,-10);q.moveTo(5,8);q.quadraticCurveTo(18,30,31,8)});L(g,'#c4d2d3',3,q=>q.arc(18,-25,4,0,7))}
 if(h.mao=='concha'){P(g,'#f4a98a',q=>{q.moveTo(8,8);q.bezierCurveTo(4,-14,34,-14,28,8)});L(g,'#fff',1.5,q=>{for(const a of[12,18,24]){q.moveTo(18,8);q.lineTo(a,-6)}})}
 g.restore();
}
// ---------- transforma desenho em pixel art ----------
const telaDe=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const TINTA=[10,35,39];
function endurece(c,contorno=true){
 const g=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height,I=g.getImageData(0,0,w,h),d=I.data,a=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++){const on=d[i*4+3]>120;a[i]=on?1:0;for(let k=0;k<3;k++)d[i*4+k]=Math.min(255,Math.round(d[i*4+k]/12)*12);d[i*4+3]=on?255:0}
 if(contorno)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;if((x&&a[i-1])||(x<w-1&&a[i+1])||(y&&a[i-w])||(y<h-1&&a[i+w])){d[i*4]=TINTA[0];d[i*4+1]=TINTA[1];d[i*4+2]=TINTA[2];d[i*4+3]=255}}
 g.putImageData(I,0,0);return c}
const guarda=new Map;
function fazSprite(chave,w,h,ox,oy,esc,fn,contorno){let c=guarda.get(chave);if(c)return c;c=telaDe(w,h);const g=c.getContext('2d',{willReadFrequently:true});g.translate(ox,oy);g.scale(esc,esc);fn(g);endurece(c,contorno);guarda.set(chave,c);return c}
function branco(chave,s){const k=chave+'|b';let c=guarda.get(k);if(c)return c;c=telaDe(s.width,s.height);const g=c.getContext('2d');g.drawImage(s,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);guarda.set(k,c);return c}

// ---------- arte pronta (img/) ----------
/* Figuras viradas para a direita, fundo transparente. Para trocar ou incluir um personagem:
   ponha img/figuras/ID.webp e img/arte/ID-rosto.webp, inclua o ID aqui e marque arte:1 em motor.js. */
const FIGURAS=['teo','naira','maite','caio','farol','siri','peixe','polvo','siri2','polvo2','peixe2'];
const CORPO={maite:'img/arte/maite.webp'}; // arte grande da tela de personagem (opcional)
const MON=['siri','peixe','polvo','siri2','polvo2'],BOS=['siri2','peixe2','polvo','polvo2','siri'];
const FILFIG=['farol','peixe','polvo','siri2','polvo2'];
const IMG={};const carrega=(k,u)=>{const i=new Image;i.onload=()=>IMG[k]=i;i.src=u};
for(const f of FIGURAS)carrega(f,`img/figuras/${f}.webp`);
const pedidas=new Set,pedeCena=z=>{if(!pedidas.has(z.img)){pedidas.add(z.img);carrega('cena-'+z.img,`img/cena/${z.img}.webp`)}return IMG['cena-'+z.img]};

const PASSO=[0,Math.PI/18,0,-Math.PI/18];
function spritePessoa(id,anim,q){ const k=`p${id}${anim}${q}`,h=HID[id];return{k,s:fazSprite(k,64,64,28,58,.66,g=>pessoa(g,h,anim=='andar'?PASSO[q%4]||1e-6:0,anim=='ataque'?[.35,1,.6][q%3]:0))}}

// ---------- figuras para a interface (viram <img>) ----------
const urls=new Map,url=(k,c)=>{let u=urls.get(k);if(!u){u=c.toDataURL();urls.set(k,u)}return u};
const fig=(u,c='')=>`<img class="px fig ${c}" alt="" src="${u}">`;
const imgR=id=>{const h=HID[id];if(h.arte)return fig(`img/arte/${id}-rosto.webp`,'rosto');const k='r'+id,c=fazSprite(k,36,36,16,43,.62,g=>pessoa(g,h));return`<img class="px" alt="" src="${url(k,c)}">`};
const imgM=(t,ch)=>fig(`img/figuras/${(ch?BOS:MON)[t]}.webp`,'bicho');
const imgF=k=>k?fig(`img/figuras/${FILFIG[k]}.webp`,'bicho'):fig('img/arte/farol-rosto.webp','rosto');
const imgI=(s,r)=>fig(`img/icones/i-${s}${r}.webp`,'bicho');
const ICO={
 ovas:g=>{E(g,'#ff9c6e',10,11,6,7);E(g,'#ffd0a8',8,8,2,3);E(g,'#c9567a',12,13,1.6)},
 calendario:g=>{Q(g,'#dfe5ff',2,3,16,15,2);Q(g,'#e0263d',2,3,16,5,2);for(const y of[10,14])for(const x of[4.5,8.8,13])Q(g,'#39458f',x,y,2.4,2.4)}
};
const ICP={conchas:0,ferro:0,garrafas:0,sal:0,coroa:0,barra:0,ajustes:0,mochila:0,arma:0,martelo:0,lixo:0,equipe:0,aventura:0,premios:0,jornada:0,vida:0,raio:0,poder:0,traje:0,amuleto:0,mapa:0,onda:0,bau:0,corda:'i-amuleto0',livro:'livro',lista:'livro',poco:'gema',navio:'bau',ampulheta:'i-traje1',pata:'../arte/farol-rosto'};
const ico=k=>{if(k in ICP)return fig(`img/icones/${ICP[k]||k}.webp`,'ico');const c=fazSprite('i'+k,22,22,1,1,1,g=>ICO[k](g));return`<img class="px ico" alt="" src="${url('i'+k,c)}">`};

// ---------- cenário ----------
const LC=1536,AC=530,PE=434; // tamanho da arte e linha dos pés
const feitas=new Map;
// guarda o cenário já no tamanho da tela, para não reamostrar a cada quadro
function chapa(z,k){const im=pedeCena(z);if(!im)return null;const n=z.img+k.toFixed(3);let c=feitas.get(n);if(c)return c;if(feitas.size>3)feitas.clear();c=telaDe(Math.max(1,Math.round(LC*k)),Math.max(1,Math.round(AC*k)));const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);feitas.set(n,c);return c}
const fotoZona=z=>`img/cena/${z.img}-mini.webp`;
