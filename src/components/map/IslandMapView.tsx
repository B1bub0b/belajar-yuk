import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { getIslandById } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { IslandId } from '../../types/game';
import { IslandExploreView } from './IslandExploreView';
import { WorldMapView } from './WorldMapView';

interface IslandMapViewProps {
  onStartLevel: (levelId: string) => void;
  onOpenShop: () => void;
  onBackToLobby: () => void;
}

export function IslandMapView({ onStartLevel, onOpenShop, onBackToLobby }: IslandMapViewProps) {
  const activeSubjectId = useGameStore((s) => s.activeSubjectId);
  const [exploringIslandId, setExploringIslandId] = useState<IslandId | null>(null);
  const exploringIsland = exploringIslandId
    ? getIslandById(exploringIslandId, activeSubjectId)
    : undefined;

  return (
    <AnimatePresence mode="wait">
      {exploringIsland ? (
        <IslandExploreView
          key={`explore-${exploringIsland.id}`}
          island={exploringIsland}
          onBackToOcean={() => setExploringIslandId(null)}
          onStartLevel={onStartLevel}
        />
      ) : (
        <WorldMapView
          key={`world-map-${activeSubjectId}`}
          onVisitIsland={(islandId) => setExploringIslandId(islandId)}
          onOpenShop={onOpenShop}
          onBackToLobby={onBackToLobby}
        />
      )}
    </AnimatePresence>
  );
}
