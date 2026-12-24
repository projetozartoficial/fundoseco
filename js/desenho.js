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
function monstro(g,k,ch,t,dor){
 const o=(x,y,r=5)=>{E(g,'#fff',x,y,r);E(g,'#0a2327',x-r*.35,y,r*.5)},b=Math.sin(t*4)*3;if(dor>0)g.translate(dor*8,0);
 if(ch){g.scale(1.75,1.75)}
 if(k==0){const c=ch?'#7a8c8f':'#d9483b';L(g,c,5,q=>{for(const s of[-1,1])for(const i of[0,1,2]){q.moveTo(s*14,-16);q.lineTo(s*(26+i*3),-20+i*7+b*s);q.lineTo(s*(30+i*3),-1)}});E(g,c,0,-22,26,16);E(g,'#0003',6,-17,20,10);P(g,c,q=>{q.arc(-34,-36+b,11,.4,5.4);q.lineTo(-34,-36+b)});P(g,c,q=>{q.arc(33,-34-b,8,.4,5.4);q.lineTo(33,-34-b)});L(g,c,3,q=>{q.moveTo(-10,-34);q.lineTo(-11,-43);q.moveTo(3,-34);q.lineTo(3,-43)});o(-11,-45);o(3,-45);if(ch){for(const[x,y]of[[-8,-26],[8,-30],[14,-20]]){E(g,'#e9dcc4',x,y,6,5);E(g,'#0a2327',x,y-1,2.5)}Q(g,'#143f47',-22,-58,36,8,3);Q(g,'#f3faf7',-17,-67,26,11,4)}}
 if(k==1){const c=ch?'#54407a':'#5fa36f';if(ch){L(g,c,24,q=>{q.moveTo(40,-6);q.bezierCurveTo(60,-60,10,-20,14,-54);q.quadraticCurveTo(12,-74,-14,-62)});L(g,'#ecf24d',3,q=>{q.moveTo(48,-26);q.bezierCurveTo(40,-48,18,-34,22,-56)});P(g,'#0a2327',q=>{q.moveTo(-30,-62);q.lineTo(-8,-58);q.lineTo(-26,-50)});L(g,'#f3faf7',2,q=>{q.moveTo(-12,-70);q.lineTo(-4,-64);q.moveTo(-4,-70);q.lineTo(-12,-64)})}else{L(g,'#e0ab84',6,q=>{q.moveTo(-6,-22);q.lineTo(-8-b,-2);q.lineTo(-14-b,-2);q.moveTo(8,-22);q.lineTo(9+b,-2);q.lineTo(3+b,-2)});P(g,c,q=>{q.moveTo(24,-34);q.lineTo(42,-50);q.lineTo(40,-20)});E(g,c,0,-34,28,17);E(g,'#fff4',-4,-28,18,8);P(g,'#2f6b4c',q=>{q.moveTo(-6,-50);q.lineTo(12,-62);q.lineTo(14,-48)});o(-14,-39,6);L(g,'#0a2327',2.5,q=>{q.moveTo(-26,-30);q.lineTo(-15,-28)})}}
 if(k==2){if(ch){const c='#c9567a';L(g,c,9,q=>{for(let i=-3;i<5;i++){q.moveTo(i*5,-22);q.quadraticCurveTo(i*13,-26+b*(i%2?1:-1),i*12-4,-3)}});E(g,c,0,-44,25,27);E(g,'#0003',9,-40,16,22);for(const i of[-2,0,2]){Q(g,'#c98a2e',i*14-8,-14,15,12,2);E(g,'#0a2327',i*14,-8,2)}o(-13,-42,6);o(3,-42,6)}else{const r=t*1.5;g.save();g.translate(0,-24);g.rotate(-r);L(g,'#3b2a52',4,q=>{for(let i=0;i<16;i++){const a=i*Math.PI/8;q.moveTo(0,0);q.lineTo(Math.cos(a)*30,Math.sin(a)*30)}});E(g,'#6b4a94',0,0,19);g.restore();o(-8,-26);o(4,-26)}}
 if(k==3){if(ch){L(g,'#573a2c',8,q=>{for(const x of[-28,-6,18,34]){q.moveTo(x,-20);q.lineTo(x-4+b*(x%4?1:-1),-2)}});P(g,'#8a5638',q=>{q.moveTo(-46,-52);q.quadraticCurveTo(-34,-14,0,-14);q.lineTo(34,-14);q.lineTo(46,-46)});L(g,'#573a2c',2.5,q=>{q.moveTo(-41,-40);q.lineTo(43,-37);q.moveTo(-34,-28);q.lineTo(39,-26)});L(g,'#573a2c',5,q=>{q.moveTo(4,-50);q.lineTo(4,-92)});P(g,'#e9dcc4',q=>{q.moveTo(8,-90);q.quadraticCurveTo(34,-74,30,-58);q.lineTo(8,-56)});o(-28,-38,7);L(g,'#0a2327',3,q=>{q.moveTo(-34,-22);q.lineTo(-16,-22)})}else{L(g,'#c98a2e',15,q=>{q.moveTo(34,-4);q.quadraticCurveTo(20,-4+b,14,-22);q.quadraticCurveTo(8,-52,-14,-46+b)});L(g,'#ffe2a0',3,q=>{q.moveTo(26,-8);q.quadraticCurveTo(14,-14,10,-28)});o(-13,-49+b,4)}}
 if(k==4){if(ch){monstro(g,0,false,t,0);E(g,'#f4a98a',0,-40,16,9);for(const x of[-9,0,9]){E(g,'#d9483b',x,-46,5,4);E(g,'#0a2327',x-1,-49,1.3)}}else{L(g,'#e8a5bf',3.5,q=>{for(let i=-2;i<3;i++){q.moveTo(i*8,-34);q.bezierCurveTo(i*8+b,-24,i*8-b*2,-14,i*9,-3)}});P(g,'#f0bdd0',q=>{q.moveTo(-27,-32);q.bezierCurveTo(-26,-70,26,-70,27,-32);q.quadraticCurveTo(0,-24,-27,-32)});E(g,'#fff6',-9,-50,8,5);o(-10,-38,4);o(3,-38,4)}}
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

/* Sprites em PNG: quando os seus ficarem prontos, coloque em img/sprites/ e liste aqui.
   Folhas viradas para a direita, fundo transparente, quadros lado a lado de 48 px de altura.
   Ex.: dita:{parado:[2,32],andar:[3,32],ataque:[4,64],dano:[2,32]}  ->  img/sprites/dita-parado.png ... */
const SPRITES={maite:{parado:[1,36]}};
// Retratos em arte pronta: rosto (quadrado) e corpo (tela de personagem novo)
const ARTE={maite:{rosto:'img/arte/maite-rosto.webp',corpo:'img/arte/maite.webp'}};
const folhas={};
for(const id in SPRITES)for(const a in SPRITES[id]){const i=new Image;i.onload=()=>folhas[id+a]=i;i.src=`img/sprites/${id}-${a}.png`}
function folha(id,anim,q){const i=folhas[id+anim];if(!i)return null;const[n,w]=SPRITES[id][anim],k=`f${id}${anim}${q%n}`;let c=guarda.get(k);if(!c){c=telaDe(64,64);c.getContext('2d').drawImage(i,(q%n)*w,0,w,i.height,28-Math.round(Math.min(w,44)/2),58-i.height,w,i.height);guarda.set(k,c)}return c}

const PASSO=[0,Math.PI/18,0,-Math.PI/18];
function spritePessoa(id,anim,q){const f=folha(id,anim,q)||folha(id,'parado',q);if(f)return{k:`f${id}${anim}${q}`,s:f};
 const k=`p${id}${anim}${q}`,h=HID[id];return{k,s:fazSprite(k,64,64,28,58,.66,g=>pessoa(g,h,anim=='andar'?PASSO[q%4]||1e-6:0,anim=='ataque'?[.35,1,.6][q%3]:0))}}
function spriteMonstro(tipo,ch,q){const k=`m${tipo}${ch?1:0}${q}`;return{k,s:ch?fazSprite(k,150,140,75,134,.72,g=>monstro(g,tipo,true,q*Math.PI/12,0)):fazSprite(k,64,64,32,58,.62,g=>monstro(g,tipo,false,q*Math.PI/12,0))}}

// ---------- figuras para a interface (viram <img>) ----------
const urls=new Map,url=(k,c)=>{let u=urls.get(k);if(!u){u=c.toDataURL();urls.set(k,u)}return u};
const imgR=id=>{if(ARTE[id])return`<img class="px arte" alt="" src="${ARTE[id].rosto}">`;const h=HID[id],k='r'+id,c=fazSprite(k,36,36,16,43,.62,g=>pessoa(g,h));return`<img class="px" alt="" src="${url(k,c)}">`};
const imgM=(t,ch)=>{const k='q'+t+(ch?1:0),c=fazSprite(k,40,40,ch?20:22,37,ch?.26:.5,g=>monstro(g,t,ch,0,0));return`<img class="px" alt="" src="${url(k,c)}">`};
// Um desenho para cada item: [Raso, Meia-água, Fundo, Abissal], em uma área de 28 x 28
const cabo=(g,c,p,extra)=>{L(g,c,3,q=>{q.moveTo(3,25);q.lineTo(19,9)});p&&P(g,p,q=>{q.moveTo(16,6);q.lineTo(27,1);q.lineTo(22,12);q.lineTo(19,9)});extra?.()};
const ITENS={arma:[
 g=>cabo(g,'#7a5338','#9a6a54',()=>{E(g,'#c9824a',21,6,1.4)}),
 g=>cabo(g,'#8f5c37','#f1e8d4',()=>{L(g,'#c98f52',2,q=>{q.moveTo(15,10);q.lineTo(18,13)});L(g,'#f1e8d4',2,q=>{q.moveTo(17,11);q.lineTo(14,6);q.moveTo(17,11);q.lineTo(22,14)})}),
 g=>cabo(g,'#2f5f9e','#6fd0ff',()=>{L(g,'#dff6ff',1.5,q=>{q.moveTo(19,7);q.lineTo(24,3)});L(g,'#3f93e8',2.2,q=>{q.moveTo(10,12);q.quadraticCurveTo(14,20,20,17)})}),
 g=>{P(g,'#f6efd8',q=>{q.moveTo(26,1);q.quadraticCurveTo(25,16,10,20);q.lineTo(7,16);q.quadraticCurveTo(18,12,26,1)});L(g,'#8a56c9',4,q=>{q.moveTo(3,25);q.lineTo(9,18)});E(g,'#ffcf5c',9,18,2.4)}],
traje:[
 g=>{for(const x of[5,15]){Q(g,'#d98a45',x,3,8,22,3);L(g,'#a35f28',1.4,q=>{for(const y of[9,14,19]){q.moveTo(x,y);q.lineTo(x+8,y)}})}L(g,'#f1e8d4',2,q=>{q.moveTo(5,16);q.lineTo(23,16)})},
 g=>{P(g,'#8a6f5a',q=>{q.moveTo(9,2);q.lineTo(1,8);q.lineTo(4,15);q.lineTo(7,13);q.lineTo(7,26);q.lineTo(21,26);q.lineTo(21,13);q.lineTo(24,15);q.lineTo(27,8);q.lineTo(19,2);q.lineTo(14,6)});Q(g,'#4f8f6a',9,17,5,5);Q(g,'#b9564a',15,10,5,4);L(g,'#5a4636',1.3,q=>{q.moveTo(14,6);q.lineTo(14,26)})},
 g=>{P(g,'#8791b8',q=>{q.moveTo(9,3);q.lineTo(2,8);q.lineTo(4,16);q.lineTo(7,15);q.lineTo(7,26);q.lineTo(21,26);q.lineTo(21,15);q.lineTo(24,16);q.lineTo(26,8);q.lineTo(19,3)});E(g,'#5b648f',14,4,6,3);Q(g,'#c98a2e',6,18,16,4,1);for(const x of[9,14,19])E(g,'#ffcf5c',x,11,1.4)},
 g=>{P(g,'#4a2f7a',q=>{q.moveTo(8,2);q.quadraticCurveTo(14,8,20,2);q.lineTo(27,12);q.lineTo(22,26);q.lineTo(17,22);q.lineTo(14,27);q.lineTo(11,22);q.lineTo(6,26);q.lineTo(1,12)});for(const[x,y]of[[9,10],[18,10],[14,16],[10,19],[19,18]])E(g,'#63e0ff',x,y,1.6)}],
amuleto:[
 g=>{L(g,'#c98f52',2,q=>{q.moveTo(5,2);q.quadraticCurveTo(14,14,23,2)});P(g,'#8791b8',q=>{q.moveTo(14,8);q.quadraticCurveTo(24,24,14,26);q.quadraticCurveTo(4,24,14,8)});E(g,'#c2cbea',11,20,1.8)},
 g=>{P(g,'#e9a183',q=>{q.moveTo(4,6);q.quadraticCurveTo(25,2,25,15);q.quadraticCurveTo(23,26,12,25);q.quadraticCurveTo(17,17,4,6)});L(g,'#fff0e2',1.6,q=>{q.moveTo(9,7);q.quadraticCurveTo(20,9,19,20)});L(g,'#7c3d33',1.5,q=>{q.moveTo(18,5);q.lineTo(15,11);q.lineTo(19,14)})},
 g=>{L(g,'#dfe5ff',1.8,q=>{q.moveTo(4,2);q.quadraticCurveTo(14,14,24,2)});P(g,'#5fc3ff',q=>{q.moveTo(14,8);q.lineTo(21,17);q.lineTo(14,27);q.lineTo(7,17)});P(g,'#c5efff',q=>{q.moveTo(14,8);q.lineTo(14,18);q.lineTo(7,17)})},
 g=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;L(g,'#ffcf5c',2,q=>{q.moveTo(14+Math.cos(a)*9,14+Math.sin(a)*9);q.lineTo(14+Math.cos(a)*13,14+Math.sin(a)*13)})}E(g,'#ffcf5c',14,14,9);E(g,'#fff7d6',14,14,6);E(g,'#c8461e',14,14,3.4);E(g,'#1a0d0a',14,14,1.6)}]};
