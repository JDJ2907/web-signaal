/* ======================================================================
   geluid.js: het signaal (Web Audio, geen audiobestanden) en de golfvorm
   Elke week komt er een geluidslaag bij.
   ====================================================================== */
let ctx = null, master = null, analyser = null, cyclusTimer = null, audioAan = false, drone = null;

function ruisBuffer(c){
  const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function piep(t, f, dur, type, vol){
  const o = ctx.createOscillator(), gn = ctx.createGain();
  o.type = type; o.frequency.value = f;
  gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(vol, t + .01);
  gn.gain.setValueAtTime(vol, t + dur - .03); gn.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(gn).connect(master); o.start(t); o.stop(t + dur + .02);
}

function cyclus(){
  if (!ctx) return;
  const t0 = ctx.currentTime + .1; let t = t0;
  const basis = 720 + ontgrendeld * 60;
  [3, 4, 0, 1].forEach(c => {            // 3 – 4 – 0 – 1
    if (c === 0){ piep(t, basis / 2, .7, 'square', .12); t += .9; }
    else { for (let i = 0; i < c; i++){ piep(t, basis, .12, 'sine', .25); t += .2; } t += .5; }
  });
  if (ontgrendeld >= 2){                  // week 2: stijgende sweep
    const o = ctx.createOscillator(), gn = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(200, t0 + 4.2);
    o.frequency.exponentialRampToValueAtTime(1800, t0 + 6.7);
    gn.gain.setValueAtTime(0, t0 + 4.2); gn.gain.linearRampToValueAtTime(.05, t0 + 5.5); gn.gain.linearRampToValueAtTime(0, t0 + 6.7);
    o.connect(gn).connect(master); o.start(t0 + 4.2); o.stop(t0 + 6.8);
  }
  if (ontgrendeld >= 3){                  // week 3: onverstaanbare "stem"
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), gn = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = 95;
    f.type = 'bandpass'; f.Q.value = 4; f.frequency.value = 800;
    lfo.frequency.value = 3.5; lg.gain.value = 450; lfo.connect(lg).connect(f.frequency);
    for (let i = 0; i < 6; i++){
      const s = t0 + .4 + i * .65;
      gn.gain.setValueAtTime(0, s); gn.gain.linearRampToValueAtTime(.18, s + .08); gn.gain.linearRampToValueAtTime(0, s + .45);
    }
    o.connect(f).connect(gn).connect(master);
    o.start(t0); lfo.start(t0); o.stop(t0 + 4.2); lfo.stop(t0 + 4.2);
  }
  cyclusTimer = setTimeout(cyclus, 8000);
}

function startAudio(){
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { $('#toast').textContent = 'Geluid wordt niet ondersteund in deze browser.'; return; }
  ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
  analyser = ctx.createAnalyser(); analyser.fftSize = 1024;
  master.connect(analyser); analyser.connect(ctx.destination);
  master.gain.setTargetAtTime(.5, ctx.currentTime, .1);
  const ruis = ctx.createBufferSource(), rf = ctx.createBiquadFilter(), rg = ctx.createGain();
  ruis.buffer = ruisBuffer(ctx); ruis.loop = true; rf.type = 'bandpass'; rf.frequency.value = 1800; rg.gain.value = .04;
  ruis.connect(rf).connect(rg).connect(master); ruis.start();
  if (ontgrendeld >= 4){                  // week 4: lage drone
    drone = ctx.createOscillator(); const dg = ctx.createGain();
    drone.type = 'sine'; drone.frequency.value = 55; dg.gain.value = .14; drone.connect(dg).connect(master); drone.start();
  }
  audioAan = true; cyclus();
}

function stopAudio(){
  clearTimeout(cyclusTimer);
  if (ctx){ master.gain.setTargetAtTime(0, ctx.currentTime, .05); const c = ctx; setTimeout(() => c.close(), 400); }
  ctx = null; analyser = null; drone = null; audioAan = false;
  const b = $('#geluid'); b.setAttribute('aria-pressed', 'false'); b.textContent = '▶ Luister mee';
}

$('#geluid').addEventListener('click', e => {
  if (audioAan) stopAudio();
  else { startAudio(); if (audioAan){ e.currentTarget.setAttribute('aria-pressed', 'true'); e.currentTarget.textContent = '■ Stop signaal'; } }
});

/* ---------- Golfvorm ---------- */
const gc = $('#golf'), gg = gc.getContext('2d');

function golfFormaat(){
  const r = gc.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  gc.width = r.width * d; gc.height = r.height * d;
}
addEventListener('resize', golfFormaat); golfFormaat();

const kleurNeon = () => getComputedStyle(document.body).getPropertyValue('--neon').trim();

function tekenGolf(t){
  const w = gc.width, h = gc.height;
  gg.clearRect(0, 0, w, h);
  gg.lineWidth = 2 * (devicePixelRatio > 1 ? 1.5 : 1); gg.strokeStyle = kleurNeon(); gg.shadowColor = gg.strokeStyle; gg.shadowBlur = 8;
  gg.beginPath();
  if (analyser){
    const data = new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(data);
    for (let i = 0; i < data.length; i++){ const x = i / data.length * w, y = data[i] / 255 * h; i ? gg.lineTo(x, y) : gg.moveTo(x, y); }
  } else {
    for (let x = 0; x <= w; x += 4){ const y = h / 2 + (reduce ? 0 : Math.sin(x * .02 + t / 400) * 3 + (Math.random() - .5) * 2); x ? gg.lineTo(x, y) : gg.moveTo(x, y); }
  }
  gg.stroke();
  if (!reduce || audioAan) requestAnimationFrame(tekenGolf);
}
requestAnimationFrame(tekenGolf);
