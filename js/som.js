'use strict';
/* som.js: efeitos gerados na hora, sem nenhum arquivo de áudio. */
let audio=null,ultSom=0;
const SONS={golpe:[190,90,.05,'square',.35],critico:[320,120,.1,'square',.5],apanhou:[110,60,.09,'sawtooth',.35],morreu:[420,760,.09,'triangle',.5],habilidade:[380,900,.16,'triangle',.5],item:[620,1240,.14,'square',.35],garrafa:[520,1560,.28,'triangle',.7],desceu:[260,520,.2,'triangle',.6],perdeu:[240,70,.4,'sawtooth',.4],compra:[500,700,.05,'square',.35]};
function toca(n,cfg){
 if(!cfg.som||!cfg.vol)return;
 const A=window.AudioContext;if(!A)return;
 if(!audio){if(!navigator.userActivation||navigator.userActivation.hasBeenActive)audio=new A;else return}
 if(audio.state=='suspended')audio.resume().catch(()=>{});
 const t=audio.currentTime;if(n=='golpe'&&t-ultSom<.12)return;ultSom=t;
 const[a,b,d,tipo,v]=SONS[n],o=audio.createOscillator(),g=audio.createGain();
 o.type=tipo;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
 g.gain.setValueAtTime(v*cfg.vol/100*.25,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.02);
}
