import { motion } from 'framer-motion';

interface OceanBackdropProps {
  prefersReducedMotion: boolean | null;
}

export function OceanBackdrop({ prefersReducedMotion }: OceanBackdropProps) {
  return (
    <>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [0, 18, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.45"
        >
          <path
            d="M-20 120 Q 60 106 140 120 T 300 120 T 460 120 T 620 120 T 820 120"
            stroke="#EAF6FF"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M-40 280 Q 40 266 120 280 T 280 280 T 440 280 T 600 280 T 820 280"
            stroke="#EAF6FF"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M-10 420 Q 70 406 150 420 T 310 420 T 470 420 T 630 420 T 820 420"
            stroke="#EAF6FF"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </motion.g>

        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [0, 32, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.82"
        >
          <g transform="translate(80, 34)">
            <circle cx="0" cy="0" r="16" fill="#FFFDF7" />
            <circle cx="18" cy="-5" r="20" fill="#FFFDF7" />
            <circle cx="38" cy="0" r="15" fill="#FFFDF7" />
          </g>
          <g transform="translate(560, 48)">
            <circle cx="0" cy="0" r="14" fill="#FFFDF7" />
            <circle cx="16" cy="-4" r="18" fill="#FFFDF7" />
            <circle cx="34" cy="0" r="13" fill="#FFFDF7" />
          </g>
        </motion.g>
      </svg>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none md:hidden"
        aria-hidden="true"
      >
        <path
          d="M 26 16 C 56 18, 78 24, 74 34 C 70 44, 24 44, 27 53 C 30 62, 74 62, 73 71"
          fill="none"
          stroke="#FFFDF7"
          strokeWidth="0.9"
          strokeDasharray="2 2"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
        aria-hidden="true"
      >
        <path
          d="M 20 32 C 30 48, 34 56, 42 58 C 52 60, 54 32, 63 28 C 72 24, 76 48, 83 56"
          fill="none"
          stroke="#FFFDF7"
          strokeWidth="0.7"
          strokeDasharray="1.8 1.8"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    </>
  );
}
