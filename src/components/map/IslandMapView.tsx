import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { getIslandById } from '../../services/gameContentService';
import type { IslandId } from '../../types/game';
import { IslandExploreView } from './IslandExploreView';
import { WorldMapView } from './WorldMapView';

interface IslandMapViewProps {
  onStartLevel: (levelId: string) => void;
  onOpenShop: () => void;
}

export function IslandMapView({ onStartLevel, onOpenShop }: IslandMapViewProps) {
  const [exploringIslandId, setExploringIslandId] = useState<IslandId | null>(null);
  const exploringIsland = exploringIslandId ? getIslandById(exploringIslandId) : undefined;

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
          key="world-map"
          onVisitIsland={(islandId) => setExploringIslandId(islandId)}
          onOpenShop={onOpenShop}
        />
      )}
    </AnimatePresence>
  );
}