const imgI=(s,r)=>{const k='it'+s+r,c=fazSprite(k,32,32,2,2,1,g=>ITENS[s][r](g));return`<img class="px" alt="" src="${url(k,c)}">`};
const ICO={
 conchas:g=>{P(g,'#f4a98a',q=>{q.moveTo(4,15);q.bezierCurveTo(-1,0,21,0,16,15)});L(g,'#fff3e6',1.4,q=>{for(const a of[6,10,14]){q.moveTo(10,15);q.lineTo(a,5)}});Q(g,'#d97f68',6,14,8,3,1)},
 ferro:g=>{E(g,'#93a7ad',10,10,7);E(g,'#0b2a30',10,10,3);for(let i=0;i<6;i++){const a=i*Math.PI/3;E(g,'#93a7ad',10+Math.cos(a)*7,10+Math.sin(a)*7,2)}E(g,'#0b2a30',10,10,3)},
 garrafas:g=>{Q(g,'#4fae8d',5,7,10,11,3);Q(g,'#4fae8d',8,3,4,6);Q(g,'#c98a2e',8,1,4,3);Q(g,'#fff3e6',7,10,6,5,1);L(g,'#a8433a',1,q=>{q.moveTo(8,12.5);q.lineTo(12,12.5)})},
 sal:g=>{P(g,'#eefcff',q=>{q.moveTo(10,1);q.lineTo(16,8);q.lineTo(13,18);q.lineTo(7,18);q.lineTo(4,8)});P(g,'#a5dbe6',q=>{q.moveTo(10,1);q.lineTo(16,8);q.lineTo(13,18);q.lineTo(10,18)})},
 ovas:g=>{E(g,'#ff9c6e',10,11,6,7);E(g,'#ffd0a8',8,8,2,3);E(g,'#c9567a',12,13,1.6)},
 arma:(g,c)=>ITENS.arma[1](g),traje:g=>ITENS.traje[1](g),amuleto:g=>ITENS.amuleto[2](g),
 vida:g=>{P(g,'#e0263d',q=>{q.moveTo(10,18);q.bezierCurveTo(-4,8,3,-1,10,5);q.bezierCurveTo(17,-1,24,8,10,18)});E(g,'#ff9aa5',6,6,2)},
 raio:g=>P(g,'#6fc3ff',q=>{q.moveTo(12,1);q.lineTo(3,11);q.lineTo(9,11);q.lineTo(7,19);q.lineTo(17,8);q.lineTo(11,8)}),
 corda:g=>{L(g,'#c98f52',4,q=>q.ellipse(10,11,7,6,0,0,7));L(g,'#efc27e',1.4,q=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;q.moveTo(10+Math.cos(a)*5.5,11+Math.sin(a)*4.5);q.lineTo(10+Math.cos(a+.4)*8.5,11+Math.sin(a+.4)*7.5)}})},
 mochila:g=>{L(g,'#8f5c37',2,q=>q.arc(10,4,3.5,Math.PI,0));Q(g,'#8f5c37',3,4,14,15,4);Q(g,'#b97a48',3,4,14,7,3);Q(g,'#efc27e',8.5,9,3,4,1);Q(g,'#6b4128',5,14,10,3,1)},
 martelo:g=>{L(g,'#a87647',3,q=>{q.moveTo(4,18);q.lineTo(12,8)});g.save();g.translate(12,7);g.rotate(.75);Q(g,'#b3bbdc',-6,-4,12,7,1);Q(g,'#dfe5ff',-6,-4,12,2,1);g.restore()},
 pata:g=>{E(g,'#dfe5ff',10,13,5,4);for(const[x,y]of[[4,8],[8,4.5],[12.5,4.5],[16,8]])E(g,'#dfe5ff',x,y,2)},
 mapa:g=>{P(g,'#e8d3a6',q=>{q.moveTo(1,4);q.lineTo(7,2);q.lineTo(13,4);q.lineTo(19,2);q.lineTo(19,16);q.lineTo(13,18);q.lineTo(7,16);q.lineTo(1,18)});L(g,'#d9483b',1.8,q=>{q.moveTo(4,13);q.lineTo(8,8);q.lineTo(12,12);q.lineTo(15,6)})},
 poco:g=>{E(g,'#8e96c4',10,14,9,5);E(g,'#050817',10,13,6,3);L(g,'#a87647',2,q=>{q.moveTo(2,12);q.lineTo(2,3);q.lineTo(18,3);q.lineTo(18,12)});L(g,'#efc27e',1.3,q=>{q.moveTo(10,3);q.lineTo(10,12)})},
 navio:g=>{P(g,'#8f5c37',q=>{q.moveTo(1,11);q.lineTo(19,11);q.lineTo(15,18);q.lineTo(5,18)});L(g,'#a87647',2,q=>{q.moveTo(9,11);q.lineTo(9,1)});P(g,'#dfe5ff',q=>{q.moveTo(11,2);q.lineTo(18,9);q.lineTo(11,9)})},
 ampulheta:g=>{Q(g,'#c98f52',3,1,14,3,1);Q(g,'#c98f52',3,16,14,3,1);P(g,'#bcd7ff',q=>{q.moveTo(5,4);q.lineTo(15,4);q.lineTo(11,10);q.lineTo(15,16);q.lineTo(5,16);q.lineTo(9,10)});P(g,'#ffcf5c',q=>{q.moveTo(10,11);q.lineTo(13.5,16);q.lineTo(6.5,16)})},
 calendario:g=>{Q(g,'#dfe5ff',2,3,16,15,2);Q(g,'#e0263d',2,3,16,5,2);for(const y of[10,14])for(const x of[4.5,8.8,13])Q(g,'#39458f',x,y,2.4,2.4)},
 lista:g=>{Q(g,'#e8d3a6',3,1,14,18,2);for(const y of[4,9,14]){Q(g,'#39a35c',5,y,3,3);Q(g,'#6b4128',10,y+1,5,1.4)}},
 livro:g=>{Q(g,'#a8433a',2,2,16,16,2);Q(g,'#e8d3a6',5,3,12,12,1);Q(g,'#7c2d28',2,2,3,16,1);L(g,'#6b4128',1.2,q=>{for(const y of[6,9,12]){q.moveTo(8,y);q.lineTo(14,y)}})},
 onda:g=>{P(g,'#3f93e8',q=>{q.moveTo(1,18);q.bezierCurveTo(1,2,14,0,17,8);q.bezierCurveTo(12,5,9,9,12,13);q.lineTo(19,18)});L(g,'#dff1ff',1.6,q=>{q.moveTo(3,9);q.bezierCurveTo(6,2,13,2,16,6)})},
 lixo:g=>{for(let i=0;i<3;i++){g.save();g.translate(10,11);g.rotate(i*2.094);L(g,'#8fb2ff',2.6,q=>{q.moveTo(-4,-7);q.lineTo(3,-7)});P(g,'#8fb2ff',q=>{q.moveTo(2,-11);q.lineTo(7,-6.5);q.lineTo(2,-3)});g.restore()}},
 coroa:g=>{P(g,'#ffc53d',q=>{q.moveTo(2,15);q.lineTo(2,5);q.lineTo(6,9);q.lineTo(10,2);q.lineTo(14,9);q.lineTo(18,5);q.lineTo(18,15)});Q(g,'#e39a1f',2,15,16,3,1);E(g,'#e0263d',10,12,1.6)},
 equipe:g=>{for(const x of[4.5,15.5,10]){const m=x==10;E(g,m?'#dfe5ff':'#a9b2dd',x,m?6:8,m?3.4:2.7);Q(g,m?'#dfe5ff':'#a9b2dd',x-(m?4.5:3.5),m?10.5:12,m?9:7,m?8:6,2)}},
 aventura:g=>{for(const s of[1,-1]){g.save();g.translate(10,10);g.scale(s,1);L(g,'#dfe5ff',3,q=>{q.moveTo(-8,-8);q.lineTo(4,4)});L(g,'#ff9a62',2.6,q=>{q.moveTo(1,7);q.lineTo(7,1);q.moveTo(5,5);q.lineTo(8,8)});g.restore()}},
 premios:g=>{L(g,'#a9b2dd',2,q=>{q.ellipse(10,6,8,4,0,0,7)});P(g,'#dfe5ff',q=>{q.moveTo(4,1);q.lineTo(16,1);q.quadraticCurveTo(16,12,10,12);q.quadraticCurveTo(4,12,4,1)});Q(g,'#dfe5ff',8.8,11,2.4,5);Q(g,'#dfe5ff',5.5,16,9,3,1)},
 jornada:g=>{E(g,'#dfe5ff',10,10,9);E(g,'#0a1034',10,10,7);P(g,'#ff9a62',q=>{q.moveTo(15,5);q.lineTo(11.5,11.5);q.lineTo(8.5,8.5)});P(g,'#dfe5ff',q=>{q.moveTo(5,15);q.lineTo(11.5,11.5);q.lineTo(8.5,8.5)})},
 ajustes:g=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;E(g,'#dfe5ff',10+Math.cos(a)*7.5,10+Math.sin(a)*7.5,2.4)}E(g,'#dfe5ff',10,10,7);E(g,'#0a1034',10,10,2.8)},
 barra:g=>{Q(g,'#dfe5ff',2,10,4,8);Q(g,'#dfe5ff',8,3,4,15);Q(g,'#dfe5ff',14,7,4,11)}
};
const ico=(k,cor)=>{const n='i'+k+(cor||''),c=fazSprite(n,22,22,1,1,1,g=>ICO[k](g,cor));return`<img class="px ico" alt="" src="${url(n,c)}">`};

