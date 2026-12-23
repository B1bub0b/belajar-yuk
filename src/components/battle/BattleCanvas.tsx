import { useEffect, useRef } from 'react';
import type { MonsterProfile, ShopItem } from '../../types/game';
import {
  createBurstParticles,
  createInitialClouds,
  drawCounterLaser,
  drawMonster,
  drawParticles,
  drawPlane,
  drawProjectile,
  drawSkyAndSea,
  type ArenaPhase,
  type Particle,
} from '../../utils/battleCanvasRenderer';

export type { ArenaPhase };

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

    const clouds = createInitialClouds();
    let elapsed = 0;
    let attackCooldown = 1.6;
    let projectileProgress = 0;
    let laserProgress = 0;
    let hitShake = 0;
    let particles: Particle[] = [];
    let lastPhase: ArenaPhase = phaseRef.current;
    let animationId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const rawDt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      const currentPhase = phaseRef.current;

      if (currentPhase !== lastPhase) {
        if (currentPhase === 'counter_laser') {
          laserProgress = 0;
          if (isCriticalHitRef.current) {
            particles.push(...createBurstParticles(515, 122, '#F59E0B'));
            particles.push(...createBurstParticles(515, 122, '#FDE68A'));
          } else {
            particles.push(...createBurstParticles(515, 122, '#10B981'));
          }
        } else if (currentPhase === 'shield_hit') {
          hitShake = 0.55;
          particles.push(...createBurstParticles(125, 122, '#DC2626'));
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
      drawSkyAndSea(ctx, width, height, currentPhase, clouds);

      const planeY = 124 + Math.sin(elapsed * 3.2) * 7;
      const monsterY = 118 + Math.cos(elapsed * 2.6) * 8;

      drawPlane(ctx, 116, planeY, plane, shieldRef.current, currentPhase, elapsed, hitShake);
      if (monsterHpRef.current > 0) {
        drawMonster(ctx, 524, monsterY, monster, currentPhase, laserProgress, elapsed);
      }

      if (currentPhase === 'slowmo' || currentPhase === 'shield_hit') {
        drawProjectile(ctx, currentPhase, monsterY, planeY, projectileProgress);
      }

      if (currentPhase === 'counter_laser') {
        drawCounterLaser(ctx, planeY, monsterY, laserProgress, isCriticalHitRef.current);
      }

      drawParticles(ctx, particles);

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
