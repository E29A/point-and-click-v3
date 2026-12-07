// The Clockmaker's Tide: fix the tide clock before the dawn ferry sails.
const { paintSky, paintSea, paintWorkshop, paintClock, paintKeeper, hotspotLabel } = window;

const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
const state = {
  scene: 'harbor', verb: 'Look', selected: null,
  inv: ['Copper Key', 'Moon Gear'], gotGear: true, clockFixed: false, sawCode: false, done: false,
  line: 'Maren: "The tide clock stopped at midnight. The dawn ferry cannot sail without it."',
};
const spots = [
  { id: 'clock', x: 370, y: 255, r: 82, label: 'Tide Clock' },
  { id: 'chest', x: 165, y: 585, r: 62, label: 'Locked Chest' },
  { id: 'scope', x: 640, y: 520, r: 66, label: 'Brass Telescope' },
  { id: 'gull', x: 790, y: 430, r: 52, label: 'Gull Post' },
  { id: 'door', x: 355, y: 530, r: 70, label: 'Workshop Door' },
];
const verbs = ['Look', 'Talk', 'Take', 'Use'];

function say(s) { state.line = s; }
function clickSpot(s) {
  if (state.done) return;
  if (s.id === 'chest') {
    if (state.selected === 'Copper Key' || state.verb === 'Use') say('Maren: "The chest is open. Inside: a moon gear and a note — fit it before first light."');
    else say('Maren: "Locked tight. My copper key should fit."');
  } else if (s.id === 'clock') {
    if (state.clockFixed) say('Maren: "Ticking again. The tide table says dawn, exactly on time."');
    else if (state.selected === 'Moon Gear' || state.verb === 'Use') {
      state.clockFixed = true; state.inv = state.inv.filter(i => i !== 'Moon Gear');
      say('Maren: "The moon gear seats with a click. The hands sweep toward dawn!"');
    } else say('Maren: "A gear is missing from the tide clock. Something round, brass, moon-shaped."');
  } else if (s.id === 'scope') {
    state.sawCode = true;
    say('Maren: "Through the telescope: the ferry lantern blinks three times. She is waiting for the clock."');
  } else if (s.id === 'gull') {
    say('Gull: "Kree! Kree-kree!"  Maren: "Yes, yes. Dawn. I know."');
  } else if (s.id === 'door') {
    if (state.clockFixed) { state.done = true; state.scene = 'dawn'; say('Maren: "First light, right on time. Sail well, old friend."'); }
    else say('Maren: "No point opening up until the tide clock runs again."');
  }
  state.selected = null;
}
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) * 1280 / r.width, y = (e.clientY - r.top) * 800 / r.height;
  verbs.forEach((v, i) => { if (x > 30 + i * 110 && x < 130 + i * 110 && y > 692 && y < 736) state.verb = v; });
  state.inv.forEach((item, i) => { if (x > 520 + i * 190 && x < 690 + i * 190 && y > 692 && y < 736) { state.selected = item; say('Selected: ' + item + '. Now click where to use it.'); } });
  for (const s of spots) if (Math.hypot(x - s.x, y - s.y) < s.r) clickSpot(s);
});
addEventListener('keydown', e => {
  const i = ['1', '2', '3', '4'].indexOf(e.key);
  if (i >= 0) state.verb = verbs[i];
});