// ---------- cenário ----------
const ruido=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function ceu(z,w,h){const k=`ceu${z.n}${w}x${h}`;let c=guarda.get(k);if(c)return c;for(const q of guarda.keys())if(q.startsWith('ceu'))guarda.delete(q);
 c=telaDe(w,h);const g=c.getContext('2d'),I=g.createImageData(w,h),A=hex(z.a),B=hex(z.b),N=9;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=Math.min(1,y/(h*.8))*N,v=Math.min(N,Math.floor(t+BAYER[(y%4)*4+x%4]/16))/N,i=(y*w+x)*4;for(let j=0;j<3;j++)I.data[i+j]=A[j]+(B[j]-A[j])*v;I.data[i+3]=255}
 g.putImageData(I,0,0);guarda.set(k,c);return c}
// peças do cenário por zona, 4 variações cada
function peca(tipo,z,v){const k=`c${tipo}${z.n}${v}`,r=v/4;
 if(tipo=='serra')return fazSprite(k,160,110,0,110,1,g=>P(g,z.l,q=>{q.moveTo(-20,2);q.bezierCurveTo(10,-40-r*40,40,-60-r*30,62,-38);q.bezierCurveTo(90,-70+r*30,130,-30,180,2)}),false);
 if(tipo=='fundo')return fazSprite(k,170,150,30,148,1,g=>{const i=ZON.indexOf(z);
  if(i==0&&v<3){L(g,z.o,6,q=>{for(let n=0;n<5;n++){q.moveTo(n*17,4);q.bezierCurveTo(n*17-16,-34-n*3,n*17+2,-62+n*5,n*17+24,-66+n*6)}})}
  else if(i<=1){g.translate(48,-6);g.rotate(-.2+r*.5);P(g,z.m,q=>{q.moveTo(-50,-32);q.lineTo(60,-32);q.quadraticCurveTo(46,12,14,14);q.lineTo(-28,14);q.quadraticCurveTo(-44,2,-50,-32)});Q(g,z.m,-16,-54,34,24);L(g,z.m,4,q=>{q.moveTo(34,-30);q.lineTo(37,-94);q.moveTo(18,-74);q.lineTo(54,-71);q.moveTo(37,-92);q.lineTo(56,-34)});for(const x of[-26,-8,10])E(g,z.l,x,-17,4)}
  else if(i==2)for(let n=0;n<4;n++){L(g,z.m,7-n,q=>{const x=n*24;q.moveTo(x,4);q.bezierCurveTo(x-16,-40,x+18,-78,x-4+r*16,-124+n*18)});for(let y=20;y<100;y+=20)P(g,z.m,q=>q.ellipse(n*24+(y%40?9:-9),-y,9,3.4,y%40?-.5:.5,0,7))}
  else{P(g,z.m,q=>{q.moveTo(-28,4);q.lineTo(-6,-110+r*40);q.quadraticCurveTo(14,-128+r*40,24,-80);q.lineTo(70,4)});for(const[x,y]of[[6,-60],[20,-34],[-6,-26],[34,-14]])E(g,'#5fc9d8',x,y-r*10,1.8)}},false);
 // enfeite do chão
 return fazSprite(k,46,40,20,34,1,g=>{if(v==0){E(g,z.t,0,0,13,5);P(g,'#fff3e6',q=>{q.moveTo(-6,0);q.bezierCurveTo(-8,-14,10,-14,7,0)});L(g,z.t,1.2,q=>{q.moveTo(0,0);q.lineTo(-3,-8);q.moveTo(0,0);q.lineTo(4,-8)})}
  if(v==1){L(g,z.t,2.5,q=>{q.moveTo(0,2);q.lineTo(0,-20);q.moveTo(0,-8);q.lineTo(-8,-18);q.moveTo(0,-12);q.lineTo(8,-24)})}
  if(v==2){E(g,z.t,0,0,14,7);E(g,z.m,3,1,8,4)}
  if(v==3){P(g,'#e8b04a',q=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,R=i%2?4:9;q.lineTo(Math.cos(a)*R,-2+Math.sin(a)*R*.6)}})}},v!=1)}
