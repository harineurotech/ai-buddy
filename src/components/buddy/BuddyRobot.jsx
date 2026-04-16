import { motion } from 'framer-motion'

const blinkTransition = {
  duration: 0.16,
  repeat: Infinity,
  repeatDelay: 3.1,
  ease: 'easeInOut',
}

function BuddyRobot({ level = 0 }) {
  const showAntenna = level >= 2
  const showSpeechBubble = level >= 4
  const showBadge = level >= 6

  return (
    <motion.div
      className="relative h-52 w-52 sm:h-60 sm:w-60"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.4, ease: 'easeInOut', repeat: Infinity }}
      aria-hidden="true"
    >
      {showSpeechBubble ? (
        <motion.div
          className="absolute right-0 top-1 z-10 rounded-[20px] bg-white px-3 py-2 text-sm font-bold text-[var(--world-4-purple)] shadow-[0_14px_30px_rgba(44,44,44,0.12)]"
          animate={{ rotate: [0, -2, 2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          Let&apos;s learn!
        </motion.div>
      ) : null}
      <svg
        viewBox="0 0 220 220"
        className="drop-shadow-[0_20px_45px_rgba(243,156,18,0.18)]"
      >
        <defs>
          <radialGradient id="buddyGlow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(255, 213, 79, 0.85)" />
            <stop offset="100%" stopColor="rgba(255, 213, 79, 0)" />
          </radialGradient>
        </defs>

        <ellipse cx="110" cy="192" rx="54" ry="15" fill="rgba(44,44,44,0.1)" />
        <circle cx="110" cy="108" r="92" fill="url(#buddyGlow)" />

        {showAntenna ? (
          <>
            <line
              x1="110"
              y1="34"
              x2="110"
              y2="20"
              stroke="var(--buddy-accent)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="110" cy="14" r="9" fill="var(--buddy-glow)" />
          </>
        ) : null}

        <rect
          x="52"
          y="44"
          width="116"
          height="98"
          rx="34"
          fill="var(--buddy-body)"
          stroke="rgba(44,44,44,0.12)"
          strokeWidth="3"
        />
        <rect
          x="74"
          y="66"
          width="72"
          height="44"
          rx="22"
          fill="#ffffff"
          opacity="0.95"
        />

        <motion.g
          animate={{ scaleY: [1, 0.1, 1] }}
          transition={blinkTransition}
          style={{ originX: '86px', originY: '87px' }}
        >
          <ellipse cx="92" cy="88" rx="7" ry="10" fill="var(--text-primary)" />
        </motion.g>
        <motion.g
          animate={{ scaleY: [1, 0.1, 1] }}
          transition={blinkTransition}
          style={{ originX: '128px', originY: '87px' }}
        >
          <ellipse cx="128" cy="88" rx="7" ry="10" fill="var(--text-primary)" />
        </motion.g>

        <path
          d="M91 110C97 118 123 118 129 110"
          fill="none"
          stroke="var(--buddy-accent)"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle cx="70" cy="115" r="7" fill="var(--buddy-accent)" opacity="0.5" />
        <circle cx="150" cy="115" r="7" fill="var(--buddy-accent)" opacity="0.5" />

        <rect
          x="74"
          y="146"
          width="72"
          height="34"
          rx="18"
          fill="var(--buddy-accent)"
          opacity="0.12"
        />
        <circle cx="94" cy="163" r="8" fill="var(--buddy-accent)" />
        <circle cx="110" cy="163" r="8" fill="var(--buddy-glow)" />
        <circle cx="126" cy="163" r="8" fill="var(--buddy-accent)" />

        <path
          d="M62 138L44 156"
          stroke="var(--buddy-body)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M158 138L176 156"
          stroke="var(--buddy-body)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M90 178L84 200"
          stroke="var(--buddy-body)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M130 178L136 200"
          stroke="var(--buddy-body)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {showBadge ? (
          <>
            <circle cx="148" cy="151" r="13" fill="var(--world-6-gold)" />
            <path
              d="M142 151L146 155L154 147"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : null}
      </svg>
    </motion.div>
  )
}

export default BuddyRobot
