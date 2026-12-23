import type { IslandId, ShopItem } from '../../types/game';

interface IslandIllustrationProps {
  islandId: IslandId;
  className?: string;
}

export function IslandIllustration({ islandId, className = 'w-28 h-24' }: IslandIllustrationProps) {
  if (islandId === 'quran-hadits' || islandId === 'eng-grammar') {
    return (
      <svg viewBox="0 0 140 112" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="88" rx="58" ry="15" fill="#7DD3FC" opacity="0.7" />
        <ellipse cx="70" cy="84" rx="52" ry="13" fill="#FDE68A" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M24 82C30 62 46 52 70 52C94 52 110 62 116 82H24Z"
          fill="#14B8A6"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="48" y="38" width="44" height="32" rx="5" fill="#FFFDF7" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M46 40C46 22 56 14 70 14C84 14 94 22 94 40H46Z"
          fill="#0F766E"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M63 70V54C63 50.5 66 48 70 48C74 48 77 50.5 77 54V70"
          fill="#F59E0B"
          stroke="#0B3954"
          strokeWidth="2.5"
        />
        <circle cx="70" cy="10" r="4" fill="#F59E0B" stroke="#0B3954" strokeWidth="2" />
        <circle cx="36" cy="70" r="7" fill="#0F766E" stroke="#0B3954" strokeWidth="2.5" />
        <circle cx="104" cy="70" r="6" fill="#0F766E" stroke="#0B3954" strokeWidth="2.5" />
      </svg>
    );
  }

  if (islandId === 'akidah-akhlak' || islandId === 'eng-reading') {
    return (
      <svg viewBox="0 0 140 112" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="88" rx="58" ry="15" fill="#7DD3FC" opacity="0.7" />
        <ellipse cx="70" cy="84" rx="52" ry="13" fill="#CBD5E1" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M24 82C32 62 48 54 70 54C92 54 108 62 116 82H24Z"
          fill="#60A5FA"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M58 72L63 26H77L82 72H58Z" fill="#FFFDF7" stroke="#0B3954" strokeWidth="3" strokeLinejoin="round" />
        <rect x="60" y="18" width="20" height="9" rx="2" fill="#F59E0B" stroke="#0B3954" strokeWidth="2.5" />
        <path d="M57 18L70 8L83 18H57Z" fill="#0B3954" />
        <path d="M61 42H79" stroke="#2563EB" strokeWidth="4" />
        <path d="M59 56H81" stroke="#2563EB" strokeWidth="4" />
        <path d="M84 22L104 16" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M84 26L106 27" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (islandId === 'fiqih' || islandId === 'eng-vocabulary') {
    return (
      <svg viewBox="0 0 140 112" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="88" rx="58" ry="15" fill="#7DD3FC" opacity="0.7" />
        <ellipse cx="70" cy="84" rx="52" ry="13" fill="#FDE68A" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M24 82C30 64 46 56 70 56C94 56 110 64 116 82H24Z"
          fill="#FBBF24"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="30" y="72" width="28" height="7" rx="2" fill="#B45309" stroke="#0B3954" strokeWidth="2.5" />
        <line x1="36" y1="79" x2="36" y2="88" stroke="#0B3954" strokeWidth="3" />
        <line x1="52" y1="79" x2="52" y2="88" stroke="#0B3954" strokeWidth="3" />
        <rect x="52" y="42" width="48" height="28" rx="4" fill="#FFFDF7" stroke="#0B3954" strokeWidth="3" />
        <path d="M62 42C62 28 68 22 76 22C84 22 90 28 90 42" fill="#D97706" stroke="#0B3954" strokeWidth="3" />
        <path d="M71 70V56C71 53.5 73.2 52 76 52C78.8 52 81 53.5 81 56V70" fill="#0F766E" stroke="#0B3954" strokeWidth="2.5" />
      </svg>
    );
  }

  if (islandId === 'treasure' || islandId === 'eng-treasure') {
    return (
      <svg viewBox="0 0 140 112" fill="none" className={className} aria-hidden="true">
        <ellipse cx="70" cy="88" rx="60" ry="15" fill="#7DD3FC" opacity="0.72" />
        <ellipse cx="70" cy="84" rx="54" ry="13" fill="#FDE68A" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M22 82C30 61 46 53 70 53C94 53 110 61 118 82H22Z"
          fill="#F59E0B"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="44" y="42" width="52" height="30" rx="5" fill="#B45309" stroke="#0B3954" strokeWidth="3" />
        <path
          d="M42 44C42 32 50 26 70 26C90 26 98 32 98 44H42Z"
          fill="#FBBF24"
          stroke="#0B3954"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line x1="44" y1="44" x2="96" y2="44" stroke="#0B3954" strokeWidth="3" />
        <rect x="63" y="38" width="14" height="14" rx="3" fill="#FFFDF7" stroke="#0B3954" strokeWidth="2.5" />
        <circle cx="70" cy="45" r="2.5" fill="#0B3954" />
        <path
          d="M54 22L60 12L70 19L80 12L86 22H54Z"
          fill="#FDE047"
          stroke="#0B3954"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="34" cy="74" r="5" fill="#FDE047" stroke="#0B3954" strokeWidth="2" />
        <circle cx="106" cy="74" r="5" fill="#FDE047" stroke="#0B3954" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 112" fill="none" className={className} aria-hidden="true">
      <ellipse cx="70" cy="88" rx="58" ry="15" fill="#7DD3FC" opacity="0.7" />
      <ellipse cx="70" cy="84" rx="52" ry="13" fill="#FED7AA" stroke="#0B3954" strokeWidth="3" />
      <path
        d="M24 82C32 62 48 54 70 54C92 54 108 62 116 82H24Z"
        fill="#FB923C"
        stroke="#0B3954"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M42 72V34H52V42H62V34H78V42H88V34H98V72H42Z"
        fill="#FFFDF7"
        stroke="#0B3954"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M63 72V55C63 51.5 66 49 70 49C74 49 77 51.5 77 55V72" fill="#9A3412" stroke="#0B3954" strokeWidth="2.5" />
      <line x1="106" y1="72" x2="106" y2="52" stroke="#7C2D12" strokeWidth="3" />
      <path d="M106 52C98 48 96 54 106 55C116 54 114 48 106 52Z" fill="#0F766E" stroke="#0B3954" strokeWidth="2" />
    </svg>
  );
}

interface MonsterNodeIconProps {
  accentColor: string;
  className?: string;
}

export function MonsterNodeIcon({ accentColor, className = 'w-12 h-12' }: MonsterNodeIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M18 22L10 8L25 16Z" fill="#F59E0B" stroke="#0B3954" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M46 22L54 8L39 16Z" fill="#F59E0B" stroke="#0B3954" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="32" cy="34" r="20" fill={accentColor} stroke="#0B3954" strokeWidth="3" />
      <circle cx="25" cy="31" r="5" fill="#FFFDF7" stroke="#0B3954" strokeWidth="2" />
      <circle cx="39" cy="31" r="5" fill="#FFFDF7" stroke="#0B3954" strokeWidth="2" />
      <circle cx="24" cy="31" r="2.2" fill="#0B3954" />
      <circle cx="38" cy="31" r="2.2" fill="#0B3954" />
      <path d="M25 43C27 39 37 39 39 43" stroke="#0B3954" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

interface PlayerPlaneBadgeProps {
  plane: ShopItem;
  className?: string;
}

export function PlayerPlaneBadge({ plane, className = 'w-12 h-9' }: PlayerPlaneBadgeProps) {
  return (
    <svg viewBox="0 0 80 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 21L42 6L52 22Z"
        fill={plane.wingColor}
        stroke="#0B3954"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 35L42 50L52 34Z"
        fill={plane.wingColor}
        stroke="#0B3954"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M10 28L30 18L68 28L30 38L10 28Z"
        fill={plane.hullColor}
        stroke="#0B3954"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="28" r="5" fill="#EAF6FF" stroke="#0B3954" strokeWidth="2" />
    </svg>
  );
}
