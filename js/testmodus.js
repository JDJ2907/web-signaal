/* ======================================================================
   testmodus.js: alleen voor het testen
   ?test=1 t/m ?test=4 toont week 1 t/m 4, ?test=nul toont de ontknoping.
   VERWIJDER dit bestand (en de script-regel in index.html) voor livegang.
   ====================================================================== */
(function(){
  const t = new URLSearchParams(location.search).get('test');
  if (!t) return;
  let doel = null;
  if (t === 'nul') doel = Date.parse(CONFIG.optocht) - 3000;
  else if (+t >= 1 && +t <= CONFIG.weken.length) doel = Date.parse(CONFIG.weken[+t - 1].start) + 1000;
  if (doel) offset = doel - Date.now();
})();
