/* AURORA – percorso guidato v1.00 (29/11/2026)
   - Nella pagina percorso.html disegna la scaletta completa (elemento #percorso).
   - Nelle altre pagine aggiunge in fondo un riquadro "Passo N di 8 · Prossimo passo".
   - Ricorda nel browser del visitatore i passi già visti (solo sul suo dispositivo, nessun dato inviato).
   Da caricare in ogni pagina prima di </body>: <script src="percorso.js?v=100"></script>
*/
(function () {
  var TG = 'https://t.me/+cAgJJ-rI9ok3ZTY8';
  var FORUM = 'https://t.me/+MnCgmU8q70VlNWU0';
  var P = [
    { id: 'cosa', t: "Cos'è AURORA", d: 'Chi c\'è dietro, cosa fa e cosa trovi nel canale.', h: 'benvenuto.html', pag: 'benvenuto', min: '2 min' },
    { id: 'come', t: 'Come funziona', d: 'Come lavora AURORA, quanto costa e quali rischi ci sono.', h: 'come-funziona.html', pag: 'come-funziona', min: '4 min' },
    { id: 'test', t: 'Fai il test', d: '5 domande per capire se sei pronto e quale profilo fa per te.', h: 'test.html', pag: 'test', min: '2 min' },
    { id: 'sim', t: 'Prova il simulatore', d: 'Come sarebbe andata dal 2003 a oggi, con il capitale che scegli tu.', h: './', pag: 'index', min: '3 min' },
    { id: 'tg', t: 'Entra nel canale Telegram', d: 'Gratis: ogni sera il risultato reale del giorno. Guardalo per un po\' prima di decidere.', h: TG, est: true, min: '1 min' },
    { id: 'conto', t: 'Apri il conto FP Trading', d: 'Conto RAW, account Individual, MetaTrader 5, leva 1:500. Capitale minimo 3.000 €.', h: 'come-funziona.html#conto', min: '10 min' },
    { id: 'aggancia', t: 'Aggancia la strategia AURORA', d: 'Copia proporzionale e il moltiplicatore del tuo profilo. Da lì fa tutto AURORA.', h: 'come-funziona.html#strategia', min: '5 min' },
    { id: 'dove', t: 'Dove sei nella storia', d: 'Quando sei dentro: il tuo risultato e cosa è successo a chi era nella tua situazione.', h: 'dove-sei.html', pag: 'dove-sei', min: 'quando vuoi' }
  ];
  var KEY = 'aurora_percorso_v1';
  function leggi() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function segna(id) { try { var s = leggi(); s[id] = 1; localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var pagina = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  var hash = location.hash.replace('#', '');
  P.forEach(function (p) { if (p.pag && p.pag === pagina && !(pagina === 'come-funziona' && hash)) segna(p.id); });

  var css = document.createElement('style');
  css.textContent =
    '.pc-lista{list-style:none;margin:0;padding:0;position:relative}' +
    '.pc-lista:before{content:"";position:absolute;left:21px;top:22px;bottom:22px;width:2px;background:var(--line)}' +
    '.pc-p{position:relative;display:flex;gap:14px;align-items:flex-start;padding:10px 0}' +
    '.pc-n{position:relative;z-index:1;flex:0 0 44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;background:var(--surface2);border:2px solid var(--line);color:var(--tx)}' +
    '.pc-p.fatto .pc-n{background:#1f6f4a;border-color:#2fbf71;color:#fff}' +
    '.pc-p.ora .pc-n{color:#1a1206;background:linear-gradient(135deg,var(--gold),var(--coral));border-color:transparent;box-shadow:0 0 0 6px rgba(255,181,71,.15)}' +
    '.pc-c{flex:1;min-width:0;backdrop-filter:blur(6px);background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px}' +
    '.pc-p.ora .pc-c{border-color:#ffb54799}' +
    '.pc-c b{display:block;font-size:16px}' +
    '.pc-c p{margin:3px 0 10px;color:var(--tx2);font-size:14px}' +
    '.pc-r{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
    '.pc-r small{color:var(--tx3);font-size:12.5px}' +
    '.pc-r a{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:10px;text-decoration:none;font-weight:700;font-size:14px;color:var(--tx);background:var(--surface2);border:1px solid var(--line)}' +
    '.pc-p.ora .pc-r a{color:#1a1206;background:linear-gradient(90deg,var(--gold),var(--coral));border-color:transparent}' +
    '.pc-tag{display:inline-block;margin-left:6px;font-size:11.5px;font-weight:700;color:#1a1206;background:var(--gold);border-radius:999px;padding:1px 8px;vertical-align:2px}' +
    '.pc-bar{height:8px;border-radius:9px;background:var(--line);overflow:hidden;margin:8px 0 2px}' +
    '.pc-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),var(--coral))}' +
    '.pc-mini{backdrop-filter:blur(6px);background:var(--surface);border:1px solid #ffb54766;border-radius:16px;padding:14px 16px;margin:14px 0 12px}' +
    '.pc-mini .pc-top{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--tx2)}' +
    '.pc-mini .pc-top a{color:var(--gold)}' +
    '.pc-mini .pc-next{display:flex;align-items:center;gap:12px;margin-top:10px;text-decoration:none;color:var(--tx)}' +
    '.pc-mini .pc-next .pc-n{flex:0 0 38px;height:38px;font-size:15px;color:#1a1206;background:linear-gradient(135deg,var(--gold),var(--coral));border-color:transparent}' +
    '.pc-mini .pc-next span{display:block;font-size:12.5px;color:var(--tx2)}' +
    '.pc-mini .pc-next b{font-size:16px}' +
    '.pc-mini .pc-next em{margin-left:auto;font-style:normal;font-size:22px;color:var(--gold)}';
  document.head.appendChild(css);

  function apri(p) { return p.est ? ' target="_blank" rel="noopener"' : ''; }

  // 1) Pagina del percorso: scaletta completa
  var box = document.getElementById('percorso');
  if (box) {
    var disegna = function () {
      var s = leggi(), fatti = 0, ora = -1;
      P.forEach(function (p, i) { if (s[p.id]) fatti++; else if (ora < 0) ora = i; });
      var html = '<div class="pc-top" style="display:flex;justify-content:space-between;font-size:13.5px;color:var(--tx2)"><span>Hai visto ' + fatti + ' passi su ' + P.length + '</span>' +
        (fatti ? '<button type="button" id="pc-reset" style="background:none;border:0;color:var(--tx3);font:inherit;font-size:13px;cursor:pointer;text-decoration:underline">Ricomincia</button>' : '') + '</div>' +
        '<div class="pc-bar"><i style="width:' + Math.round(fatti / P.length * 100) + '%"></i></div><ol class="pc-lista">';
      P.forEach(function (p, i) {
        var st = s[p.id] ? 'fatto' : (i === ora ? 'ora' : '');
        html += '<li class="pc-p ' + st + '"><div class="pc-n" aria-hidden="true">' + (s[p.id] ? '✓' : (i + 1)) + '</div><div class="pc-c">' +
          '<b>' + esc(p.t) + (i === ora ? '<span class="pc-tag">Prossimo</span>' : '') + '</b><p>' + esc(p.d) + '</p>' +
          '<div class="pc-r"><small>Passo ' + (i + 1) + ' · ' + esc(p.min) + (s[p.id] ? ' · visto' : '') + '</small>' +
          '<a href="' + esc(p.h) + '" data-id="' + p.id + '"' + apri(p) + '>' + (p.est ? 'Apri Telegram' : 'Vai') + ' →</a></div></div></li>';
      });
      box.innerHTML = html + '</ol>';
      var r = document.getElementById('pc-reset');
      if (r) r.addEventListener('click', function () { try { localStorage.removeItem(KEY); } catch (e) {} disegna(); });
    };
    box.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-id]');
      if (a) { segna(a.getAttribute('data-id')); setTimeout(disegna, 50); }
    });
    disegna();
    return;
  }

  // 2) Altre pagine: riquadro "prossimo passo" prima del piè di pagina
  var qui = -1;
  P.forEach(function (p, i) { if (qui < 0 && p.pag === pagina) qui = i; });
  if (qui < 0) return;
  var dopo = P[qui + 1];
  var mini = document.createElement('div');
  mini.className = 'pc-mini';
  mini.innerHTML = '<div class="pc-top"><span>Il tuo percorso · passo ' + (qui + 1) + ' di ' + P.length + '</span><a href="percorso.html">Vedi tutti i passi</a></div>' +
    '<div class="pc-bar"><i style="width:' + Math.round((qui + 1) / P.length * 100) + '%"></i></div>' +
    (dopo ? '<a class="pc-next" href="' + esc(dopo.h) + '" data-id="' + dopo.id + '"' + apri(dopo) + '><div class="pc-n">' + (qui + 2) + '</div><div><span>Prossimo passo</span><b>' + esc(dopo.t) + '</b></div><em aria-hidden="true">→</em></a>'
          : '<p style="margin:10px 0 0;color:var(--tx2)">Hai completato il percorso. Per ogni dubbio ci sono le <a href="domande-risposte.html">Domande e risposte</a> e il <a href="' + FORUM + '" target="_blank" rel="noopener">Forum</a>.</p>');
  mini.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-id]'); if (a) segna(a.getAttribute('data-id')); });
  var foot = document.querySelector('.wrap footer') || document.querySelector('footer');
  if (foot && foot.parentNode) foot.parentNode.insertBefore(mini, foot);
  else (document.querySelector('.wrap') || document.body).appendChild(mini);
})();
