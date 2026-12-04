/* ======================================================================
   sterren.js: knipperende sterrenhemel op de achtergrond
   ====================================================================== */
const cv = $('#sterren'), g = cv.getContext('2d');
let sterren = [], W = 0, H = 0, dpr = 1;

function initSterren(){
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = cv.width = Math.round(innerWidth * dpr);
  H = cv.height = Math.round(innerHeight * dpr);
  const n = Math.min(260, Math.round(innerWidth * innerHeight / 6500));
  sterren = Array.from({length: n}, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: (Math.random() * 1.3 + .3) * dpr, f: Math.random() * 6.28,
    s: .5 + Math.random() * 1.5, v: (.02 + Math.random() * .08) * dpr
  }));
  tekenSterren(0);
}

function tekenSterren(t){
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#cfffe6';
  for (const s of sterren){
    g.globalAlpha = .35 + .65 * Math.abs(Math.sin(s.f + t / 1000 * s.s * .6));
    g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.283); g.fill();
    if (!reduce){ s.y += s.v; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } }
  }
}

function lusSterren(t){ tekenSterren(t); requestAnimationFrame(lusSterren); }

addEventListener('resize', initSterren);
initSterren();
if (!reduce) requestAnimationFrame(lusSterren);
