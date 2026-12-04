/* ======================================================================
   extras.js: afstemveld en verborgen verrassingen
   ====================================================================== */

/* Afstemmen op frequentie 3401 onthult een verborgen boodschap */
$('#afstem').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#freq').value.trim(), uit = $('#afstem-uitkomst');
  uit.textContent = v === '3401' ? CONFIG.verborgenBoodschap
    : v === '' ? 'Voer een frequentie in.'
    : `Frequentie ${v}: alleen ruis.`;
});

/* Drie keer snel op het symbool klikken wisselt de kleur */
let klikken = 0, klikTimer;
$('#symbool-knop').addEventListener('click', () => {
  klikken++; clearTimeout(klikTimer); klikTimer = setTimeout(() => klikken = 0, 1200);
  if (klikken >= 3){
    klikken = 0;
    const aan = document.body.classList.toggle('anomalie');
    $('#toast').textContent = aan ? 'Anomalie geregistreerd. Het signaal verandert van kleur.' : 'Signaal hersteld.';
  }
});
