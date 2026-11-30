/* Pre-rendered 3/4 character art for Snow Lines. Original drawings, baked once per pixel ratio. */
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
  function strokeRound(g, color, w) { g.strokeStyle = color; g.lineWidth = w; g.stroke(); }
  function lady(g, frame, pose) {
    const step = pose === 'walk' ? frame : 0;
    const bob = pose === 'walk' ? [0, -5, 0, -4][step] : pose === 'tired' ? 6 : pose === 'sit' ? 16 : pose === 'wipe' ? -2 : 0;
    const legA = pose === 'walk' ? [-16, 14, -14, 16][step] : pose === 'tired' ? 4 : pose === 'sit' ? 10 : 0;
    const legB = pose === 'walk' ? [14, -16, 16, -14][step] : pose === 'sit' ? -8 : -legA * .35;
    const arm = pose === 'walk' ? [18, -14, 16, -18][step] : pose === 'wipe' ? -28 : pose === 'tired' ? 8 : pose === 'sit' ? 4 : 6;
    g.save(); g.translate(0, bob);
    ell(g, 78, 168, 36, 9, 'rgba(16,20,28,.35)');
    round(g, 48 + legA * .15, 132, 16, 28, 7, '#2c241c');
    round(g, 86 + legB * .15, 132, 16, 28, 7, '#241c16');
    ell(g, 56 + legA * .45, 158, 11, 6, '#1a120e');
    ell(g, 98 + legB * .45, 158, 11, 6, '#1a120e');
    const coat = g.createLinearGradient(40, 48, 120, 160);
    coat.addColorStop(0, '#7fd4d4'); coat.addColorStop(.45, '#1f8f98'); coat.addColorStop(1, '#0c4e56');
    round(g, 42, 62, 72, 86, 26, coat);
    g.strokeStyle = '#08383e'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(58, 70); g.quadraticCurveTo(78, 78, 98, 68); g.stroke();
    const scarf = g.createLinearGradient(50, 70, 110, 120);
    scarf.addColorStop(0, '#ffe08a'); scarf.addColorStop(1, '#e09a18');
    round(g, 58, 78, 40, 46, 14, scarf);
    g.strokeStyle = '#b45309'; g.lineWidth = 2; g.stroke();
    g.strokeStyle = '#f6e7a8'; g.lineWidth = 7;
    g.beginPath(); g.moveTo(62, 86); g.lineTo(36, 108 + arm * .35); g.moveTo(98, 86); g.lineTo(124, 104 - arm * .25); g.stroke();
    ell(g, 36, 112 + arm * .35, 8, 7, '#f2c14e');
    ell(g, 124, 108 - arm * .25, 8, 7, '#f6e27a');
    ell(g, 58, 64, 9, 12, '#e7edf2'); ell(g, 100, 64, 9, 12, '#e7edf2');
    const skin = g.createRadialGradient(74, 46, 4, 78, 54, 28);
    skin.addColorStop(0, '#ffd7bd'); skin.addColorStop(1, '#e2a584');
    ell(g, 78, 52, 24, 26, skin);
    g.strokeStyle = 'rgba(120,70,60,.45)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(60, 58); g.quadraticCurveTo(66, 62, 62, 66); g.moveTo(96, 58); g.quadraticCurveTo(90, 62, 94, 66); g.stroke();
    g.strokeStyle = '#2b333d'; g.lineWidth = 2.2;
    g.beginPath(); g.arc(70, 50, 10, Math.PI * .15, Math.PI * .85); g.stroke();
    g.beginPath(); g.arc(86, 50, 10, Math.PI * .15, Math.PI * .85); g.stroke();
    g.strokeStyle = '#8aa0b4'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(64, 50); g.lineTo(92, 50); g.stroke();
    ell(g, 68, 50, 2.2, 2.4, '#1d2a38'); ell(g, 88, 50, 2.2, 2.4, '#1d2a38');
    ell(g, 62, 60, 4.2, 2.4, '#e07a8a'); ell(g, 94, 60, 4.2, 2.4, '#e07a8a');
    g.strokeStyle = '#a84858'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(78, 66, 5, .25, Math.PI - .25); g.stroke();
    const hair = g.createLinearGradient(52, 20, 108, 70);
    hair.addColorStop(0, '#f4f7fb'); hair.addColorStop(1, '#c5ced8');
    ell(g, 56, 58, 8, 16, hair); ell(g, 100, 58, 8, 16, hair);
    const hat = g.createLinearGradient(46, 8, 112, 48);
    hat.addColorStop(0, '#d9a0ff'); hat.addColorStop(.5, '#8d4ec4'); hat.addColorStop(1, '#5a2784');
    ell(g, 78, 30, 30, 14, hat);
    round(g, 50, 10, 56, 22, 12, '#7b3fa0');
    g.strokeStyle = '#4a1868'; g.lineWidth = 2; g.stroke();
    ell(g, 78, 8, 8, 7, '#fff');
    if (pose === 'wipe') ell(g, 112, 46, 9, 6, '#f6e27a');
    if (pose === 'tired') {
      g.strokeStyle = '#a84858'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(66, 48); g.lineTo(74, 52); g.moveTo(90, 52); g.lineTo(98, 48); g.stroke();
    }
    g.restore();
  }
  function blower(g, frame) {
    ell(g, 86, 112, 58, 14, 'rgba(16,18,24,.38)');
    round(g, 10, 84, 34, 20, 8, '#12161b'); round(g, 108, 84, 36, 20, 8, '#12161b');
    ell(g, 26, 92, 8, 8, '#c5d0dc'); ell(g, 126, 92, 8, 8, '#c5d0dc');
    ell(g, 26, 92, 3, 3, '#2b333d'); ell(g, 126, 92, 3, 3, '#2b333d');
    const body = g.createLinearGradient(16, 28, 140, 100);
    body.addColorStop(0, '#ff8a7a'); body.addColorStop(.35, '#e0232a'); body.addColorStop(1, '#7a0e14');
    round(g, 24, 34, 96, 58, 16, body);
    g.strokeStyle = '#4c090d'; g.lineWidth = 3; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(70, 46, 28, 8, -.2, 0, Math.PI * 2); g.fill();
    round(g, 112, 22, 42, 68, 10, '#9c1219');
    g.strokeStyle = '#5c0c12'; g.lineWidth = 2; g.stroke();
    g.save(); g.beginPath(); g.rect(120, 30, 26, 52); g.clip();
    g.strokeStyle = '#f4f7fb'; g.lineWidth = 3.2;
    for (let k = -1; k < 6; k++) {
      const y = 28 + ((k * 14 + frame * 7) % 56);
      g.beginPath(); g.moveTo(118, y); g.lineTo(148, y + 8); g.stroke();
    }
    g.restore();
    round(g, 34, 46, 28, 32, 8, '#1b2026');
    const lamp = g.createRadialGradient(48, 58, 2, 48, 62, 12);
    lamp.addColorStop(0, '#fff6d0'); lamp.addColorStop(1, '#8aa0b4');
    ell(g, 48, 62, 9, 9, lamp);
    ell(g, 48, 62, 3, 3, '#1b2026');
    g.fillStyle = '#f2b632'; g.beginPath(); g.arc(44, 44, 4.5, 0, 7); g.fill();
    g.fillStyle = '#2b333d';
    for (const [x, y] of [[36, 40], [108, 40], [36, 82], [100, 82]]) ell(g, x, y, 2.2, 2.2, '#d5dee8');
  }
  function kid(g, frame) {
    const leg = [-8, 10, -8, 10][frame], arm = [8, -10, 8, -10][frame];
    ell(g, 40, 84, 18, 5, 'rgba(16,20,28,.28)');
    round(g, 24 + leg, 66, 10, 16, 4, '#1b2026');
    round(g, 46 - leg, 66, 10, 16, 4, '#1b2026');
    const coat = g.createLinearGradient(18, 24, 64, 78);
    coat.addColorStop(0, '#ffd089'); coat.addColorStop(1, '#e06a12');
    round(g, 22, 32, 36, 40, 16, coat);
    g.strokeStyle = '#9a3e08'; g.lineWidth = 2; g.stroke();
    g.strokeStyle = '#ffd23f'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(30, 40); g.lineTo(16, 52 + arm); g.moveTo(50, 40); g.lineTo(64, 48 - arm); g.stroke();
    ell(g, 16, 54 + arm, 5, 4, '#3a86ff'); ell(g, 64, 50 - arm, 5, 4, '#3a86ff');
    ell(g, 40, 28, 13, 14, '#f3c7a6');
    ell(g, 35, 27, 1.7, 1.9, '#1d2a38'); ell(g, 45, 27, 1.7, 1.9, '#1d2a38');
    g.strokeStyle = '#d4657a'; g.lineWidth = 1.4; g.beginPath(); g.arc(40, 34, 3.4, .2, Math.PI - .2); g.stroke();
    round(g, 26, 10, 28, 16, 8, '#3a86ff');
    ell(g, 40, 8, 5, 4, '#fff');
  }
  function sled(g) {
    ell(g, 50, 62, 30, 7, 'rgba(16,20,28,.28)');
    g.strokeStyle = '#2b333d'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(8, 54); g.quadraticCurveTo(50, 68, 92, 52); g.stroke();
    g.beginPath(); g.moveTo(16, 48); g.lineTo(16, 56); g.moveTo(78, 46); g.lineTo(78, 54); g.stroke();
    round(g, 20, 34, 58, 16, 7, '#c4843a');
    round(g, 34, 16, 30, 26, 12, '#ff5fa2');
    ell(g, 50, 14, 11, 12, '#f3c7a6');
    ell(g, 46, 13, 1.5, 1.7, '#1d2a38'); ell(g, 54, 13, 1.5, 1.7, '#1d2a38');
    round(g, 38, 2, 24, 12, 6, '#3a86ff');
  }
  function dog(g, frame) {
    const leg = [-4, 5, -4, 5][frame], wag = [-10, 6, 12, -4][frame];
    ell(g, 48, 52, 26, 7, 'rgba(16,20,28,.28)');
    g.strokeStyle = '#5c3716'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(18, 36); g.quadraticCurveTo(4, 18 + wag, 2, 12 + wag); g.stroke();
    g.beginPath();
    g.moveTo(28 + leg, 38); g.lineTo(30 + leg, 50);
    g.moveTo(42 - leg, 38); g.lineTo(44 - leg, 50);
    g.moveTo(58 + leg, 40); g.lineTo(60 + leg, 52);
    g.stroke();
    const fur = g.createLinearGradient(12, 14, 90, 46);
    fur.addColorStop(0, '#f0c27a'); fur.addColorStop(1, '#a86a32');
    ell(g, 48, 32, 26, 14, fur);
    ell(g, 74, 26, 12, 11, fur);
    ell(g, 66, 12, 6, 10, '#5c3716'); ell(g, 82, 12, 6, 10, '#5c3716');
    ell(g, 78, 24, 1.6, 1.8, '#1d2a38'); ell(g, 86, 30, 2.2, 1.5, '#e26a6a');
    ell(g, 70, 34, 4, 3, '#f3e2c4');
  }
  function wolf(g, frame) {
    const leg = [-4, 5, -5, 4][frame];
    ell(g, 58, 56, 30, 8, 'rgba(16,20,28,.3)');
    g.strokeStyle = '#3e4650'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(16, 38); g.quadraticCurveTo(2, 48, 0, 40); g.stroke();
    g.beginPath();
    g.moveTo(34 + leg, 42); g.lineTo(36 + leg, 56);
    g.moveTo(52 - leg, 42); g.lineTo(54 - leg, 56);
    g.moveTo(70 + leg, 44); g.lineTo(72 + leg, 56);
    g.stroke();
    const fur = g.createLinearGradient(16, 12, 110, 52);
    fur.addColorStop(0, '#e7eef4'); fur.addColorStop(.55, '#9aa6b3'); fur.addColorStop(1, '#5c6772');
    ell(g, 56, 36, 30, 15, fur);
    ell(g, 90, 30, 14, 12, fur);
    g.fillStyle = '#3e4650';
    g.beginPath(); g.moveTo(80, 22); g.lineTo(74, 4); g.lineTo(92, 20); g.fill();
    g.beginPath(); g.moveTo(96, 22); g.lineTo(108, 2); g.lineTo(106, 24); g.fill();
    ell(g, 96, 28, 1.8, 1.8, '#ffd23f'); ell(g, 104, 34, 2.4, 1.6, '#1d2a38');
    ell(g, 84, 40, 5, 3, '#d5dee8');
  }
  function boot() {
    S.p = Math.min(window.devicePixelRatio || 1, 2);
    S.lady = [0, 1, 2, 3].map(i => bake(160, 180, g => lady(g, i, 'walk')));
    S.lady.unshift(bake(160, 180, g => lady(g, 0, 'idle')));
    S.tired = bake(160, 180, g => lady(g, 0, 'tired'));
    S.wipe = bake(160, 180, g => lady(g, 0, 'wipe'));
    S.sit = bake(160, 180, g => lady(g, 0, 'sit'));
    S.blower = [0, 1, 2, 3].map(f => bake(160, 130, g => blower(g, f)));
    S.kid = [0, 1, 2, 3].map(f => bake(80, 96, g => kid(g, f)));
    S.sled = bake(100, 74, sled);
    S.dog = [0, 1, 2, 3].map(f => bake(100, 64, g => dog(g, f)));
    S.wolf = [0, 1, 2, 3].map(f => bake(116, 68, g => wolf(g, f)));
    S.ready = true;
  }
  S.boot = boot;
  window.SnowSprites = S;
})();
