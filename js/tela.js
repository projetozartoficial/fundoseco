'use strict';
/* ==========================================================
   tela.js: interface, cena da luta, salvamento e relógio.
   ========================================================== */
{
const $=i=>document.getElementById(i),KEY='fundoseco.v1';
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const f=x=>{if(x<1000)return String(Math.floor(x));const u=['','mil','mi','bi','tri','qa','qi','sx','sp','oc','no'],e=Math.floor(Math.log10(x)/3+1e-9);if(e>=u.length)return x.toExponential(1).replace('.',',').replace('e+','e');const y=Math.floor(x/10**(e*3)*10)/10;return(y<100?y:Math.floor(y)).toString().replace('.',',')+' '+u[e]};
const dur=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} h ${m} min`:m?`${m} min`:`${Math.floor(s)} s`};
const pct=x=>Math.round(x*100)+'%';
let S,R,menu='equipe',aba='corda',aberto=false,sel=-1,lote=1,trecho=null,ult=performance.now(),salvo=0,pip=null;
// Aviso de cookies: sem o aceite nada do jogo é gravado no aparelho
const CK='zart_cookie_consent';let aceite=null;try{aceite=localStorage.getItem(CK)}catch{}
const salva=()=>{S.t=Date.now();if(aceite!='accepted')return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const diz=t=>{$('fala').textContent=t};
const NOMES={conchas:'conchas',ferro:'ferro velho',garrafas:'garrafas',sal:'sal',ovas:'ovas'};
const qtd=(k,n)=>k=='garrafas'?`${f(n)} ${n==1?'garrafa':'garrafas'}`:k=='ovas'?`${f(n)} ${n==1?'ova':'ovas'}`:k=='ferro'?`${f(n)} de ferro`:`${f(n)} ${NOMES[k]}`;

// ---------- cena ----------
const cv=$('cv'),cena=$('cena'),g0=cv.getContext('2d');let kx=1,W=1500,H=AC,sc=1,py=0,densa=1;
const mede=()=>{const r=cena.getBoundingClientRect(),q=Math.min(2,(pip||window).devicePixelRatio||1);if(!r.width||!r.height)return;const w=Math.round(r.width*q),h=Math.round(r.height*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
 // medidas em pontos da arte: a faixa baixa mostra só o miolo do cenário
 const faixa=r.height<260;H=faixa?300:AC;kx=h/H;W=w/kx;if(W<600){kx=w/600;W=600;H=h/kx}
 if(!faixa&&W>1900){kx=w/1900;W=1900;H=h/kx}
 sc=W>1150?1:Math.max(.56,W/1200);if(faixa&&W>1150)sc=.95;py=faixa?H-AC+52:H-AC};
const ro=new ResizeObserver(mede);ro.observe(cena);
let rol=0,tt=0,flut=[],parts=[],anim=[0,0,0,0,0],dor=0,treme=0;
const vao=()=>Math.min(126,W*.098),frente=()=>W>1150?W*.43:W*.5,posX=i=>frente()-i*vao(),posE=()=>W>1150?W*.645:W*.68,base=()=>py+PE,U=()=>3.1*sc;
const solta=(x,y,c,n,v=50)=>{if(calmo())return;for(let i=0;i<n&&parts.length<120;i++){const a=Math.random()*6.3;parts.push({x,y,vx:Math.cos(a)*v*3*Math.random(),vy:Math.sin(a)*v*3*Math.random()-90,t:.5+Math.random()*.3,c})}};
const sopra=(t,x,y,c,s=12)=>{if(flut.length<22)flut.push({t,x:x+Math.random()*40-20,y,c,s,v:1})};
const claro=k=>IMG[k]&&branco('b'+k,IMG[k]);
function desenha(dt){
 const g=g0,M=R.modo,z=M?ZON[M.k=='poco'?3:1]:zona(S.braca),anda=R.anda>0,q=calmo()?0:tt,B=base();tt+=dt;if(anda&&!calmo())rol+=dt*150;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#141c52';g.fillRect(0,0,cv.width,cv.height);
 treme=Math.max(0,treme-dt*5);const tr=S.cfg.tremor&&!calmo()?Math.sin(tt*70)*treme*5:0;
 // cenário: a arte repete espelhada, então o caminho nunca acaba
 const c=chapa(z,kx);if(c){const o=rol+(LC-W)/2;let n=Math.floor(o/LC),x=n*LC-o;for(;x<W;x+=LC,n++){const px=Math.round((x+tr)*kx),y=Math.round(py*kx);if(((n%2)+2)%2){g.setTransform(-1,0,0,1,px+c.width+1,y);g.drawImage(c,0,0,c.width+2,c.height)}else{g.setTransform(1,0,0,1,px,y);g.drawImage(c,0,0,c.width+1,c.height)}}}
 g.setTransform(kx,0,0,kx,tr*kx,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 const sombra=(x,w)=>{g.fillStyle='#1a123a55';g.beginPath();g.ellipse(x,B-3*sc,w*sc,8*sc,0,0,7);g.fill()};
 // desenha uma figura apoiada no chão
 const poe=(im,x,e,{gira=0,sobe=0,esp=1,est=1}={})=>{if(!im)return;const w=im.width*e,h=im.height*e;g.save();g.translate(x,B-sobe);g.rotate(gira);g.scale(esp,est);g.drawImage(im,-w/2,-h,w,h);g.restore()};
 let ultimo=0;S.corda.forEach((h,i)=>{if(h)ultimo=i});const cx=posX(ultimo)-vao()*1.02,tem=S.segue>=0;
 // corda, atrás das pessoas
 const pontos=S.corda.map((h,i)=>h&&{x:posX(i),y:B-78*sc,on:R.C.on[i]}).filter(Boolean);if(tem)pontos.push({x:cx+(S.segue?10:26)*sc,y:B-(S.segue?40:62)*sc,on:0});
 for(let i=1;i<pontos.length;i++){const a=pontos[i-1],b=pontos[i],faz=(cor,w,tra)=>{g.strokeStyle=cor;g.lineWidth=w*sc;g.setLineDash(tra);g.lineCap=tra.length?'butt':'round';g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo((a.x+b.x)/2,Math.max(a.y,b.y)+30*sc,b.x,b.y);g.stroke()};faz('#24140f',11,[]);faz(a.on||b.on?'#eda63a':'#94632f',6.5,[]);faz(a.on||b.on?'#ffe08a':'#c08a4c',2.6,[7*sc,6*sc]);g.setLineDash([])}
 if(tem){const f=FILFIG[S.segue],im=IMG[f];sombra(cx,S.segue?30:36);poe(im,cx,S.segue?sc*.42:sc,{sobe:anda?Math.abs(Math.sin(q*11))*7*sc:0,esp:S.segue==1?-1:1})}
 for(let i=4;i>=0;i--){const h=S.corda[i];if(!h)continue;const x=posX(i),morto=R.hp[i]<=0,p=HID[h],im=p.arte?IMG[h]:spritePessoa(h,anim[i]>0?'ataque':anda?'andar':'parado',anda?Math.floor(q*9+i)%4:anim[i]>0?Math.floor((1-anim[i])*3):0).s;anim[i]=Math.max(0,anim[i]-dt*4);sombra(x,46);
  const e=p.arte?sc:sc*3.3,a=anim[i],op=morto?{gira:-1.45,sobe:18*sc}:{sobe:anda?Math.abs(Math.sin(q*10+i))*6*sc:0,gira:anda?Math.sin(q*10+i)*.03:a*.09,est:anda?1:1+Math.sin(q*2.6+i*.9)*.008};
  g.globalAlpha=morto?.6:1;if(!p.arte)g.imageSmoothingEnabled=false;
  if(p.arte)poe(im,x+Math.sin(a*Math.PI)*26*sc+(h=='teo'&&!morto?22*sc:0),e,op);else if(im){g.save();g.translate(x+Math.sin(a*Math.PI)*26*sc,B-op.sobe);g.rotate(op.gira);g.drawImage(im,-28*e,-58*e,64*e,64*e);g.restore()}
  g.globalAlpha=1;g.imageSmoothingEnabled=true}
 if(R.esc>0){g.strokeStyle='#7fd0ff';g.lineWidth=4*sc;g.globalAlpha=.75;g.beginPath();g.ellipse(posX(0),B-88*sc,72*sc,102*sc,0,0,7);g.stroke();g.fillStyle='#4fa8ff22';g.fill();g.globalAlpha=1}
 // criaturas
 const ex=posE()+Math.max(0,R.anda)*200,b=R.en.ch;dor=Math.max(0,dor-dt*6);
 const barra=(x,h,v)=>{const w=76*sc,y=B-h-20*sc;g.fillStyle='#120a1c';g.fillRect(x-w/2-3,y-3,w+6,9*sc+6);g.fillStyle='#4a1420';g.fillRect(x-w/2,y,w,9*sc);g.fillStyle='#e0263d';g.fillRect(x-w/2,y,w*Math.max(0,Math.min(1,v)),9*sc)};
 const criatura=(f,x,e,v,i,golpe)=>{const im=IMG[f];if(!im)return;sombra(x,im.width*.42*e/sc);const op={est:1+Math.sin(q*3.4+i*1.7)*.022,esp:1-Math.sin(q*3.4+i*1.7)*.014,sobe:R.anda>0?Math.abs(Math.sin(q*9+i))*5*sc:0};poe(im,x,e,op);if(golpe){g.globalAlpha=.38;poe(claro(f),x,e,op);g.globalAlpha=1}if(v!=null)barra(x,im.height*e,v)};
 [...R.prox.keys()].reverse().forEach(i=>criatura(MON[R.prox[i]],ex+(i+1)*204*sc,sc*.94,1,i+1));
 criatura((b?BOS:MON)[R.en.k],ex+dor*10*sc,sc*(b?1.75:1),R.en.v/R.en.max,0,dor>.55);
 if(R.ator>0)for(let i=0;i<3;i++){g.fillStyle='#ffe14d';g.beginPath();g.arc(ex+Math.cos(tt*5+i*2.1)*46*sc,B-(b?290:172)*sc+Math.sin(tt*5+i*2.1)*12*sc,6*sc,0,7);g.fill()}
 parts=parts.filter(p=>(p.t-=dt)>0);for(const p of parts){p.vy+=480*dt;p.x+=p.vx*dt*sc;p.y+=p.vy*dt*sc;g.fillStyle=p.c;g.fillRect(p.x,p.y,6*sc,6*sc)}
 flut=flut.filter(q=>(q.v-=dt)>0);if(S.cfg.num){g.textAlign='center';g.lineJoin='round';for(const q of flut){g.globalAlpha=Math.min(1,q.v*2.5);const s=q.s*2.35*Math.sqrt(sc)*(H<400?.8:1);g.font=`800 ${s}px Fonte,sans-serif`;g.lineWidth=s*.24;g.strokeStyle='#150d24';const y=q.y-(1-q.v)*66*sc;g.strokeText(q.t,q.x,y);g.fillStyle=q.c;g.fillText(q.t,q.x,y)}}g.globalAlpha=1;
}

// ---------- telas ----------
const MENU={equipe:['Equipe',[['corda','Corda'],['itens','Mochila'],['oficina','Oficina'],['filhotes','Filhotes']]],aventura:['Aventura',[['mapa','Mapa'],['poco','Poço'],['naus','Naufrágios'],['exped','Expedições']]],premios:['Prêmios',[['garrafas','Garrafas'],['login','Login'],['tarefas','Tarefas']]],jornada:['Jornada',[['mare','Maré'],['diario','Diário'],['placar','Números']]]};
const MOEDAS=['conchas','ferro','garrafas','sal'];
$('bolsa').innerHTML=MOEDAS.map(k=>`<div class="q" title="${NOMES[k]}">${ico(k)}<span id="m-${k}">0</span><span class="sr">${NOMES[k]}</span></div>`).join('');
$('atalhos').innerHTML=`<button class="q" data-a="barra" aria-label="Modo barra">${ico('barra')}<span>Modo barra</span></button><button class="q" data-a="ajustes" aria-label="Ajustes">${ico('ajustes')}<span>Ajustes</span></button>`;
$('menu').innerHTML=Object.entries(MENU).map(([k,[n]])=>`<button data-menu="${k}" id="n-${k}">${ico(k)}${n}</button>`).join('');
$('pips').innerHTML='<i></i>'.repeat(8);$('passos10').innerHTML='<i></i>'.repeat(10);
const curto=id=>({vaz:'Vazante',irma:'Lastro',onda:'Onda'})[id]||HID[id].n.split(' ')[0];
function mostraAviso(){$('aviso').hidden=false;$('aviso').querySelector('button').focus()}
function escolhe(v){aceite=v;try{localStorage.setItem(CK,v);if(v=='rejected')localStorage.removeItem(KEY)}catch{}$('aviso').hidden=true;salva();diz(v=='accepted'?'Escolha salva: o progresso fica neste aparelho.':'Escolha salva: jogando sem guardar o progresso.');$('menu').querySelector('button').focus()}
const AI={corda:'corda',itens:'mochila',oficina:'martelo',filhotes:'pata',mapa:'mapa',poco:'poco',naus:'navio',exped:'ampulheta',garrafas:'garrafas',login:'calendario',tarefas:'lista',mare:'onda',diario:'livro',placar:'barra'};
const DICA={corda:'O nó acende em amarelo quando a posição ativa o bônus.',itens:'Itens ajudam na luta e continuam com você quando a maré volta.',oficina:'Quatro itens soltos viram um melhor, sem chance de falhar.',filhotes:'O bônus do filhote vale para a corda inteira.',mapa:'Ficar numa braça mais fácil rende conchas sem risco de recuar.',poco:'Você pode sair do Poço quando quiser, sem perder nada.',naus:'Cada barco solta um tipo de item: escolha pelo que falta.',exped:'Quem está em expedição não entra na corda até voltar.',garrafas:'Garrafas só vêm jogando. Não dá para comprar.',login:'Faltou um dia? O calendário espera por você.',tarefas:'As tarefas trocam à meia-noite.',mare:'O sal é a única coisa que a água deixa para trás.',diario:'Uma página nova aparece quando você desce mais fundo.',placar:'Tudo aqui fica só neste aparelho.'};
let filtro='',ordem='raro',itSel=0;
const largo=()=>innerWidth>=900;
const estr=id=>S.her[id]>1?` +${S.her[id]-1}`:'';
const quantos=i=>{let n=S.niv[i],c=0,k=0;const a=lote||1e4;while(k<a){const x=custoN(i,n+k);if(!lote&&c+x>S.conchas)break;c+=x;k++}return k?{k,c}:{k:1,c:custoN(i,n)}};
const cartao=(it,bt)=>{const u=HER.find(h=>S.eq[h.id]?.[it.s]==it.i),c=`${imgI(it.s,it.r)}<b>${SLO[it.s].nm[it.r]}${it.p?' +'+it.p:''}</b><small style="color:${RAR[it.r].c}">${RAR[it.r].n}</small><small>+${valor(it)}% de ${SLO[it.s].tx}${crit(it)?`, +${crit(it)}% crítico`:''}</small>${u?`<small class="uso">Com ${u.n}</small>`:''}`;return bt?`<button class="peca" style="--c:${RAR[it.r].c}" data-a="item" data-i="${it.i}">${c}</button>`:`<div class="peca" style="--c:${RAR[it.r].c}">${c}</div>`};
const gente=(h,a,extra='')=>`<button class="peca" style="--c:${RAR[h.r].c}" data-a="${a}" data-h="${h.id}" ${extra}>${imgR(h.id)}<b>${h.n}${estr(h.id)}</b><small style="color:${RAR[h.r].c}">${RAR[h.r].n}</small><small>${h.tx}</small></button>`;
const premio1=(k,v)=>k=='item'?`${ico('coroa')}Item ${RAR[v].n}`:k=='horas'?`${ico('conchas')}${v} h`:`${ico(k)}${v}`;
const ficha=it=>{const us=usando(S,it.i),u=HER.find(h=>S.eq[h.id]?.[it.s]==it.i);return`<h3 id="dt">${SLO[it.s].nm[it.r]}${it.p?' +'+it.p:''}</h3><p class="rar" style="--c:${RAR[it.r].c}">${RAR[it.r].n}, ${SLO[it.s].n.toLowerCase()}</p><div class="palco">${imgI(it.s,it.r)}</div><p>Achado na braça ${it.l}</p><p class="val">+${valor(it)}% de ${SLO[it.s].tx}</p>${crit(it)?`<p class="val">+${crit(it)}% de crítico</p>`:''}<p class="no">${DESC[it.s][it.r]}</p><p>${u?`Com ${u.n}. Passar para:`:'Equipar em:'}</p><div class="quem">${S.corda.filter(Boolean).map(h=>`<button data-a="veste" data-i="${it.i}" data-h="${h}" aria-label="Equipar em ${HID[h].n}" title="${HID[h].n}" aria-pressed="${u?.id==h}">${imgR(h)}</button>`).join('')}</div><button class="b" data-a="mais" data-i="${it.i}" ${it.p<10&&S.ferro>=custoI(it)?'':'disabled'}>${it.p<10?`Melhorar<span>${custoI(it)} de ferro</span>`:'No máximo'}</button>${us?'':`<button class="b2" data-a="quebra" data-i="${it.i}">${ico('lixo')}Desmanchar por ${SUCATA[it.r]}</button>`}`};
const VER={
corda:()=>`<div class="cab"><div><h2>A corda</h2><p class="no">${sel<0?'A ordem muda a força de todo mundo. Toque em alguém para trocar de lugar. O reforço fica no trecho, não na pessoa.':'Agora toque em outro trecho ou em alguém do acampamento.'}</p></div><div class="bots"><button class="b" data-a="montar">Montar melhor equipe</button><button class="b2" data-a="lote">Comprar ${lote?'x'+lote:'máximo'}</button></div></div>
${S.corda.map((h,i)=>{const H=h&&HID[h];return`<div class="linha"><button class="ret ${sel==i?'sel':''}" data-a="slot" data-i="${i}" aria-label="Trecho ${i+1}, ${H?H.n:'vazio'}">${H?imgR(h):'<span class="px" style="width:52px;height:52px;background:var(--alto)"></span>'}</button><div>${H?`<h3>${H.n}${estr(h)}</h3><p class="no ${R.C.on[i]?'on':''}">${H.tx}</p><small data-u="st${i}"></small><br><small><b>${HAB[h][0]}</b>, a cada ${HAB[h][3]} s: ${HTX[HAB[h][1]](HAB[h][2])}</small>`:`<h3>Trecho vazio</h3><p class="no">${i?'Falta gente para amarrar aqui.':'Quem fica na frente apanha primeiro.'}</p>`}</div><button class="b compra" data-a="niv" data-i="${i}" data-u="nv${i}" ${H?'':'disabled'}></button></div>`}).join('')}
${sel>=0&&S.corda[sel]&&todos(S.corda).length>1?'<div class="bots"><button class="b2" data-a="tira">Tirar da corda</button></div>':''}
<h2 class="sec">Acampamento</h2>${livres(S).length?`<div class="grade">${livres(S).map(h=>gente(h,'poe')).join('')}</div>`:'<p class="no">Ninguém livre agora. Gente nova chega pelas garrafas.</p>'}`,
filhotes:()=>`<div class="cab"><div><h2>Filhotes</h2><p class="no">Um acompanha a corda por vez. Ovas vêm do Poço, a cada 3 andares, das expedições e do login.</p></div><button class="b" data-a="choca" data-u="ov"></button></div><div class="grade">${FIL.map((q,k)=>S.fil[k]?`<button class="peca ${S.segue==k?'sel':''}" data-a="segue" data-k="${k}">${imgF(k)}<b>${q.n}</b><small>+${pct(bonF(S,k))} ${q.tx}</small><small class="uso">${S.segue==k?'Na trilha':'Toque para levar'}</small></button>`:`<div class="peca falta"><b>Não nasceu</b><small>+${pct(q.b)} ${q.tx}</small></div>`).join('')}</div>`,
itens:()=>{const l=S.itens.filter(i=>!filtro||i.s==filtro).sort({raro:(a,b)=>b.r-a.r||valor(b)-valor(a),forte:(a,b)=>valor(b)-valor(a),novo:(a,b)=>b.i-a.i}[ordem]);let s=S.itens.find(i=>i.i==itSel);if(!s||(filtro&&s.s!=filtro)){s=l[0];itSel=s?s.i:0}
return`<h2 class="sr">Mochila</h2><div class="filtros"><b class="conta">${ico('mochila')}${S.itens.length} / ${MOCHILA}</b>${[['','Tudo'],...Object.keys(SLO).map(k=>[k,SLO[k].n])].map(([k,n])=>`<button class="ft" data-a="filtra" data-k="${k}" aria-pressed="${k==filtro}">${k?ico(k):''}${n}</button>`).join('')}<select id="ordem" aria-label="Ordenar itens">${[['raro','Mais raro'],['forte','Mais forte'],['novo','Mais novo']].map(([k,n])=>`<option value="${k}" ${k==ordem?'selected':''}>${n}</option>`).join('')}</select></div>
<div class="bots" style="margin:0 0 12px"><button class="b" data-a="melhor">Equipar os melhores</button><button class="b2" data-a="limpa">${ico('lixo')}Desmanchar Raso</button></div>
<div class="bolsao"><div class="slots">${l.map(it=>{const u=HER.find(h=>S.eq[h.id]?.[it.s]==it.i);return`<button class="slot" style="--c:${RAR[it.r].c}" data-a="item" data-i="${it.i}" aria-pressed="${largo()&&it.i==itSel}" aria-label="${SLO[it.s].nm[it.r]}${it.p?' +'+it.p:''}, ${RAR[it.r].n}, +${valor(it)}% de ${SLO[it.s].tx}${u?', com '+u.n:''}">${imgI(it.s,it.r)}${it.p?`<span>+${it.p}</span>`:''}${u?'<em></em>':''}</button>`}).join('')||'<p class="no">Nada aqui ainda. Criaturas soltam itens de vez em quando e guardiões sempre soltam um.</p>'}</div>${s?`<aside class="det">${ficha(s)}</aside>`:''}</div>`},
oficina:()=>`<h2>Oficina</h2><p class="no">Melhora a corda inteira e continua valendo quando a maré volta.</p>${Object.entries(GEAR).map(([k,G])=>`<div class="linha">${ico({arpao:'arma',traje:'traje',lampiao:'conchas'}[k])}<div><h3>${G.n}, nível ${S.gear[k]}</h3><p class="no">+${pct(S.gear[k]*G.p)} ${G.tx}. Próximo: +${pct((S.gear[k]+1)*G.p)}</p></div><button class="b compra" data-a="gear" data-k="${k}" data-u="g-${k}"></button></div>`).join('')}
<h2 class="sec">Fundir</h2><p class="no">Quatro itens soltos viram um da raridade de cima, sem chance de falhar. Itens em uso ou melhorados não entram.</p>${[0,1,2].map(q=>{const n=soltos(S,q).length;return`<div class="linha">${imgI(['arma','traje','amuleto'][q],q+1)}<div><h3>4 ${RAR[q].n} por 1 ${RAR[q+1].n}</h3><p class="no">Você tem ${n} ${n==1?'solto':'soltos'}</p></div><button class="b compra" data-a="funde" data-r="${q}" data-u="f-${q}"></button></div>`}).join('')}`,
mapa:()=>{const b=trecho??Math.floor((S.braca-1)/10),z=zona(b*10+1);return`<div class="cab"><div><h2>${z.n}</h2><p class="no">Braças ${b*10+1} a ${b*10+10}. ${S.fica?`Parado juntando na braça ${S.fica}.`:'Descendo sozinho. Toque numa braça para ficar juntando nela.'}</p></div><div class="bots"><button class="b2" data-a="mapa" data-n="-1" ${b?'':'disabled'}>Subir</button><button class="b2" data-a="mapa" data-n="1" ${(b+1)*10+1<=S.max?'':'disabled'}>Descer</button></div></div>
<div class="passos">${Array.from({length:10},(_,i)=>{const d=b*10+i+1;return`<button data-a="vai" data-d="${d}" class="${d==S.braca?'aqui':''}" ${d<=S.max&&i<9?'':'disabled'} aria-label="${i==9?'Guardião da braça':'Braça'} ${d}">${d}</button>`}).join('')}</div>
<div class="linha">${imgM(b%5,true)}<div><h3>${CHE[b%5]}</h3><p class="no">Guardião da braça ${b*10+10}. Vencer dá garrafas, ferro e um item.</p></div>${S.fica?'<button class="b" data-a="front">Voltar a descer</button>':''}</div>`},
poco:()=>`<h2>O Poço</h2><p class="no">Um guardião atrás do outro, 45 segundos cada, sem limite de tentativas. Cada andar paga uma vez. A cada 5 vem uma garrafa, a cada 3 uma ova.</p>
${[2,1,0].map(q=>{const n=S.poco+1+q;return`<div class="linha ${q?'falta':''}">${imgM((n-1)%5,true)}<div><h3>Andar ${n}: ${CHE[(n-1)%5]}</h3><p class="no" ${q?'':'data-u="pc"'}>${q?`${4+n*2} de ferro${n%5?'':' e uma garrafa'}${n%3?'':' e uma ova'}`:''}</p></div>${q?'<span></span>':'<button class="b" data-a="poco">Entrar</button>'}</div>`}).join('')}<p class="no" style="margin-top:12px">Andares vencidos: ${S.poco}</p>`,
naus:()=>`<h2>Naufrágios</h2><p class="no">Quatro criaturas e um guardião. Uma vitória por dia em cada barco, e perder não gasta a entrada.</p>
${NAU.map((N,i)=>{const q=S.nau[i],ja=q.dia==hoje();return`<div class="linha">${imgM(N.k,true)}<div><h3>${N.n}, nível ${q.n+1}</h3><p class="no">Três itens de ${SLO[N.s].n.toLowerCase()} e ${8+q.n*5} de ferro. Criaturas da braça ${dNau(q.n)}.</p></div><button class="b" data-a="nau" data-i="${i}" ${ja?'disabled':''}>${ja?'Amanhã':'Entrar'}</button></div>`}).join('')}`,
exped:()=>`<h2>Expedições</h2><p class="no">Quem está no acampamento sai para trabalhar enquanto a corda desce. Cabem ${VAGAS} por vez. Raridade maior traz mais conchas e ferro.</p>
${S.exp.map((e,i)=>`<div class="linha">${imgR(e.h)}<div><h3>${HID[e.h].n}: ${EXP.find(x=>x.k==e.k).n.toLowerCase()}</h3><div class="barra"><i data-u="eb${i}"></i></div><small data-u="et${i}"></small></div><button class="b compra" data-a="volta" data-i="${i}" data-u="ev${i}"></button></div>`).join('')}
${EXP.map(x=>`<div class="linha larga">${ico(x.k)}<div><h3>${x.n}</h3><p class="no">${x.tx}</p></div><div class="bots" style="margin:0;justify-content:end">${x.hs.map(q=>`<button class="b2" data-a="exped" data-k="${x.k}" data-n="${q}" ${S.exp.length<VAGAS&&livres(S).length?'':'disabled'}>${q} h</button>`).join('')}</div></div>`).join('')}${livres(S).length?'':'<p class="no" style="margin-top:12px">Ninguém livre no acampamento. Abra garrafas para achar mais gente.</p>'}`,
garrafas:()=>`<div class="cab"><div><h2>Garrafas</h2><p class="no">Cada uma traz o bilhete de alguém querendo descer. Bilhete repetido deixa a pessoa 30% mais forte. Alguém do Fundo ou melhor vem garantido em até ${10-S.pity} ${10-S.pity==1?'garrafa':'garrafas'}.</p></div><button class="b" data-a="abre" data-u="ab"></button></div>
<div class="chance" aria-hidden="true">${RAR.map(r=>`<span style="width:${r.p}%;background:${r.c}"></span>`).join('')}</div><div class="nums">${RAR.map(r=>`<small><b style="color:${r.c}">${r.n}</b> ${r.p}%</small>`).join('')}</div>
<h3>Já responderam ${Object.keys(S.her).length} de ${HER.length}</h3><div class="grade">${HER.map(h=>S.her[h.id]?gente(h,'ficha'):`<div class="peca falta" style="--c:${RAR[h.r].c}"><b>Sem notícia</b><small style="color:${RAR[h.r].c}">${RAR[h.r].n}</small><small>${h.tx}</small></div>`).join('')}</div>`,
login:()=>{const ja=S.log.dia==hoje();return`<div class="cab"><div><h2>Login diário</h2><p class="no">Entre e pegue o próximo prêmio. Não precisa ser seguido: faltou um dia, continua de onde parou.</p></div><button class="b" data-a="login" ${ja?'disabled':''}>${ja?'Volte amanhã':`Pegar o dia ${S.log.n+1}`}</button></div><div class="dias">${LOG.map((p,i)=>`<div class="dia ${i<S.log.n?'pego':''} ${i==S.log.n&&!ja?'agora':''} ${[6,9,13,19,20,27,29].includes(i)?'grande':''}"><b>Dia ${i+1}</b>${Object.entries(p).map(([k,v])=>`<span>${premio1(k,v)}</span>`).join('')}${i<S.log.n?'<span>Pego</span>':''}</div>`).join('')}</div>`},
tarefas:()=>{vira(S);return`<h2>Tarefas de hoje</h2><p class="no">Trocam à meia-noite.</p>${MIS.map(m=>`<div class="linha">${ico(m.g)}<div><h3>${m.tx}</h3><div class="barra"><i data-u="b-${m.k}"></i></div><small><span data-u="q-${m.k}"></span> de ${m.m}. Prêmio: ${qtd(m.g,m.q(S))}</small></div><button class="b" data-a="pega" data-k="${m.k}" data-u="p-${m.k}"></button></div>`).join('')}`},
mare:()=>`<div class="cab"><div><h2>Deixar a maré voltar</h2><p class="no">A água leva as conchas, os reforços da corda e o caminho andado. Ficam a tripulação, os itens, a oficina, as garrafas e o sal que ela deixa para trás.</p></div><button class="b" data-a="mare" data-u="mr"></button></div>
<h2 class="sec">O que o corpo lembra</h2>${Object.entries(MEM).map(([k,M])=>`<div class="linha s"><div><h3>${M.n}</h3><p class="no">${M.tx(S.mem[k])}${S.mem[k]<M.m?`. Próximo: ${M.tx(S.mem[k]+1).toLowerCase()}`:''}</p></div><button class="b compra" data-a="mem" data-k="${k}" data-u="m-${k}"></button></div>`).join('')}`,
diario:()=>`<h2>Diário da descida</h2>${DIA.filter(p=>p[0]<=S.rec).reverse().map(p=>`<div class="pag"><h3>${p[1]}</h3><small>Braça ${p[0]}</small><p>${p[2]}</p></div>`).join('')}<p class="no" style="margin-top:12px">${DIA.find(p=>p[0]>S.rec)?`Próxima página na braça ${DIA.find(p=>p[0]>S.rec)[0]}.`:'Você leu tudo que foi escrito até agora.'}</p>`,
placar:()=>`<h2>Seus números</h2><div class="placar">${[[f(S.est.mata),'criaturas vencidas'],[f(S.est.chefe),'guardiões vencidos'],[S.rec,'braça recorde'],[S.poco,'andares do Poço'],[f(S.abertas),'garrafas abertas'],[f(S.est.itens),'itens achados'],[S.mares,'marés'],[dur(S.est.seg),'com o jogo aberto']].map(([a,b])=>`<div><b>${a}</b><small>${b}</small></div>`).join('')}</div>`
};
// Depois de redesenhar, devolve o foco do teclado ao mesmo botão
const marca=e=>e&&e.closest?.('#subs,#aba,#time')&&e.tagName=='BUTTON'?e.closest('section,div[id]').id+'|'+e.id+'|'+['a','i','k','h','d','r','n','aba'].map(k=>e.dataset[k]||'').join('|'):null;
function rp(){const foco=marca(document.activeElement);redesenha();if(foco){const b=[...document.querySelectorAll('#subs button,#aba button,#time button')].find(b=>marca(b)==foco);(b&&!b.disabled&&b.offsetParent?b:aberto?$('aba'):$('n-'+menu)).focus({preventScroll:true})}}
function redesenha(){recalc(S,R);const G=MENU[menu][1];
 $('dica').textContent=DICA[aba];$('subs').innerHTML=G.map(([k,n])=>`<button id="t-${k}" data-aba="${k}" aria-current="${k==aba}">${ico(AI[k])}<span>${n}</span></button>`).join('');
 $('aba').innerHTML=VER[aba]();$('painel').hidden=!aberto;$('jogo').classList.toggle('aberto',aberto);document.querySelectorAll('#menu button').forEach(b=>b.setAttribute('aria-expanded',aberto&&b.dataset.menu==menu));
 $('time').innerHTML=S.corda.map((h,i)=>h?`<button class="carta ${sel==i?'sel':''}" style="--c:${RAR[HID[h].r].c}" data-a="slot" data-i="${i}" data-c="${i}" aria-label="${HID[h].n}, trecho ${i+1}">${imgR(h)}<span><b>${curto(h)}</b><small class="rar">${RAR[HID[h].r].n}</small><small>Nv. <span data-c1></span></small><small class="pod">${ico('poder')}<span class="sr">Poder </span><span data-c2></span></small></span><span class="barras">${ico('vida')}<u><i data-c3></i><span data-c5></span></u>${ico('raio')}<u class="h"><i data-c4></i><span data-c6></span></u></span></button>`:`<button class="carta vaga" data-a="slot" data-i="${i}">Trecho vazio</button>`).join('')+(S.segue>=0?`<button class="carta bicho" data-a="bicho">${imgF(S.segue)}<span><b>${FIL[S.segue].n}</b><small class="rar">Filhote</small><small>+${pct(bonF(S,S.segue))} ${FIL[S.segue].tx}</small></span></button>`:'<button class="carta vaga bicho" data-a="bicho">Sem filhote</button>');up()}
const u=(k,r=document)=>r.querySelector(`[data-u="${k}"]`);
const compra=(k,ok,h)=>{const b=u(k);if(!b)return;if(b.dataset.h!=h){b.innerHTML=h;b.dataset.h=h}if(b.disabled==ok)b.disabled=!ok};
const E$={},el=i=>E$[i]??=$(i),tx=(i,s)=>{const e=el(i);if(e.textContent!=s)e.textContent=s};
const tem=()=>({corda:0,itens:0,filhotes:S.ovas>0,oficina:Object.keys(GEAR).some(k=>S.ferro>=custoG(k,S.gear[k])),naus:S.max>=8&&S.nau.some(q=>q.dia!=hoje()),exped:S.exp.some(e=>falta(e)<=0),garrafas:S.garrafas>0,login:S.log.dia!=hoje(),tarefas:MIS.some(m=>S.dia[m.k]>=m.m&&!S.dia.pego.includes(m.k)),mare:Object.keys(MEM).some(k=>S.mem[k]<MEM[k].m&&S.sal>=custoM(S.mem[k])),diario:DIA.filter(p=>p[0]<=S.rec).length>S.lidas});
function up(){
 vira(S);for(const k of MOEDAS)tx('m-'+k,f(S[k]));
 const M=R.modo,ch=S.braca%10==0;tx('lugar',M?(M.k=='poco'?'O Poço':NAU[M.i].n):zona(S.braca).n);
 tx('braca',M?(M.k=='poco'?`Andar ${M.n}`:M.w<4?`Criatura ${M.w+1} de 4`:'Guardião do barco'):`Braça ${S.braca}${ch?', guardião':S.fica?', juntando':''}`);
 el('pips').hidden=!!M||ch;[...el('pips').children].forEach((e,i)=>e.classList.toggle('on',i<S.kills));
 tx('nomeAlvo',R.en.n);tx('tempo',R.en.ch?`${Math.max(0,Math.ceil(R.en.t))} s para vencer`:`${f(R.C.dps)} de dano/s`);el('vidaAlvo').style.width=Math.max(0,R.en.v/R.en.max*100)+'%';
 const fz=fotoZona(M?ZON[M.k=='poco'?3:1]:zona(S.braca)),fa=`img/figuras/${(R.en.ch?BOS:MON)[R.en.k]}.webp`,poeSrc=(e,s)=>{if(e.dataset.s!=s){e.dataset.s=s;e.src=s}};poeSrc(el('fotoLugar'),fz);poeSrc(el('fotoAlvo'),fa);
 el('trilha').hidden=!!M;const n10=(S.braca-1)%10;[...el('passos10').children].forEach((e,i)=>e.classList.toggle('on',i<=n10));tx('falta',ch?'Guardião':`Guardião em ${9-n10} ${n10==8?'braça':'braças'}`);
 el('desce').hidden=!S.preso&&!M;tx('desce',M?'Sair daqui':'Tentar descer de novo');
 S.corda.forEach((h,i)=>{if(!h)return;const c=document.querySelector(`[data-c="${i}"]`),x=R.C.s[i];if(!c||!x)return;const p=k=>c.querySelector(`[data-c${k}]`),t=(e,s)=>{if(e.textContent!=s)e.textContent=s};t(p(1),S.niv[i]);t(p(2),f(poder(x)));p(3).style.width=Math.max(0,Math.min(1,R.hp[i]/x.v))*100+'%';p(4).style.width=(1-Math.max(0,Math.min(1,R.hab[i]/HAB[h][3])))*100+'%';t(p(5),`${f(Math.max(0,R.hp[i]))} / ${f(x.v)}`);t(p(6),R.hp[i]<=0?'Caiu':R.hab[i]>0?`${innerWidth<600?'':HAB[h][0].replace('!','')+' em '}${Math.ceil(R.hab[i])} s`:'Pronta');c.classList.toggle('caiu',R.hp[i]<=0)});
 if(aba=='corda')S.corda.forEach((h,i)=>{if(!h)return compra('nv'+i,false,'Vazio');const q=quantos(i),e=u('st'+i);if(e)e.textContent=`Nível ${S.niv[i]} · ${f(R.C.s[i].d)} dano · ${f(R.C.s[i].v)} vida`;compra('nv'+i,S.conchas>=q.c,`Reforçar +${q.k}<span>${f(q.c)} conchas</span>`)});
 if(aba=='filhotes')compra('ov',S.ovas>0,S.ovas?`Chocar ova (${S.ovas})`:'Sem ovas');
 if(aba=='tarefas')for(const m of MIS){const v=Math.min(m.m,S.dia[m.k]),pg=S.dia.pego.includes(m.k);if(!u('q-'+m.k))break;u('q-'+m.k).textContent=v;u('b-'+m.k).style.width=v/m.m*100+'%';compra('p-'+m.k,v>=m.m&&!pg,pg?'Pego':'Pegar')}
 if(aba=='garrafas')compra('ab',S.garrafas>0,S.garrafas>0?`Abrir garrafa (${f(S.garrafas)})`:'Sem garrafas');
 if(aba=='poco'){const e=u('pc');if(e)e.textContent=`Pede uns ${f(vidaB(dPoco(S.poco+1))*(dPoco(S.poco+1)%10?7:1)/42)} de dano por segundo. Você tem ${f(R.C.dps)}.`}
 if(aba=='oficina'){[0,1,2].forEach(q=>compra('f-'+q,S.ferro>=FUSAO[q]&&soltos(S,q).length>=4,`Fundir<span>${FUSAO[q]} de ferro</span>`));for(const k in GEAR){const c=custoG(k,S.gear[k]);compra('g-'+k,S.ferro>=c,`Forjar<span>${f(c)} de ferro</span>`)}}
 if(aba=='exped')S.exp.forEach((e,i)=>{const r=falta(e);if(!u('eb'+i))return;u('eb'+i).style.width=(1-r/(e.dur*3600))*100+'%';u('et'+i).textContent=`${r?`Volta em ${dur(r)}`:'Voltou'} com ${qtd(e.k,e.q)}`;compra('ev'+i,true,r?'Cancelar':'Receber')});
 if(aba=='mare'){const s=salDe(S.max);compra('mr',s>0,s?`Deixar voltar<span>ganha ${s} de sal</span>`:'Só na braça 30');for(const k in MEM){const n=S.mem[k],c=custoM(n);compra('m-'+k,n<MEM[k].m&&S.sal>=c,n>=MEM[k].m?'Completo':`Lembrar<span>${c} de sal</span>`)}}
 const T=tem();for(const k in MENU){el('n-'+k).classList.toggle('tem',MENU[k][1].some(([a])=>T[a]));if(k==menu)for(const[a]of MENU[k][1])$('t-'+a)?.classList.toggle('tem',!!T[a])}
}
const dlg=$('dlg');
const D=(t,p,b)=>{dlg.className='';dlg.innerHTML=`<h2 id="dt">${t}</h2>${p}<div class="bots">${b||'<button class="b" data-a="fecha">Continuar</button>'}</div>`;if(!dlg.open)dlg.showModal()};
function apresenta(h,titulo,extra,mais){const q=HAB[h.id],e=1+(S.her[h.id]-1)*.3,x={d:h.d*e,v:h.v*e},big=CORPO[h.id]?`<img class="corpo" alt="${h.n}" src="${CORPO[h.id]}">`:h.arte?`<img class="corpo inteiro" alt="${h.n}" src="img/figuras/${h.id}.webp">`:`<img class="px corpo" alt="${h.n}" src="${url('pe'+h.id,spritePessoa(h.id,'parado',0).s)}">`;
 dlg.className='novo';dlg.innerHTML=`<p class="faixa">${ico('coroa')}<span>${titulo}</span></p><div class="moldura" style="--c:${RAR[h.r].c}"><div class="raios ${CORPO[h.id]?'arte':''}">${big}</div><div class="info"><div class="nome"><h2 id="dt">${h.n}</h2><p class="rar">${RAR[h.r].n}</p></div><p class="sobre">${h.of[0].toUpperCase()+h.of.slice(1)}. ${extra}</p>
 <div class="dados"><dl><dt>${ico('vida')}Vida</dt><dd>${f(x.v)}</dd><dt>${ico('poder')}Poder</dt><dd>${f(poder(x))}</dd><dt>${ico('raio')}Habilidade</dt><dd>a cada ${q[3]} s</dd></dl>${CORPO[h.id]?`<img class="mini" alt="" src="img/figuras/${h.id}.webp">`:''}</div>
 <div class="hab">${ico({cura:'onda',golpe:'poder',furia:'raio',escudo:'traje',atordoa:'coroa'}[q[1]])}<div><b>${q[0]}</b><p>${HTX[q[1]](q[2]).replace(/^./,c=>c.toUpperCase())}.</p></div></div><div class="hab">${ico('corda')}<div><b>Na corda</b><p>${h.tx}.</p></div></div>
 <div class="bots"><button class="b" data-a="fecha">Confirmar</button>${mais?`<button class="b2" data-a="abre">Abrir outra (${f(S.garrafas)})</button>`:''}</div></div></div>`;if(!dlg.open)dlg.showModal()}
const refaz=()=>{R=rodada(S,R.modo)};
const vaiPara=(m,a)=>{aberto=true;menu=m;aba=a;sel=-1;trecho=null;if(a=='diario')S.lidas=DIA.filter(p=>p[0]<=S.rec).length;$('aba').scrollTop=0;rp();mede()};const fechaP=()=>{aberto=false;sel=-1;rp();mede()};
const AZ={
 fecha(){dlg.close()},lote(){lote=lote==1?10:lote==10?0:1;rp()},
 bicho(){vaiPara('equipe','filhotes')},
 slot(b){const i=+b.dataset.i;if(aba!='corda'||!aberto){aberto=true;menu='equipe';aba='corda';sel=i;rp();return}if(sel<0)sel=i;else{if(sel!=i){[S.corda[sel],S.corda[i]]=[S.corda[i],S.corda[sel]];refaz()}sel=-1}rp()},
 poe(b){const h=b.dataset.h;if(!livres(S).some(q=>q.id==h))return;const v=sel>=0?sel:S.corda.indexOf(null);if(v<0)return D('Corda cheia','<p>Toque primeiro em quem vai sair e depois escolha quem entra.</p>');S.corda[v]=h;sel=-1;refaz();rp()},
 tira(){S.corda[sel]=null;sel=-1;refaz();rp()},
 montar(){const a=S.corda.join();montaMelhor(S);sel=-1;if(a!=S.corda.join())refaz();salva();rp();diz('Equipe montada')},
 niv(b){const i=+b.dataset.i,q=quantos(i);if(S.conchas<q.c||!S.corda[i])return;S.conchas-=q.c;S.niv[i]+=q.k;recalc(S,R);toca('compra',S.cfg);up()},
 gear(b){const k=b.dataset.k,c=custoG(k,S.gear[k]);if(S.ferro<c)return;S.ferro-=c;S.gear[k]++;toca('compra',S.cfg);rp()},
 mem(b){const k=b.dataset.k,c=custoM(S.mem[k]);if(S.sal<c||S.mem[k]>=MEM[k].m)return;S.sal-=c;S.mem[k]++;toca('compra',S.cfg);rp()},
 abre(){const a=S.corda.join(),r=abre(S);if(!r)return;if(a!=S.corda.join())refaz();salva();rp();toca('garrafa',S.cfg);apresenta(r.h,r.nova?'Personagem novo!':'Bilhete repetido',r.nova?'':'Essa pessoa ficou 30% mais forte.',S.garrafas>0)},
 ficha(b){const h=HID[b.dataset.h],q=HAB[h.id];apresenta(h,'Tripulação','',false)},
 melhor(){equipaMelhor(S);rp()},limpa(){const g=desmancha(S,0);rp();D('Desmanchado',`<p>${g?`Rendeu ${g} de ferro velho. Itens em uso ou melhorados ficaram.`:'Não tem item Raso solto.'}</p>`)},
 filtra(b){filtro=b.dataset.k;rp()},
 item(b){const it=S.itens.find(x=>x.i==b.dataset.i);if(!it)return;itSel=it.i;if(largo()&&aba=='itens'){rp();return}dlg.className='det';dlg.innerHTML=ficha(it)+'<button class="b2" data-a="fecha">Fechar</button>';if(!dlg.open)dlg.showModal()},
 veste(b){const it=S.itens.find(x=>x.i==b.dataset.i);if(!it)return;for(const e of Object.values(S.eq))if(e[it.s]==it.i)delete e[it.s];(S.eq[b.dataset.h]??={})[it.s]=it.i;rp();dlg.close()},
 mais(b){const it=S.itens.find(x=>x.i==b.dataset.i);if(!it||it.p>9||S.ferro<custoI(it))return;S.ferro-=custoI(it);it.p++;vira(S);S.dia.forja++;toca('compra',S.cfg);rp();AZ.item(b)},
 quebra(b){const it=S.itens.find(x=>x.i==b.dataset.i);if(it&&!usando(S,it.i)){S.itens=S.itens.filter(x=>x!=it);S.ferro+=SUCATA[it.r]}rp();dlg.close()},
 funde(b){const it=funde(S,+b.dataset.r);if(!it)return;vira(S);S.dia.forja++;toca('item',S.cfg);rp();D('Saiu do fogo',cartao(it))},
 choca(){const q=choca(S);if(!q)return;toca('garrafa',S.cfg);rp();D(FIL[q.k].n,`<div class="foto">${imgF(q.k)}</div><p>${q.nova?'Nasceu e já quer ir junto.':'Mais um igual: o bônus aumentou.'} Dá +${pct(bonF(S,q.k))} ${FIL[q.k].tx}.</p>`)},
 segue(b){const k=+b.dataset.k;if(S.fil[k])S.segue=k;rp()},
 mapa(b){trecho=Math.max(0,(trecho??Math.floor((S.braca-1)/10))+ +b.dataset.n);rp()},
 vai(b){const d=+b.dataset.d;if(d>S.max||d%10==0)return;S.fica=d==S.max?0:d;S.braca=d;S.kills=0;S.preso=0;R=rodada(S);rp()},
 front(){S.fica=0;S.braca=S.max;S.kills=0;S.preso=0;trecho=null;R=rodada(S);rp()},
 poco(){aberto=false;R=rodada(S,{k:'poco',n:S.poco+1});rp()},nau(b){const i=+b.dataset.i;if(S.nau[i].dia==hoje())return;aberto=false;R=rodada(S,{k:'nau',i,w:0});rp()},
 exped(b){const k=b.dataset.k,n=+b.dataset.n;D(EXP.find(x=>x.k==k).n,`<p>Quem vai passar ${n} horas fora?</p><div class="grade">${livres(S).map(h=>`<button class="peca" style="--c:${RAR[h.r].c}" data-a="manda" data-h="${h.id}" data-k="${k}" data-n="${n}">${imgR(h.id)}<b>${h.n}</b><small>Traz ${qtd(k,rendeExp(S,k,n,h.r))}</small></button>`).join('')}</div>`,'<button class="b2" data-a="fecha">Voltar</button>')},
 manda(b){manda(S,b.dataset.h,b.dataset.k,+b.dataset.n);salva();rp();dlg.close()},
 volta(b){const i=+b.dataset.i,e=S.exp[i];if(!e)return;if(falta(e)>0)return D('Cancelar expedição?',`<p>${HID[e.h].n} volta agora, sem trazer nada.</p>`,`<button class="b" data-a="chama" data-h="${e.h}">Chamar de volta</button><button class="b2" data-a="fecha">Deixar ir</button>`);recebe(S,i);toca('item',S.cfg);salva();rp();D(`${HID[e.h].n} voltou`,`<p>Trouxe ${qtd(e.k,e.q)}.</p>`)},
 chama(b){S.exp=S.exp.filter(e=>e.h!=b.dataset.h);salva();rp();dlg.close()},
 login(){const g=pegaLogin(S);if(!g)return;toca('garrafa',S.cfg);salva();rp();D('Prêmio do dia',`${Object.entries(g).filter(([k])=>k!='item').map(([k,v])=>`<p><b>${qtd(k,v)}</b></p>`).join('')}${g.item?cartao(g.item):''}`)},
 pega(b){const m=MIS.find(x=>x.k==b.dataset.k);vira(S);if(!m||S.dia[m.k]<m.m||S.dia.pego.includes(m.k))return;S.dia.pego.push(m.k);S[m.g]+=m.q(S);toca('item',S.cfg);salva();rp()},
 mare(){if(!salDe(S.max))return;D('A água vai subir',`<p>Você ganha ${salDe(S.max)} de sal e perde as conchas, os reforços da corda e as ${S.max} braças andadas.</p>`,'<button class="b" data-a="mare2">Deixar voltar</button><button class="b2" data-a="fecha">Ainda não</button>')},
 mare2(){const s=mare(S);if(!s)return;R=rodada(S);salva();rp();D('Acordamos na praia',`<p>Molhados, amarrados na mesma corda e com ${s} de sal no bolso. O mar foi embora de novo.</p>`)},
 ajustes(){const c=S.cfg,ck=(k,n)=>`<label>${n}<input type="checkbox" id="c-${k}" data-cfg="${k}" ${c[k]?'checked':''}></label>`;D('Ajustes',`<div class="opcoes">${ck('som','Som')}<label>Volume<input type="range" id="c-vol" data-cfg="vol" min="0" max="100" value="${c.vol}"></label>${ck('num','Números de dano')}${ck('tremor','Tremor nos golpes')}</div>
