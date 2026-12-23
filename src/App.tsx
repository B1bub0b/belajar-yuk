import { useState } from 'react';
import { BattleArena } from './components/battle/BattleArena';
import { BriefingPhase } from './components/briefing/BriefingPhase';
import { ExamArena } from './components/exam/ExamArena';
import { IslandMapView } from './components/map/IslandMapView';
import { HangarShopView } from './components/shop/HangarShopView';
import { getExamLevelById, getLevelById } from './services/gameContentService';
import type { ActiveView } from './types/game';

export function App() {
  const [view, setView] = useState<ActiveView>({ screen: 'map' });

  if (view.screen === 'shop') {
    return <HangarShopView onBack={() => setView({ screen: 'map' })} />;
  }

  if (view.screen === 'exam') {
    const examLevel = getExamLevelById(view.levelId);
    if (!examLevel) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
          <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
            <h1 className="font-display text-xl font-bold text-[#0B3954]">Paket Try Out Tidak Ditemukan</h1>
            <button
              type="button"
              onClick={() => setView({ screen: 'map' })}
              className="tactile-btn min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-[#FFFDF7] font-bold text-sm"
            >
              Kembali ke Peta
            </button>
          </div>
        </div>
      );
    }

    return <ExamArena level={examLevel} onExitToMap={() => setView({ screen: 'map' })} />;
  }

  if (view.screen === 'briefing') {
    const level = getLevelById(view.levelId);
    if (!level) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
          <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
            <h1 className="font-display text-xl font-bold text-[#0B3954]">Level Tidak Ditemukan</h1>
            <p className="text-sm text-[#294E66]">
              Level yang dipilih belum tersedia. Kembali ke peta untuk memilih misi aktif.
            </p>
            <button
              type="button"
              onClick={() => setView({ screen: 'map' })}
              className="tactile-btn min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-[#FFFDF7] font-bold text-sm"
            >
              Kembali ke Peta
            </button>
          </div>
        </div>
      );
    }

    return (
      <BriefingPhase
        level={level}
        onBackToMap={() => setView({ screen: 'map' })}
        onStartBattle={() => setView({ screen: 'battle', levelId: level.id })}
      />
    );
  }

  if (view.screen === 'battle') {
    const level = getLevelById(view.levelId);
    if (!level) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
          <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
            <h1 className="font-display text-xl font-bold text-[#0B3954]">Arena Tidak Ditemukan</h1>
            <button
              type="button"
              onClick={() => setView({ screen: 'map' })}
              className="tactile-btn min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-[#FFFDF7] font-bold text-sm"
            >
              Kembali ke Peta
            </button>
          </div>
        </div>
      );
    }

    return (
      <BattleArena
        level={level}
        onExitToMap={() => setView({ screen: 'map' })}
        onReplayBriefing={() => setView({ screen: 'briefing', levelId: level.id })}
      />
    );
  }

  return (
    <IslandMapView
      onStartLevel={(levelId) => {
        const examLevel = getExamLevelById(levelId);
        if (examLevel) {
          setView({ screen: 'exam', levelId });
        } else {
          setView({ screen: 'briefing', levelId });
        }
      }}
      onOpenShop={() => setView({ screen: 'shop' })}
    />
  );
}

export default App;
