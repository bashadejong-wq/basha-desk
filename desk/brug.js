// Zelfde pagina's als op de Mac. Alles loopt via de gekoppelde telefoon.
'use strict';
(()=>{const P=parent.BRUG,cb={},zet=(k)=>(f)=>{cb[k]=f},niks=()=>{};let nu={topic:'EURUSD',start:null};
const stand=(s)=>{nu=s;cb.stand&&cb.stand({...s,panelOpen:true})};
window.desk={vraag:async(a,x)=>{try{if(a==='status')return{ok:{ingelogd:true,versie:'telefoon',claude:false}};if(a!=='rpc')return{ok:null};const v=x.naam==='munt'||x.naam==='topic'?undefined:P.vers(x.naam);return{ok:v!==undefined?v:await P.api(x.naam,x.arg)}}catch(e){return{fout:e.message}}},
 kies:(t)=>stand({topic:t,start:null}),start:(p)=>stand({topic:nu.topic,start:p||'start'}),paneel:niks,breed:niks,herlaad:niks,terug:niks,nood:niks,lijst:niks,kanTerug:(v)=>P.kan(v),extern:(u)=>{if(/^https:/.test(u))parent.open(u,'_blank','noopener')},
 opStand:zet('stand'),opTerug:zet('terug'),opNood:zet('nood'),opKanTerug:zet('kan'),opFout:zet('fout'),opChart:zet('chart'),opClaude:zet('claude'),opMelding:zet('melding'),opLijst:zet('lijst')};
window.terugD=()=>cb.terug&&cb.terug();window.standD=stand;
document.addEventListener('DOMContentLoaded',()=>{const m=document.getElementById('m'),W=/^(Maak een tradekaart|Bespreek|Vraag Claude|Vraag het|Maak er een idee)/;
 new MutationObserver(()=>{for(const b of m.querySelectorAll('button')){const t=b.textContent.trim();if(W.test(t))b.hidden=true;else if(t==='Naar de chart')b.textContent='Het hele verhaal'}}).observe(m,{childList:true,subtree:true})})})();
