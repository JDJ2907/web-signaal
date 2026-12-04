/* ======================================================================
   config.js: instellingen en hulpfuncties
   Dit is het enige bestand dat de vereniging hoeft aan te passen.
   ====================================================================== */
const CONFIG = {
  optocht: '2027-02-07T14:11:00+01:00',        // START OPTOCHT: hierop verschijnt de ontknoping
  weken: [                                      // ontgrendeling van de boodschappen
    { start: '2027-01-10T00:00:00+01:00', tekst: 'WIJ ZIJN ONDERWEG' },
    { start: '2027-01-17T00:00:00+01:00', tekst: 'WIJ OBSERVEREN IJSSELSTEIN' },
    { start: '2027-01-24T00:00:00+01:00', tekst: 'WIJ HEBBEN JULLIE GEHOORD' },
    { start: '2027-01-31T00:00:00+01:00', tekst: 'DE POORT GAAT OPEN. WIJ ZIEN JULLIE BIJ DE AANKOMST' }
  ],
  verschuiving: 3401 % 26,                      // = 21, de sleutel van de code
  coordinaten: '52.02° N · 5.04° E',
  verborgenBoodschap: 'Frequentie gevonden. Het getal is geen toeval: het begint bij elke brievenbus in IJsselstein. Houd de etalages en de zwarte posters in de gaten.',
  verenigingNaam: 'Carnavalsvereniging Boortje 11',
  logoUrl: ''                                    // bijv. 'logo.png' (wordt pas bij de ontknoping getoond)
};

/* ---------- Hulpfuncties (door alle andere bestanden gebruikt) ---------- */
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');

/* Tijdverschuiving voor de testmodus (zie testmodus.js). Normaal is deze 0. */
let offset = 0;
const nu = () => Date.now() + offset;

$('#coord').textContent = CONFIG.coordinaten;
console.log('%cSIGNAAL 3401', 'color:#39ff9c;font-size:20px', '— verschuiving: 3401 mod 26');
