/* ======================================================================
   berichten.js: de gecodeerde transmissies en het ontcijferen
   ====================================================================== */

/* Aantal ontgrendelde weken. -1 betekent: nog niet berekend (zie klok.js). */
let ontgrendeld = -1;

/* Caesar-code: elke letter n plaatsen opschuiven */
function schuif(tekst, n){
  return tekst.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65));
}
const codeer = t => schuif(t, CONFIG.verschuiving);

/* Animatie waarin de letters naar de echte tekst "klikken" */
function ontcijferAnimatie(el, cijfer, tekst, klaar){
  if (reduce){ el.textContent = tekst; klaar(); return; }
  let frame = 0; const totaal = 26;
  el.setAttribute('aria-busy', 'true');
  const iv = setInterval(() => {
    frame++;
    const vast = Math.floor(tekst.length * frame / totaal);
    let uit = '';
    for (let i = 0; i < tekst.length; i++){
      const c = tekst[i];
      uit += (i < vast || !/[A-Z]/.test(c)) ? c : String.fromCharCode(65 + Math.floor(Math.random() * 26));
    }
    el.textContent = uit;
    if (frame >= totaal){ clearInterval(iv); el.textContent = tekst; el.removeAttribute('aria-busy'); klaar(); }
  }, 55);
}

/* Bouwt de lijst met transmissies op (open of vergrendeld) */
function bouwBerichten(){
  const ol = $('#berichten'); ol.innerHTML = '';
  CONFIG.weken.forEach((w, i) => {
    const open = i < ontgrendeld;
    const li = document.createElement('li');
    li.className = 'bericht' + (open ? '' : ' vergrendeld');
    const h = document.createElement('h3');
    h.innerHTML = `Transmissie ${pad(i + 1)} <span class="week">· week ${i + 1}</span>`;
    const p = document.createElement('p');
    p.className = 'code';
    li.append(h, p);
    if (open){
      const cijfer = codeer(w.tekst);
      p.textContent = cijfer;
      p.setAttribute('aria-label', 'Gecodeerde boodschap');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'knop'; b.textContent = 'Ontcijfer';
      let gedecodeerd = false, bezig = false;
      b.addEventListener('click', () => {
        if (bezig) return;
        if (!gedecodeerd){
          bezig = true;
          ontcijferAnimatie(p, cijfer, w.tekst, () => {
            gedecodeerd = true; bezig = false; b.textContent = 'Toon code';
            p.removeAttribute('aria-label'); p.setAttribute('aria-live', 'polite');
          });
        } else {
          p.textContent = cijfer; gedecodeerd = false; b.textContent = 'Ontcijfer';
          p.setAttribute('aria-label', 'Gecodeerde boodschap'); p.removeAttribute('aria-live');
        }
      });
      li.append(b);
    } else {
      p.textContent = '▒▒▒▒ ▒▒▒▒▒▒▒ ▒▒▒▒▒▒';
      p.setAttribute('aria-label', 'Nog geen signaal ontvangen');
      const k = document.createElement('p');
      k.className = 'klein'; k.textContent = `Signaal verstoord. Verwacht in week ${i + 1}.`;
      li.append(k);
    }
    ol.append(li);
  });
}
