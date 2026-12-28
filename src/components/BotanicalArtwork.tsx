import { motion } from 'framer-motion';

const DRAW_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * 4-pointed diamond star echoing the bronze star accent inside THE VIVAH original logo.
 */
export function StarMark({ className = 'w-3.5 h-3.5 text-[#B99A65]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1C12.7 7.4 16.6 11.3 23 12C16.6 12.7 12.7 16.6 12 23C11.3 16.6 7.4 12.7 1 12C7.4 11.3 11.3 7.4 12 1Z" />
    </svg>
  );
}

/**
 * Tapered champagne-gold hairline divider echoing the horizontal rule under THE VIVAH logo.
 */
export function OrnamentalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B99A65]/55 to-[#B99A65]/80" />
      <StarMark className="w-3 h-3 text-[#B99A65] shrink-0" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B99A65]/55 to-[#B99A65]/80" />
    </div>
  );
}

/**
 * Delicate botanical line-art jasmine/olive sprig rendered sparingly as editorial framing.
 */
export function BotanicalSprig({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 260 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, ease: DRAW_EASE }}
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      {/* Main graceful arching stem */}
      <motion.path
        d="M28 310C58 240 82 178 134 114C166 74 202 44 242 20"
        stroke="#B99A65"
        strokeWidth="0.95"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: DRAW_EASE }}
      />
      {/* Secondary fine stem */}
      <motion.path
        d="M102 158C90 124 94 94 112 66"
        stroke="#B99A65"
        strokeWidth="0.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: DRAW_EASE }}
      />
      <motion.path
        d="M142 104C168 106 192 98 214 82"
        stroke="#B99A65"
        strokeWidth="0.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: DRAW_EASE }}
      />
      {/* Minimal botanical leaves */}
      <motion.path
        d="M72 222C42 214 26 190 22 164C48 168 68 186 72 222Z"
        stroke="#B99A65"
        strokeWidth="0.85"
        fill="#E9DDC8"
        fillOpacity="0.28"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: DRAW_EASE }}
      />
      <motion.path
        d="M90 184C116 184 140 170 156 146C128 144 106 156 90 184Z"
        stroke="#B99A65"
        strokeWidth="0.85"
        fill="#E9DDC8"
        fillOpacity="0.22"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: DRAW_EASE }}
      />
      <motion.path
        d="M168 78C164 52 174 30 192 14C202 36 196 60 168 78Z"
        stroke="#B99A65"
        strokeWidth="0.8"
        fill="#E9DDC8"
        fillOpacity="0.2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45, ease: DRAW_EASE }}
      />
      {/* Subtle monoline jasmine blossom at lower branch */}
      <g transform="translate(52, 248) scale(0.88)" stroke="#B99A65" strokeWidth="0.85">
        <path d="M0 -18C7 -12 7 -4 0 0C-7 -4 -7 -12 0 -18Z" fill="#FFFDF8" fillOpacity="0.7" />
        <path d="M18 0C12 7 4 7 0 0C4 -7 12 -7 18 0Z" fill="#FFFDF8" fillOpacity="0.7" />
        <path d="M0 18C-7 12 -7 4 0 0C7 4 7 12 0 18Z" fill="#FFFDF8" fillOpacity="0.7" />
        <path d="M-18 0C-12 -7 -4 -7 0 0C-4 7 -12 7 -18 0Z" fill="#FFFDF8" fillOpacity="0.7" />
        <circle cx="0" cy="0" r="2.2" fill="#B99A65" />
      </g>
      {/* Delicate bud accents */}
      <circle cx="114" cy="62" r="3" stroke="#B99A65" strokeWidth="0.8" fill="#FFFDF8" />
      <circle cx="218" cy="79" r="2.8" stroke="#B99A65" strokeWidth="0.8" fill="#FFFDF8" />
      <circle cx="245" cy="18" r="2.4" fill="#B99A65" />
    </motion.svg>
  );
}

/**
 * Corner hairline botanical bracket accent for invitation-style frames.
 */
export function CornerFlourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M1 35V7C1 3.68629 3.68629 1 7 1H35" stroke="#B99A65" strokeWidth="0.9" />
      <circle cx="6" cy="6" r="1.4" fill="#B99A65" />
    </svg>
  );
}

/**
 * Crisp bespoke vector artwork representing the 9:16 Wedding Reels Showcase slot.
 */
