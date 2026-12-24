'use strict';
/* ==========================================================
   motor.js: regras do jogo, sem nada de tela.
   Personagens, itens, preços e chances ficam todos aqui.
   ========================================================== */
const RAR=[{n:'Raso',c:'#b9d8d2',p:62},{n:'Meia-água',c:'#5fc9d8',p:27},{n:'Fundo',c:'#f4a98a',p:9},{n:'Abissal',c:'#ecf24d',p:2}];
// Posição 0 é a frente da corda. no(i,c) devolve [[posição,'dano'|'vida'|'conchas',multiplicador]]
const viz=(i,c)=>[i-1,i+1].filter(j=>c[j]);
const todos=c=>c.map((h,j)=>h?j:-1).filter(j=>j>=0);
const HER=[
{id:'teo',n:'Téo',of:'vai na frente porque alguém tem que ir',r:3,d:9,v:95,arte:1,tx:'Na frente da corda, todos causam +50% de dano',no:(i,c)=>i==0?todos(c).map(j=>[j,'dano',1.5]):[]},
{id:'maite',n:'Maitê',of:'sempre encontra um jeito de seguir em frente',r:1,d:7,v:58,arte:1,tx:'No meio da corda, dá +30% de vida para todos',no:(i,c)=>i==2?todos(c).map(j=>[j,'vida',1.3]):[]},
{id:'naira',n:'Naira',of:'duas lâminas e pouca conversa',r:2,d:8,v:60,arte:1,tx:'Logo atrás de alguém, causa +60% de dano',no:(i,c)=>c[i-1]?[[i,'dano',1.6]]:[]},
{id:'caio',n:'Caio',of:'desceu para achar o irmão',r:0,d:6,v:44,arte:1,tx:'Quem está na frente dele causa +30% de dano',no:(i,c)=>c[i-1]?[[i-1,'dano',1.3]]:[]},
{id:'dita',n:'Dita',of:'faroleira sem farol',r:0,d:4,v:34,cor:'#d9483b',cab:'lenco',pele:'#8a5638',mao:'lampiao',tx:'Quem está ao lado dela causa +25% de dano',no:(i,c)=>viz(i,c).map(j=>[j,'dano',1.25])},
{id:'caco',n:'Caco',of:'pescador sem peixe',r:0,d:6,v:42,cor:'#2f7f9e',cab:'palha',pele:'#c98d62',mao:'arpao',tx:'Numa ponta da corda, causa +60% de dano',no:(i,c)=>i==0||i==4?[[i,'dano',1.6]]:[]},
{id:'nono',n:'Nonô',of:'remendeira de rede',r:0,d:4,v:46,cor:'#7b4f9d',cab:'coque',pele:'#e0ab84',mao:'rede',tx:'Quem está na frente dela ganha +50% de vida',no:(i,c)=>c[i-1]?[[i-1,'vida',1.5]]:[]},
{id:'bento',n:'Bento Sal',of:'dono de salina',r:0,d:5,v:40,cor:'#e9eee6',cab:'gorro',pele:'#5f3b28',mao:'pa',tx:'No meio da corda, rende +35% de conchas',no:(i,c)=>i==2?[[i,'conchas',1.35]]:[]},
{id:'irma',n:'Irmã Lastro',of:'escafandrista',r:1,d:6,v:90,cor:'#c98a2e',cab:'escafandro',pele:'#c98d62',mao:'nada',tx:'Na frente da corda, dobra a própria vida',no:(i,c)=>i==0?[[0,'vida',2]]:[]},
{id:'zuza',n:'Zuza',of:'arpoador de baleia nenhuma',r:1,d:10,v:44,cor:'#23484d',cab:'palha',pele:'#4d2f20',mao:'arpao',tx:'Causa +25% de dano por pessoa à frente dele',no:(i,c)=>{const k=todos(c).filter(j=>j<i).length;return k?[[i,'dano',1+.25*k]]:[]}},
{id:'vaz',n:'Seu Vazante',of:'previa a maré, errou uma vez',r:1,d:7,v:60,cor:'#4f8f6a',cab:'barba',pele:'#e0ab84',mao:'cajado',tx:'Quem está ao lado ganha +60% de vida',no:(i,c)=>viz(i,c).map(j=>[j,'vida',1.6])},
{id:'quit',n:'Quitéria',of:'cartógrafa do fundo',r:1,d:8,v:46,cor:'#e07a9a',cab:'coque',pele:'#8a5638',mao:'mapa',tx:'Quem está na frente dela causa +80% de dano',no:(i,c)=>c[i-1]?[[i-1,'dano',1.8]]:[]},
{id:'olavo',n:'Olavo Âncora',of:'segurou um navio sozinho',r:2,d:12,v:130,cor:'#5b6770',cab:'barba',pele:'#c98d62',mao:'ancora',tx:'Na frente, dá +60% de vida para a corda toda',no:(i,c)=>i==0?todos(c).map(j=>[j,'vida',1.6]):[]},
{id:'miuda',n:'Miúda',of:'ouve o mar nas conchas',r:2,d:14,v:60,cor:'#ecf24d',cab:'capuz',pele:'#5f3b28',mao:'concha',tx:'Quem está ao lado causa o dobro de dano',no:(i,c)=>viz(i,c).map(j=>[j,'dano',2])},
{id:'tome',n:'Tomé Sem-Sombra',of:'ninguém lembra de ter chamado',r:2,d:18,v:80,cor:'#1d1830',cab:'capuz',pele:'#9fb3b0',mao:'arpao',tx:'Sem ninguém ao lado, causa 4 vezes o dano',no:(i,c)=>viz(i,c).length?[]:[[i,'dano',4]]},
{id:'onda',n:'A Última Onda',of:'ficou para trás quando o mar foi',r:3,d:26,v:140,cor:'#3fc1d6',cab:'onda',pele:'#bdf0ee',mao:'nada',tx:'Com a corda cheia, todos causam +120% de dano',no:(i,c)=>todos(c).length==5?todos(c).map(j=>[j,'dano',2.2]):[]}];
const HID=Object.fromEntries(HER.map(h=>[h.id,h]));
const ZON=[{ate:20,n:'Praia Sem Fim',img:'praia',a:'#1b2763',b:'#9a6a94',l:'#333f82',m:'#262d66',o:'#9294c0',c:'#92707f',t:'#6c5068'},
{ate:45,n:'Cemitério de Barcos',img:'barcos',a:'#1a1f52',b:'#94527c',l:'#43357a',m:'#2b2358',c:'#80596f',t:'#5b3e5c'},
{ate:75,n:'Sargaço Morto',img:'sargaco',a:'#0f2c50',b:'#2a7a7c',l:'#1b5562',m:'#0f3a49',c:'#47716a',t:'#2f5553',esc:1},
{ate:1e9,n:'A Fossa',img:'fossa',a:'#14264f',b:'#0a1230',l:'#16264f',m:'#0d1838',c:'#2c3f63',t:'#1a2947',esc:1}];
const zona=d=>ZON.find(z=>d<=z.ate);
const BIX=['Caranguejo Gigante','Peixe-espinho','Polvo Gritador','Siri Azul','Polvo do Limo'];
const CHE=['Capitão Craca','O Dentuço Cego','Polvo de Oito Cofres','A Boca do Limo','Mãe dos Siris'];
// Habilidades disparam sozinhas. x = força (golpe: vezes o dano; cura/escudo: parte da vida; furia: dano da equipe; atordoa: segundos)
const HAB={teo:['Arpão de Ponta','golpe',9,14],naira:['Lâminas Gêmeas','golpe',7,11],caio:['Corte Raso','golpe',5,9],dita:['Acende!','furia',1.5,14],caco:['Arpoada','golpe',5,9],nono:['Remendo','cura',.25,12],bento:['Sal na ferida','golpe',4,8],irma:['Peito de bronze','escudo',.4,14],zuza:['Três de uma vez','golpe',8,12],vaz:['Fôlego velho','cura',.35,13],quit:['Atalho','furia',1.8,15],maite:['Maré Interior','cura',.15,9],olavo:['Âncora!','atordoa',3,14],miuda:['Canto da concha','atordoa',2.5,11],tome:['Ninguém viu','golpe',12,14],onda:['A volta do mar','golpe',15,16]};
const HTX={furia:x=>`equipe causa +${Math.round((x-1)*100)}% de dano por 4 s`,golpe:x=>`golpe de ${x} vezes o dano`,cura:x=>`cura ${x*100}% da vida de todos`,escudo:x=>`escudo de ${x*100}% da própria vida para a corda`,atordoa:x=>`atordoa a criatura por ${String(x).replace('.',',')} s`};
const SLO={arma:{n:'Arma',tx:'dano',nm:['Espada Enferrujada','Lança de Convés','Martelo de Quilha','Lança de Cristal']},traje:{n:'Traje',tx:'vida',nm:['Camisa Remendada','Botas de Vazante','Capacete de Couro','Manto Rubro']},amuleto:{n:'Amuleto',tx:'força da habilidade',nm:['Corda Velha','Anel de Sal','Colar de Gota','Lasca Abissal']}};
const DESC={arma:['Uma espada velha, mas ainda útil na luta.','Ponta boa, cabo firme, dono desconhecido.','Já pregou navio. Agora prega siri.','Fria na mão, quente no alvo.'],traje:['Cada remendo foi de alguém que voltou.','Feitas para andar onde a água já foi.','Aperta um pouco, protege bastante.','Ninguém sabe de quem era. Todo mundo recua.'],amuleto:['Um pedaço da primeira corda da equipe.','O sal dentro da pedra nunca acaba.','A última gota que o mar deixou cair.','Vibra quando algo grande está por perto.']};
const MOCHILA=120,SUCATA=[1,3,10,40];
const valor=it=>Math.round([10,20,35,60][it.r]*(1+it.l/40)*(1+.15*it.p));
const crit=it=>[0,0,4,8][it.r];
const custoI=it=>Math.ceil((it.r+1)*2*Math.pow(1.5,it.p));
const NAU=[{n:'Baleeira Desdita',s:'arma',k:1},{n:'Cargueiro Boa Hora',s:'traje',k:3},{n:'Barca dos Músicos',s:'amuleto',k:2}];
const hoje=()=>{const d=new Date;return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
const dPoco=n=>8+n*4,dNau=n=>6+n*8;
const usando=(S,id)=>Object.values(S.eq).some(e=>Object.values(e).includes(id));
function cria(S,l,s,b=0){const x=Math.random()*100-b,r=x<1.5?3:x<9?2:x<35?1:0,ks=Object.keys(SLO);const it={i:++S.nit,s:s||ks[Math.floor(Math.random()*3)],r,l,p:0};S.est.itens++;
 if((r<S.auto[it.s])||S.itens.length>=MOCHILA){S.ferro+=SUCATA[r];return{...it,suc:1}}S.itens.push(it);return it}
function desmancha(S,ate){let g=0;S.itens=S.itens.filter(it=>{if(it.r>ate||it.p||usando(S,it.i))return true;g+=SUCATA[it.r];return false});S.ferro+=g;return g}
function equipaMelhor(S){S.eq={};for(const s in SLO){const l=S.itens.filter(i=>i.s==s).sort((a,b)=>valor(b)+crit(b)-valor(a)-crit(a));const o=S.corda.map((h,i)=>({h,i})).filter(o=>o.h);if(s=='arma'){const c=calc({...S,eq:{}});o.sort((a,b)=>c.s[b.i].d-c.s[a.i].d)}o.forEach((q,k)=>{if(l[k])(S.eq[q.h]??={})[s]=l[k].i})}}
const FUSAO=[3,12,40];
const soltos=(S,r)=>S.itens.filter(it=>it.r==r&&!it.p&&!usando(S,it.i)).sort((a,b)=>valor(a)-valor(b));
function funde(S,r){const q=soltos(S,r).slice(0,4);if(q.length<4||S.ferro<FUSAO[r])return null;S.ferro-=FUSAO[r];S.itens=S.itens.filter(x=>!q.includes(x));const it={i:++S.nit,s:q[Math.floor(Math.random()*4)].s,r:r+1,l:Math.max(...q.map(x=>x.l)),p:0};S.itens.push(it);return it}
const FIL=[{n:'Farol',s:'dano',tx:'de dano da corda',b:.12},{n:'Espinhinho',s:'conchas',tx:'de conchas',b:.2},{n:'Polvinho',s:'vida',tx:'de vida da corda',b:.15},{n:'Siri-mirim',s:'am',tx:'de força das habilidades',b:.15},{n:'Limo',s:'cr',tx:'de chance de crítico',b:.03}];
const bonF=(S,k)=>FIL[k].b*(1+(S.fil[k]-1)*.4);
function choca(S){if(S.ovas<1)return null;S.ovas--;const k=Math.floor(Math.random()*5),nova=!S.fil[k];S.fil[k]++;if(S.segue<0)S.segue=k;return{k,nova}}
const fDia=S=>10+Math.floor(S.rec/2);
const MIS=[{k:'abre',m:1,tx:'Abrir 1 garrafa',g:'ferro',q:fDia},{k:'mata',m:200,tx:'Vencer 200 criaturas',g:'ferro',q:fDia},{k:'chefe',m:3,tx:'Vencer 3 guardiões',g:'garrafas',q:()=>1},{k:'nau',m:1,tx:'Limpar um naufrágio',g:'ovas',q:()=>1},{k:'forja',m:2,tx:'Melhorar ou fundir 2 itens',g:'ferro',q:fDia}];
const diaNovo=()=>({d:hoje(),abre:0,mata:0,chefe:0,nau:0,forja:0,pego:[]});
const vira=S=>{if(S.dia.d!=hoje())S.dia=diaNovo()};
const GEAR={arpao:{n:'Arpões',tx:'de dano',p:.2,ba:4},traje:{n:'Trajes',tx:'de vida',p:.2,ba:4},lampiao:{n:'Lampiões',tx:'de conchas',p:.15,ba:5}};
const MEM={forca:{n:'O braço lembra',tx:n=>`+${n*50}% de dano`,m:99},folego:{n:'O pulmão lembra',tx:n=>`+${n*50}% de vida`,m:99},bolso:{n:'O bolso lembra',tx:n=>`+${n*40}% de conchas`,m:99},sono:{n:'Corda comprida',tx:n=>`Rende até ${8+n*2}h fora do jogo`,m:8},atalho:{n:'Trilha marcada',tx:n=>`Recomeça na braça ${1+n*5}`,m:8}};
const DIA=[[1,'O dia em que foi embora','O mar saiu numa terça, de madrugada, sem barulho. De manhã os barcos estavam deitados na areia e ninguém achou a linha da água. Descemos cinco semanas depois, quando ficou claro que ele não ia voltar sozinho.'],
[5,'Regra da corda','Ninguém solta. Se um cai, os outros seguram. Se um corre, os outros correm. Dita fez a gente repetir isso até ficar chato.'],
[10,'A primeira craca','O Capitão Craca ainda usava quepe. Perguntou se a gente vinha cobrar a dívida. Caco disse que não, e ele atacou mesmo assim.'],
[20,'Barcos virados para baixo','Todos os cascos daqui apontam para o mesmo lado: para o fundo. Não afundaram. Foram seguindo alguma coisa.'],
[30,'Barulho no copo','Enchi o copo com a última água do cantil. Ela ficou inclinada, puxando para baixo da trilha. Bebi assim mesmo.'],
[45,'O sargaço','A floresta morreu em pé. Entre as folhas tem roupa pendurada para secar, ainda molhada.'],
[60,'Pegadas','Achamos cinco pares de pegadas amarrados por uma marca de corda. São do nosso tamanho.'],
[75,'A Fossa','Aqui o chão respira. Sobe um vento salgado de seis em seis horas, no horário certinho da maré.'],
[100,'O ralo','Não é um ralo. É uma porta, e está encostada. Alguém do outro lado pediu silêncio, que o mar pegou no sono.']];
const novo=()=>({v:1,conchas:0,ferro:0,garrafas:1,sal:0,braca:1,max:1,rec:1,kills:0,preso:0,arte:1,her:{teo:1,naira:1,maite:1,caio:1},corda:['teo','naira','maite','caio',null],niv:[1,1,1,1,1],gear:{arpao:0,traje:0,lampiao:0},mem:{forca:0,folego:0,bolso:0,sono:0,atalho:0},mares:0,pity:0,abertas:0,lidas:0,itens:[],nit:0,eq:{},auto:{arma:0,traje:0,amuleto:0},log:{n:0,dia:0},exp:[],est:{mata:0,chefe:0,itens:0,seg:0},cfg:{som:0,vol:40,num:1,tremor:1},ovas:0,fil:[1,0,0,0,0],segue:0,dia:diaNovo(),fica:0,poco:0,nau:[{n:0,dia:0},{n:0,dia:0},{n:0,dia:0}],t:Date.now()});
const vidaB=d=>44*Math.pow(1.19,d-1)*(d%10?1:7);
const atkB=d=>4.2*Math.pow(1.165,d-1)*(d%10?1:1.9);
const premio=d=>3*Math.pow(1.13,d-1)*(d%10?1:9);
const pot=n=>n*Math.pow(2,Math.floor(n/25));
const custoN=(i,n)=>Math.ceil([5,7,12,20,35][i]*Math.pow(1.085,n-1));
const custoG=(k,n)=>Math.ceil(GEAR[k].ba*Math.pow(1.32,n));
const custoM=n=>1+n;
const salDe=d=>d<30?0:Math.floor(Math.pow(d/15,1.7));
function calc(S){
 const c=S.corda,m=c.map(()=>({dano:1,vida:1})),on=[];let conchas=1;
 c.forEach((h,i)=>{if(!h)return;const e=HID[h].no(i,c);on[i]=e.length>0;for(const[j,s,x]of e)s=='conchas'?conchas*=x:m[j][s]*=x});
 const F={dano:0,vida:0,conchas:0,am:0,cr:0};if(S.segue>=0)F[FIL[S.segue].s]=bonF(S,S.segue);
 const gd=(1+F.dano)*(1+S.gear.arpao*GEAR.arpao.p)*(1+S.mem.forca*.5),gv=(1+F.vida)*(1+S.gear.traje*GEAR.traje.p)*(1+S.mem.folego*.5);
 const s=c.map((h,i)=>{if(!h)return null;const q={arma:0,traje:0,amuleto:0};let cr=5;for(const k in S.eq[h]||{}){const it=S.itens.find(x=>x.i==S.eq[h][k]);if(it){q[k]=valor(it)/100;cr+=crit(it)}}const H=HID[h],e=1+(S.her[h]-1)*.3,p=pot(S.niv[i]);return{d:H.d*p*e*m[i].dano*gd*(1+q.arma),v:H.v*p*e*m[i].vida*gv*(1+q.traje),am:(1+q.amuleto)*(1+F.am),cr:Math.min(.75,cr/100+F.cr)}});
 return{s,on,dps:s.reduce((a,x)=>a+(x?x.d:0),0),vida:s.reduce((a,x)=>a+(x?x.v:0),0),conchas:conchas*(1+F.conchas)*(1+S.gear.lampiao*GEAR.lampiao.p)*(1+S.mem.bolso*.4)};
}
function bicho(S,M){let d=S.braca,ch=d%10==0,t=30,k=ch?(d/10-1)%5:Math.floor(Math.random()*5);
 if(M?.k=='poco'){d=dPoco(M.n);ch=true;t=45;k=(M.n-1)%5}if(M?.k=='nau'){d=dNau(S.nau[M.i].n);ch=M.w==4;if(ch)k=NAU[M.i].k}
 const q=d%10?1:7,v=vidaB(d)/q*(ch?7:1);return{d,ch,k,n:ch?CHE[k]:BIX[k],v,max:v,t,a:atkB(d)/(d%10?1:1.9)*(ch?1.9:1)}}
// Mantém até duas criaturas à vista atrás da atual
function entra(S,R){const e=bicho(S);if(!e.ch&&R.prox.length){e.k=R.prox.shift();e.n=BIX[e.k]}
 const q=e.ch||S.braca%10==0?0:Math.min(2,7-S.kills%8);while(R.prox.length<q)R.prox.push(Math.floor(Math.random()*5));R.prox.length=q;return e}
function rodada(S,M=null){if(M?.k=='nau')M.w=0;const C=calc(S);const R={C,prox:[],hp:C.s.map(x=>x?x.v:0),cd:[.2,.4,.6,.8,1],hab:C.s.map((x,i)=>4+i),fur:0,fx:1,esc:0,ator:0,ecd:1.2,anda:1,modo:M,fim:null,en:null,ev:[]};R.en=M?bicho(S,M):entra(S,R);return R}
function recalc(S,R){const o=R.C;R.C=calc(S);R.hp=R.C.s.map((x,i)=>x?(o.s[i]?Math.min(1,R.hp[i]/o.s[i].v)*x.v:x.v):0)}
function perde(S,R){R.ev.push({k:'perdeu',ch:R.en.ch});if(R.modo){R.fim={ok:0};return}S.fica=0;if(S.braca>1)S.braca--;S.kills=0;S.preso=60;cura(R);R.prox=[];R.en=entra(S,R);R.anda=1.6}
const cura=R=>{R.hp=R.C.s.map(x=>x?x.v:0)};
function venceu(S,R){
 const e=R.en,M=R.modo;vira(S);S.dia[e.ch?'chefe':'mata']++;S.est[e.ch?'chefe':'mata']++;R.ecd=1.2;R.anda=.8;
 if(M?.k=='poco'){const g=premio(e.d)*3*R.C.conchas,fe=4+M.n*2,ga=M.n%5==0?1:0;S.poco=M.n;S.conchas+=g;S.ferro+=fe;S.garrafas+=ga;if(M.n%3==0){S.ovas++;R.ev.push({k:'aviso',s:'Achamos uma ova!'})}R.ev.push({k:'morreu',g,ch:1},{k:'aviso',s:`Andar ${M.n} vencido`});if(ga)R.ev.push({k:'garrafa'});M.n++;cura(R);R.en=bicho(S,M);R.anda=1.4;return}
 if(M?.k=='nau'){if(M.w<4){M.w++;R.en=bicho(S,M);return}const q=S.nau[M.i],l=dNau(q.n),it=[1,2,3].map(()=>cria(S,l,NAU[M.i].s,Math.min(12,3+q.n))),fe=8+q.n*5;S.ferro+=fe;q.n++;q.dia=hoje();S.dia.nau++;R.fim={ok:1,it,fe};return}
 const g=premio(e.d)*R.C.conchas;S.conchas+=g;R.ev.push({k:'morreu',g,ch:e.ch});
 if(e.ch)S.ferro+=4+Math.floor(e.d/5);else if(Math.random()<.14)S.ferro+=1+Math.floor(e.d/15);
 if(e.ch||Math.random()<.035){const it=cria(S,e.d,null,e.ch?4:0);R.ev.push({k:'item',it})}
 if(!e.ch&&Math.random()<.004){S.garrafas++;R.ev.push({k:'garrafa'})}
 S.kills++;
 if(!S.preso&&!S.fica&&S.kills>=(e.ch?1:8)){S.kills=0;S.braca++;
  if(S.braca>S.max){S.max=S.braca;if(S.max>S.rec){S.rec=S.max;if(e.ch||S.max==3||S.max==6){S.garrafas+=e.ch?2:1;R.ev.push({k:'garrafa'})}}else if(e.ch)S.garrafas++}
  cura(R);R.ev.push({k:'desceu'});R.prox=[]}
 else R.hp=R.hp.map((h,i)=>R.C.s[i]&&h>0?Math.min(R.C.s[i].v,h+R.C.s[i].v*.2):h);
 if((S.preso||S.fica)&&S.kills>=8){S.kills=0;cura(R)}
 const veio=R.prox.length;R.en=entra(S,R);if(veio)R.anda=.45;
}
function tick(S,R,dt){
 if(S.preso){S.preso=Math.max(0,S.preso-dt);if(!S.preso)S.kills=0}
 if(R.anda>0){R.anda-=dt;return}
 if(R.C.dps<=0)return;
 for(let i=0;i<5;i++){if(!R.C.s[i]||R.hp[i]<=0)continue;R.cd[i]-=dt;if(R.cd[i]<=0){R.cd[i]+=1;const cr=Math.random()<R.C.s[i].cr,d=R.C.s[i].d*(cr?2.5:1)*(R.fur>0?R.fx:1);R.en.v-=d;R.ev.push({k:'golpe',i,d,cr});if(R.en.v<=0)return venceu(S,R)}}
 R.fur=Math.max(0,R.fur-dt);
 for(let i=0;i<5;i++){const c=R.C.s[i];if(!c||R.hp[i]<=0)continue;if((R.hab[i]-=dt)>0)continue;const[n,k,x,cd]=HAB[S.corda[i]];
  if(k=='cura'&&R.hp.every((q,j)=>!R.C.s[j]||q<=0||q>R.C.s[j].v*.8))continue;R.hab[i]=cd;R.ev.push({k:'hab',i,n,t:k});
  if(k=='golpe'){const d=c.d*x*c.am*(R.fur>0?R.fx:1);R.en.v-=d;R.ev.push({k:'golpe',i,d,cr:1});if(R.en.v<=0)return venceu(S,R)}
  if(k=='furia'){R.fx=1+(x-1)*c.am;R.fur=4}if(k=='cura')R.hp=R.hp.map((q,j)=>R.C.s[j]&&q>0?Math.min(R.C.s[j].v,q+R.C.s[j].v*x*c.am):q);
  if(k=='escudo')R.esc=c.v*x*c.am;if(k=='atordoa')R.ator=Math.min(6,x*(1+(c.am-1)*.3))}
 if(R.en.ch&&(R.en.t-=dt)<=0)return perde(S,R);
 if(R.ator>0){R.ator-=dt;return}
 R.ecd-=dt;if(R.ecd<=0){R.ecd+=1.4;const i=R.hp.findIndex(h=>h>0),d=Math.max(0,R.en.a-R.esc);R.esc=Math.max(0,R.esc-R.en.a);R.hp[i]-=d;R.ev.push({k:'apanhou',i,d});if(!R.hp.some(h=>h>0))perde(S,R)}
}
function fora(S,seg){ // rende na última braça comum, sem descer
 const lim=(8+S.mem.sono*2)*3600,t=Math.min(seg,lim),C=calc(S);if(C.dps<=0||t<=0)return{t:0,conchas:0,ferro:0,mortes:0};
 const d=S.braca%10?S.braca:S.braca-1,n=Math.floor(t/(Math.ceil(vidaB(d)/C.dps)+.8)*.6);
 const r={t,lim,mortes:n,conchas:n*premio(d)*C.conchas,ferro:Math.floor(n*.14*(1+Math.floor(d/15))*.5)};S.conchas+=r.conchas;S.ferro+=r.ferro;return r;
}
function abre(S){
 if(S.garrafas<1)return null;S.garrafas--;S.abertas++;vira(S);S.dia.abre++;S.pity++;
 let x=Math.random()*100,r=0;while(r<3&&x>=RAR[r].p){x-=RAR[r].p;r++}
 if(S.pity>=10&&r<2)r=2;if(r>=2)S.pity=0;
 let op=HER.filter(h=>h.r==r);if(S.abertas<=3)op=HER.filter(h=>h.r==r&&!S.her[h.id]).concat(op.every(h=>S.her[h.id])?op:[]);
 const h=op[Math.floor(Math.random()*op.length)],nova=!S.her[h.id];S.her[h.id]=(S.her[h.id]||0)+1;
 if(nova){const v=S.corda.indexOf(null);if(v>=0)S.corda[v]=h.id}
 return{h,nova};
}
function mare(S){const g=salDe(S.max);if(!g)return 0;S.sal+=g;S.mares++;S.conchas=0;S.niv=[1,1,1,1,1];S.fica=0;S.braca=S.max=1+S.mem.atalho*5;S.kills=0;S.preso=0;return g}
function conserta(o){ // aceita só save válido
 const b=novo();if(!o||typeof o!='object'||o.v!==1)return null;const n=(x,d=0,mx=1e300)=>Number.isFinite(x)&&x>=0?Math.min(x,mx):d;
 for(const k of['conchas','ferro','garrafas','sal','kills','preso','mares','pity','abertas','lidas','t'])b[k]=n(o[k],b[k]);
 for(const k of['ferro','garrafas','sal','kills','mares','pity','abertas','lidas'])b[k]=Math.floor(b[k]);
 for(const k of['braca','max','rec'])b[k]=Math.max(1,Math.floor(n(o[k],1,3000)));b.max=Math.max(b.max,b.braca);b.rec=Math.max(b.rec,b.max);
 b.her={};for(const h of HER){const q=Math.floor(n(o.her?.[h.id],0,1e6));if(q)b.her[h.id]=q}for(const h of HER)if(h.arte&&!b.her[h.id])b.her[h.id]=1;
 if(!o.arte)o={...o,corda:['teo','naira','maite','caio',null],exp:[]};// saves antigos recebem a equipe nova
 const u=new Set;b.corda=[0,1,2,3,4].map(i=>{const h=o.corda?.[i];return typeof h=='string'&&Object.hasOwn(b.her,h)&&!u.has(h)?(u.add(h),h):null});if(!u.size)b.corda[0]=Object.keys(b.her)[0];
 b.niv=b.niv.map((x,i)=>Math.max(1,Math.floor(n(o.niv?.[i],1,9000))));
 b.ovas=Math.floor(n(o.ovas));b.fil=b.fil.map((_,i)=>Math.floor(n(o.fil?.[i],0,1e5)));if(!b.fil[0])b.fil[0]=1;b.segue=Number.isInteger(o.segue)&&b.fil[o.segue]>0?o.segue:-1;
 if(o.dia?.d===hoje()){for(const m of MIS)b.dia[m.k]=n(o.dia[m.k]);b.dia.pego=MIS.map(m=>m.k).filter(k=>Array.isArray(o.dia.pego)&&o.dia.pego.includes(k))}
 for(const k in b.auto)b.auto[k]=Math.floor(n(typeof o.auto=='number'?o.auto:o.auto?.[k],0,3));
 for(const k in b.est)b.est[k]=n(o.est?.[k]);for(const k in b.cfg)b.cfg[k]=n(o.cfg?.[k],b.cfg[k],100);b.log={n:Math.floor(n(o.log?.n,0,29)),dia:n(o.log?.dia)};
 if(Array.isArray(o.exp))for(const e of o.exp.slice(0,2))if(e&&typeof e.h=='string'&&Object.hasOwn(b.her,e.h)&&!u.has(e.h)&&!b.exp.some(x=>x.h==e.h)&&EXP.some(x=>x.k==e.k)&&n(e.dur)&&n(e.ini))b.exp.push({h:e.h,k:e.k,ini:e.ini,dur:Math.min(8,e.dur),q:Math.floor(n(e.q))});
 b.poco=Math.floor(n(o.poco,0,2000));b.fica=Math.floor(n(o.fica,0,b.max));if(b.fica)b.braca=b.fica;
 b.nau=b.nau.map((q,i)=>({n:Math.floor(n(o.nau?.[i]?.n,0,400)),dia:n(o.nau?.[i]?.dia)}));
 const ids=new Set;if(Array.isArray(o.itens))for(const q of o.itens.slice(0,MOCHILA+10)){if(!q||typeof q.s!='string'||!Object.hasOwn(SLO,q.s))continue;const i=Math.floor(n(q.i));if(!i||ids.has(i))continue;ids.add(i);b.itens.push({i,s:q.s,r:Math.floor(n(q.r,0,3)),l:Math.floor(n(q.l,1,3000)),p:Math.floor(n(q.p,0,10))})}b.nit=Math.max(0,...ids);
 const us=new Set;for(const h of HER)for(const k in SLO){const i=o.eq?.[h.id]?.[k],it=b.itens.find(x=>x.i===i&&x.s==k);if(it&&!us.has(i)){us.add(i);(b.eq[h.id]??={})[k]=i}}
 for(const k in b.gear)b.gear[k]=Math.floor(n(o.gear?.[k],0,2000));for(const k in b.mem)b.mem[k]=Math.floor(n(o.mem?.[k],0,MEM[k].m));
 return b;
}

// ---------- login de 30 dias: não precisa ser seguido ----------
const LOG=Array.from({length:30},(_,i)=>({7:{garrafas:3},10:{item:2},14:{garrafas:3,ovas:2},20:{item:2,garrafas:2},21:{garrafas:4},28:{garrafas:5,ovas:2},30:{item:3,garrafas:5}})[i+1]||[{ferro:20+i},{horas:1+Math.floor(i/10)},{garrafas:1},{ferro:30+i},{horas:2+Math.floor(i/10)},{ovas:1}][i%6]);
function porHora(S){const C=calc(S);if(C.dps<=0)return 0;const d=S.braca%10?S.braca:S.braca-1;return 3600/(Math.ceil(vidaB(d)/C.dps)+.8)*.6*premio(d)*C.conchas}
function pegaLogin(S){if(S.log.dia==hoje())return null;const p=LOG[S.log.n],g={};for(const k in p){if(k=='item'){const it={i:++S.nit,s:Object.keys(SLO)[Math.floor(Math.random()*3)],r:p.item,l:S.rec,p:0};S.itens.push(it);g.item=it}else if(k=='horas'){g.conchas=Math.max(50,porHora(S)*p.horas);S.conchas+=g.conchas}else{S[k]+=p[k];g[k]=p[k]}}
 S.log.dia=hoje();S.log.n=(S.log.n+1)%30;return g}
// ---------- expedições: quem está no acampamento trabalha sozinho ----------
const EXP=[{k:'conchas',n:'Catar conchas',tx:'Conchas da braça em que você está',hs:[2,4,8]},{k:'ferro',n:'Desmontar carcaça',tx:'Ferro velho para a oficina',hs:[2,4,8]},{k:'garrafas',n:'Seguir bilhetes',tx:'Uma garrafa a cada 4 horas',hs:[4,8]},{k:'ovas',n:'Vigiar o ninho',tx:'Uma ova em 8 horas',hs:[8]}];
const VAGAS=2;
const livres=S=>HER.filter(h=>S.her[h.id]&&!S.corda.includes(h.id)&&!S.exp.some(e=>e.h==h.id));
function rendeExp(S,k,hs,r){return Math.max(1,Math.floor(k=='conchas'?porHora(S)*hs*.4*(1+.25*r):k=='ferro'?(3+S.rec/12)*hs*(1+.25*r):k=='garrafas'?hs/4:hs/8))}
function manda(S,h,k,hs){const x=EXP.find(e=>e.k==k);if(S.exp.length>=VAGAS||!x||!x.hs.includes(hs)||!livres(S).some(q=>q.id==h))return false;S.exp.push({h,k,ini:Date.now(),dur:hs,q:rendeExp(S,k,hs,HID[h].r)});return true}
const falta=e=>Math.max(0,e.ini+e.dur*36e5-Date.now())/1000;
function recebe(S,i){const e=S.exp[i];if(!e||falta(e)>0)return null;S.exp.splice(i,1);S[e.k]+=e.q;return e}
// ---------- poder e montagem automática ----------
const poder=x=>x?Math.round(x.d*4+x.v*.5):0;
function montaMelhor(S){const ids=HER.filter(h=>S.her[h.id]&&!S.exp.some(e=>e.h==h.id)).map(h=>h.id),nota=c=>{const C=calc({...S,corda:c,eq:{}});return C.dps*Math.pow(C.vida,.35)};let b=S.corda,bs=nota(b);
 for(let v=0;v<12;v++){let c=[...ids].sort(()=>Math.random()-.5);c=[0,1,2,3,4].map(i=>c[i]||null);let cs=nota(c);for(let k=0;k<160;k++){const d=[...c],i=Math.floor(Math.random()*5),f=ids.filter(x=>!d.includes(x));if(f.length&&Math.random()<.5)d[i]=f[Math.floor(Math.random()*f.length)];else{const j=Math.floor(Math.random()*5);[d[i],d[j]]=[d[j],d[i]]}const s=nota(d);if(s>=cs){c=d;cs=s}}if(cs>bs){b=c;bs=cs}}
 S.corda=b;equipaMelhor(S)}
