import { useEffect, useRef } from 'react';
import type { MonsterProfile, ShopItem } from '../../types/game';

export type ArenaPhase =
  | 'flying'
  | 'slowmo'
  | 'counter_laser'
  | 'shield_hit'
  | 'explanation'
  | 'paused'
  | 'victory'
  | 'defeat';

interface BattleCanvasProps {
  phase: ArenaPhase;
  plane: ShopItem;
  monster: MonsterProfile;
  monsterHp: number;
  shield: number;
  slowMoRemaining: number;
  slowMoDuration: number;
  isCriticalHit?: boolean;
  onProjectileLaunched: () => void;
}

interface Cloud {
  x: number;
  y: number;
  scale: number;
  speed: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export function BattleCanvas({
  phase,
  plane,
  monster,
  monsterHp,
  shield,
  slowMoRemaining,
  slowMoDuration,
  isCriticalHit = false,
  onProjectileLaunched,
}: BattleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<ArenaPhase>(phase);
  const slowMoRemainingRef = useRef(slowMoRemaining);
  const monsterHpRef = useRef(monsterHp);
  const shieldRef = useRef(shield);
  const isCriticalHitRef = useRef(isCriticalHit);
  const launchCallbackRef = useRef(onProjectileLaunched);

  phaseRef.current = phase;
  slowMoRemainingRef.current = slowMoRemaining;
  monsterHpRef.current = monsterHp;
  shieldRef.current = shield;
  isCriticalHitRef.current = isCriticalHit;
  launchCallbackRef.current = onProjectileLaunched;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 640;
    const height = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const clouds: Cloud[] = [
      { x: 90, y: 42, scale: 0.85, speed: 24 },
      { x: 310, y: 30, scale: 1.05, speed: 18 },
      { x: 520, y: 56, scale: 0.75, speed: 28 },
    ];

    let elapsed = 0;
    let attackCooldown = 1.6;
    let projectileProgress = 0;
    let laserProgress = 0;
    let hitShake = 0;
    let particles: Particle[] = [];
    let lastPhase: ArenaPhase = phaseRef.current;
    let animationId = 0;
    let lastTimestamp = performance.now();

    const spawnBurst = (originX: number, originY: number, color: string) => {
      for (let i = 0; i < 16; i += 1) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const speed = 45 + Math.random() * 95;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.55 + Math.random() * 0.25,
          color,
        });
      }
    };

    const drawCloud = (c: Cloud) => {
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
    };

    const drawPlane = (x: number, y: number) => {
      ctx.save();
      const shakeOffset = hitShake > 0 ? Math.sin(elapsed * 55) * 5 : 0;
      ctx.translate(x + shakeOffset, y);

      if (shieldRef.current > 0) {
        ctx.strokeStyle = phaseRef.current === 'shield_hit' ? '#B91C1C' : 'rgba(15, 118, 110, 0.45)';
        ctx.lineWidth = phaseRef.current === 'shield_hit' ? 4 : 2.5;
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
    };

    const drawMonster = (x: number, y: number) => {
      ctx.save();
      const hurtFlash = phaseRef.current === 'counter_laser' && laserProgress > 0.65;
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
    };

    const tick = (now: number) => {
      const rawDt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      const currentPhase = phaseRef.current;

      if (currentPhase !== lastPhase) {
        if (currentPhase === 'counter_laser') {
          laserProgress = 0;
          if (isCriticalHitRef.current) {
            spawnBurst(515, 122, '#F59E0B');
            spawnBurst(515, 122, '#FDE68A');
          } else {
            spawnBurst(515, 122, '#10B981');
          }
        } else if (currentPhase === 'shield_hit') {
          hitShake = 0.55;
          spawnBurst(125, 122, '#DC2626');
        } else if (currentPhase === 'flying') {
          attackCooldown = 1.4;
          projectileProgress = 0;
        }
        lastPhase = currentPhase;
      }

      const isPaused = currentPhase === 'paused' || currentPhase === 'explanation';
      const timeScale = isPaused ? 0 : currentPhase === 'slowmo' ? 0.14 : 1;
      const dt = rawDt * timeScale;

      if (!isPaused) {
        elapsed += dt;
        if (hitShake > 0) {
          hitShake = Math.max(0, hitShake - rawDt);
        }

        for (const c of clouds) {
          c.x -= c.speed * dt;
          if (c.x < -70) {
            c.x = width + 60;
          }
        }

        if (currentPhase === 'flying') {
          attackCooldown -= dt;
          if (attackCooldown <= 0) {
            projectileProgress = 0.05;
            launchCallbackRef.current();
          }
        } else if (currentPhase === 'slowmo') {
          const ratio = 1 - slowMoRemainingRef.current / Math.max(slowMoDuration, 1);
          projectileProgress = Math.min(0.86, Math.max(0.08, ratio * 0.86));
        } else if (currentPhase === 'counter_laser') {
          laserProgress = Math.min(1, laserProgress + rawDt * 2.4);
        }

        particles = particles
          .map((p) => ({
            ...p,
            x: p.x + p.vx * rawDt,
            y: p.y + p.vy * rawDt,
            life: p.life - rawDt,
          }))
          .filter((p) => p.life > 0);
      }

      ctx.clearRect(0, 0, width, height);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, currentPhase === 'slowmo' ? '#C7E8FF' : '#BAE6FD');
      skyGrad.addColorStop(1, '#EAF6FF');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      for (const c of clouds) {
        drawCloud(c);
      }

      ctx.fillStyle = '#7DD3FC';
      ctx.fillRect(0, height - 26, width, 26);
      ctx.strokeStyle = '#0B3954';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height - 26);
      ctx.lineTo(width, height - 26);
      ctx.stroke();

      const planeY = 124 + Math.sin(elapsed * 3.2) * 7;
      const monsterY = 118 + Math.cos(elapsed * 2.6) * 8;

      drawPlane(116, planeY);
      if (monsterHpRef.current > 0) {
        drawMonster(524, monsterY);
      }

      if (currentPhase === 'slowmo' || currentPhase === 'shield_hit') {
        const startX = 480;
        const endX = 152;
        const projX = currentPhase === 'shield_hit' ? endX : startX - (startX - endX) * projectileProgress;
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

      if (currentPhase === 'counter_laser') {
        const beamEnd = 156 + (490 - 156) * laserProgress;
        ctx.save();
        ctx.lineCap = 'round';
        if (isCriticalHitRef.current) {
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

      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (currentPhase === 'slowmo') {
        ctx.save();
        ctx.strokeStyle = '#0F766E';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, width - 6, height - 6);
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(tick);
    };

    animationId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animationId);
  }, [monster, plane, slowMoDuration]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#0B3954] bg-[#BAE6FD] shrink-0">
      <canvas
        ref={canvasRef}
        className="w-full h-auto block aspect-[8/3]"
        aria-label={`Arena pertempuran pesawat ${plane.name} melawan ${monster.name}`}
      />

      {phase === 'slowmo' && (
        <div className="absolute top-2 left-2.5 px-2.5 py-1 rounded-lg bg-[#0B3954] text-[#FFFDF7] text-[11px] sm:text-xs font-extrabold tracking-wide">
          GERAK LAMBAT: {slowMoRemaining.toFixed(1)} dtk
        </div>
      )}

      {phase === 'counter_laser' && isCriticalHit && (
        <div
          role="status"
          className="absolute top-2.5 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-[#92400E] font-display font-extrabold text-xs sm:text-sm tracking-wide shadow-[2px_2px_0_#0B3954] whitespace-nowrap"
        >
          CRITICAL HIT! +10 KOIN
        </div>
      )}

      {phase === 'paused' && (
        <div className="absolute inset-0 bg-[#0B3954]/55 flex items-center justify-center">
          <span className="px-4 py-2 rounded-xl bg-[#FFFDF7] border-2 border-[#0B3954] font-display font-bold text-base text-[#0B3954]">
            Permainan Dijeda
          </span>
        </div>
      )}
    </div>
  );
}