export function ReelVectorPlate() {
  return (
    <svg viewBox="0 0 280 340" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="280" height="340" fill="#FAF6ED" />
      <rect x="20" y="20" width="240" height="300" stroke="#B99A65" strokeWidth="0.75" strokeOpacity="0.55" />
      {/* Inner 9:16 Arch Film Frame */}
      <path
        d="M78 124C78 88 106 60 140 60C174 60 202 88 202 124V262H78V124Z"
        fill="#FFFDF8"
        stroke="#38251D"
        strokeWidth="0.85"
        strokeOpacity="0.35"
      />
      {/* Botanical stem inside top arch */}
      <path d="M140 248V186" stroke="#B99A65" strokeWidth="0.8" />
      <path d="M140 220C125 212 118 200 118 190C130 192 138 204 140 220Z" stroke="#B99A65" strokeWidth="0.75" fill="#E9DDC8" fillOpacity="0.5" />
      <path d="M140 208C155 200 162 188 162 178C150 180 142 192 140 208Z" stroke="#B99A65" strokeWidth="0.75" fill="#E9DDC8" fillOpacity="0.5" />
      {/* Play triangle emblem */}
      <circle cx="140" cy="142" r="24" stroke="#B99A65" strokeWidth="0.9" fill="#FAF6ED" />
      <path d="M135 132L151 142L135 152V132Z" fill="#38251D" fillOpacity="0.82" />
      {/* Minimal timecode markers */}
      <line x1="94" y1="278" x2="186" y2="278" stroke="#E9DDC8" strokeWidth="1.5" />
      <line x1="94" y1="278" x2="146" y2="278" stroke="#B99A65" strokeWidth="1.5" />
      <text x="140" y="300" textAnchor="middle" fill="#38251D" fillOpacity="0.55" fontSize="8" letterSpacing="2.4" fontFamily="DM Sans, sans-serif">
        9 : 16  REEL
      </text>
    </svg>
  );
}

/**
 * Crisp bespoke vector artwork representing the Editorial Photography Monograph slot.
 */
export function EditorialStillsPlate() {
  return (
    <svg viewBox="0 0 280 340" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="280" height="340" fill="#E9DDC8" fillOpacity="0.45" />
      <rect x="20" y="20" width="240" height="300" stroke="#B99A65" strokeWidth="0.75" strokeOpacity="0.6" />
      {/* Layered editorial mat frames */}
      <rect x="52" y="54" width="154" height="196" fill="#FFFDF8" stroke="#38251D" strokeWidth="0.75" strokeOpacity="0.28" />
      <rect x="74" y="84" width="154" height="196" fill="#FAF6ED" stroke="#B99A65" strokeWidth="0.85" />
      {/* Delicate floral ring inside front frame */}
      <circle cx="151" cy="176" r="46" stroke="#B99A65" strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="151" cy="176" r="38" stroke="#38251D" strokeWidth="0.6" strokeOpacity="0.25" />
      <path d="M151 146C152.5 162 162 174 178 176C162 178 152.5 190 151 206C149.5 190 140 178 124 176C140 174 149.5 162 151 146Z" fill="#B99A65" fillOpacity="0.22" stroke="#B99A65" strokeWidth="0.85" />
      <circle cx="151" cy="176" r="3.5" fill="#38251D" fillOpacity="0.7" />
      <text x="151" y="256" textAnchor="middle" fill="#38251D" fillOpacity="0.6" fontSize="8" letterSpacing="2.4" fontFamily="DM Sans, sans-serif">
        CURATED STILLS
      </text>
    </svg>
  );
}

/**
 * Crisp bespoke vector artwork representing the Digital Wedding Invitation Website & QR card.
 */
export function InvitationVectorPlate() {
  const dots = [
    [0,0],[1,0],[2,0],[4,0],[5,0],[6,0],
    [0,1],[2,1],[4,1],[6,1],
    [0,2],[1,2],[2,2],[4,2],[5,2],[6,2],
    [1,3],[3,3],[5,3],
    [0,4],[1,4],[2,4],[4,4],[6,4],
    [0,5],[2,5],[5,5],[6,5],
    [0,6],[1,6],[2,6],[3,6],[5,6],
  ];

  return (
    <svg viewBox="0 0 280 340" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="280" height="340" fill="#38251D" />
      <rect x="20" y="20" width="240" height="300" stroke="#B99A65" strokeWidth="0.7" strokeOpacity="0.5" />
      {/* Mini arched invitation card */}
      <path
        d="M66 112C66 74 99 48 140 48C181 48 214 74 214 112V284H66V112Z"
        fill="#FAF6ED"
        stroke="#B99A65"
        strokeWidth="0.9"
      />
      <text x="140" y="92" textAnchor="middle" fill="#B99A65" fontSize="7.5" letterSpacing="2.6" fontFamily="DM Sans, sans-serif">
        SAVE THE DATE
      </text>
      <text x="140" y="132" textAnchor="middle" fill="#38251D" fontSize="22" fontStyle="italic" fontFamily="Cormorant Garamond, Georgia, serif">
        Your Names
      </text>
      <line x1="98" y1="150" x2="182" y2="150" stroke="#B99A65" strokeWidth="0.7" />
      <text x="140" y="170" textAnchor="middle" fill="#38251D" fillOpacity="0.65" fontSize="7.5" letterSpacing="2" fontFamily="DM Sans, sans-serif">
        SCHEDULE · MAP · STORY
      </text>
      {/* Minimal QR vector matrix */}
      <g transform="translate(116, 194)">
        <rect x="-5" y="-5" width="58" height="58" fill="#FFFDF8" stroke="#E9DDC8" strokeWidth="1" />
        {dots.map(([x, y], i) => (
          <rect key={i} x={x * 7} y={y * 7} width="5.5" height="5.5" fill="#38251D" />
        ))}
      </g>
      <text x="140" y="268" textAnchor="middle" fill="#89866B" fontSize="6.5" letterSpacing="2" fontFamily="DM Sans, sans-serif">
        QR &amp; DOMAIN INCLUDED
      </text>
    </svg>
  );
}
