// Panorama CH - servidor unico, sem dependencias. Pagina embutida.
const http = require('http');
const PORT = process.env.PORT || 3000;

const HTML = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Panorama CH</title><link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#0d1117"><link rel="icon" href="/icone-192.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><link rel="apple-touch-icon" href="/icone-192.png"><style>
*{box-sizing:border-box}body{margin:0;background:#0d1117;color:#e6edf3;font-family:Arial,sans-serif}
header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:14px 20px;border-bottom:3px solid #f5820b}
header b{color:#f5820b;font-size:22px}#relogio{color:#9fb0c0;padding-top:5px}
main{max-width:1680px;margin:auto;padding:12px}
#essencial{background:#13202e;border-left:4px solid #35d05a;border-radius:8px;padding:12px;margin-bottom:12px}
#essencial small{color:#35d05a;font-weight:bold;letter-spacing:1px}
.cot{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.card{background:#1d2733;border-radius:8px;padding:10px 12px;color:#e6edf3;text-decoration:none;min-width:118px}
.card:hover{outline:1px solid #f5820b}.pos{color:#35d05a}.neg{color:#ff4d4d}
.grid{align-items:start;display:grid;grid-template-columns:repeat(5,1fr);gap:10px}#acoes-bloco{grid-column:span 2}#manchetes-bloco{grid-column:span 1}#agenda-bloco{grid-column:span 2}@media(max-width:900px){.grid{grid-template-columns:1fr}#acoes-bloco,#manchetes-bloco,#agenda-bloco{grid-column:span 1}}
section{background:#1c1c1e;border:1px solid #333;border-radius:14px;padding:14px;box-shadow:0 4px 18px rgba(0,0,0,.35)}section h2{text-align:center}section h2:before{content:'▣ ';color:#ff3b30}.mover{float:right;background:#333;color:#fff;border:0;border-radius:8px;padding:4px 8px;cursor:pointer;margin-left:4px}
h2{margin:0 0 10px;font-size:18px}ul{list-style:none;margin:0;padding:0}li{margin:10px 0;line-height:1.35}
li a{color:#e6edf3;text-decoration:none}li a:hover{color:#f5820b}small{color:#9fb0c0}
.alto{color:#ff4d4d}.acoes{color:#35d05a}.medio{color:#f5a623}
.filtros{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.filtros button{background:transparent;color:#e6edf3;border:1px solid #3a4a5c;border-radius:14px;padding:4px 11px;cursor:pointer}
.filtros button.ativo{background:#f5820b;color:#111;border-color:#f5820b;font-weight:bold}
input[type=search]{width:100%;background:#0d1117;color:#e6edf3;border:1px solid #3a4a5c;border-radius:8px;padding:8px;margin-bottom:6px}
.tabela{width:100%;border-collapse:collapse;font-size:15px}.tabela th{color:#ddd;text-align:left;padding:8px 6px}.tabela td{padding:8px 6px;border-top:1px solid #2c2c2e}.tabela tr:nth-child(even) td{background:#242426}.tabela td:nth-child(2),.tabela td:nth-child(3),.tabela td:nth-child(4){text-align:right}.mapa{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:4px}
.tile{border-radius:6px;padding:14px 4px;text-align:center;color:#fff;text-decoration:none}
.tile:hover{outline:2px solid #f5820b}
.linha{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #22303f;color:#e6edf3;text-decoration:none}
.linha:hover{color:#f5820b}
footer{color:#9fb0c0;margin-top:16px}
#atualizar{background:#f5820b;border:0;border-radius:6px;padding:7px 14px;font-weight:bold;cursor:pointer}
.cab-direita{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.goog-te-banner-frame{display:none!important}body{top:0!important}#google_translate_element{display:none}.skiptranslate{display:none!important}
#manchetes{max-height:420px;overflow-y:auto;padding-right:6px}.tabela a{color:#fff;text-decoration:none}.tabela a:hover{color:#f5820b}section{overflow:auto;min-width:0}.zoom{background:#333;color:#fff;border:0;border-radius:8px;padding:6px 12px;cursor:pointer;font-size:16px}@media(min-width:1000px){body{min-height:100vh}main{padding:8px}#essencial{display:none}.cot{margin-bottom:8px}.card{padding:6px 10px;min-width:104px;font-size:13px}.grid{gap:8px}section{padding:10px}#acoes-bloco,#manchetes-bloco,#agenda-bloco{height:44vh}#manchetes{max-height:32vh}section:not(#acoes-bloco):not(#manchetes-bloco):not(#agenda-bloco){height:31vh}.tabela{font-size:13px}.tabela td,.tabela th{padding:4px}h2{font-size:16px;margin-bottom:6px}footer{display:none}}body{font-family:Inter,Arial,sans-serif}.tabela{font-size:12px!important}.tabela td,.tabela th{padding:3px 5px!important}section h2{font-size:14px!important;text-align:left}
.mock{display:grid;grid-template-columns:1.08fr .96fr .96fr;gap:10px;margin-bottom:12px}
@media(max-width:1000px){.mock{grid-template-columns:1fr}}
.panel{background:linear-gradient(180deg,#0a1220,#070d18);border:1px solid #26364d;border-radius:16px;padding:14px;overflow:hidden}
.panel.ia{border-color:#4b3a8f;box-shadow:0 0 0 1px #2b2160,0 8px 30px rgba(60,40,180,.25)}
.panel h3{margin:0 0 4px;font-size:22px;letter-spacing:.5px}.panel .sub{color:#8fa3ba;font-size:12px;margin-bottom:10px}
.dec{display:grid;grid-template-columns:1.2fr .8fr .8fr;gap:8px;margin-bottom:10px}
.dec>div{background:#0d1626;border:1px solid #26364d;border-radius:10px;padding:10px}
.dec .big{font-size:26px;font-weight:800;color:#f5c542}.dec small{color:#8fa3ba;text-transform:uppercase;letter-spacing:1px}
canvas.graf{width:100%;height:300px;display:block;background:#081020;border-radius:10px}
canvas.spark{width:100%;height:54px;display:block}
.cruz{display:grid;grid-template-columns:1fr 110px;gap:10px;align-items:center;background:#0d1626;border:1px solid #26364d;border-radius:12px;padding:10px;margin:10px 0}
.cruz b{font-size:16px}.cruz p{margin:4px 0;color:#aebdd0;font-size:13px}
.eurow{display:grid;grid-template-columns:86px 1fr 92px 62px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #1b2940;font-size:13px}
.eurow canvas{width:100%;height:30px}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.duo>div{background:#0d1626;border:1px solid #26364d;border-radius:12px;padding:10px}
.duo .v{font-size:24px;font-weight:800}
.mini-manchete{padding:8px 0;border-bottom:1px solid #1b2940;font-size:13px}.mini-manchete a{color:#e6edf3;text-decoration:none}
.term{height:14px;border-radius:8px;background:linear-gradient(90deg,#e5484d,#f5a623,#35d05a);position:relative;margin:10px 0 4px}
.term i{position:absolute;top:-4px;width:4px;height:22px;background:#fff;border-radius:2px}
#leitura-ia{font-size:15px;line-height:1.5;background:#0d1626;border:1px solid #26364d;border-radius:12px;padding:12px;margin:10px 0}
/*EXEMPLO ORDEM*/.mock{display:none!important}#essencial{display:none!important}
.grid{grid-template-columns:1fr 1fr!important}
#acoes-bloco{order:1}#manchetes-bloco{order:2}#futuros-bloco{order:3}#europa-bloco{order:4}#agenda-bloco{order:5;grid-column:span 2!important}#titulos-bloco{order:6}#america-bloco{order:7}
#nasdaq-bloco,#dxy-bloco,#principais-bloco,#metais-bloco,#cryptos-bloco,#emergentes-bloco{display:none!important}
@media(max-width:900px){.grid{grid-template-columns:1fr!important}#agenda-bloco{grid-column:span 1!important}}
</style></head><body>
<header><b style="background:#333;border-radius:20px;padding:8px 18px;color:#fff">PANORAMA CHARLLES</b><span style="background:#111;border:2px solid #d8e021;border-radius:12px;padding:6px 22px;color:#d8e021;font-weight:900;font-size:28px;letter-spacing:2px">&gt;&gt;CH&lt;&lt;</span><span class="cab-direita"><span id="relogio"></span><input type="color" id="cor-fundo" value="#1c1c1e" title="Cor das janelas" onchange="corJanelas(this.value)"><button class="zoom" onclick="zoomLetra(-1)">A-</button><button class="zoom" onclick="zoomLetra(1)">A+</button><button class="zoom" onclick="localStorage.removeItem('panorama-ordem');localStorage.removeItem('panorama-tamanhos');location.reload()">Organizar</button><button id="atualizar" onclick="carregar()">Atualizar agora</button></span></header>
<main>
<div id="essencial"><small>O ESSENCIAL</small><div id="essencial-texto">Carregando...</div></div>
<div class="cot" id="cotacoes"></div>
<div class="mock">
<div class="panel"><h3>MATRIX CH <span style="color:#35d05a">× NASDAQ</span></h3><div class="sub">Gráfico do Nasdaq ao vivo · decisão/delta do Matrix entram quando o NinjaTrader conectar</div>
<div class="dec"><div><small>Decisão</small><div class="big">AGUARDE</div><span style="color:#8fa3ba;font-size:12px">Matrix ainda não conectado ao site</span></div>
<div><small>Nasdaq</small><div class="big" id="mock-nq" style="color:#e6edf3">—</div><span id="mock-nq-var"></span></div>
<div><small>Máx / Mín do dia</small><div id="mock-maxmin" style="font-weight:700;margin-top:8px">—</div></div></div>
<canvas id="grafico-nasdaq" class="graf" width="700" height="340"></canvas><iframe id="tv-fallback" title="Gráfico Nasdaq TradingView" style="display:none;width:100%;height:340px;border:0;border-radius:10px" src="https://www.tradingview.com/widgetembed/?symbol=FOREXCOM%3ANSXUSD&interval=5&theme=dark&style=1&locale=br&hide_side_toolbar=1&allow_symbol_change=0"></iframe><div id="grafico-info" style="color:#8fa3ba;font-size:12px;margin-top:6px"></div></div>
<div class="panel" id="termometro-bloco"><h3>TERMÔMETRO DO MUNDO</h3><div class="term"><i id="term-marca" style="left:50%"></i></div>
<div style="display:flex;justify-content:space-between;font-size:12px"><span class="neg">Pessimismo</span><b id="term-num">—</b><span class="pos">Otimismo</span></div></div></div>
<div class="panel"><h3>PANORAMA</h3><div class="sub">Europa · dólar · juros · manchetes — ao vivo</div>
<div id="mock-europa"></div>
<div class="duo"><div><small style="color:#8fa3ba">DÓLAR · DXY</small><div class="v" id="mock-dxy">—</div><canvas id="spark-dxy2" class="spark" width="220" height="70"></canvas></div>
<div><small style="color:#8fa3ba">JUROS · US 10Y</small><div class="v" id="mock-us10y">—</div><canvas id="spark-us10y" class="spark" width="220" height="70"></canvas></div></div>
<b>Manchetes</b><div id="mock-manchetes"></div></div>
</div>
<div class="grid">
<section id="acoes-bloco"><h2>Ações que movem o Nasdaq — pré-mercado</h2>
<p id="premercado"></p><div class="mapa" id="mapa"></div>
<p class="pos" id="altas"></p><p class="neg" id="baixas"></p></section>
<section id="manchetes-bloco"><h2>Manchetes</h2>
<div class="filtros" id="filtros"></div><ul id="manchetes"></ul></section>
<section id="agenda-bloco"><h2>Agenda EUA — alto e médio impacto</h2>
<ul id="agenda" style="display:none"></ul><iframe src="https://sslecal2.investing.com?columns=exc_flags,exc_currency,exc_importance,exc_actual,exc_forecast,exc_previous&features=datepicker,timezone&countries=5&calType=week&timeZone=12&lang=12" width="100%" height="420" frameborder="0" allowtransparency="true" marginwidth="0" marginheight="0"></iframe></section>
<section id="nasdaq-bloco"><h2>NASDAQ — pré-mercado</h2><div id="tab-nasdaq"></div></section>
<section id="america-bloco"><h2>América</h2><div id="tab-america"></div></section>
<section id="dxy-bloco"><h2>DXY e moedas</h2><div id="tab-dxy"></div></section>
<section id="europa-bloco"><h2>Europa</h2><div id="tab-europa"></div></section>
<section id="futuros-bloco"><h2>Futuros e índices</h2><div id="tab-futuros"></div></section>
<section id="titulos-bloco"><h2>Títulos</h2><div id="tab-titulos"></div></section>
<section id="principais-bloco"><h2>Principais</h2><div id="tab-principais"></div></section>
<section id="metais-bloco"><h2>Metais</h2><div id="tab-metais"></div></section>
<section id="cryptos-bloco"><h2>Cryptos</h2><div id="tab-cryptos"></div></section>
<section id="emergentes-bloco"><h2>Emergentes</h2><div id="tab-emergentes"></div></section>
<section id="juros-bloco" style="display:none"><h2>Juros e volatilidade</h2><div id="juros"></div></section>
</div>
<footer><small>Cotações do TradingView (símbolos gratuitos sem atraso), atualizando a cada 10 segundos; índices, ouro e petróleo via CFD/spot, nível um pouco diferente do futuro. Preço de operar é o do NinjaTrader. Clique numa cotação ou ação para abrir o gráfico no TradingView.</small>
<small id="atualizado"></small></footer>
</main><div id="google_translate_element"></div><script>document.cookie='googtrans=/en/pt;path=/';function googleTranslateElementInit(){new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'pt',autoDisplay:false},'google_translate_element');var n=0;var t=setInterval(function(){if(window.forcarTraducao()||++n>20)clearInterval(t);},500);}window.forcarTraducao=function(){var c=document.querySelector('.goog-te-combo');if(c&&c.value!=='pt'){c.value='pt';c.dispatchEvent(new Event('change'));}return !!c;};</script><script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
<script>
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tv=s=>'https://www.tradingview.com/symbols/'+s.replace(':','-')+'/';
const pct=v=>(v>=0?'+':'')+v.toFixed(2).replace('.',',')+'%';
const cls=v=>v>=0?'pos':'neg';
function relogio(){const f=z=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:z});
 document.getElementById('relogio').textContent='Brasília '+f('America/Sao_Paulo')+' · Nova York '+f('America/New_York');}
const CATS=[['tudo','Tudo'],['urgente','Urgente'],['trump','Trump'],['bancos','Bancos centrais'],['acoes','Ações'],['juros','Juros'],['geo','Geopolítica']];
const REGRAS={urgente:/breaking|urgent|alert|just in|flash|urgente|alerta|agora:/i,trump:/trump/i,
 bancos:/\\bfed\\b|fomc|powell|\\becb\\b|\\bboe\\b|\\bboj\\b|central bank|banco central|lagarde|waller|goolsbee|cook/i,
 acoes:/\\$[A-Z]{1,5}\\b|earnings|shares|stock|ações|lucro|bolsa|nvidia|apple|microsoft|tesla|amazon|meta|alphabet|broadcom/i,
 juros:/yield|treasury|rendimento|tesouro|juros|\\bbond|interest rate|rate cut|rate hike|\\bfed\\b|fomc/i,
 geo:/war|ukraine|russia|china|iran|israel|gaza|tariff|sanction|missile|attack|houthi|strait|guerra|ucrânia|rússia|irã|tarifa|sanção|míssil|ataque|estreito/i};
let dados=null,filtro='tudo';
function renderFiltros(){document.getElementById('filtros').innerHTML=CATS.map(([k,n])=>
 '<button class="'+(filtro===k?'ativo':'')+'" onclick="filtro=\\''+k+'\\';renderFiltros();renderManchetes()">'+n+'</button>').join('');}
function renderManchetes(){if(!dados)return;
 const lista=dados.manchetes.filter(m=>filtro==='tudo'||REGRAS[filtro].test(m.titulo));
 document.getElementById('manchetes').innerHTML=lista.length?lista.map(m=>
  '<li><b class="'+m.impacto.toLowerCase()+'">'+m.impacto+'</b> <a href="'+esc(m.link)+'" target="_blank" rel="noopener">'+esc(m.titulo)+'</a> <small>'+
  esc(m.horaFmt)+' · '+esc(m.fonte)+'</small></li>').join('')
  :'<li><small>Nenhuma manchete neste filtro agora.</small></li>';}
function renderAgenda(){if(!dados)return;
 const busca=document.getElementById('busca-agenda');const q=busca?busca.value.toLowerCase():'';
 const lista=dados.agenda.filter(e=>e.evento.toLowerCase().includes(q));
 document.getElementById('agenda').innerHTML=lista.length?lista.map(e=>
  '<li><b class="'+(e.impacto==='High'?'alto':'medio')+'">'+esc(e.horaFmt)+
  '</b> — '+esc(e.evento)+' <small>previsão '+esc(e.previsao||'-')+' · anterior '+esc(e.anterior||'-')+'</small></li>').join('')
  :'<li><small>Sem evento na fonte para esta busca (fim de semana ou fonte fora do ar). Atualiza sozinho.</small></li>';}
const campoBusca=document.getElementById('busca-agenda');if(campoBusca)campoBusca.addEventListener('input',renderAgenda);
function corTile(v){const i=Math.min(Math.abs(v)/4,1);
 return v>=0?'background:rgb('+Math.round(20+10*i)+','+Math.round(83+77*i)+','+Math.round(45+30*i)+')'
            :'background:rgb('+Math.round(92+60*i)+','+Math.round(43-10*i)+','+Math.round(43-10*i)+')';}
function renderCotacoes(lista){
 document.getElementById('cotacoes').innerHTML=lista.map(c=>
  '<a class="card" href="'+tv(c.tv)+'" target="_blank" rel="noopener"><b>'+esc(c.nome)+'</b><br>'+
  c.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+' <span class="'+cls(c.variacao)+'">'+pct(c.variacao)+'</span></a>').join('');}
async function atualizarCotacoes(){try{
 const lista=await (await fetch('/api/cotacoes')).json();
 if(Array.isArray(lista)&&lista.length)renderCotacoes(lista);
}catch(e){}}

async function carregar(){try{
 const d=await (await fetch('/api/dados')).json();dados=d;
 document.getElementById('atualizado').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR');
 document.getElementById('essencial-texto').textContent=d.essencial||'Sem leitura no momento.';
 renderCotacoes(d.cotacoes);renderMock(d);
 renderFiltros();renderManchetes();renderAgenda();if(window.forcarTraducao)setTimeout(window.forcarTraducao,800);
 document.getElementById('mapa').innerHTML=d.acoes.map(a=>
  '<a class="tile" style="'+corTile(a.variacao)+';grid-column:span '+(a.ticker==='AAPL'||a.ticker==='MSFT'?2:1)+'" href="'+tv('NASDAQ:'+a.ticker)+'" target="_blank" rel="noopener"><b>'+a.ticker+'</b><br>'+pct(a.variacao)+'<br><small>'+a.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+'</small></a>').join('');
 const altasN=d.acoes.filter(a=>a.variacao>0).length,baixasN=d.acoes.filter(a=>a.variacao<0).length;
 const media=d.acoes.length?d.acoes.reduce((t,a)=>t+a.variacao,0)/d.acoes.length:0;
 document.getElementById('premercado').innerHTML=d.acoes.length?('<b>Leitura do pré-mercado:</b> '+altasN+' em alta, '+baixasN+' em baixa, média <span class="'+cls(media)+'">'+pct(media)+'</span> — '+(media>0.25?'viés comprador antes da abertura':media<-0.25?'viés vendedor antes da abertura':'mercado equilibrado antes da abertura')+'.'):'';
 const ord=[...d.acoes].sort((x,y)=>y.variacao-x.variacao);
 document.getElementById('altas').textContent=ord.length?'Maiores altas: '+ord.slice(0,3).map(a=>a.ticker+' '+pct(a.variacao)).join(' · '):'';
 document.getElementById('baixas').textContent=ord.length?'Maiores baixas: '+ord.slice(-3).reverse().map(a=>a.ticker+' '+pct(a.variacao)).join(' · '):'';
 const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const tabela=lista=>'<table class="tabela"><tr><th>Ativo</th><th>Último</th><th>Var.%</th><th>Hora</th></tr>'+lista.map(a=>'<tr><td><a href="'+tv(a.tv)+'" target="_blank" rel="noopener">'+esc(a.nome)+'</a></td><td>'+a.preco.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+'</td><td class="'+cls(a.variacao)+'">'+pct(a.variacao)+'</td><td>'+hora+'</td></tr>').join('')+'</table>';
 document.getElementById('tab-europa').innerHTML=tabela(d.europa||[]);
 document.getElementById('tab-futuros').innerHTML=tabela(d.futuros||[]);
 document.getElementById('tab-america').innerHTML=tabela(d.america||[]);
 document.getElementById('tab-dxy').innerHTML=tabela(d.moedas||[]);
 document.getElementById('tab-titulos').innerHTML=tabela(d.titulos||[]);
 document.getElementById('tab-principais').innerHTML=tabela(d.acoes.slice(0,6).map(a=>({nome:a.ticker,tv:'NASDAQ:'+a.ticker,preco:a.preco,variacao:a.variacao})));
 document.getElementById('tab-metais').innerHTML=tabela(d.metais||[]);
 document.getElementById('tab-cryptos').innerHTML=tabela(d.cryptos||[]);
 document.getElementById('tab-emergentes').innerHTML=tabela(d.emergentes||[]);
 document.getElementById('tab-nasdaq').innerHTML=tabela(d.acoes.map(a=>({nome:a.ticker,tv:'NASDAQ:'+a.ticker,preco:a.preco,variacao:a.variacao})));
 document.getElementById('juros').innerHTML=d.juros.map(j=>
  '<a class="linha" href="'+tv(j.tv)+'" target="_blank" rel="noopener"><span>'+esc(j.nome)+'</span><b>'+
  j.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+(j.unidade||'')+' <span class="'+cls(j.variacao)+'">'+pct(j.variacao)+'</span></b></a>').join('');
}catch(e){document.getElementById('atualizado').textContent='Carregando os dados...';setTimeout(carregar,5000);}}
function organizarBlocos(){const grade=document.querySelector('.grid');const blocos=[...grade.querySelectorAll('section')];
 blocos.forEach(b=>{const h=b.querySelector('h2');['↓','↑'].forEach((seta,i)=>{const btn=document.createElement('button');btn.className='mover';btn.textContent=seta;btn.title=i?'Mover para cima':'Mover para baixo';btn.onclick=()=>{const atual=[...grade.querySelectorAll('section')];const pos=atual.indexOf(b);const alvo=i?atual[pos-1]:atual[pos+1];if(!alvo)return;if(i)grade.insertBefore(b,alvo);else grade.insertBefore(alvo,b);localStorage.setItem('panorama-ordem',JSON.stringify([...grade.querySelectorAll('section')].map(x=>x.id)));};h.appendChild(btn);});});
 try{const ordem=JSON.parse(localStorage.getItem('panorama-ordem')||'[]');ordem.forEach(id=>{const b=document.getElementById(id);if(b)grade.appendChild(b);});}catch(e){}}
let tamanhoLetra=parseInt(localStorage.getItem('panorama-letra')||'16');document.body.style.fontSize=tamanhoLetra+'px';
function zoomLetra(d){tamanhoLetra=Math.min(24,Math.max(12,tamanhoLetra+d));document.body.style.fontSize=tamanhoLetra+'px';localStorage.setItem('panorama-letra',tamanhoLetra);}
function corJanelas(c){document.querySelectorAll('section').forEach(x=>x.style.background=c);localStorage.setItem('panorama-cor',c);}
const corSalva=localStorage.getItem('panorama-cor');if(corSalva){document.getElementById('cor-fundo').value=corSalva;corJanelas(corSalva);}
function tamanhosBlocos(){const grade=document.querySelector('.grid');let salvos={};try{salvos=JSON.parse(localStorage.getItem('panorama-tamanhos')||'{}');}catch(e){}
 [...grade.querySelectorAll('section')].forEach(b=>{const h=b.querySelector('h2');const aplicar=()=>{const t=salvos[b.id]||{};b.style.gridColumn='span '+(t.largura||1);b.style.height=t.altura?t.altura+'px':'';};
 [['L+',1,0],['L-',-1,0],['A+',0,80],['A-',0,-80]].forEach(([rot,dl,da])=>{const btn=document.createElement('button');btn.className='mover';btn.textContent=rot;btn.title='Ajustar tamanho na grade';btn.onclick=()=>{const t=salvos[b.id]||{largura:b.id==='acoes-bloco'||b.id==='agenda-bloco'?2:1,altura:b.offsetHeight};t.largura=Math.min(5,Math.max(1,(t.largura||1)+dl));t.altura=Math.max(220,(t.altura||b.offsetHeight)+da);salvos[b.id]=t;localStorage.setItem('panorama-tamanhos',JSON.stringify(salvos));aplicar();};h.appendChild(btn);});aplicar();});}
tamanhosBlocos();
organizarBlocos();
relogio();setInterval(relogio,30000);let histNasdaq=[];

function spark(id,serie){const c=document.getElementById(id);if(!c||!serie||serie.length<2)return;const x=c.getContext('2d');
 x.clearRect(0,0,c.width,c.height);const min=Math.min(...serie),max=Math.max(...serie),rg=(max-min)||1;
 const sobe=serie[serie.length-1]>=serie[0];x.strokeStyle=sobe?'#35d05a':'#ff4d4d';x.lineWidth=2.5;x.beginPath();
 serie.forEach((p,i)=>{const px=i/(serie.length-1)*(c.width-6)+3,py=c.height-6-((p-min)/rg)*(c.height-12);i?x.lineTo(px,py):x.moveTo(px,py);});x.stroke();
 x.lineTo(c.width-3,c.height);x.lineTo(3,c.height);x.closePath();x.fillStyle=sobe?'rgba(53,208,90,.15)':'rgba(255,77,77,.15)';x.fill();}
function desenharCandles(candles){const c=document.getElementById('grafico-nasdaq');if(!c||!candles||candles.length<2)return;
 const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
 const max=Math.max(...candles.map(k=>k[1])),min=Math.min(...candles.map(k=>k[2])),rg=(max-min)||1;
 const Y=v=>c.height-24-((v-min)/rg)*(c.height-48);
 x.strokeStyle='rgba(120,150,190,.18)';x.lineWidth=1;x.fillStyle='#8fa3ba';x.font='13px Arial';
 for(let i=0;i<=4;i++){const v=min+rg*i/4,y=Y(v);x.beginPath();x.moveTo(0,y);x.lineTo(c.width-74,y);x.stroke();x.fillText(v.toLocaleString('pt-BR',{maximumFractionDigits:0}),c.width-68,y+4);}
 const w=(c.width-84)/candles.length;
 candles.forEach((k,i)=>{const cx=6+i*w+w/2,cor=k[3]>=k[0]?'#35d05a':'#ff4d4d';x.strokeStyle=cor;x.fillStyle=cor;
  x.beginPath();x.moveTo(cx,Y(k[1]));x.lineTo(cx,Y(k[2]));x.stroke();
  const y1=Y(Math.max(k[0],k[3])),y2=Y(Math.min(k[0],k[3]));x.fillRect(cx-Math.max(w*0.32,1.5),y1,Math.max(w*0.64,3),Math.max(y2-y1,2));});
 const ult=candles[candles.length-1][3];x.strokeStyle='#f5c542';x.setLineDash([6,5]);x.beginPath();x.moveTo(0,Y(ult));x.lineTo(c.width-74,Y(ult));x.stroke();x.setLineDash([]);
 x.fillStyle='#f5c542';x.fillRect(c.width-72,Y(ult)-11,70,22);x.fillStyle='#111';x.font='bold 13px Arial';
 x.fillText(ult.toLocaleString('pt-BR',{maximumFractionDigits:0}),c.width-66,Y(ult)+4);}
function renderMock(d){try{
 const nq=(d.cotacoes||[]).find(c=>c.nome==='Nasdaq 100'),dxy=(d.cotacoes||[]).find(c=>c.nome==='DXY'),ju=(d.cotacoes||[]).find(c=>c.nome==='Juros 10 anos'),vix=(d.cotacoes||[]).find(c=>c.nome==='VIX');
 const ser=d.series||{};
 if(nq){document.getElementById('mock-nq').textContent=nq.preco.toLocaleString('pt-BR',{maximumFractionDigits:0});
  const e=document.getElementById('mock-nq-var');e.textContent=pct(nq.variacao);e.className=cls(nq.variacao);}
 if(ser.nasdaqCandles&&ser.nasdaqCandles.length>1){desenharCandles(ser.nasdaqCandles);}else{document.getElementById('grafico-nasdaq').style.display='none';document.getElementById('tv-fallback').style.display='block';document.getElementById('grafico-info').textContent='Gráfico do Nasdaq pelo TradingView (5 minutos).';}
 if(ser.nasdaqCandles&&ser.nasdaqCandles.length){const mx=Math.max(...ser.nasdaqCandles.map(k=>k[1])),mn=Math.min(...ser.nasdaqCandles.map(k=>k[2]));
  document.getElementById('mock-maxmin').innerHTML='<span class="pos">'+mx.toLocaleString('pt-BR',{maximumFractionDigits:0})+'</span> / <span class="neg">'+mn.toLocaleString('pt-BR',{maximumFractionDigits:0})+'</span>';
  document.getElementById('grafico-info').textContent='Candles de 5 minutos do Nasdaq (fonte gratuita, pequeno atraso). Linha amarela: último preço.';}
 spark('spark-nq',ser.nasdaq);spark('spark-juros',ser.juros);spark('spark-dxy',ser.dxy);spark('spark-dxy2',ser.dxy);spark('spark-us10y',ser.juros);
 const ac=d.acoes||[],media=ac.length?ac.reduce((t,a)=>t+a.variacao,0)/ac.length:0;
 const altas=ac.filter(a=>a.variacao>0).length,baixas=ac.filter(a=>a.variacao<0).length;
 document.getElementById('cruz-acoes').textContent=ac.length?(altas+' em alta, '+baixas+' em baixa, média '+pct(media)+' — '+(media>0.25?'ações empurrando o Nasdaq para cima':media<-0.25?'ações segurando o Nasdaq':'ações sem direção clara')+'.'):'Sem dados das ações agora.';
 document.getElementById('cruz-juros').textContent=(ju&&dxy)?('Juros 10 anos '+ju.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+'% ('+pct(ju.variacao)+') e DXY '+dxy.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+' ('+pct(dxy.variacao)+') — '+(ju.variacao>0&&dxy.variacao>0?'pressão contra o Nasdaq':ju.variacao<0&&dxy.variacao<0?'alívio para o Nasdaq':'sinais mistos para o Nasdaq')+'.'):'Sem dados de juros/dólar agora.';
 const m0=(d.manchetes||[])[0];
 document.getElementById('cruz-manchete').textContent=m0?(m0.titulo+' ('+m0.fonte+', '+m0.horaFmt+')'):'Sem manchete agora.';
 if(dxy)document.getElementById('mock-dxy').innerHTML=dxy.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+' <span class="'+cls(dxy.variacao)+'" style="font-size:14px">'+pct(dxy.variacao)+'</span>';
 if(ju)document.getElementById('mock-us10y').innerHTML=ju.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+'% <span class="'+cls(ju.variacao)+'" style="font-size:14px">'+pct(ju.variacao)+'</span>';
 const mapaEu={'Euro Stoxx 50':'stoxx','FTSE 100':'ftse','DAX':'dax','CAC 40':'cac'};
 document.getElementById('mock-europa').innerHTML=(d.europa||[]).slice(0,4).map(e=>
  '<div class="eurow"><b>'+esc(e.nome)+'</b><canvas id="eu-'+(mapaEu[e.nome]||'')+'" width="180" height="40"></canvas><span style="text-align:right">'+e.preco.toLocaleString('pt-BR',{maximumFractionDigits:0})+'</span><span class="'+cls(e.variacao)+'" style="text-align:right">'+pct(e.variacao)+'</span></div>').join('');
 Object.entries(mapaEu).forEach(([nome,chave])=>spark('eu-'+chave,ser[chave]));
 document.getElementById('mock-manchetes').innerHTML=(d.manchetes||[]).slice(0,4).map(m=>
  '<div class="mini-manchete"><small>'+esc(m.horaFmt)+' · '+esc(m.fonte)+'</small><br><a href="'+esc(m.link)+'" target="_blank" rel="noopener">'+esc(m.titulo)+'</a></div>').join('');
 let score=50+media*12+(nq?nq.variacao*8:0)-(vix?vix.variacao*1.5:0);score=Math.max(3,Math.min(97,Math.round(score)));
 document.getElementById('term-marca').style.left='calc('+score+'% - 2px)';
 document.getElementById('term-num').textContent=score+' · '+(score>=60?'Otimista':score<=40?'Cauteloso':'Neutro');
}catch(e){}}
carregar();setInterval(carregar,15*1000);
setInterval(atualizarCotacoes,10*1000);
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
</script>

<style>
section,.panel{overflow:hidden!important;resize:none!important}
section button,.panel button{display:none!important}
#manchetes{overflow-y:auto!important;scrollbar-width:thin}
.tabela{width:100%;table-layout:fixed}
</style>
<script>
(function(){
let z=parseFloat(localStorage.getItem('panorama-zoom')||'1');
function aplica(){document.body.style.zoom=z;localStorage.setItem('panorama-zoom',z);}
const bar=document.createElement('div');
bar.style.cssText='position:fixed;right:12px;top:12px;z-index:9999;display:flex;gap:6px';
bar.innerHTML='<button id="zoom-menos" style="background:#333;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-size:16px;cursor:pointer">A-</button><button id="zoom-mais" style="background:#333;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-size:16px;cursor:pointer">A+</button>';
document.body.appendChild(bar);
document.getElementById('zoom-mais').onclick=()=>{z=Math.min(1.6,+(z+0.1).toFixed(2));aplica();};
document.getElementById('zoom-menos').onclick=()=>{z=Math.max(0.6,+(z-0.1).toFixed(2));aplica();};
aplica();
})();
</script>


<style>
#grade-ch{display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:stretch;width:100%}main{max-width:none!important;width:100%}
#grade-ch>section,#grade-ch>.panel{position:relative!important;left:auto!important;top:auto!important;width:auto!important;min-width:0}
.arrastando{opacity:.45;outline:2px dashed #f5820b}
</style>
<script>
(function(){
localStorage.removeItem('panorama-posicoes');
const secs=[...document.querySelectorAll('main section, main .panel')];
if(!secs.length)return;
const grade=document.createElement('div');grade.id='grade-ch';
document.querySelector('main').appendChild(grade);
secs.forEach((el,i)=>{el.dataset.pos=el.id||('bloco'+i);grade.appendChild(el);});
let estado={};
try{estado=JSON.parse(localStorage.getItem('panorama-grade')||'{}');}catch(e){}
if(estado.ordem){estado.ordem.forEach(id=>{const el=secs.find(x=>x.dataset.pos===id);if(el)grade.appendChild(el);});}
function span(el){const v=(estado.spans||{})[el.dataset.pos]||{};return{c:v.c||3,r:v.r||1};}
function aplica(el){const v=span(el);el.style.gridColumn='span '+v.c;el.style.gridRow='span '+v.r;el.style.height=(v.r*230)+'px';}
secs.forEach(aplica);
function salvar(){estado.ordem=[...grade.children].map(x=>x.dataset.pos);estado.spans={};secs.forEach(el=>estado.spans[el.dataset.pos]=span(el));localStorage.setItem('panorama-grade',JSON.stringify(estado));}
let arrastado=null;
secs.forEach(el=>{
 const cab=el.querySelector('h2,h3');if(cab){cab.style.cursor='move';cab.title='Arraste para trocar de lugar';}
 el.draggable=true;
 el.addEventListener('dragstart',e=>{if(cab&&!cab.contains(e.target)&&e.target!==cab){}arrastado=el;el.classList.add('arrastando');});
 el.addEventListener('dragend',()=>{el.classList.remove('arrastando');salvar();});
 el.addEventListener('dragover',e=>{e.preventDefault();if(!arrastado||arrastado===el)return;const r=el.getBoundingClientRect();const depois=(e.clientY-r.top)>r.height/2||(e.clientX-r.left)>r.width/2;grade.insertBefore(arrastado,depois?el.nextSibling:el);});
 const h=document.createElement('div');h.textContent='⤡';h.title='Arraste para aumentar ou diminuir esta caixa';
 h.style.cssText='position:absolute;right:2px;bottom:2px;width:22px;height:22px;cursor:nwse-resize;color:#8fa3ba;font-size:16px;text-align:center;z-index:50;user-select:none';
 el.appendChild(h);
 h.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();el.draggable=false;const x0=e.clientX,y0=e.clientY,v0=span(el);const cw=grade.clientWidth/12;
  function mv(ev){const v=span(el);v.c=Math.max(2,Math.min(12,v0.c+Math.round((ev.clientX-x0)/cw)));v.r=Math.max(1,Math.min(3,v0.r+Math.round((ev.clientY-y0)/230)));estado.spans=estado.spans||{};estado.spans[el.dataset.pos]=v;aplica(el);}
  function up(){removeEventListener('pointermove',mv);removeEventListener('pointerup',up);el.draggable=true;salvar();}
  addEventListener('pointermove',mv);addEventListener('pointerup',up);});
});
const b=[...document.querySelectorAll('button')].find(x=>/Organizar/i.test(x.textContent));
if(b)b.addEventListener('click',()=>{localStorage.removeItem('panorama-grade');location.reload();});
})();
</script>

<style>
@keyframes entrar{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
section,.panel,.card,.tile{animation:entrar .45s ease both}
.card,.tile{transition:background .4s ease,transform .2s ease}
.card:hover,.tile:hover{transform:translateY(-2px)}
@keyframes pulso{0%{box-shadow:0 0 0 0 rgba(53,208,90,.45)}100%{box-shadow:0 0 0 12px rgba(53,208,90,0)}}
#mock-nq-var{animation:pulso 1.6s ease-out infinite;border-radius:6px;padding:2px 6px}
</style>

<script>
(function(){
const cont=document.getElementById('cotacoes');if(!cont)return;
let arr=null;
function liga(){[...cont.children].forEach(c=>{c.draggable=true;c.style.cursor='move';c.title='Arraste para trocar de lugar';
c.ondragstart=()=>arr=c;
c.ondragover=e=>{e.preventDefault();if(arr&&arr!==c)cont.insertBefore(arr,c);};
c.ondragend=()=>{localStorage.setItem('panorama-cards',[...cont.children].map(x=>x.textContent.trim().split(/\s/)[0]).join('|'));};});}
new MutationObserver(liga).observe(cont,{childList:true});liga();
})();
</script>
</body></html>`;

let cache = { quando: 0, series: {}, essencial: '', cotacoes: [], manchetes: [], agenda: [], acoes: [], juros: [], europa: [], futuros: [], america: [], moedas: [], titulos: [], principais: [], metais: [], cryptos: [], emergentes: [] };
const strip = s => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
  .replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n))
  .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16))).trim();

// Datas formatadas no servidor (pt-BR, America/Sao_Paulo): o cliente so exibe a string.
const TZ = 'America/Sao_Paulo';
const partes = (d, opts) => Object.fromEntries(
  new Intl.DateTimeFormat('pt-BR', { timeZone: TZ, ...opts }).formatToParts(d)
    .map(x => [x.type, x.value]));
function fmtAgenda(data) {
  const d = new Date(data); if (isNaN(d)) return '';
  const p = partes(d, { weekday: 'short', day: '2-digit', month: '2-digit',
                        hour: '2-digit', minute: '2-digit', hour12: false });
  return p.weekday.replace(/\.$/, '') + '. ' + p.day + '/' + p.month + ' ' + p.hour + ':' + p.minute;
}
function fmtHora(data) {
  const d = new Date(data); if (isNaN(d)) return '';
  const p = partes(d, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  const hoje = partes(new Date(), { day: '2-digit', month: '2-digit' });
  const hora = p.hour + ':' + p.minute;
  return (p.day === hoje.day && p.month === hoje.month) ? hora : p.day + '/' + p.month + ' ' + hora;
}

async function texto(url, ms) {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(ms || 8000) });
  if (!r.ok) throw new Error(url + ' ' + r.status);
  return r.text();
}

const FONTES = [
  ['FinancialJuice', 'https://www.financialjuice.com/feed.ashx?xy=rss'],
  ['Investing', 'https://www.investing.com/rss/news_25.rss'],
  ['CNBC', 'https://www.cnbc.com/id/100003114/device/rss/rss.html'],
  ['MarketWatch', 'https://feeds.marketwatch.com/marketwatch/topstories/'],
  ['WSJ', 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml'],
];

async function manchetesFonte(nome, url) {
  const xml = await texto(url, 5000);
  return [...xml.matchAll(/<item[ >]([\s\S]*?)<\/item>/g)].slice(0, 40).map(m => {
    const b = m[1];
    const g = tag => { const x = b.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>')); return x ? strip(x[1]) : ''; };
    const titulo = g('title').replace(/^FinancialJuice:\s*/, '');
    const data = g('pubDate') || g('dc:date') || g('date');
    const ts = Date.parse(data);
    const impacto = /\bfed\b|fomc|powell|cpi|inflation|payroll|jobs|gdp|rate decision/i.test(titulo) ? 'ALTO'
      : /\$[A-Z]{1,5}\b|earnings|nvidia|apple|microsoft|tesla|amazon|meta|alphabet|broadcom/i.test(titulo) ? 'ACOES' : 'MEDIO';
    return { titulo, link: g('link') || g('guid'), fonte: nome,
             ts: isNaN(ts) ? 0 : ts, horaFmt: fmtHora(data), impacto };
  }).filter(m => m.titulo && m.ts && m.ts > Date.now() - 48 * 3600 * 1000);
}

// Manchetes traduzidas no servidor (o app instalado nao tem a barra do
// Chrome para traduzir). Cache por titulo: so traduz o que e novo.
const cacheTraducao = new Map();
async function traduzirManchetes(lista) {
  const pendentes = [...new Set(lista.map(m => m.titulo).filter(t => !cacheTraducao.has(t)))];
  // Lotes de 20, um de cada vez (em paralelo o tradutor recusava).
  for (let i = 0; i < pendentes.length; i += 20) {
    const lote = pendentes.slice(i, i + 20);
    try {
      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q='
        + encodeURIComponent(lote.join('\n@@@\n'));
      const j = JSON.parse(await texto(url, 10000));
      const traduzido = (j[0] || []).map(seg => seg[0] || '').join('');
      const linhas = traduzido.split('@@@');
      if (linhas.length === lote.length)
        lote.forEach((t, k) => cacheTraducao.set(t, linhas[k].trim() || t));
    } catch (e) { /* mantem o titulo original deste lote */ }
  }
  if (cacheTraducao.size > 600) cacheTraducao.clear();
  return lista.map(m => ({ ...m, titulo: cacheTraducao.get(m.titulo) || m.titulo }));
}

async function manchetes() {
  const rs = await Promise.allSettled(FONTES.map(f => manchetesFonte(f[0], f[1])));
  const todas = rs.flatMap(r => r.status === 'fulfilled' ? r.value : []);
  if (!todas.length) throw new Error('nenhuma fonte de manchetes respondeu');
  todas.sort((a, b) => b.ts - a.ts);
  const vistos = new Set(), out = [];
  for (const m of todas) {
    const chave = m.titulo.toLowerCase().replace(/[^a-z0-9 ]/g, '')
      .split(/\s+/).filter(Boolean).slice(0, 8).join(' ');
    if (vistos.has(chave) || (m.link && vistos.has(m.link))) continue;
    vistos.add(chave); if (m.link) vistos.add(m.link);
    out.push(m);
    if (out.length >= 80) break;
  }
  return out;
}

async function cotacaoYahoo(simbolo) {
  const j = await (await fetch('https://query1.finance.yahoo.com/v8/finance/chart/' +
    encodeURIComponent(simbolo) + '?range=1d&interval=5m',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(4000) })).json();
  const m = j.chart.result[0].meta;
  const ant = m.chartPreviousClose;
  const preco = Number.isFinite(m.fulldayPrice) ? m.fulldayPrice : m.regularMarketPrice;
  const base = preco !== m.regularMarketPrice && m.regularMarketPrice ? m.regularMarketPrice : ant;
  return { preco, variacao: base ? (preco - base) / base * 100 : 0 };
}

// Busca uma lista [[simboloYahoo, nome, simboloTradingView, unidade?], ...] em paralelo,
// descartando as que falharem.

async function serieYahoo(simbolo) {
  const j = await (await fetch('https://query1.finance.yahoo.com/v8/finance/chart/' +
    encodeURIComponent(simbolo) + '?range=1d&interval=5m',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(6000) })).json();
  const r = j.chart.result[0], q = r.indicators.quote[0];
  const candles = [];
  for (let i = 0; i < (r.timestamp || []).length; i++) {
    const k = [q.open[i], q.high[i], q.low[i], q.close[i]];
    if (k.every(Number.isFinite)) candles.push(k);
  }
  return candles.slice(-60);
}
async function buscarSeries() {
  const defs = [['nasdaq','NQ=F'],['dxy','DX-Y.NYB'],['juros','^TNX'],['stoxx','^STOXX50E'],['ftse','^FTSE'],['dax','^GDAXI'],['cac','^FCHI']];
  const rs = await Promise.allSettled(defs.map(d => serieYahoo(d[1])));
  const out = {};
  rs.forEach((r, i) => { if (r.status === 'fulfilled' && r.value.length > 1) {
    out[defs[i][0]] = r.value.map(k => k[3]);
    if (defs[i][0] === 'nasdaq') out.nasdaqCandles = r.value;
  }});
  return out;
}

async function listaYahoo(itens) {
  const rs = await Promise.allSettled(itens.map(i => cotacaoYahoo(i[0])));
  const out = [];
  rs.forEach((r, i) => {
    if (r.status === 'fulfilled' && isFinite(r.value.preco))
      out.push({ nome: itens[i][1], tv: itens[i][2], unidade: itens[i][3] || '', ...r.value });
  });
  return out;
}

// Simbolos do TradingView gratuitos e sem atraso (indices/ouro/petroleo via
// CFD/spot, cujo nivel difere um pouco do futuro; a variacao % e a leitura).
// O simbolo Yahoo e so reserva, se o TradingView nao responder.
const COTACOES = [
  ['NQ=F', 'Nasdaq 100', 'FOREXCOM:NSXUSD'],
  ['ES=F', 'S&P 500', 'FOREXCOM:SPXUSD'],
  ['DX-Y.NYB', 'DXY', 'TVC:DXY'],
  ['^TNX', 'Juros 10 anos', 'TVC:US10Y'],
  ['GC=F', 'Ouro', 'OANDA:XAUUSD'],
  ['BTC-USD', 'Bitcoin', 'BITSTAMP:BTCUSD'],
  ['CL=F', 'Petróleo', 'TVC:USOIL'],
  ['^VIX', 'VIX', 'TVC:VIX'],
  ['USDBRL=X', 'Dólar', 'FX_IDC:USDBRL'],
];
// Cotacoes rapidas: cache curto (5s) para a pagina atualizar os cards a cada 10s.
// Fonte principal: TradingView (simbolos gratuitos sem atraso). Se ele nao
// responder, cai para a fonte gratuita anterior (Bitcoin via Coinbase).
let cacheCot = { quando: 0, lista: [] };
async function cotacoesTradingView() {
  const r = await fetch('https://scanner.tradingview.com/america/scan', {
    method: 'POST',
    headers: { 'User-Agent': 'Mozilla/5.0', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      symbols: { tickers: COTACOES.map(c => c[2]), query: { types: [] } },
      columns: ['close', 'change'],
    }),
    signal: AbortSignal.timeout(9000),
  });
  if (!r.ok) throw new Error('TradingView ' + r.status);
  const j = await r.json();
  const porSimbolo = {};
  (j.data || []).forEach(x => { porSimbolo[x.s] = x.d; });
  const lista = [];
  COTACOES.forEach(c => {
    const d = porSimbolo[c[2]];
    if (d && Number.isFinite(d[0]))
      lista.push({ nome: c[1], tv: c[2], unidade: '', preco: d[0], variacao: Number.isFinite(d[1]) ? d[1] : 0 });
  });
  if (lista.length < COTACOES.length) throw new Error('TradingView incompleto');
  return lista;
}
async function cotacoesRapidas() {
  if (Date.now() - cacheCot.quando < 5 * 1000 && cacheCot.lista.length) return cacheCot.lista;
  let lista;
  try {
    lista = await cotacoesTradingView();
  } catch (e) {
    lista = await listaYahoo(COTACOES);
    try {
      const j = JSON.parse(await texto('https://api.exchange.coinbase.com/products/BTC-USD/stats', 5000));
      const preco = parseFloat(j.last), abertura = parseFloat(j.open);
      const btc = lista.find(c => c.nome === 'Bitcoin');
      if (btc && isFinite(preco) && abertura) {
        btc.preco = preco;
        btc.variacao = (preco - abertura) / abertura * 100;
      }
    } catch (e2) { /* mantem o Bitcoin da fonte gratuita */ }
  }
  if (lista.length) cacheCot = { quando: Date.now(), lista };
  return cacheCot.lista;
}
const JUROS = [
  ['^IRX', 'Juros EUA 3 meses', 'TVC:US03MY', '%'],
  ['^FVX', 'Juros EUA 5 anos', 'TVC:US05Y', '%'],
  ['^TNX', 'Juros EUA 10 anos', 'TVC:US10Y', '%'],
  ['^TYX', 'Juros EUA 30 anos', 'TVC:US30Y', '%'],
  ['^VXN', 'VXN (vol. Nasdaq)', 'NASDAQ:VXN', ''],
  ['^VIX', 'VIX (vol. S&P)', 'TVC:VIX', ''],
];
const ACOES = ['NVDA','AAPL','MSFT','AMZN','META','AVGO','TSLA','GOOGL','NFLX','AMD',
  'MU','COST','PEP','CSCO','QCOM','AMGN','INTU','TMUS'];

async function acoes() {
  try {
    const r = await fetch('https://scanner.tradingview.com/america/scan', {
      method: 'POST',
      headers: { 'User-Agent': 'Mozilla/5.0', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        symbols: { tickers: ACOES.map(t => 'NASDAQ:' + t), query: { types: [] } },
        columns: ['close', 'change', 'premarket_close', 'premarket_change', 'postmarket_close', 'postmarket_change'],
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!r.ok) throw new Error('TradingView ' + r.status);
    const j = await r.json();
    const porSimbolo = {};
    (j.data || []).forEach(x => { porSimbolo[x.s] = x.d; });
    const out = [];
    ACOES.forEach(t => {
      const d = porSimbolo['NASDAQ:' + t];
      if (!d) return;
      // Pre-mercado quando existe; senao pos-mercado; senao fechamento regular.
      const partesNY = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
      const horaNY = Number(partesNY.hour) % 24, minutoNY = Number(partesNY.minute);
      const pregãoAberto = !['Sat', 'Sun'].includes(partesNY.weekday) && (horaNY > 9 || (horaNY === 9 && minutoNY >= 30)) && horaNY < 16;
      const preco = pregãoAberto ? d[0] : (Number.isFinite(d[2]) ? d[2] : (Number.isFinite(d[4]) ? d[4] : d[0]));
      const variacao = pregãoAberto ? d[1] : (Number.isFinite(d[3]) ? d[3] : (Number.isFinite(d[5]) ? d[5] : d[1]));
      if (isFinite(preco)) out.push({ ticker: t, preco, variacao: isFinite(variacao) ? variacao : 0, fonte: pregãoAberto ? 'ao-vivo' : 'pre-after', horaNY: horaNY + ':' + String(minutoNY).padStart(2, '0') });
    });
    if (out.length >= 10) return out;
    throw new Error('TradingView acoes incompleto');
  } catch (e) {
    const rs = await Promise.allSettled(ACOES.map(t => cotacaoYahoo(t)));
    const out = [];
    rs.forEach((r, i) => {
      if (r.status === 'fulfilled' && isFinite(r.value.preco))
        out.push({ ticker: ACOES[i], ...r.value });
    });
    return out;
  }
}

const EUROPA = [['Euro Stoxx 50','TVC:SX5E','^STOXX50E'],['FTSE 100','TVC:UKX','^FTSE'],['DAX','XETR:DAX','^GDAXI'],['CAC 40','TVC:CAC40','^FCHI'],['IBEX 35','TVC:IBEX35','^IBEX']];
const FUTUROS = [['S&P 500','TVC:SPX','^GSPC'],['Nasdaq 100','TVC:NDQ','^NDX'],['Dow Jones','TVC:DJI','^DJI'],['Nikkei 225','TVC:NI225','^N225'],['Hang Seng','TVC:HSI','^HSI'],['Ibovespa','BMFBOVESPA:IBOV','^BVSP']];
const AMERICA = [['S&P 500','TVC:SPX','^GSPC'],['NASDAQ','TVC:NDQ','^NDX'],['Dow Jones','TVC:DJI','^DJI'],['Russell 2000','TVC:RUT','^RUT'],['IBOV','BMFBOVESPA:IBOV','^BVSP']];
const MOEDAS = [['DXY','TVC:DXY','DX-Y.NYB'],['USD/EUR','FX_IDC:USDEUR','EURUSD=X'],['USD/JPY','FX_IDC:USDJPY','JPY=X'],['USD/GBP','FX_IDC:USDGBP','GBPUSD=X'],['USD/CAD','FX_IDC:USDCAD','CAD=X'],['USD/CHF','FX_IDC:USDCHF','CHF=X']];
const TITULOS = [['US 2Y','TVC:US02Y','^IRX'],['US 5Y','TVC:US05Y','^FVX'],['US 10Y','TVC:US10Y','^TNX'],['US 30Y','TVC:US30Y','^TYX']];
const PRINCIPAIS = [['Apple','NASDAQ:AAPL','AAPL'],['Microsoft','NASDAQ:MSFT','MSFT'],['Nvidia','NASDAQ:NVDA','NVDA'],['Amazon','NASDAQ:AMZN','AMZN'],['Alphabet','NASDAQ:GOOGL','GOOGL'],['Tesla','NASDAQ:TSLA','TSLA']];
const METAIS = [['Ouro','OANDA:XAUUSD','GC=F'],['Prata','OANDA:XAGUSD','SI=F'],['Platina','TVC:PLATINUM','PL=F'],['Cobre','TVC:COPPER','HG=F']];
const CRYPTOS = [['Bitcoin','BITSTAMP:BTCUSD','BTC-USD'],['Ethereum','BITSTAMP:ETHUSD','ETH-USD'],['Solana','COINBASE:SOLUSD','SOL-USD'],['XRP','BITSTAMP:XRPUSD','XRP-USD']];
const EMERGENTES = [['Índia Sensex','TVC:SENSEX','^BSESN'],['China SSE','TVC:SHCOMP','000001.SS'],['Coreia KOSPI','TVC:KOSPI','^KS11'],['Turquia BIST','TVC:BIST100','XU100.IS']];
async function tabelaTV(itens) {
  try {
    const r = await fetch('https://scanner.tradingview.com/america/scan', {
      method: 'POST',
      headers: { 'User-Agent': 'Mozilla/5.0', 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbols: { tickers: itens.map(i => i[1]), query: { types: [] } }, columns: ['close', 'change'] }),
      signal: AbortSignal.timeout(9000),
    });
    if (!r.ok) throw new Error('TradingView ' + r.status);
    const j = await r.json();
    const por = {}; (j.data || []).forEach(x => { por[x.s] = x.d; });
    const out = [];
    itens.forEach(i => { const d = por[i[1]]; if (d && Number.isFinite(d[0])) out.push({ nome: i[0], tv: i[1], preco: d[0], variacao: Number.isFinite(d[1]) ? d[1] : 0 }); });
    if (out.length) return out;
    throw new Error('sem dados');
  } catch (e) {
    const rs = await Promise.allSettled(itens.map(i => cotacaoYahoo(i[2])));
    const out = [];
    rs.forEach((r, i) => { if (r.status === 'fulfilled' && isFinite(r.value.preco)) out.push({ nome: itens[i][0], tv: itens[i][1], ...r.value }); });
    return out;
  }
}

async function agenda() {
  const nomes = { 'CPI m/m':'CPI (inflação) mensal','Core CPI m/m':'CPI núcleo mensal',
    'PPI m/m':'PPI mensal','Core PPI m/m':'PPI núcleo mensal',
    'Non-Farm Employment Change':'Payroll (empregos)','Unemployment Rate':'Taxa de desemprego',
    'Federal Funds Rate':'Juros do Fed','FOMC Statement':'Comunicado do FOMC',
    'FOMC Press Conference':'Coletiva do Fed','FOMC Economic Projections':'Projeções econômicas do FOMC',
    'Advance GDP q/q':'PIB avançado trimestral','Retail Sales m/m':'Vendas no varejo mensal',
    'Core Retail Sales m/m':'Vendas no varejo núcleo','ISM Manufacturing PMI':'ISM industrial',
    'ISM Services PMI':'ISM serviços','Unemployment Claims':'Pedidos de seguro-desemprego',
    'JOLTS Job Openings':'Vagas JOLTS','ADP Non-Farm Employment Change':'ADP empregos',
    'PCE Price Index m/m':'PCE mensal','Core PCE Price Index m/m':'PCE núcleo mensal' };
  const arruma = lista => lista
    .filter(e => e.country === 'USD' && (e.impact === 'High' || e.impact === 'Medium'))
    .map(e => ({ hora: e.date, horaFmt: fmtAgenda(e.date),
                 evento: nomes[e.title] || e.title, impacto: e.impact,
                 previsao: e.forecast, anterior: e.previous }))
    .sort((x, y) => new Date(x.hora) - new Date(y.hora)).slice(0, 20);
  try {
    const j = JSON.parse(await texto('https://nfs.faireconomy.media/ff_calendar_thisweek.json'));
    const r = arruma(j); if (r.length) return r; throw new Error('vazio');
  } catch (e) { /* cai para o XML */ }
  const xml = await texto('https://nfs.faireconomy.media/ff_calendar_thisweek.xml');
  const lista = [...xml.matchAll(/<event>([\s\S]*?)<\/event>/g)].map(m => {
    const b = m[1];
    const g = t => { const x = b.match(new RegExp('<' + t + '>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</' + t + '>')); return x ? strip(x[1]) : ''; };
    const d = g('date').split('-');
    const h = g('time').match(/(\d+):(\d+)\s*(am|pm)?/i);
    let hh = h ? +h[1] : 0;
    if (h && /pm/i.test(h[3] || '') && hh < 12) hh += 12;
    if (h && /am/i.test(h[3] || '') && hh === 12) hh = 0;
    const iso = d[2] + '-' + d[0] + '-' + d[1] + 'T' +
      String(hh).padStart(2, '0') + ':' + (h ? h[2] : '00') + ':00Z'; // horario do XML e UTC
    return { title: g('title'), country: g('country'), impact: g('impact'),
             forecast: g('forecast'), previous: g('previous'), date: iso };
  });
  return arruma(lista);
}

function essencial(cotacoes, acoesLista) {
  const v = nome => { const c = cotacoes.find(x => x.nome === nome); return c ? c.variacao : null; };
  const nq = v('Nasdaq 100'), vix = v('VIX'), dxy = v('DXY'), juros = v('Juros 10 anos');
  if (nq === null) return 'Sem leitura no momento.';
  const clima = nq >= 0.3 ? 'Apetite ao risco' : nq <= -0.3 ? 'Aversão ao risco' : 'Mercado lateral';
  const partes = ['Nasdaq ' + (nq >= 0 ? 'em alta' : 'em queda') +
    ' (' + (nq >= 0 ? '+' : '') + nq.toFixed(2).replace('.', ',') + '%)'];
  if (vix !== null) partes.push('VIX ' + (vix >= 0 ? 'subindo' : 'caindo'));
  if (dxy !== null) partes.push('dólar global (DXY) ' + (dxy >= 0 ? 'subindo' : 'recuando'));
  if (juros !== null) partes.push('juros de 10 anos ' + (juros >= 0 ? 'subindo' : 'recuando'));
  if (acoesLista.length) {
    const ord = [...acoesLista].sort((a, b) => b.variacao - a.variacao);
    partes.push('puxando: ' + ord.slice(0, 2).map(a => a.ticker).join(' e ') +
      '; segurando: ' + ord.slice(-2).map(a => a.ticker).join(' e '));
  }
  return clima + ': ' + partes.join(', ') + '.';
}

let atualizando = null;
async function atualizar() {
  if (Date.now() - cache.quando < 15 * 1000) return cache;
  // Ja tem dados: responde com eles e atualiza em segundo plano,
  // para fonte lenta nao travar a pagina.
  if (cache.quando) {
    if (!atualizando) atualizando = buscar().catch(() => cache)
      .finally(() => { atualizando = null; });
    return cache;
  }
  return buscar();
}

async function buscar() {
  const [m, a, c, ac, j, eu, fu, am, mo, ti, pr, me, cr, em, se] = await Promise.allSettled([
    manchetes(), agenda(), cotacoesRapidas(), acoes(), listaYahoo(JUROS), tabelaTV(EUROPA), tabelaTV(FUTUROS), tabelaTV(AMERICA), tabelaTV(MOEDAS), tabelaTV(TITULOS), tabelaTV(PRINCIPAIS), tabelaTV(METAIS), tabelaTV(CRYPTOS), tabelaTV(EMERGENTES), buscarSeries(),
  ]);
  const pega = (r, anterior) =>
    (r.status === 'fulfilled' && r.value.length) ? r.value : anterior;
  const cotacoes = pega(c, cache.cotacoes);
  const acoesLista = pega(ac, cache.acoes);
  cache = {
    quando: Date.now(),
    series: (se.status === 'fulfilled' && se.value.nasdaq) ? se.value : (cache.series || {}),
    essencial: essencial(cotacoes, acoesLista),
    cotacoes,
    manchetes: pega(m, cache.manchetes),
    agenda: pega(a, cache.agenda),
    acoes: acoesLista,
    juros: pega(j, cache.juros), europa: pega(eu, cache.europa), futuros: pega(fu, cache.futuros), america: pega(am, cache.america), moedas: pega(mo, cache.moedas), titulos: pega(ti, cache.titulos), principais: pega(pr, cache.principais), metais: pega(me, cache.metais), cryptos: pega(cr, cache.cryptos), emergentes: pega(em, cache.emergentes),
  };
  return cache;
}


// Aplicativo instalavel (PWA): manifesto, icones e service worker.
const ICONE192 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAADzklEQVR42u3dv20UQRTAYWw5xIEjk5CdZLdhuQCXQUwlxJRBAZbbMJIzEgqgAAKk1erOt8zdzs6fN98vAoz2LO7Tm3eSd7m4vrn9IJ3bpX8CASSABJAAkgASQAJIAEkACSABJIAkgASQABJAEkACSAAJIAEkASSABJAAkgASQAJIbfXz7Q0grdKT0RBA40rKwgigcQ+vu90OINVZfQAaXU+W8QPQoOXSA5DVByDVWH2mLjyltevuXx4Xvvrj8/e9P3n69WX69evD8/pv4Mp7EJLOu831TFdYycgRFlbP3vjZ07MGIkDxOzy8NgqggONnefXJO4QAit+yHhNI56w+AKnm6gPQEHq2Hj8AWX0AUo3VByCrD0Cqt/oAZPUBSPVWH4CsPgDRU/XwAsjqA5DxU1UPQFYfgAbr8IfkK44fgKw+AA08fqrrAajvw8sOpI4PL4AcXgDRUzt3puZszf0xx+4QbXP1MYHy01l5i2fiFfI+WwOg7gfP8qU2fTILQD63A2T8HLngdg+lA2jE2tQDUB+HV7N6AGqxpn5aA6Du9bQ8fgCy+gAUd/y0rwcgqw9AVh+A1KkegFocP039tAZAVh+ARtLT1/gBqK260zMcoOz/5eywq8/U1VB0Dn9b6/NO76vPQICO0akoKcDqMwSgk46q+V8uPJb61RMW0DE6cxkLvDYdSzFWn7CAUuikY8ouKczqExBQOp2Fv7OppEirTyhAa+icLWn9WAqgp3tAGemcKmn+pRQKwVaf7gGl0Pn99c/Z1//07WP6qjThOMYi3urTMaCt6cyvMDFKHEvvSgq5+nQJKPHAWq9nfqk9Q6dKirr6dAZou11n/ar070bSxEMqmJ4OAJ1KJ+P4WR5CCzICbzw9AWp26qRjivrJq3VA/dJZkBRST3OAwtAJv/o0BygqHTsQOmoVEDoAoQMQOuoCEDoAoaOygNABCB2VBYQOQOiojR0InfBdbsTlbrejxwQydVRwAtEDkASQABJA8iksX1nuMtaIgDa6y1hDHGF57zL2btmBBFC9mWEImUACSAJIAAkgASSAJIAEkAASQBJAAkgACSAJIAEkgASQBJAAEkACSAJIAAkgASSAJIAEkAASQBJAAkijAsr+XNWUC5Z/0deH57yv+N8Lln/FahOo92fzJn7/Gd/RxEtlN9TuEZbLUPp1yr9irnf0pIvkMrTyOhfXN7cFnFZ5Un35F71/eSz8RpZ/xTqAZImWABJAAkgASQAJIAEkgASQBJAAEkACSAJIAAkgASQBJIAEkACSABJAAkgACSAJIAGkDvsLl8il4f1rLZEAAAAASUVORK5CYII=', 'base64');
const ICONE512 = Buffer.from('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', 'base64');
const MANIFESTO = JSON.stringify({
  name: 'Panorama CH', short_name: 'Panorama CH', start_url: '/',
  display: 'standalone', background_color: '#0d1117', theme_color: '#0d1117',
  icons: [
    { src: '/icone-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
  ],
});
const SW = "self.addEventListener('install',e=>self.skipWaiting());"
  + "self.addEventListener('activate',e=>e.waitUntil(clients.claim()));"
  + "self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;"
  + "e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});";

let cacheIA = { quando: 0, texto: '', hora: '' };
async function leituraIA(forcar) {
  if (!forcar && Date.now() - cacheIA.quando < 5 * 60 * 1000 && cacheIA.texto) return cacheIA;
  const chave = (process.env.GEMINI_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  if (!chave) return { texto: 'Falta colocar a chave gratuita do Gemini no Render (GEMINI_API_KEY).', hora: '' };
  try {
  const d = await atualizar();
  const resumo = JSON.stringify({ essencial: d.essencial, cotacoes: d.cotacoes, acoes: d.acoes, europa: d.europa, futuros: d.futuros, manchetes: (d.manchetes || []).slice(0, 15).map(m => m.titulo), agenda: d.agenda });
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave },
    body: JSON.stringify({ contents: [{ parts: [{ text: 'Você é analista do Panorama CH cruzando fluxo e mundo. Leia os dados e escreva em português simples, em até 5 frases curtas: o que acontece no mundo, como isso cruza com ações/futuros/dólar/juros, risco do calendário e viés para scalping no MNQ. Não repita só os números, interprete o cruzamento. Não garanta direção. Dados: ' + resumo }] }] }),
    signal: AbortSignal.timeout(20000),
  });
  const j = await r.json();
  const texto = j.candidates && j.candidates[0] && j.candidates[0].content.parts.map(x => x.text).join(' ');
  const tipoChave = chave.startsWith('AQ.') ? 'nova (AQ.)' : chave.startsWith('AIza') ? 'antiga (AIza)' : 'formato não reconhecido';
  cacheIA = { quando: Date.now(), texto: texto || ('A IA não respondeu: ' + ((j.error && j.error.message) || r.status) + ' [diagnóstico seguro: chave ' + tipoChave + ', ' + chave.length + ' caracteres]'), hora: new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }) };
  return cacheIA;
  } catch (e) {
    return { texto: 'A IA não respondeu agora (' + (e && e.message ? e.message : 'erro de rede') + '). Tenta Atualizar leitura de novo em instantes.', hora: '' };
  }
}
const servidor = http.createServer(async (req, res) => {
  if (req.url.startsWith('/api/ia')) {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(await leituraIA(req.url.includes('forcar'))));
    return;
  }
  if (req.url === '/manifest.json') {
    res.writeHead(200, { 'Content-Type': 'application/manifest+json; charset=utf-8' });
    res.end(MANIFESTO);
    return;
  }
  if (req.url === '/sw.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(SW);
    return;
  }
  if (req.url === '/icone-192.png' || req.url === '/icone-512.png') {
    res.writeHead(200, { 'Content-Type': 'image/png' });
    res.end(req.url.includes('512') ? ICONE512 : ICONE192);
    return;
  }
  if (req.url === '/api/cotacoes') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(await cotacoesRapidas()));
    return;
  }
  if (req.url === '/api/dados') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(await atualizar()));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(HTML);
});
servidor.listen(PORT, () => { console.log('Panorama CH em http://localhost:' + PORT); buscar().catch(() => {}); });
