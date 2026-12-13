// Panorama CH - servidor unico, sem dependencias. Pagina embutida.
const http = require('http');
const PORT = process.env.PORT || 3000;

const HTML = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Panorama CH</title><style>
*{box-sizing:border-box}body{margin:0;background:#0d1117;color:#e6edf3;font-family:Arial,sans-serif}
header{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:14px 20px;border-bottom:3px solid #f5820b}
header b{color:#f5820b;font-size:22px}#relogio{color:#9fb0c0;padding-top:5px}
main{max-width:1280px;margin:auto;padding:16px}
#essencial{background:#13202e;border-left:4px solid #35d05a;border-radius:8px;padding:12px;margin-bottom:12px}
#essencial small{color:#35d05a;font-weight:bold;letter-spacing:1px}
.cot{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.card{background:#1d2733;border-radius:8px;padding:10px 12px;color:#e6edf3;text-decoration:none;min-width:118px}
.card:hover{outline:1px solid #f5820b}.pos{color:#35d05a}.neg{color:#ff4d4d}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
section{background:#131a23;border:1px solid #2a3644;border-radius:10px;padding:14px}
h2{margin:0 0 10px;font-size:18px}ul{list-style:none;margin:0;padding:0}li{margin:10px 0;line-height:1.35}
li a{color:#e6edf3;text-decoration:none}li a:hover{color:#f5820b}small{color:#9fb0c0}
.alto{color:#ff4d4d}.acoes{color:#35d05a}.medio{color:#f5a623}
.filtros{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.filtros button{background:transparent;color:#e6edf3;border:1px solid #3a4a5c;border-radius:14px;padding:4px 11px;cursor:pointer}
.filtros button.ativo{background:#f5820b;color:#111;border-color:#f5820b;font-weight:bold}
input[type=search]{width:100%;background:#0d1117;color:#e6edf3;border:1px solid #3a4a5c;border-radius:8px;padding:8px;margin-bottom:6px}
.mapa{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:4px}
.tile{border-radius:6px;padding:14px 4px;text-align:center;color:#fff;text-decoration:none}
.tile:hover{outline:2px solid #f5820b}
.linha{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #22303f;color:#e6edf3;text-decoration:none}
.linha:hover{color:#f5820b}
footer{color:#9fb0c0;margin-top:16px}
#atualizar{background:#f5820b;border:0;border-radius:6px;padding:7px 14px;font-weight:bold;cursor:pointer}
.cab-direita{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
</style></head><body>
<header><b>PANORAMA CH</b><span class="cab-direita"><span id="relogio"></span><button id="atualizar" onclick="carregar()">Atualizar agora</button></span></header>
<main>
<div id="essencial"><small>O ESSENCIAL</small><div id="essencial-texto">Carregando...</div></div>
<div class="cot" id="cotacoes"></div>
<div class="grid">
<section><h2>Manchetes</h2>
<div class="filtros" id="filtros"></div><ul id="manchetes"></ul></section>
<section><h2>Agenda EUA — alto e médio impacto</h2>
<input type="search" id="busca-agenda" placeholder="Buscar evento...">
<ul id="agenda"></ul></section>
<section><h2>Ações que movem o Nasdaq</h2>
<div class="mapa" id="mapa"></div>
<p class="pos" id="altas"></p><p class="neg" id="baixas"></p></section>
<section><h2>Juros e volatilidade</h2><div id="juros"></div></section>
</div>
<footer><small>Fontes públicas gratuitas, com atraso de minutos. Preço de operar é o do NinjaTrader. Clique numa cotação ou ação para abrir o gráfico no TradingView.</small>
<small id="atualizado"></small></footer>
</main>
<script>
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tv=s=>'https://www.tradingview.com/symbols/'+s.replace(':','-')+'/';
const pct=v=>(v>=0?'+':'')+v.toFixed(2).replace('.',',')+'%';
const cls=v=>v>=0?'pos':'neg';
function relogio(){const f=z=>new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:z});
 document.getElementById('relogio').textContent='Brasília '+f('America/Sao_Paulo')+' · Nova York '+f('America/New_York');}
const CATS=[['tudo','Tudo'],['urgente','Urgente'],['trump','Trump'],['bancos','Bancos centrais'],['acoes','Ações'],['juros','Juros'],['geo','Geopolítica']];
const REGRAS={urgente:/breaking|urgent|alert|just in|flash/i,trump:/trump/i,
 bancos:/\\bfed\\b|fomc|powell|\\becb\\b|\\bboe\\b|\\bboj\\b|central bank|lagarde|waller|goolsbee|cook/i,
 acoes:/\\$[A-Z]{1,5}\\b|earnings|shares|stock|nvidia|apple|microsoft|tesla|amazon|meta|alphabet|broadcom/i,
 juros:/yield|treasury|\\bbond|interest rate|rate cut|rate hike|\\bfed\\b|fomc/i,
 geo:/war|ukraine|russia|china|iran|israel|gaza|tariff|sanction|missile|attack|houthi|strait/i};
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
 const q=document.getElementById('busca-agenda').value.toLowerCase();
 const lista=dados.agenda.filter(e=>e.evento.toLowerCase().includes(q));
 document.getElementById('agenda').innerHTML=lista.length?lista.map(e=>
  '<li><b class="'+(e.impacto==='High'?'alto':'medio')+'">'+esc(e.horaFmt)+
  '</b> — '+esc(e.evento)+' <small>previsão '+esc(e.previsao||'-')+' · anterior '+esc(e.anterior||'-')+'</small></li>').join('')
  :'<li><small>Sem evento na fonte para esta busca (fim de semana ou fonte fora do ar). Atualiza sozinho.</small></li>';}
document.getElementById('busca-agenda').addEventListener('input',renderAgenda);
function corTile(v){const i=Math.min(Math.abs(v)/4,1);
 return v>=0?'background:rgb('+Math.round(20+10*i)+','+Math.round(83+77*i)+','+Math.round(45+30*i)+')'
            :'background:rgb('+Math.round(92+60*i)+','+Math.round(43-10*i)+','+Math.round(43-10*i)+')';}
async function carregar(){try{
 const d=await (await fetch('/api/dados')).json();dados=d;
 document.getElementById('atualizado').textContent='Atualizado às '+new Date().toLocaleTimeString('pt-BR');
 document.getElementById('essencial-texto').textContent=d.essencial||'Sem leitura no momento.';
 document.getElementById('cotacoes').innerHTML=d.cotacoes.map(c=>
  '<a class="card" href="'+tv(c.tv)+'" target="_blank" rel="noopener"><b>'+esc(c.nome)+'</b><br>'+
  c.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+' <span class="'+cls(c.variacao)+'">'+pct(c.variacao)+'</span></a>').join('');
 renderFiltros();renderManchetes();renderAgenda();
 document.getElementById('mapa').innerHTML=d.acoes.map(a=>
  '<a class="tile" style="'+corTile(a.variacao)+'" href="'+tv('NASDAQ:'+a.ticker)+'" target="_blank" rel="noopener"><b>'+a.ticker+'</b><br>'+pct(a.variacao)+'</a>').join('');
 const ord=[...d.acoes].sort((x,y)=>y.variacao-x.variacao);
 document.getElementById('altas').textContent=ord.length?'Maiores altas: '+ord.slice(0,3).map(a=>a.ticker+' '+pct(a.variacao)).join(' · '):'';
 document.getElementById('baixas').textContent=ord.length?'Maiores baixas: '+ord.slice(-3).reverse().map(a=>a.ticker+' '+pct(a.variacao)).join(' · '):'';
 document.getElementById('juros').innerHTML=d.juros.map(j=>
  '<a class="linha" href="'+tv(j.tv)+'" target="_blank" rel="noopener"><span>'+esc(j.nome)+'</span><b>'+
  j.preco.toLocaleString('pt-BR',{maximumFractionDigits:2})+(j.unidade||'')+' <span class="'+cls(j.variacao)+'">'+pct(j.variacao)+'</span></b></a>').join('');
}catch(e){document.getElementById('atualizado').textContent='Falha ao atualizar, tentando de novo em 1 minuto.';}}
relogio();setInterval(relogio,30000);carregar();setInterval(carregar,60*1000);
</script></body></html>`;

let cache = { quando: 0, essencial: '', cotacoes: [], manchetes: [], agenda: [], acoes: [], juros: [] };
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
  const xml = await texto(url, 15000);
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
    { headers: { 'User-Agent': 'Mozilla/5.0' } })).json();
  const m = j.chart.result[0].meta;
  const preco = m.regularMarketPrice, ant = m.chartPreviousClose;
  return { preco, variacao: ant ? (preco - ant) / ant * 100 : 0 };
}

// Busca uma lista [[simboloYahoo, nome, simboloTradingView, unidade?], ...] em paralelo,
// descartando as que falharem.
async function listaYahoo(itens) {
  const rs = await Promise.allSettled(itens.map(i => cotacaoYahoo(i[0])));
  const out = [];
  rs.forEach((r, i) => {
    if (r.status === 'fulfilled' && isFinite(r.value.preco))
      out.push({ nome: itens[i][1], tv: itens[i][2], unidade: itens[i][3] || '', ...r.value });
  });
  return out;
}

const COTACOES = [
  ['NQ=F', 'Nasdaq Futuro', 'CME_MINI:NQ1!'],
  ['ES=F', 'S&P Futuro', 'CME_MINI:ES1!'],
  ['DX-Y.NYB', 'DXY', 'TVC:DXY'],
  ['^TNX', 'Juros 10 anos', 'TVC:US10Y'],
  ['GC=F', 'Ouro', 'COMEX:GC1!'],
  ['BTC-USD', 'Bitcoin', 'BITSTAMP:BTCUSD'],
  ['CL=F', 'Petróleo', 'NYMEX:CL1!'],
  ['^VIX', 'VIX', 'TVC:VIX'],
  ['USDBRL=X', 'Dólar', 'FX_IDC:USDBRL'],
];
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
  const rs = await Promise.allSettled(ACOES.map(t => cotacaoYahoo(t)));
  const out = [];
  rs.forEach((r, i) => {
    if (r.status === 'fulfilled' && isFinite(r.value.preco))
      out.push({ ticker: ACOES[i], ...r.value });
  });
  return out;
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
  const nq = v('Nasdaq Futuro'), vix = v('VIX'), dxy = v('DXY'), juros = v('Juros 10 anos');
  if (nq === null) return 'Sem leitura no momento.';
  const clima = nq >= 0.3 ? 'Apetite ao risco' : nq <= -0.3 ? 'Aversão ao risco' : 'Mercado lateral';
  const partes = ['Nasdaq futuro ' + (nq >= 0 ? 'em alta' : 'em queda') +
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
  if (Date.now() - cache.quando < 60 * 1000) return cache;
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
  // Manchetes e agenda primeiro: em paralelo com as ~32 buscas do Yahoo,
  // algumas fontes de RSS estouravam o timeout.
  const [m, a] = await Promise.allSettled([manchetes(), agenda()]);
  const [c, ac, j] = await Promise.allSettled([
    listaYahoo(COTACOES), acoes(), listaYahoo(JUROS),
  ]);
  const pega = (r, anterior) =>
    (r.status === 'fulfilled' && r.value.length) ? r.value : anterior;
  const cotacoes = pega(c, cache.cotacoes);
  const acoesLista = pega(ac, cache.acoes);
  cache = {
    quando: Date.now(),
    essencial: essencial(cotacoes, acoesLista),
    cotacoes,
    manchetes: pega(m, cache.manchetes),
    agenda: pega(a, cache.agenda),
    acoes: acoesLista,
    juros: pega(j, cache.juros),
  };
  return cache;
}

const servidor = http.createServer(async (req, res) => {
  if (req.url === '/api/dados') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(await atualizar()));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(HTML);
});
servidor.listen(PORT, () => console.log('Panorama CH em http://localhost:' + PORT));
