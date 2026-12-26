// Lightweight world-anchored Bangla shop and place signs.
// Drawn as a tiny 2D overlay so no extra 3D meshes or texture memory are needed.
const LABELS = {
  neon: [
    ["ফয়েজ মোবাইল কর্নার", "মোবাইল • সার্ভিস • এক্সেসরিজ"],
    ["ঢাকা চা ঘর", "চা • নাস্তা • পানি"]
  ],
  terrasses: [
    ["মা-বাবার মুদি দোকান", "চাল • ডাল • তেল • নিত্যপণ্য"],
    ["রহিম টি স্টল", "চা • বিস্কুট • নাস্তা"]
  ],
  cote: [
    ["পদ্মা নদী ঘাট", "লঞ্চ • নৌকা • ফেরি"],
    ["ঘাট বাজার", "মাছ • চা • স্থানীয় পণ্য"]
  ],
  port: [
    ["চট্টগ্রাম বন্দর", "কর্ণফুলী • কনটেইনার টার্মিনাল"],
    ["বন্দর শ্রমিক হোটেল", "ভাত • মাছ • চা"]
  ],
  year2040: [
    ["ঢাকা ২০৪০", "স্মার্ট সিটি • স্বয়ংক্রিয় ট্রাফিক"],
    ["ফিউচার টেক প্লাজা", "ইভি চার্জিং • রোবোটিক সার্ভিস"]
  ]
};

export function createBanglaSigns(canvas) {
  const layer = document.createElement('canvas');
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, {
    position: 'absolute', inset: '0', width: '100%', height: '100%',
    pointerEvents: 'none', zIndex: '4'
  });
  const host = canvas.parentElement || document.body;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(layer);
  const ctx = layer.getContext('2d', { alpha: true });
  let width = 0, height = 0;

  function project(point, camera) {
    const dx = point.x - camera.pos[0], dy = point.y - camera.pos[1], dz = point.z - camera.pos[2];
    const depth = dx*camera.f[0] + dy*camera.f[1] + dz*camera.f[2];
    if (depth < 2) return null;
    const nx = (dx*camera.r[0] + dy*camera.r[1] + dz*camera.r[2]) / (depth * camera.tanX);
    const ny = (dx*camera.u[0] + dy*camera.u[1] + dz*camera.u[2]) / (depth * camera.tanY);
    if (Math.abs(nx) > 1.25 || Math.abs(ny) > 1.25) return null;
    return [(nx*.5+.5)*width, (1-(ny*.5+.5))*height, depth];
  }

  function drawBoard(world, camera, s, d, title, subtitle, scale=1) {
    const corners = [
      [s-3.6,d,5.7], [s+3.6,d,5.7],
      [s+3.6,d,4.05], [s-3.6,d,4.05]
    ].map(([along,side,y]) => {
      const p = world.toRender(along, side, {});
      return project({x:p.x,y,z:p.z}, camera);
    });
    if (corners.some(p => !p)) return;
    const cx = corners.reduce((a,p)=>a+p[0],0)/4;
    const cy = corners.reduce((a,p)=>a+p[1],0)/4;
    const w = Math.hypot(corners[1][0]-corners[0][0],corners[1][1]-corners[0][1]);
    const h = Math.hypot(corners[3][0]-corners[0][0],corners[3][1]-corners[0][1]);
    if (w < 34 || h < 15 || w > width*1.2 || h > height*.7) return;
    ctx.save();
    ctx.beginPath();
    corners.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
    ctx.closePath();
    ctx.fillStyle = '#073d2c'; ctx.fill();
    ctx.lineWidth = Math.max(1.5, h*.055); ctx.strokeStyle = '#e9b84e'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx-w*.43,cy+h*.12); ctx.lineTo(cx+w*.43,cy+h*.12);
    ctx.lineWidth = Math.max(1,h*.025); ctx.strokeStyle = '#e9b84e'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.direction = 'ltr';
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = h*.06;
    ctx.fillStyle = '#fff4d5';
    ctx.font = 'bold '+Math.max(10,Math.min(h*.35,w*.075))+'px "Noto Sans Bengali", "Noto Sans", sans-serif';
    ctx.fillText(title,cx,cy-h*.17,w*.88);
    ctx.fillStyle = '#f4ca69';
    ctx.font = '600 '+Math.max(7,Math.min(h*.17,w*.043))+'px "Noto Sans Bengali", "Noto Sans", sans-serif';
    ctx.fillText(subtitle,cx,cy+h*.31,w*.88);
    ctx.restore();
  }

  return function drawBanglaSigns(world, camera, mapId, canvasWidth, canvasHeight) {
    if (layer.width !== canvasWidth || layer.height !== canvasHeight) {
      layer.width = canvasWidth; layer.height = canvasHeight;
      width = canvasWidth; height = canvasHeight;
    } else {
      width = canvasWidth; height = canvasHeight;
    }
    ctx.clearRect(0,0,width,height);
    const labels = LABELS[mapId];
    if (!labels || !world.p) return;
    const s = world.p.s;
    // Signboards sit on the shop side of the road and move with the streamed world.
    drawBoard(world,camera,s+33,-14.2,labels[0][0],labels[0][1]);
    drawBoard(world,camera,s+72,-14.2,labels[1][0],labels[1][1]);
  };
}