<h3 style="margin-top:14px">Desmanchar ao cair</h3><div class="opcoes">${Object.keys(SLO).map(k=>`<label>${SLO[k].n}<select id="a-${k}" data-auto="${k}">${['Nada','Raso','Até Meia-água','Até Fundo'].map((n,i)=>`<option value="${i}" ${S.auto[k]==i?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}</div>
<h3 style="margin-top:14px">Seu save</h3><p class="no">${aceite=='accepted'?'Fica guardado só neste navegador.':'Você não aceitou guardar dados, então o progresso some ao fechar a página.'} Copie o código para não perder ou para levar a outro aparelho.</p><div class="bots"><button class="b2" data-a="exp">Copiar</button><button class="b2" data-a="imp">Colar</button><button class="b2" data-a="zera">Começar do zero</button></div>`,'<button class="b" data-a="fecha">Pronto</button>')},
 async exp(){salva();const c=btoa(JSON.stringify(S));let ok=0;try{await navigator.clipboard.writeText(c);ok=1}catch{}D(ok?'Save copiado':'Copie o código',`<p>${ok?'Guarde este código num lugar seguro.':'Selecione tudo e copie.'}</p><textarea readonly aria-label="Código do save">${c}</textarea>`)},
 imp(){D('Colar save','<p>Isso troca o progresso atual pelo do código.</p><textarea id="cod" aria-label="Código do save"></textarea><p id="err" role="alert"></p>','<button class="b" data-a="imp2">Carregar</button><button class="b2" data-a="fecha">Cancelar</button>')},
 imp2(){let o=null;try{if($('cod').value.length>3e5)throw 0;o=conserta(JSON.parse(atob($('cod').value.trim())))}catch{}if(!o){$('err').textContent='Esse código não é um save válido. Confira se copiou inteiro.';return}S=o;sel=-1;R=rodada(S);salva();rp();dlg.close()},
 zera(){D('Começar do zero','<p>Apaga todo o progresso deste navegador, inclusive tripulação e sal. Não dá para desfazer.</p>','<button class="b" data-a="zera2">Apagar tudo</button><button class="b2" data-a="fecha">Cancelar</button>')},
 zera2(){S=novo();R=rodada(S);menu='equipe';aba='corda';sel=-1;salva();rp();dlg.close()},
 // Modo barra: janelinha por cima de tudo onde o navegador deixa; senão, só a luta na tela
 async barra(){
  if(window.top===window&&window.documentPictureInPicture){try{pip=await documentPictureInPicture.requestWindow({width:760,height:190});const l=pip.document.createElement('link');l.rel='stylesheet';l.href=new URL('css/estilo.css',location.href).href;pip.document.head.append(l);pip.document.documentElement.style.background='#050a22';pip.document.body.append(cena);cena.classList.add('solto');pip.document.addEventListener('click',clica);pip.addEventListener('resize',mede);pip.addEventListener('pagehide',()=>{cena.classList.remove('solto');$('lar').append(cena);pip=null;mede()});pip.requestAnimationFrame(quadro);setTimeout(mede,300);return}catch{pip=null}}
  document.body.classList.add('barra');cena.classList.add('solto');$('sai').hidden=false;mede()}
};
function clica(e){const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.id=='ck-sim'||b.id=='ck-nao')return escolhe(b.id=='ck-sim'?'accepted':'rejected');if(b.id=='ck-abre')return mostraAviso();
 if(b.id=='sai'){document.body.classList.remove('barra');cena.classList.remove('solto');b.hidden=true;mede();return}
 if(b.id=='desce'){if(R.modo)R=rodada(S);else{S.preso=0;S.kills=0}up();return}
 if(b.id=='fecha'||b.id=='voltar'){fechaP();$('n-'+menu).focus();return}
 if(b.dataset.menu&&aberto&&menu==b.dataset.menu)return fechaP();
 if(b.dataset.menu)return vaiPara(b.dataset.menu,MENU[b.dataset.menu][1][0][0]);
 if(b.dataset.aba)return vaiPara(menu,b.dataset.aba);
 if(b.dataset.a)AZ[b.dataset.a](b)}
document.addEventListener('click',clica);
document.addEventListener('input',e=>{const c=e.target.dataset.cfg,a=e.target.dataset.auto;if(c){S.cfg[c]=e.target.type=='checkbox'?+e.target.checked:+e.target.value;if(c=='som'||c=='vol')toca('item',S.cfg);salva()}if(e.target.id=='ordem'){ordem=e.target.value;rp()}if(a){S.auto[a]=+e.target.value;salva()}});

// ---------- tempo ----------
function volta(seg){const r=fora(S,seg);if(seg>120&&r.mortes)D('A corda aguentou',`<p>Você ficou ${dur(seg)} fora${seg>r.lim?`, e a corda rende até ${dur(r.lim)}`:''}. A equipe venceu ${f(r.mortes)} criaturas e juntou:</p><p style="margin-top:8px"><b>${f(r.conchas)} conchas</b><br><b>${f(r.ferro)} de ferro velho</b></p>`)}
const COR={golpe:'#fff',cura:'#8fe39a',furia:'#ecf24d',escudo:'#5fc9d8',atordoa:'#ecf24d'};
const linhas=[];const conta=(i,t,c)=>{linhas.push(`<p style="color:${c}">${i}${t}</p>`);if(linhas.length>3)linhas.shift();$('registro').innerHTML=linhas.join('')};
let somaD=0,tempoD=0;const achou=(i,t)=>{$('achado').innerHTML=i+t;$('achado').hidden=false};
function eventos(){const c=S.cfg,Y=n=>base()-n*U();for(const e of R.ev){const x=posX(e.i||0),ex=posE(),alto=Y(R.en.ch?84:58);
 if(e.k=='golpe'){somaD+=e.d;anim[e.i]=1;dor=1;sopra(f(e.d),ex,alto,e.cr?'#ecf24d':'#fff',e.cr?17:12);solta(ex-30*sc,Y(20),e.cr?'#ecf24d':'#fff',e.cr?10:4);if(e.cr)treme=1;toca(e.cr?'critico':'golpe',c)}
 if(e.k=='apanhou'){sopra('-'+f(e.d),x,Y(52),'#ff9c8a',12);solta(x,Y(20),'#ff9c8a',4);toca('apanhou',c)}
 if(e.k=='hab'){conta(ico('amuleto'),`${curto(S.corda[e.i])} usou ${e.n}`,'#d9a6ff');sopra(e.n,x,Y(66),COR[e.t],12);solta(x,Y(20),COR[e.t],12,70);toca('habilidade',c)}
 if(e.k=='morreu'){if(performance.now()-tempoD>2500){tempoD=performance.now();conta(ico('arma'),`+${f(somaD)} de dano da equipe`,'#7fe3a4');conta(ico('conchas'),`+${f(e.g)} conchas`,'#ffcf5c')}somaD=0;sopra('+'+f(e.g),ex,Y(24),'#ecf24d',e.ch?20:13);solta(ex,Y(18),'#f4a98a',e.ch?40:12,e.ch?120:60);toca('morreu',c)}
 if(e.k=='item'&&!e.it.suc){achou(imgI(e.it.s,e.it.r),SLO[e.it.s].nm[e.it.r]);sopra(SLO[e.it.s].nm[e.it.r],ex,Y(12),RAR[e.it.r].c,13);toca('item',c);if(aba=='itens'&&!dlg.open)rp()}
 if(e.k=='garrafa'){achou(ico('garrafas'),'+1 garrafa');diz('Você ganhou uma garrafa.');sopra('Garrafa!',W/2,H*.45,'#bdf0ee',20);toca('garrafa',c)}
 if(e.k=='aviso'&&aba=='poco'&&!dlg.open)rp();
 if(e.k=='aviso')sopra(e.s,W/2,H*.35,'#fff',18);
 if(e.k=='perdeu'){diz(e.ch?'O guardião venceu. A equipe recuou.':'A equipe recuou uma braça.');sopra(e.ch?'O guardião segurou':'Recuar!',W/2,H*.45,'#fff',18);toca('perdeu',c)}
 if(e.k=='desceu'){toca('desceu',c);if(aba=='mapa'&&!dlg.open)rp()}}R.ev.length=0}
function passo(){const n=performance.now();let dt=(n-ult)/1000;ult=n;const p=(Date.now()-S.t)/1000;
 if(dt>20||p>60&&salvo){volta(Math.max(dt,p));salva();up();return}
 S.est.seg+=dt;let r=dt;while(r>0){const q=Math.min(.1,r);tick(S,R,q);r-=q;if(R.fim)break}
 eventos();if(R.fim){const F=R.fim,M=R.modo;R=rodada(S);salva();if(!dlg.open)rp();if(F.ok)D(`${NAU[M.i].n} vencida`,`<p>${F.fe} de ferro velho e três itens:</p><div class="grade">${F.it.map(it=>it.suc?`<p>${SLO[it.s].nm[it.r]}, desmanchado</p>`:cartao(it)).join('')}</div>`)}
 up();if((salvo+=dt)>5){salvo=.1;salva()}}
let uq=0;function quadro(n){desenha(Math.max(0,Math.min(.05,(n-uq)/1000||0)));uq=n;(pip||window).requestAnimationFrame(quadro)}
function comeca(d){
 let o=null;try{o=conserta(JSON.parse(localStorage.getItem(KEY)))}catch{}
 const h=conserta(d?.S);if(h&&(!o||h.t>=o.t))o=h;S=o||novo();R=rodada(S);
 if(o){const s=(Date.now()-S.t)/1000;if(s>10)volta(s)}
 mede();rp();salva();if(!aceite||location.hash=='#cookies')$('aviso').hidden=false;ult=performance.now();setInterval(passo,100);requestAnimationFrame(quadro);
 addEventListener('pagehide',salva);document.addEventListener('visibilitychange',()=>{if(document.hidden)salva()});
 window.claude?.hot?.snapshot?.(()=>{salva();return{S}});
}
window.claude?.hot?.ready?window.claude.hot.ready(comeca):comeca(window.claude?.hot?.data??{});
}
