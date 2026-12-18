const STARS = [
  [6, 16, 0.2, 2], [14, 72, 1.1, 3], [22, 38, 0.6, 2], [31, 86, 1.8, 2],
  [39, 12, 0.9, 3], [47, 58, 0.3, 2], [56, 28, 1.4, 3], [64, 78, 0.7, 2],
  [73, 44, 1.9, 2], [81, 18, 0.4, 3], [88, 66, 1.2, 2], [94, 34, 2.1, 3],
  [9, 54, 1.6, 2], [18, 8, 0.8, 2], [27, 66, 2.4, 3], [44, 92, 0.5, 2],
  [61, 8, 1.3, 2], [69, 94, 2.0, 3], [77, 6, 0.9, 2], [91, 88, 0.2, 2],
  [35, 48, 1.7, 2], [52, 46, 0.6, 3], [85, 52, 1.5, 2], [97, 12, 0.3, 2],
];

export function GameBackground() {
  return (
    <div className="game-bg" aria-hidden="true">
      <span className="game-bg__blob game-bg__blob--gold" />
      <span className="game-bg__blob game-bg__blob--teal" />
      <span className="game-bg__blob game-bg__blob--coral" />
      <span className="game-bg__blob game-bg__blob--violet" />
      <span className="game-bg__ring game-bg__ring--one" />
      <span className="game-bg__ring game-bg__ring--two" />
      <span className="game-bg__grid" />
      {STARS.map(([left, top, delay, size], i) => (
        <span
          key={i}
          className="game-bg__star"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            animationDelay: `${delay}s`,
            width: size,
            height: size,
          }}
        />
      ))}
    </div>
  );
}

export function TreasureChest({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chestBody" x1="30" y1="70" x2="110" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB020" />
          <stop offset="1" stopColor="#FF6B35" />
        </linearGradient>
        <linearGradient id="chestLid" x1="30" y1="50" x2="110" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD166" />
          <stop offset="1" stopColor="#FF9F1C" />
        </linearGradient>
        <linearGradient id="chestGlow" x1="70" y1="30" x2="70" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF3B0" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFC857" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="119" rx="42" ry="10" fill="#0E1B2C" opacity=".16" />
      <path d="M32 64c0-14 17-25 38-25s38 11 38 25v12H32V64z" fill="url(#chestLid)" stroke="#0E1B2C" strokeWidth="4" />
      <rect x="28" y="72" width="84" height="42" rx="10" fill="url(#chestBody)" stroke="#0E1B2C" strokeWidth="4" />
      <path d="M28 86h84" stroke="#0E1B2C" strokeWidth="4" opacity=".25" />
      <rect x="60" y="79" width="20" height="20" rx="5" fill="#FFF3B0" stroke="#0E1B2C" strokeWidth="4" />
      <path d="M70 86v7" stroke="#0E1B2C" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 58c6-14 20-22 34-22" stroke="#FFF3B0" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      <path d="M56 30l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10z" fill="#FFF3B0" stroke="#0E1B2C" strokeWidth="3" />
      <ellipse cx="70" cy="55" rx="34" ry="18" fill="url(#chestGlow)" opacity=".75" />
    </svg>
  );
}

export function StarBuddy({ size = 110, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="buddyGrad" x1="30" y1="20" x2="90" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD166" />
          <stop offset="1" stopColor="#FF9F1C" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="106" rx="26" ry="7" fill="#0E1B2C" opacity=".16" />
      <path d="M60 8l12 26 28 4-20 19 5 28-25-13-25 13 5-28L20 38l28-4L60 8z" fill="url(#buddyGrad)" stroke="#0E1B2C" strokeWidth="4" />
      <circle cx="51" cy="55" r="4.5" fill="#0E1B2C" />
      <circle cx="70" cy="55" r="4.5" fill="#0E1B2C" />
      <path d="M52 66c4 6 12 6 16 0" stroke="#0E1B2C" strokeWidth="4" strokeLinecap="round" />
      <path d="M38 50c-4 2-7 6-8 10" stroke="#E88A00" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      <path d="M83 50c4 2 7 6 8 10" stroke="#E88A00" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      <path d="M32 90l-9 9M88 90l9 9" stroke="#0E1B2C" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 92l-3 10M90 92l3 10" stroke="#0E1B2C" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Confetti({ count = 42 }: { count?: number }) {
  const colors = ["#FFC857", "#FF6B6B", "#3EE6C4", "#A78BFA", "#5B8CFF", "#FFD166"];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 12) * 0.06;
        const duration = 1.8 + (i % 7) * 0.12;
        const rotate = (i * 47) % 360;
        return (
          <span
            key={i}
            style={{
              left: `${left}%`,
              background: colors[i % colors.length],
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              transform: `rotate(${rotate}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}
