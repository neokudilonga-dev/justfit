import { createCanvas } from "canvas";
import gifenc from "gifenc";
const { GIFEncoder, quantize, applyPalette } = gifenc;
import fs from "node:fs";
import path from "node:path";

const W = 240, H = 160;
const outDir = path.resolve("public/media");
fs.mkdirSync(outDir, { recursive: true });

function limb(x, y, a1, l1, a2, l2) {
  const ex = x + Math.sin(a1) * l1;
  const ey = y + Math.cos(a1) * l1;
  const px = ex + Math.sin(a2) * l2;
  const py = ey + Math.cos(a2) * l2;
  return { x1: x, y1: y, x2: ex, y2: ey, x3: px, y3: py };
}

function drawFigure(ctx, p) {
  const { hip, lean, rot, armL, armR, legL, legR, headBob } = p;
  ctx.save();
  ctx.translate(hip.x, hip.y);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.translate(0, -0);

  const torsoLen = 52;
  const neckX = Math.sin(lean) * torsoLen;
  const neckY = -Math.cos(lean) * torsoLen;

  const skin = "#ffd9b3";
  const shirt = "#00f0ff";
  const pants = "#ff2d6f";

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // legs
  for (const [a, b, col] of [legL, legR]) {
    const l = limb(0, 0, a, 30, b, 30);
    ctx.strokeStyle = col;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(l.x2, l.y2);
    ctx.lineTo(l.x3, l.y3);
    ctx.stroke();
  }
  // torso
  ctx.strokeStyle = shirt;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(neckX, neckY);
  ctx.stroke();

  // arms
  for (const [a, b] of [armL, armR]) {
    const l = limb(neckX, neckY - 4, a, 24, b, 22);
    ctx.strokeStyle = skin;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(neckX, neckY - 4);
    ctx.lineTo(l.x2, l.y2);
    ctx.lineTo(l.x3, l.y3);
    ctx.stroke();
  }
  // head
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(neckX, neckY - 14 + (headBob || 0), 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderFrame(move, pose) {
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#08090c";
  ctx.fillRect(0, 0, W, H);

  // floor line
  ctx.strokeStyle = "#1b1f27";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, H - 6);
  ctx.lineTo(W, H - 6);
  ctx.stroke();

  const hipY = pose.hipY ?? (pose.rot >= 90 && pose.rot <= 270 ? H - 34 : 130);
  drawFigure(ctx, {
    hip: { x: W / 2, y: hipY },
    lean: pose.lean ?? 0,
    rot: pose.rot ?? 0,
    armL: pose.armL ?? [-20, -10],
    armR: pose.armR ?? [-20, -10],
    legL: pose.legL ?? [10, 20],
    legR: pose.legR ?? [10, 20],
    headBob: pose.headBob ?? 0,
  });

  return ctx.getImageData(0, 0, W, H);
}

const moves = {
  pelvicTilt: { rot: 180, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: -25, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }] },
  gluteBridge: { rot: 0, hipY: 120, frames: [{ lean: 0, legL: [10, 30], legR: [10, 30], armL: [-40, -10], armR: [-40, -10] }, { lean: -10, legL: [-10, 10], legR: [-10, 10], armL: [-40, -10], armR: [-40, -10] }, { lean: 0, legL: [10, 30], legR: [10, 30], armL: [-40, -10], armR: [-40, -10] }] },
  heelSlide: { rot: 180, hipY: 138, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [30, 40], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  deadBug: { rot: 180, hipY: 136, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [0, 0], armR: [0, 0] }, { lean: 0, legL: [40, 50], legR: [0, 0], armL: [-40, -50], armR: [0, 0] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [0, 0], armR: [0, 0] }] },
  superman: { rot: 180, hipY: 120, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, 0], armR: [-20, 0] }, { lean: -25, legL: [-20, 0], legR: [-20, 0], armL: [-60, -30], armR: [-60, -30] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, 0], armR: [-20, 0] }] },
  sideLegRaise: { rot: 90, hipY: 60, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [30, 30], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  clamshell: { rot: 90, hipY: 60, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [40, 20], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  pillowSqueeze: { rot: 180, hipY: 138, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -30], armR: [-40, -30] }, { lean: 0, legL: [20, 20], legR: [20, 20], armL: [-40, -30], armR: [-40, -30] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -30], armR: [-40, -30] }] },
  seatedMarch: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [60, 70], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  seatedKneeExt: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [70, 90], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  seatedTwist: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 25, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }] },
  seatedPress: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -40], armR: [-40, -40] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-80, -20], armR: [-80, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -40], armR: [-40, -40] }] },
  seatedCurl: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-80, 20], armR: [-80, 20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -40], armR: [-40, -40] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-80, 20], armR: [-80, 20] }] },
  seatedOverhead: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -40], armR: [-40, -40] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-150, -120], armR: [-40, -40] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-40, -40], armR: [-40, -40] }] },
  shoulderSqueeze: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: -5, legL: [0, 0], legR: [0, 0], armL: [-30, -40], armR: [-30, -40] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  seatedCatCow: { rot: 0, hipY: 130, frames: [{ lean: 15, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: -15, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 15, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }] },
  seatedButterfly: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [60, 80], legR: [60, 80], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }] },
  figure4: { rot: 180, hipY: 136, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [50, 40], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  chestOpener: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-120, -90], armR: [-120, -90] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }] },
  boxBreath: { rot: 0, hipY: 130, frames: [{ lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-20, -10], armR: [-20, -10] }, { lean: 0, legL: [0, 0], legR: [0, 0], armL: [-30, -20], armR: [-30, -20] }] },
};

const fps = 20;
for (const [id, def] of Object.entries(moves)) {
  const frames = [];
  const n = def.frames.length;
  const count = Math.round(fps * 1.2);
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const seg = t * n;
    const idx = Math.min(seg, n - 1.0001);
    const i0 = Math.floor(idx);
    const f = idx - i0;
    const a = def.frames[i0];
    const b = def.frames[Math.min(i0 + 1, n - 1)];
    const lerp = (x, y) => x + (y - x) * f;
    const pose = {
      rot: lerp(a.rot ?? def.rot ?? 0, b.rot ?? def.rot ?? 0),
      hipY: lerp(a.hipY ?? def.hipY ?? 130, b.hipY ?? def.hipY ?? 130),
      lean: lerp(a.lean ?? 0, b.lean ?? 0),
      headBob: lerp(a.headBob ?? 0, b.headBob ?? 0),
      armL: [lerp(a.armL[0], b.armL[0]), lerp(a.armL[1], b.armL[1])],
      armR: [lerp(a.armR[0], b.armR[0]), lerp(a.armR[1], b.armR[1])],
      legL: [lerp(a.legL[0], b.legL[0]), lerp(a.legL[1], b.legL[1])],
      legR: [lerp(a.legR[0], b.legR[0]), lerp(a.legR[1], b.legR[1])],
    };
    frames.push(renderFrame({ id }, pose));
  }
  const palette = quantize(frames[0].data, 256);
  const gif = GIFEncoder();
  for (const fr of frames) {
    const index = applyPalette(fr.data, palette);
    gif.writeFrame(index, W, H, { palette, delay: Math.round(1000 / fps) });
  }
  gif.finish();
  const buffer = gif.bytes();
  fs.writeFileSync(path.join(outDir, `${id}.gif`), buffer);
  console.log(`wrote ${id}.gif (${buffer.length} bytes)`);
}
