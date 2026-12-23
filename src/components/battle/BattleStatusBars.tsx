import { Shield, Skull } from 'lucide-react';

interface BattleStatusBarsProps {
  planeName: string;
  shield: number;
  maxShield: number;
  monsterName: string;
  monsterHp: number;
  maxMonsterHp: number;
}

export function BattleStatusBars({
  planeName,
  shield,
  maxShield,
  monsterName,
  monsterHp,
  maxMonsterHp,
}: BattleStatusBarsProps) {
  return (
    <section aria-label="Status Pertempuran" className="grid grid-cols-2 gap-2 sm:gap-3 shrink-0">
      <div className="tactile-card rounded-xl px-2.5 py-2 sm:p-3 space-y-1">
        <div className="flex items-center justify-between text-[11px] sm:text-xs font-extrabold">
          <span className="flex items-center gap-1 text-[#0F766E] truncate">
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{planeName}</span>
          </span>
          <span className="shrink-0">
            {shield}/{maxShield}
          </span>
        </div>
        <div className="flex items-center gap-1" aria-label={`Perisai tersisa ${shield} dari ${maxShield}`}>
          {Array.from({ length: maxShield }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2.5 sm:h-3 flex-1 rounded-full border border-[#0B3954] ${
                idx < shield ? 'bg-[#0F766E]' : 'bg-[#E2E8F0]'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="tactile-card rounded-xl px-2.5 py-2 sm:p-3 space-y-1">
        <div className="flex items-center justify-between text-[11px] sm:text-xs font-extrabold">
          <span className="flex items-center gap-1 text-[#B91C1C] truncate">
            <Skull className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{monsterName}</span>
          </span>
          <span className="shrink-0">
            {monsterHp}/{maxMonsterHp} HP
          </span>
        </div>
        <div
          className="flex items-center gap-1"
          aria-label={`HP monster tersisa ${monsterHp} dari ${maxMonsterHp}`}
        >
          {Array.from({ length: maxMonsterHp }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2.5 sm:h-3 flex-1 rounded-full border border-[#0B3954] ${
                idx < monsterHp ? 'bg-[#DC2626]' : 'bg-[#E2E8F0]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
