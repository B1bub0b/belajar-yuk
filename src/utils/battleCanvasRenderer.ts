import type { MonsterProfile, ShopItem } from '../types/game';

export type ArenaPhase =
  | 'flying'
  | 'slowmo'
  | 'counter_laser'
  | 'shield_hit'
  | 'explanation'
  | 'paused'
  | 'victory'
  | 'defeat';

export interface Cloud {
  x: number;
  y: number;
  scale: number;
  speed: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export function createInitialClouds(): Cloud[] {
  return [
    { x: 90, y: 42, scale: 0.85, speed: 24 },
    { x: 310, y: 30, scale: 1.05, speed: 18 },
    { x: 520, y: 56, scale: 0.75, speed: 28 },
  ];
}

export function createBurstParticles(originX: number, originY: number, color: string): Particle[] {
  const result: Particle[] = [];
  for (let i = 0; i < 16; i += 1) {
    const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
    const speed = 45 + Math.random() * 95;
    result.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.55 + Math.random() * 0.25,
      color,
    });
  }
  return result;
}

export function drawSkyAndSea(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  currentPhase: ArenaPhase,
  clouds: Cloud[]
): void {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, currentPhase === 'slowmo' ? '#C7E8FF' : '#BAE6FD');
  skyGrad.addColorStop(1, '#EAF6FF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  for (const c of clouds) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.fillStyle = 'rgba(255, 253, 247, 0.88)';
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.arc(18, -6, 22, 0, Math.PI * 2);
    ctx.arc(38, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#7DD3FC';
  ctx.fillRect(0, height - 26, width, 26);
  ctx.strokeStyle = '#0B3954';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, height - 26);
  ctx.lineTo(width, height - 26);
  ctx.stroke();
}

export function drawPlane(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  plane: ShopItem,
  shield: number,
  phase: ArenaPhase,
  elapsed: number,
  hitShake: number
): void {
  ctx.save();
  const shakeOffset = hitShake > 0 ? Math.sin(elapsed * 55) * 5 : 0;
  ctx.translate(x + shakeOffset, y);

  if (shield > 0) {
    ctx.strokeStyle = phase === 'shield_hit' ? '#B91C1C' : 'rgba(15, 118, 110, 0.45)';
    ctx.lineWidth = phase === 'shield_hit' ? 4 : 2.5;
    ctx.beginPath();
    ctx.ellipse(4, 0, 48, 30, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = plane.wingColor;
  ctx.strokeStyle = '#0B3954';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -8);
  ctx.lineTo(-22, -26);
  ctx.lineTo(6, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-10, 8);
  ctx.lineTo(-22, 26);
  ctx.lineTo(6, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = plane.hullColor;
  ctx.beginPath();
  ctx.moveTo(-32, 0);
  ctx.lineTo(-8, -14);
  ctx.lineTo(36, 0);
  ctx.lineTo(-8, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#EAF6FF';
  ctx.beginPath();
  ctx.arc(8, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(-34, -5);
  ctx.lineTo(-46 - Math.sin(elapsed * 28) * 5, 0);
  ctx.lineTo(-34, 5);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawMonster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  monster: MonsterProfile,
  phase: ArenaPhase,
  laserProgress: number,
  elapsed: number
): void {
  ctx.save();
  const hurtFlash = phase === 'counter_laser' && laserProgress > 0.65;
  ctx.translate(x + (hurtFlash ? Math.sin(elapsed * 60) * 6 : 0), y);

  ctx.fillStyle = hurtFlash ? '#FEF3C7' : monster.accentColor;
  ctx.strokeStyle = '#0B3954';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(-22, -22);
  ctx.lineTo(-32, -44);
  ctx.lineTo(-8, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(22, -22);
  ctx.lineTo(32, -44);
  ctx.lineTo(8, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.arc(-12, -5, 8, 0, Math.PI * 2);
  ctx.arc(10, -5, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0B3954';
  ctx.beginPath();
  ctx.arc(-14, -5, 3.5, 0, Math.PI * 2);
  ctx.arc(8, -5, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0B3954';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-1, 14, 10, Math.PI, 0);
  ctx.stroke();

  ctx.restore();
}

export function drawProjectile(
  ctx: CanvasRenderingContext2D,
  phase: ArenaPhase,
  monsterY: number,
  planeY: number,
  projectileProgress: number
): void {
  const startX = 480;
  const endX = 152;
  const projX = phase === 'shield_hit' ? endX : startX - (startX - endX) * projectileProgress;
  const projY = monsterY + (planeY - monsterY) * projectileProgress;

  ctx.save();
  ctx.fillStyle = '#DC2626';
  ctx.strokeStyle = '#0B3954';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(projX, projY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(projX - 3, projY - 3, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCounterLaser(
  ctx: CanvasRenderingContext2D,
  planeY: number,
  monsterY: number,
  laserProgress: number,
  isCritical: boolean
): void {
  const beamEnd = 156 + (490 - 156) * laserProgress;
  ctx.save();
  ctx.lineCap = 'round';
  if (isCritical) {
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(154, planeY);
    ctx.lineTo(beamEnd, monsterY);
    ctx.stroke();

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(154, planeY);
    ctx.lineTo(beamEnd, monsterY);
    ctx.stroke();

    ctx.strokeStyle = '#FFFDF7';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(154, planeY);
    ctx.lineTo(beamEnd, monsterY);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#0F766E';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(154, planeY);
    ctx.lineTo(beamEnd, monsterY);
    ctx.stroke();

    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(154, planeY);
    ctx.lineTo(beamEnd, monsterY);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]): void {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
