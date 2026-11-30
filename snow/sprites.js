/* Pre-rendered 3/4 character art for Snow Lines. All original, drawn once per device pixel ratio. */
(function () {
  'use strict';
  const S = {};
  function bake(w, h, fn) {
    const p = Math.min(window.devicePixelRatio || 1, 2);
    const c = document.createElement('canvas');
    c.width = Math.round(w * p); c.height = Math.round(h * p);
    const g = c.getContext('2d');
    g.setTransform(p, 0, 0, p, 0, 0);
    g.lineJoin = 'round'; g.lineCap = 'round';
    fn(g);
    return c;
  }
  function ell(g, x, y, rx, ry, fill) {
    g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
  }
  function round(g, x, y, w, h, r, fill) {
    g.fillStyle = fill; g.beginPath(); g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill();
  }
  function outline(g, w) { g.strokeStyle = 'rgba(20,24,30,.55)'; g.lineWidth = w || 2; g.stroke(); }
  function lady(g, frame, pose) {
    const bob = pose === 'walk' ? [0, -2, 0, -1][frame] : pose === 'wipe' ? -1 : 0;
    const leg = pose === 'walk' ? [-8, 7, -7, 8][frame] : pose === 'tired' ? 2 : 0;
    const arm = pose === 'walk' ? [10, -8, 8, -10][frame] : pose === 'wipe' ? -16 : pose === 'sit' ? 6 : 2;
    g.save(); g.translate(0, bob);
    ell(g, 70, 148, 28, 8, 'rgba(20,28,36,.28)');
    ell(g, 52 + leg * .3, 142, 9, 5, '#1b2026');
    ell(g, 88 - leg * .3, 142, 9, 5, '#1b2026');
    const coat = g.createLinearGradient(40, 40, 100, 150);
    coat.addColorStop(0, '#2aa8ae'); coat.addColorStop(1, '#0e5c62');
    round(g, 46, 62, 48, 72, 18, coat); g.strokeStyle = '#083e42'; g.lineWidth = 2.5; g.stroke();
    round(g, 58, 74, 26, 40, 10, '#f2b632');
    g.strokeStyle = '#f6e7a8'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(58, 78); g.lineTo(40, 96 + arm); g.moveTo(82, 78); g.lineTo(100, 96 - arm); g.stroke();
    ell(g, 40, 98 + arm, 6, 5, '#f2b632'); ell(g, 100, 98 - arm, 6, 5, '#f6e27a');
    ell(g, 58, 58, 8, 10, '#d5dbe2'); ell(g, 84, 58, 8, 10, '#d5dbe2');
    ell(g, 70, 52, 18, 20, '#f3c7a6');
    ell(g, 64, 50, 2.1, 2.4, '#2b333d'); ell(g, 76, 50, 2.1, 2.4, '#2b333d');
    g.fillStyle = '#e07a8a'; ell(g, 62, 58, 3.2, 2, '#e07a8a'); ell(g, 78, 58, 3.2, 2, '#e07a8a');
    g.strokeStyle = '#c45566'; g.lineWidth = 1.4; g.beginPath(); g.arc(70, 62, 3.2, .2, Math.PI - .2); g.stroke();
    const hat = g.createLinearGradient(48, 18, 92, 48);
    hat.addColorStop(0, '#b06adf'); hat.addColorStop(1, '#6a2f96');
    ell(g, 70, 36, 22, 12, hat);
    round(g, 50, 22, 40, 18, 10, '#7b3fa0');
    ell(g, 70, 16, 6, 5, '#fff');
    if (pose === 'wipe') { ell(g, 96, 48, 7, 5, '#f6e27a'); }
    g.restore();
  }
  function blower(g, frame) {
    ell(g, 78, 108, 46, 12, 'rgba(20,24,30,.3)');
    round(g, 18, 78, 28, 16, 6, '#14181d'); round(g, 92, 78, 30, 16, 6, '#14181d');
    ell(g, 30, 84, 6, 6, '#9aa6b3'); ell(g, 106, 84, 6, 6, '#9aa6b3');
    const body = g.createLinearGradient(20, 30, 120, 100);
    body.addColorStop(0, '#ff6a62'); body.addColorStop(.5, '#e0232a'); body.addColorStop(1, '#8e1218');
    round(g, 28, 36, 78, 52, 12, body);
    g.strokeStyle = '#5c0c12'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(36, 42, 40, 6);
    round(g, 96, 28, 36, 58, 8, '#7d1016');
    g.save(); g.beginPath(); g.rect(104, 34, 20, 46); g.clip();
    g.strokeStyle = '#eef3f8'; g.lineWidth = 3;
    for (let k = -1; k < 5; k++) {
      const y = 36 + ((k * 12 + frame * 6) % 48);
      g.beginPath(); g.moveTo(104, y); g.lineTo(124, y + 7); g.stroke();
    }
    g.restore();
    round(g, 40, 46, 22, 28, 6, '#1b2026');
    ell(g, 51, 60, 7, 7, '#d5dee8'); ell(g, 51, 60, 2.4, 2.4, '#14181d');
    g.fillStyle = '#f2b632'; g.beginPath(); g.arc(48, 46, 4, 0, 7); g.fill();
  }
  function kid(g, frame) {
    const leg = [-5, 5, -5, 5][frame], arm = [6, -6, 6, -6][frame];
    ell(g, 40, 78, 16, 5, 'rgba(20,28,36,.25)');
    ell(g, 30 + leg, 72, 5, 3, '#1b2026'); ell(g, 50 - leg, 72, 5, 3, '#1b2026');
    const coat = g.createLinearGradient(24, 28, 56, 74);
    coat.addColorStop(0, '#ffb15a'); coat.addColorStop(1, '#e06a12');
    round(g, 26, 34, 28, 36, 12, coat);
    g.strokeStyle = '#ffd23f'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(30, 40); g.lineTo(22, 48 + arm); g.moveTo(50, 40); g.lineTo(58, 48 - arm); g.stroke();
    ell(g, 22, 50 + arm, 4, 3.5, '#3a86ff'); ell(g, 58, 50 - arm, 4, 3.5, '#3a86ff');
    ell(g, 40, 28, 12, 13, '#f3c7a6');
    ell(g, 36, 27, 1.5, 1.7, '#1d2a38'); ell(g, 44, 27, 1.5, 1.7, '#1d2a38');
    g.strokeStyle = '#d4657a'; g.lineWidth = 1.2; g.beginPath(); g.arc(40, 33, 3, .2, Math.PI - .2); g.stroke();
    round(g, 28, 12, 24, 14, 8, '#3a86ff');
    ell(g, 40, 10, 4, 3.5, '#fff');
  }
  function sled(g) {
    ell(g, 48, 58, 26, 6, 'rgba(20,28,36,.25)');
    g.strokeStyle = '#2b333d'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(12, 52); g.quadraticCurveTo(48, 62, 86, 52); g.stroke();
    round(g, 22, 36, 52, 14, 6, '#c4843a');
    round(g, 34, 18, 26, 24, 10, '#ff5fa2');
    ell(g, 48, 16, 10, 11, '#f3c7a6');
    ell(g, 45, 15, 1.3, 1.5, '#1d2a38'); ell(g, 51, 15, 1.3, 1.5, '#1d2a38');
    round(g, 38, 4, 20, 10, 6, '#3a86ff');
  }
  function dog(g, frame) {
    const leg = [-3, 3, -3, 3][frame], wag = [ -8, 4, 8, -2][frame];
    ell(g, 48, 46, 22, 6, 'rgba(20,28,36,.25)');
    g.strokeStyle = '#5c3716'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath(); g.moveTo(18, 34); g.quadraticCurveTo(8, 20 + wag, 6, 16 + wag); g.stroke();
    g.beginPath(); g.moveTo(30 + leg, 36); g.lineTo(32 + leg, 46); g.moveTo(44 - leg, 36); g.lineTo(46 - leg, 46); g.stroke();
    const fur = g.createLinearGradient(16, 16, 80, 40);
    fur.addColorStop(0, '#e0a15a'); fur.addColorStop(1, '#a86a32');
    ell(g, 46, 30, 22, 12, fur);
    ell(g, 68, 26, 10, 9, fur);
    ell(g, 62, 16, 5, 8, '#5c3716'); ell(g, 74, 16, 5, 8, '#5c3716');
    ell(g, 72, 24, 1.4, 1.6, '#1d2a38'); ell(g, 78, 28, 1.6, 1.2, '#e26a6a');
  }
  function wolf(g, frame) {
    const leg = [-3, 4, -4, 3][frame];
    ell(g, 56, 52, 26, 7, 'rgba(20,28,36,.28)');
    g.strokeStyle = '#3e4650'; g.lineWidth = 3.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(16, 36); g.quadraticCurveTo(4, 44, 2, 40); g.stroke();
    g.beginPath(); g.moveTo(34 + leg, 40); g.lineTo(36 + leg, 52); g.moveTo(52 - leg, 40); g.lineTo(54 - leg, 52); g.stroke();
    const fur = g.createLinearGradient(20, 16, 100, 48);
    fur.addColorStop(0, '#c5ced6'); fur.addColorStop(1, '#6d7782');
    ell(g, 54, 34, 26, 13, fur);
    ell(g, 82, 30, 12, 10, fur);
    g.fillStyle = '#3e4650';
    g.beginPath(); g.moveTo(74, 22); g.lineTo(70, 8); g.lineTo(84, 20); g.fill();
    g.beginPath(); g.moveTo(86, 22); g.lineTo(96, 8); g.lineTo(94, 24); g.fill();
    ell(g, 88, 28, 1.6, 1.6, '#ffd23f'); ell(g, 96, 32, 2, 1.5, '#1d2a38');
  }
  function boot() {
    const p = Math.min(window.devicePixelRatio || 1, 2);
    S.p = p;
    S.lady = ['idle', 'walk', 'walk', 'walk', 'walk'].map((pose, i) => bake(140, 170, g => lady(g, pose === 'walk' ? (i + 3) % 4 : 0, pose === 'idle' ? 'idle' : 'walk')));
    S.lady[0] = bake(140, 170, g => lady(g, 0, 'idle'));
    S.tired = bake(140, 170, g => lady(g, 0, 'tired'));
    S.wipe = bake(140, 170, g => lady(g, 0, 'wipe'));
    S.sit = bake(140, 170, g => lady(g, 0, 'sit'));
    S.blower = [0, 1, 2, 3].map(f => bake(150, 120, g => blower(g, f)));
    S.kid = [0, 1, 2, 3].map(f => bake(80, 90, g => kid(g, f)));
    S.sled = bake(100, 70, sled);
    S.dog = [0, 1, 2, 3].map(f => bake(100, 60, g => dog(g, f)));
    S.wolf = [0, 1, 2, 3].map(f => bake(110, 64, g => wolf(g, f)));
    S.ready = true;
  }
  S.boot = boot;
  window.SnowSprites = S;
})();
