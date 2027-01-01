export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9fd2ff" />
            <stop offset="38%" stopColor="#4a9bf0" />
            <stop offset="70%" stopColor="#1a6fe3" />
            <stop offset="100%" stopColor="#0b3f8f" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2f8fe8" />
            <stop offset="100%" stopColor="#0a3f86" />
          </linearGradient>
          <radialGradient id="sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffe9a8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffe9a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffe9a8" />
            <stop offset="100%" stopColor="#e0a92b" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#sky)" />
        <circle cx="1120" cy="150" r="260" fill="url(#sun)" />

        {/* سحب ناعمة */}
        <g opacity="0.55" fill="#ffffff">
          <ellipse cx="220" cy="150" rx="180" ry="46" />
          <ellipse cx="330" cy="120" rx="120" ry="34" />
          <ellipse cx="1180" cy="250" rx="200" ry="40" opacity="0.6" />
          <ellipse cx="980" cy="200" rx="120" ry="26" opacity="0.5" />
        </g>

        {/* البحر */}
        <path d="M0 640 C 240 600 420 690 720 660 C 1000 632 1180 700 1440 655 L1440 900 L0 900 Z" fill="url(#sea)" opacity="0.95" />
        <path d="M0 720 C 260 690 460 760 760 730 C 1040 702 1220 760 1440 725 L1440 900 L0 900 Z" fill="#0b3f8f" opacity="0.75" />
        <path d="M0 800 C 300 775 520 830 820 805 C 1100 782 1240 830 1440 800 L1440 900 L0 900 Z" fill="#08326f" opacity="0.8" />

        {/* منارة على اليمين */}
        <g transform="translate(1215 470)" opacity="0.95">
          <rect x="-16" y="60" width="32" height="150" rx="6" fill="#f3f7ff" opacity="0.9" />
          <rect x="-24" y="42" width="48" height="26" rx="6" fill="#e6eefc" />
          <rect x="-14" y="20" width="28" height="24" rx="4" fill="#ffe9a8" />
          <path d="M0 6 L18 22 L-18 22 Z" fill="#f3f7ff" />
        </g>

        {/* حمامة رسالة بيضاء بمظروف ذهبي */}
        <g className="float-slow" transform="translate(760 330) scale(1.15)">
          <path d="M-96 6 C -60 -40 10 -58 54 -26 C 88 -46 128 -40 150 -16 C 118 -8 96 6 74 26 C 40 58 -30 56 -66 34 C -82 24 -92 16 -96 6 Z" fill="#ffffff" opacity="0.97" />
          <path d="M-96 6 C -120 -6 -136 -26 -140 -50 C -110 -34 -78 -22 -52 -20 Z" fill="#eef4ff" />
          <rect x="60" y="-30" width="74" height="48" rx="6" transform="rotate(-8 97 -6)" fill="url(#gold)" />
          <path d="M62 -26 L97 2 L132 -30" fill="none" stroke="#a9741a" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="150" cy="-18" r="4" fill="#1b2333" />
        </g>

        {/* نجوم ذهبية صغيرة */}
        <g fill="url(#gold)" opacity="0.9">
          <circle cx="420" cy="250" r="4" />
          <circle cx="980" cy="330" r="3" />
          <circle cx="300" cy="400" r="3" />
          <circle cx="1120" cy="430" r="4" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f5f8ff]" />
    </div>
  );
}