function drawChest() {
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(105, 545, 120, 80);
  ctx.fillStyle = '#6f4a2c'; ctx.beginPath(); ctx.arc(165, 545, 60, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 7; ctx.strokeRect(105, 545, 120, 80);
  ctx.fillStyle = '#c9973f'; ctx.fillRect(152, 560, 26, 34);
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(165, 575, 6, 0, 7); ctx.fill();
}
function drawScope() {
  ctx.strokeStyle = '#3a281c'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(640, 545); ctx.lineTo(600, 640); ctx.moveTo(640, 545); ctx.lineTo(685, 640); ctx.stroke();
  ctx.save(); ctx.translate(640, 520); ctx.rotate(-.5);
  ctx.fillStyle = '#b8862f'; ctx.fillRect(-95, -17, 190, 34);
  ctx.fillStyle = '#8a6420'; ctx.fillRect(70, -22, 34, 44); ctx.fillRect(-110, -12, 22, 24);
  ctx.restore();
}
function drawGull() {
  ctx.fillStyle = '#4a3226'; ctx.fillRect(782, 430, 16, 190);
  ctx.fillStyle = '#f2f2ee'; ctx.beginPath(); ctx.ellipse(790, 408, 42, 26, -.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(826, 388, 17, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8912d'; ctx.beginPath(); ctx.moveTo(840, 388); ctx.lineTo(868, 394); ctx.lineTo(840, 400); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9d2d8'; ctx.beginPath(); ctx.ellipse(782, 404, 30, 15, -.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(830, 384, 3.5, 0, 7); ctx.fill();
}
function drawHud(t) {
  ctx.fillStyle = 'rgba(10,10,28,.92)'; ctx.fillRect(0, 672, 1280, 128);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 672); ctx.lineTo(1280, 672); ctx.stroke();
  ctx.font = 'bold 21px Georgia'; ctx.textAlign = 'center';
  verbs.forEach((v, i) => {
    ctx.fillStyle = state.verb === v ? '#c9973f' : '#23264a';
    ctx.beginPath(); ctx.roundRect(30 + i * 110, 692, 100, 44, 10); ctx.fill();
    ctx.fillStyle = state.verb === v ? '#1a1408' : '#e8dcc0'; ctx.fillText(v, 80 + i * 110, 721);
  });
  ctx.fillStyle = '#9fb4d8'; ctx.font = '17px Georgia'; ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 520, 688);
  state.inv.forEach((item, i) => {
    ctx.fillStyle = state.selected === item ? '#c9973f' : '#23264a';
    ctx.beginPath(); ctx.roundRect(520 + i * 190, 696, 170, 40, 10); ctx.fill();
    ctx.fillStyle = state.selected === item ? '#1a1408' : '#ffe9b0'; ctx.font = 'bold 19px Georgia';
    ctx.fillText(item === 'Copper Key' ? '⚿ ' + item : '⚙ ' + item, 538 + i * 190, 723);
  });
  if (!state.inv.length) { ctx.fillStyle = '#ffe9b0'; ctx.fillText('— empty —', 520, 723); }
  ctx.fillStyle = '#f4ecd8'; ctx.font = 'italic 23px Georgia';
  ctx.fillText(state.line, 30, 772);
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 30px Georgia'; ctx.textAlign = 'left';
  ctx.fillText("THE CLOCKMAKER'S TIDE", 30, 48);
  ctx.font = '18px Georgia'; ctx.fillStyle = '#d8e2f4';
  ctx.fillText(state.done ? 'The dawn ferry sails on time.' : 'Fix the tide clock before first light.', 30, 76);
}
function frame(t) {
  paintSky(ctx, state.done); paintSea(ctx, t); paintWorkshop(ctx);
  paintClock(ctx, 370, 255, state.clockFixed, t);
  drawChest(); drawScope(); drawGull();
  paintKeeper(ctx, 520, 648, state.done);
  const pulse = (Math.sin(t / 300) + 1) / 2;
  ctx.font = 'bold 19px Georgia';
  for (const s of spots) hotspotLabel(ctx, s.x, s.y - s.r - 16, s.label, pulse);
  drawHud(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Screenshot hooks: ?shot=2 clock fixed, ?shot=3 dawn ending.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === '2') { state.clockFixed = true; state.inv = ['Copper Key']; say('Maren: "The moon gear seats with a click. The hands sweep toward dawn!"'); }
if (shot === '3') { state.clockFixed = true; state.done = true; state.scene = 'dawn'; state.inv = ['Copper Key']; say('Maren: "First light, right on time. Sail well, old friend."'); }
