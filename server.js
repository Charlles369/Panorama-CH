const http=require('http');
const HTML="<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Panorama CH</title><style>\nbody{margin:0;background:#111;color:#eee;font-family:Arial,sans-serif}header{background:#f5820b;color:#111;padding:14px 20px;display:flex;justify-content:space-between;font-weight:bold}\nmain{max-width:1200px;margin:auto;padding:16px}.cot{display:flex;gap:10px;flex-wrap:wrap}.card{background:#1d1d1d;border:1px solid #333;border-radius:8px;padding:12px}\n.pos{color:#35d05a}.neg{color:#ff4d4d}.alto{color:#ff4d4d}.acoes{color:#35d05a}.medio{color:#f5a623}\nli{margin:10px 0}a{color:#eee;text-decoration:none}small{color:#aaa}\n</style></head><body>\n<header><span>PANORAMA CH</span><span id=\"relogio\"></span></header>\n<main><section class=\"cot\" id=\"cotacoes\"></section>\n<h2>Manchetes \u2014 FinancialJuice</h2><ul id=\"manchetes\"></ul>\n<h2>Agenda EUA \u2014 alto impacto</h2><ul id=\"agenda\"></ul>\n<p><small>Fontes p\u00fablicas gratuitas, com atraso de minutos. Pre\u00e7o de operar \u00e9 o do NinjaTrader.</small></p></main>\n<script>\nfunction relogio(){const f=z=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:z});document.getElementById('relogio').textContent='Bras\u00edlia '+f('America/Sao_Paulo')+' \u00b7 Nova York '+f('America/New_York');}\nasync function carregar(){const d=await (await fetch('/api/dados')).json();\ndocument.getElementById('cotacoes').innerHTML=d.cotacoes.map(c=>`<div class=\"card\"><b>${c.nome}</b><br>${c.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})} <span class=\"${c.variacao>=0?'pos':'neg'}\">${c.variacao.toFixed(2)}%</span></div>`).join('');\ndocument.getElementById('manchetes').innerHTML=d.manchetes.map(m=>`<li><b class=\"${m.impacto.toLowerCase()}\">${m.impacto}</b> <a href=\"${m.link}\" target=\"_blank\">${m.titulo}</a> <small>${new Date(m.hora).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></li>`).join('');\ndocument.getElementById('agenda').innerHTML=d.agenda.map(e=>`<li>${new Date(e.hora).toLocaleString('pt-BR')} \u2014 ${e.evento} <small>previs\u00e3o ${e.previsao||'-'} \u00b7 anterior ${e.anterior||'-'}</small></li>`).join('');}\nrelogio();setInterval(relogio,30000);carregar();setInterval(carregar,5*60*1000);\n</script></body></html>\n";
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
  return {titulo,link:g('link'),hora:g('pubDate'),impacto};
 });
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
 try{const j=await (await fetch('https://nfs.faireconomy.media/ff_calendar_thisweek.json',{headers:{'User-Agent':'Mozilla/5.0'}})).json();
  return j.filter(e=>e.country==='USD'&&e.impact==='High').slice(0,20).map(e=>({hora:e.date,evento:e.title,previsao:e.forecast,anterior:e.previous}));}catch(e){return[];}
}
async function atualizar(){
 if(Date.now()-cache.quando<5*60*1000)return cache;
 const [m,c,a]=await Promise.allSettled([manchetes(),cotacoes(),agenda()]);
 cache={quando:Date.now(),manchetes:m.status==='fulfilled'?m.value:cache.manchetes,cotacoes:c.status==='fulfilled'?c.value:cache.cotacoes,agenda:a.status==='fulfilled'?a.value:cache.agenda};
 return cache;
}
const servidor=http.createServer(async(req,res)=>{
 if(req.url==='/api/dados'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(await atualizar()));return;}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(HTML);
});
servidor.listen(PORT,()=>console.log('Panorama CH em http://localhost:'+PORT));
