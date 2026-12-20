import { useState } from 'react';
import { ArrowLeft, Check, Coins, Shield, Volume2, VolumeX } from 'lucide-react';
import { getShopItems } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { ShopItem } from '../../types/game';

interface HangarShopViewProps {
  onBack: () => void;
}

function PlanePreview({ item }: { item: ShopItem }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" className="w-28 h-16 shrink-0" aria-hidden="true">
      <path
        d="M16 42L48 28L96 36L48 48L16 42Z"
        fill={item.hullColor}
        stroke="#0B3954"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M42 29L58 10L70 31"
        fill={item.wingColor}
        stroke="#0B3954"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M42 46L58 64L70 43"
        fill={item.wingColor}
        stroke="#0B3954"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="37" r="6" fill="#EAF6FF" stroke="#0B3954" strokeWidth="2.5" />
    </svg>
  );
}

export function HangarShopView({ onBack }: HangarShopViewProps) {
  const items = getShopItems();
  const coins = useGameStore((s) => s.coins);
  const purchasedItems = useGameStore((s) => s.purchasedItems);
  const equippedPlaneId = useGameStore((s) => s.equippedPlaneId);
  const purchaseItem = useGameStore((s) => s.purchaseItem);
  const equipPlane = useGameStore((s) => s.equipPlane);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAction = (item: ShopItem) => {
    const isOwned = purchasedItems.includes(item.id);
    if (isOwned) {
      equipPlane(item.id);
      setFeedback(`${item.name} sekarang dipakai untuk misi berikutnya.`);
      return;
    }

    const ok = purchaseItem(item.id, item.price);
    if (ok) {
      setFeedback(`Berhasil membeli dan memasang ${item.name}.`);
    } else {
      setFeedback(`Koin belum cukup. Kumpulkan ${item.price - coins} koin lagi dari pertempuran.`);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#EAF6FF] text-[#0B3954]">
      <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954]">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn min-h-[44px] px-3.5 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Peta</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-sm font-bold"
              aria-label={`Koin kamu ${coins}`}
            >
              <Coins className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>{coins} Koin</span>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Matikan suara efek' : 'Aktifkan suara efek'}
              className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#0B3954]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#64748B]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 space-y-5">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3954]">
            Hanggar Pesawat
          </h1>
          <p className="text-sm sm:text-base text-[#294E66]">
            Tukar koin dari pertempuran untuk menambah perisai pesawatmu.
          </p>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="p-3.5 rounded-xl bg-[#E6F7F5] border-2 border-[#0F766E] text-sm font-bold text-[#0B3954]"
          >
            {feedback}
          </div>
        )}

        <div className="space-y-4">
          {items.map((item) => {
            const isOwned = purchasedItems.includes(item.id);
            const isEquipped = equippedPlaneId === item.id;
            const canAfford = coins >= item.price;

            return (
              <article
                key={item.id}
                className="tactile-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
                    <PlanePreview item={item} />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display text-lg font-bold text-[#0B3954]">{item.name}</h2>
                    <p className="text-sm text-[#294E66]">{item.description}</p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F766E]">
                      <Shield className="w-4 h-4" aria-hidden="true" />
                      <span>{item.bonusLabel}</span>
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isEquipped ? (
                    <span className="inline-flex items-center justify-center gap-1.5 min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-[#E6F7F5] border-2 border-[#0F766E] text-sm font-bold text-[#0F766E]">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Sedang Dipakai
                    </span>
                  ) : isOwned ? (
                    <button
                      type="button"
                      onClick={() => handleAction(item)}
                      className="tactile-btn min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-sm"
                    >
                      Pakai Pesawat
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAction(item)}
                      disabled={!canAfford}
                      className={`tactile-btn min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-1.5 ${
                        canAfford
                          ? 'bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954]'
                          : 'bg-[#E2E8F0] text-[#475569] opacity-80'
                      }`}
                    >
                      <Coins className="w-4 h-4" aria-hidden="true" />
                      <span>Beli ({item.price})</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
