// Painted harbor workshop scene for The Clockmaker's Tide.
window.paintSky = function(ctx, dawn) {
  const g = ctx.createLinearGradient(0, 0, 0, 800);
  if (dawn) { g.addColorStop(0, '#2b3a6b'); g.addColorStop(.55, '#c96f4a'); g.addColorStop(1, '#f2c078'); }
  else { g.addColorStop(0, '#101a3d'); g.addColorStop(.55, '#274067'); g.addColorStop(1, '#7a5a7e'); }
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = dawn ? '#ffe9b0' : '#f4ecd8';
  ctx.beginPath(); ctx.arc(dawn ? 1050 : 150, dawn ? 300 : 110, dawn ? 62 : 44, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 90; i++) { const x = (i * 173) % 1280, y = (i * 97) % 330; ctx.fillRect(x, y, 2, 2); }
}
window.paintSea = function(ctx, t) {
  ctx.fillStyle = '#173a5e'; ctx.fillRect(0, 520, 1280, 280);
  ctx.strokeStyle = 'rgba(180,220,255,.5)'; ctx.lineWidth = 3;
  for (let r = 0; r < 6; r++) { ctx.beginPath(); for (let x = 0; x <= 1280; x += 32) ctx.lineTo(x, 555 + r * 38 + Math.sin(x / 60 + t / 500 + r) * 6); ctx.stroke(); }
  ctx.fillStyle = '#0e2438';
  ctx.beginPath(); ctx.moveTo(880, 560); ctx.lineTo(1120, 560); ctx.lineTo(1060, 610); ctx.lineTo(930, 610); ctx.closePath(); ctx.fill();
  ctx.fillRect(985, 455, 10, 110);
  ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(995, 460); ctx.lineTo(1085, 545); ctx.lineTo(995, 545); ctx.closePath(); ctx.fill();
}
window.paintWorkshop = function(ctx) {
  ctx.fillStyle = '#4a3226'; ctx.fillRect(0, 610, 760, 190);
  ctx.fillStyle = '#5d4030'; for (let x = 0; x < 760; x += 76) ctx.fillRect(x, 610, 70, 190);
  ctx.fillStyle = '#2e1f18'; ctx.fillRect(60, 300, 620, 330);
  ctx.fillStyle = '#6b4a33'; ctx.fillRect(60, 300, 620, 330);
  ctx.strokeStyle = '#3a281c'; ctx.lineWidth = 6; ctx.strokeRect(60, 300, 620, 330);
  ctx.fillStyle = '#241611'; ctx.beginPath(); ctx.moveTo(30, 310); ctx.lineTo(370, 170); ctx.lineTo(710, 310); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(120, 360, 130, 150); ctx.fillRect(430, 360, 130, 150);
  ctx.strokeStyle = '#3a281c'; ctx.lineWidth = 8; ctx.strokeRect(120, 360, 130, 150); ctx.strokeRect(430, 360, 130, 150);
  ctx.beginPath(); ctx.moveTo(185, 360); ctx.lineTo(185, 510); ctx.moveTo(120, 435); ctx.lineTo(250, 435);
  ctx.moveTo(495, 360); ctx.lineTo(495, 510); ctx.moveTo(430, 435); ctx.lineTo(560, 435); ctx.stroke();
  ctx.fillStyle = '#3a281c'; ctx.fillRect(300, 430, 110, 200);
  ctx.fillStyle = '#c9973f'; ctx.beginPath(); ctx.arc(392, 535, 9, 0, 7); ctx.fill();
}
window.paintClock = function(ctx, x, y, fixed, t) {
  ctx.fillStyle = '#8a6a3b'; ctx.beginPath(); ctx.arc(x, y, 74, 0, 7); ctx.fill();
  ctx.fillStyle = '#f3e6c8'; ctx.beginPath(); ctx.arc(x, y, 62, 0, 7); ctx.fill();
  ctx.fillStyle = '#333'; ctx.font = 'bold 20px Georgia'; ctx.textAlign = 'center';
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; ctx.fillText(String(i), x + Math.cos(a) * 46, y + Math.sin(a) * 46 + 7); }
  const a = fixed ? t / 900 : 2.2;
  ctx.strokeStyle = '#222'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 38, y + Math.sin(a) * 38); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a * 3) * 50, y + Math.sin(a * 3) * 50); ctx.stroke();
}
window.paintKeeper = function(ctx, x, y, wave) {
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 8, 62, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#274b73'; ctx.beginPath(); ctx.moveTo(x - 42, y); ctx.lineTo(x - 30, y - 150); ctx.lineTo(x + 30, y - 150); ctx.lineTo(x + 42, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9a441'; ctx.fillRect(x - 34, y - 108, 68, 14);
  ctx.strokeStyle = '#274b73'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 30, y - 140); ctx.lineTo(x - 66, y - 78); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 30, y - 140); ctx.lineTo(x + 72, wave ? y - 196 : y - 82); ctx.stroke();
  ctx.fillStyle = '#e8b48c'; ctx.beginPath(); ctx.arc(x, y - 182, 34, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.arc(x, y - 158, 26, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#7a2e2e'; ctx.fillRect(x - 40, y - 224, 80, 16);
  ctx.beginPath(); ctx.moveTo(x - 30, y - 224); ctx.lineTo(x, y - 262); ctx.lineTo(x + 30, y - 224); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x - 12, y - 186, 4, 0, 7); ctx.arc(x + 12, y - 186, 4, 0, 7); ctx.fill();
}
window.hotspotLabel = function(ctx, x, y, text, pulse) {
  ctx.save();
  ctx.shadowColor = '#ffd98a'; ctx.shadowBlur = 14 + pulse * 10;
  ctx.fillStyle = 'rgba(20,16,40,.88)';
  const w = ctx.measureText(text).width + 34;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 18, w, 36, 18); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9b0'; ctx.font = 'bold 19px Georgia'; ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 7); ctx.restore();
}
