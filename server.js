const http=require('http');
const HTML="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Panorama CH</title><style>\nbody{margin:0;background:#111;color:#eee;font-family:Arial,sans-serif}header{background:#f5820b;color:#111;padding:14px 20px;display:flex;justify-content:space-between;font-weight:bold}\nmain{max-width:1200px;margin:auto;padding:16px}.cot{display:flex;gap:10px;flex-wrap:wrap}.card{background:#1d1d1d;border:1px solid #333;border-radius:8px;padding:12px}\n.pos{color:#35d05a}.neg{color:#ff4d4d}.alto{color:#ff4d4d}.acoes{color:#35d05a}.medio{color:#f5a623}\nli{margin:10px 0}a{color:#eee;text-decoration:none}small{color:#aaa}\n</style></head><body>\n<header><span>PANORAMA CH</span><span id=\"google_translate_element\"></span><span id=\"relogio\"></span></header>\n<main><section class=\"cot\" id=\"cotacoes\"></section>\n<h2>Manchetes \u2014 FinancialJuice</h2><ul id=\"manchetes\"></ul>\n<h2>Agenda EUA \u2014 alto impacto</h2><ul id=\"agenda\"></ul>\n<p><small>Fontes p\u00fablicas gratuitas, com atraso de minutos. Pre\u00e7o de operar \u00e9 o do NinjaTrader.</small> <button onclick=\"carregar()\" style=\"background:#f5820b;border:0;border-radius:6px;padding:6px 12px;font-weight:bold;cursor:pointer\">Atualizar agora</button> <small id=\"atualizado\"></small></p></main>\n<script>\nfunction relogio(){const f=z=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:z});document.getElementById('relogio').textContent='Bras\u00edlia '+f('America/Sao_Paulo')+' \u00b7 Nova York '+f('America/New_York');}\nasync function carregar(){const d=await (await fetch('/api/dados')).json();document.getElementById('atualizado').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR');\ndocument.getElementById('cotacoes').innerHTML=d.cotacoes.map(c=>`<div class=\"card\"><b>${c.nome}</b><br>${c.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})} <span class=\"${c.variacao>=0?'pos':'neg'}\">${c.variacao.toFixed(2)}%</span></div>`).join('');\ndocument.getElementById('manchetes').innerHTML=d.manchetes.map(m=>`<li><b class=\"${m.impacto.toLowerCase()}\">${m.impacto}</b> <a href=\"${m.link}\" target=\"_blank\">${m.titulo}</a> <small>${new Date(m.hora).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></li>`).join('');\ndocument.getElementById('agenda').innerHTML=(d.agenda.length?d.agenda:[{hora:'',evento:'Sem evento de alto impacto na fonte nesta semana (fim de semana ou fonte fora do ar). Atualiza sozinho.',previsao:'',anterior:''}]).map(e=>`<li>${(e.hora?new Date(e.hora).toLocaleString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'')} \u2014 ${e.evento} <small>previs\u00e3o ${e.previsao||'-'} \u00b7 anterior ${e.anterior||'-'}</small></li>`).join('');}\nrelogio();setInterval(relogio,30000);carregar();setInterval(carregar,60*1000);\n</script><script>document.cookie='googtrans=/en/pt;path=/';function googleTranslateElementInit(){new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'pt',autoDisplay:true},'google_translate_element');}</script><script src=\"//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit\"></script></body></html>\n";
const traducoes={};
const PORT=process.env.PORT||3000;
let cache={quando:0,manchetes:[],cotacoes:[],agenda:[]};
const strip=s=>s.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').trim();
async function texto(url){const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0'}});if(!r.ok)throw new Error(url+' '+r.status);return r.text();}
async function manchetes(){
 const xml=await texto('https://www.financialjuice.com/feed.ashx?xy=rss');
 return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,60).map(m=>{
  const b=m[1],g=t=>{const x=b.match(new RegExp('<'+t+'>([\\s\\S]*?)</'+t+'>'));return x?strip(x[1]):'';};
  const titulo=g('title');
  const impacto=/fed|fomc|powell|cpi|inflation|payroll|jobs|gdp|rate/i.test(titulo)?'ALTO':/\$[A-Z]{1,5}|earnings|nvidia|apple|microsoft|tesla|amazon|meta|alphabet/i.test(titulo)?'ACOES':'MEDIO';
  return {titulo:titulo.replace(/^FinancialJuice:\s*/,''),link:g('link'),hora:g('pubDate'),impacto};
 });
}
async function traduzir(lista){
 for(const m of lista.slice(0,30)){
  if(traducoes[m.titulo]){m.titulo=traducoes[m.titulo];continue;}
  try{const u='https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q='+encodeURIComponent(m.titulo);
   const j=await (await fetch(u,{headers:{'User-Agent':'Mozilla/5.0'}})).json();
   const t=j[0].map(x=>x[0]).join(''); if(t){traducoes[m.titulo]=t;m.titulo=t;}}catch(e){}
 }
 return lista;
}
async function cotacoes(){
 const simbolos=[['NQ=F','Nasdaq Futuro'],['ES=F','S&P Futuro'],['DX-Y.NYB','DXY'],['^TNX','Juros 10 anos'],['GC=F','Ouro'],['CL=F','Petroleo'],['^VIX','VIX'],['USDBRL=X','Dolar']];
 const out=[];
 for(const [s,nome] of simbolos){
  try{const j=await (await fetch('https://query1.finance.yahoo.com/v8/finance/chart/'+encodeURIComponent(s)+'?range=1d&interval=5m',{headers:{'User-Agent':'Mozilla/5.0'}})).json();
   const m=j.chart.result[0].meta,preco=m.regularMarketPrice,ant=m.chartPreviousClose;
   out.push({nome,preco,variacao:ant?((preco-ant)/ant*100):0});}catch(e){}
 }
 return out;
}
async function agenda(){
 const nomes={'CPI m/m':'CPI (inflacao) mensal','Core CPI m/m':'CPI nucleo mensal','PPI m/m':'PPI mensal','Core PPI m/m':'PPI nucleo mensal','Non-Farm Employment Change':'Payroll (empregos)','Unemployment Rate':'Taxa de desemprego','Federal Funds Rate':'Juros do Fed','FOMC Statement':'Comunicado do FOMC','FOMC Press Conference':'Coletiva do Fed','Advance GDP q/q':'PIB avancado trimestral','Retail Sales m/m':'Vendas no varejo mensal','Core Retail Sales m/m':'Vendas no varejo nucleo','ISM Manufacturing PMI':'ISM industrial','ISM Services PMI':'ISM servicos','Unemployment Claims':'Pedidos de seguro-desemprego','JOLTS Job Openings':'Vagas JOLTS','ADP Non-Farm Employment Change':'ADP empregos','PCE Price Index m/m':'PCE mensal','Core PCE Price Index m/m':'PCE nucleo mensal'};
 const arruma=lista=>lista.filter(e=>e.country==='USD'&&(e.impact==='High'||e.impact==='Medium'))
  .map(e=>({hora:e.date,evento:nomes[e.title]||e.title,impacto:e.impact,previsao:e.forecast,anterior:e.previous}))
  .sort((x,y)=>new Date(x.hora)-new Date(y.hora)).slice(0,20);
 try{const j=await (await fetch('https://nfs.faireconomy.media/ff_calendar_thisweek.json',{headers:{'User-Agent':'Mozilla/5.0'}})).json();
  const r=arruma(j); if(r.length)return r; throw new Error('vazio');}catch(e){}
 try{const xml=await texto('https://nfs.faireconomy.media/ff_calendar_thisweek.xml');
  const lista=[...xml.matchAll(/<event>([\s\S]*?)<\/event>/g)].map(m=>{const b=m[1],g=t=>{const x=b.match(new RegExp('<'+t+'>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/'+t+'>'));return x?strip(x[1]):'';};
   const d=g('date').split('-'),h=g('time');
   return {title:g('title'),country:g('country'),impact:g('impact'),forecast:g('forecast'),previous:g('previous'),date:d[2]+'-'+d[0]+'-'+d[1]+' '+h};});
  return arruma(lista);}catch(e){return[];}
}
async function atualizar(){
 if(Date.now()-cache.quando<60*1000)return cache;
 const [m,c,a]=await Promise.allSettled([manchetes().then(traduzir),cotacoes(),agenda()]);
 cache={quando:Date.now(),manchetes:m.status==='fulfilled'?m.value:cache.manchetes,cotacoes:c.status==='fulfilled'?c.value:cache.cotacoes,agenda:a.status==='fulfilled'?a.value:cache.agenda};
 return cache;
}
const servidor=http.createServer(async(req,res)=>{
 if(req.url==='/api/dados'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(await atualizar()));return;}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(HTML);
});
servidor.listen(PORT,()=>console.log('Panorama CH em http://localhost:'+PORT));
