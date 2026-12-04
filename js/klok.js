/* ======================================================================
   klok.js: de klok met willekeurige getallen en de ontknoping
   De getallen zeggen niets. Op de echte tijd (CONFIG.optocht) springt de
   klok naar 00 en verschijnt de ontknoping.
   ====================================================================== */

/* Hoe snel de cijfers veranderen, in milliseconden. Lager = sneller.
   Voorbeelden: 1000 = elke seconde, 250 = 4x per seconde, 80 = ruim 12x per seconde. */
const KLOK_SNELHEID = 80;
const KLOK_SNELHEID_REDUCE = 4000;   // voor mensen met "verminderde beweging" aan

let afgelopen = false;
const willekeurig = max => Math.floor(Math.random() * max);
const optochtTijd = () => Date.parse(CONFIG.optocht);

/* Wisselt alleen de cijfers. Draait vaak. */
function schudKlok(){
  if (afgelopen || optochtTijd() - nu() <= 0) return;
  $('#k-d').textContent = pad(willekeurig(100));
  $('#k-u').textContent = pad(willekeurig(24));
  $('#k-m').textContent = pad(willekeurig(60));
  $('#k-s').textContent = pad(willekeurig(60));
}

/* Controleert nieuwe weken en de ontknoping. Draait elke seconde. */
function tick(){
  const rest = Math.max(0, optochtTijd() - nu());

  if (rest === 0){
    ['d', 'u', 'm', 's'].forEach(k => $('#k-' + k).textContent = '00');
  }

  /* Nieuwe week ontgrendeld? Dan de lijst en de status opnieuw opbouwen. */
  const nieuw = CONFIG.weken.filter(w => nu() >= Date.parse(w.start)).length;
  if (nieuw !== ontgrendeld){
    ontgrendeld = nieuw; bouwBerichten();
    $('#status-tekst').textContent = nieuw === 0
      ? 'Status: signaal zwak, wachten op transmissie'
      : `Status: ${nieuw} van ${CONFIG.weken.length} transmissies ontvangen`;
  }
  if (rest === 0 && !afgelopen){ afgelopen = true; ontknoping(); }
}

function ontknoping(){
  document.body.classList.add('ontknoping');
  $('#status-tekst').textContent = 'Status: de aankomst is begonnen';
  const n = $('#naam'); n.textContent = CONFIG.verenigingNaam; n.removeAttribute('aria-label');
  if (CONFIG.logoUrl){
    const img = $('#ont-logo'); img.src = CONFIG.logoUrl; img.alt = 'Logo ' + CONFIG.verenigingNaam; img.hidden = false;
  }
  if (audioAan) stopAudio();
  $('#ontknoping').focus({preventScroll: true});
}

setInterval(tick, 1000); tick();
setInterval(schudKlok, reduce ? KLOK_SNELHEID_REDUCE : KLOK_SNELHEID); schudKlok();