const chaoAlt=h=>Math.round(Math.max(36,Math.min(112,h*.34)));
function cenario(g,w,h,z,rol,t){
 const gh=chaoAlt(h),ch=h-gh;g.drawImage(ceu(z,w,h),0,0);
 if(!z.esc){const x=Math.round(w*.56),y=ch-30;E(g,'#ffb27a22',x,y,34);E(g,'#ffb27a33',x,y,25);E(g,'#ffbd86',x,y,16)}
 g.fillStyle=z.esc?'#ffffff0a':'#5b5fa055';for(let i=0;i<9;i++){const x=Math.round((ruido(i+80)*w*1.5+t*(2+i%3)-rol*.04)%(w+90))-90,y=Math.round(6+ruido(i+30)*(ch*.45)),l=40+Math.floor(ruido(i+4)*50);g.fillRect(x,y,l,4);g.fillRect(x+8,y-3,l-22,3);g.fillRect(x+14,y+4,l-20,2)}
 for(let i=0;i<34;i++){const x=(ruido(i)*w*1.4-rol*.05*(1+i%3)+(z.esc?0:t*3*(1+i%2)))%w,y=8+ruido(i+50)*(ch-20)+(z.esc?-(t*4*(1+i%3))%(ch-20):0);g.fillStyle=z.esc?'#bdf0ee55':'#fff3c466';const s=i%5?1:2;g.fillRect(Math.round((x+w)%w),Math.round((y+ch)%ch),s,s)}
 const faixa=(v,passo,sem,fn)=>{const o=rol*v,a=Math.floor(o/passo)-1;for(let i=a;i<a+w/passo+3;i++)fn(Math.round(i*passo-o),Math.floor(ruido(i+sem)*4))};
 faixa(.1,96,3,(x,v)=>g.drawImage(peca('serra',z,v),x-20,ch-104));
 faixa(.3,190,7,(x,v)=>g.drawImage(peca('fundo',z,v),x,ch-144));
 g.fillStyle=z.t;g.fillRect(0,ch-2,w,2);g.fillStyle=z.c;g.fillRect(0,ch,w,gh);
 // chão em faixas com manchas
 g.fillStyle=z.t;faixa(1,23,11,(x,v)=>{g.fillRect(x,ch+20+v*8,8+v*3,1);g.fillRect(x+9,ch+8+v*11,4,1)});g.globalAlpha=.35;g.fillRect(0,h-14,w,14);g.globalAlpha=1;
 faixa(1,88,5,(x,v)=>g.drawImage(peca('chao',z,v),x,ch-20+(v*3)));
}
// pedras e corais na frente de tudo
function frenteCena(g,w,h,z,rol){const p=74,o=rol*1.35,a=Math.floor(o/p)-1;for(let i=a;i<a+w/p+3;i++){const v=Math.floor(ruido(i+21)*4),s=fazSprite('fr'+z.n+v,60,40,28,38,1,g=>{if(v<2){for(const[x,y,r]of[[-14,-5,11],[4,-9,15],[19,-4,9]]){E(g,z.m,x,y,r,r*.75);E(g,z.l,x-2,y-3,r*.55,r*.35)}}else L(g,z.l,3.5,q=>{for(const x of[-14,-4,6,15]){q.moveTo(x,2);q.quadraticCurveTo(x-3,-12,x+(x%4?4:-5),-16-(x*7%12+12)%12);q.moveTo(x-1,-8);q.lineTo(x+6,-14)}})});g.drawImage(s,Math.round(i*p-o),h-26)}}
const corda=()=>{const c=telaDe(24,6),g=c.getContext('2d');for(let x=0;x<24;x++){const y=x%12<6?1:0;g.fillStyle='#2a1a1c';g.fillRect(x,y,1,5);g.fillStyle=(x%6)<3?'#c98f52':'#8f5c37';g.fillRect(x,y+1,1,3);if(x%6==1){g.fillStyle='#efc27e';g.fillRect(x,y+1,1,1)}}return c.toDataURL()};
const fotoZona=z=>{const k='foto'+z.n,u=urls.get(k);if(u)return u;const c=telaDe(36,36),g=c.getContext('2d');const t=telaDe(150,110);cenario(t.getContext('2d'),150,110,z,ZON.indexOf(z)*90+40,0);for(const q of guarda.keys())if(q.startsWith('ceu'))guarda.delete(q);g.drawImage(t,50,18,66,66,0,0,36,36);return url(k,c)};
const urlM=(t,ch)=>{imgM(t,ch);return urls.get('q'+t+(ch?1:0))};
