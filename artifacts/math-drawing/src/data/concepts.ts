export interface Concept {
  word: string;
  description: string;
  hint: string; // SVG string for the hint illustration
}

export const CONCEPTS: Concept[] = [
  {
    word: "점",
    description: "아주 작은 위치를 나타내요. 크기가 없어요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="10" fill="#e53e3e"/>
      <text x="100" y="155" text-anchor="middle" font-size="14" fill="#555" font-family="sans-serif">점 A</text>
    </svg>`
  },
  {
    word: "선",
    description: "점이 이어져서 만들어진 것이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M 30 140 Q 70 60 110 120 Q 150 170 170 80" stroke="#3182ce" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="140" r="5" fill="#3182ce"/>
      <circle cx="170" cy="80" r="5" fill="#3182ce"/>
      <text x="100" y="180" text-anchor="middle" font-size="14" fill="#555" font-family="sans-serif">구불구불한 선</text>
    </svg>`
  },
  {
    word: "직선",
    description: "양쪽으로 끝없이 뻗어 있는 곧은 선이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="100" x2="190" y2="100" stroke="#3182ce" stroke-width="3"/>
      <polygon points="185,94 200,100 185,106" fill="#3182ce"/>
      <polygon points="15,94 0,100 15,106" fill="#3182ce"/>
      <text x="100" y="130" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">양쪽으로 끝없이 뻗어요</text>
    </svg>`
  },
  {
    word: "선분",
    description: "두 점을 이은 곧은 선이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="100" x2="160" y2="100" stroke="#3182ce" stroke-width="3"/>
      <circle cx="40" cy="100" r="6" fill="#e53e3e"/>
      <circle cx="160" cy="100" r="6" fill="#e53e3e"/>
      <text x="40" y="125" text-anchor="middle" font-size="13" fill="#e53e3e" font-family="sans-serif">A</text>
      <text x="160" y="125" text-anchor="middle" font-size="13" fill="#e53e3e" font-family="sans-serif">B</text>
      <text x="100" y="158" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">두 끝점이 있어요</text>
    </svg>`
  },
  {
    word: "각",
    description: "두 선이 한 점에서 만나서 생기는 모양이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="100" y1="150" x2="170" y2="60" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <line x1="100" y1="150" x2="30" y2="70" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="150" r="5" fill="#e53e3e"/>
      <path d="M 85,130 Q 100,118 115,130" stroke="#d69e2e" stroke-width="2.5" fill="none"/>
      <text x="100" y="180" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">꼭짓점에서 만나요</text>
    </svg>`
  },
  {
    word: "직각",
    description: "두 선이 딱 90도로 만나는 각이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="100" y1="40" x2="100" y2="160" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="160" x2="170" y2="160" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <rect x="100" y="142" width="18" height="18" fill="none" stroke="#e53e3e" stroke-width="2.5"/>
      <text x="55" y="120" font-size="13" fill="#d69e2e" font-family="sans-serif" font-weight="bold">90°</text>
      <text x="100" y="190" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">직각 = 90도</text>
    </svg>`
  },
  {
    word: "삼각형",
    description: "세 개의 선분으로 둘러싸인 도형이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,30 175,160 25,160" fill="#bee3f8" stroke="#3182ce" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="30" r="6" fill="#e53e3e"/>
      <circle cx="175" cy="160" r="6" fill="#e53e3e"/>
      <circle cx="25" cy="160" r="6" fill="#e53e3e"/>
      <text x="100" y="185" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">꼭짓점 3개, 변 3개</text>
    </svg>`
  },
  {
    word: "사각형",
    description: "네 개의 선분으로 둘러싸인 도형이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="35" y="45" width="130" height="110" fill="#c6f6d5" stroke="#38a169" stroke-width="3" rx="2"/>
      <circle cx="35" cy="45" r="6" fill="#e53e3e"/>
      <circle cx="165" cy="45" r="6" fill="#e53e3e"/>
      <circle cx="165" cy="155" r="6" fill="#e53e3e"/>
      <circle cx="35" cy="155" r="6" fill="#e53e3e"/>
      <text x="100" y="185" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">꼭짓점 4개, 변 4개</text>
    </svg>`
  },
  {
    word: "원",
    description: "한 점에서 같은 거리에 있는 점들이 이어진 동그란 모양이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="70" fill="#fed7e2" stroke="#e53e3e" stroke-width="3"/>
      <circle cx="100" cy="100" r="5" fill="#3182ce"/>
      <line x1="100" y1="100" x2="170" y2="100" stroke="#3182ce" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="138" y="92" font-size="12" fill="#3182ce" font-family="sans-serif">반지름</text>
      <text x="100" y="185" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">중심에서 같은 거리</text>
    </svg>`
  },
  {
    word: "대칭",
    description: "어떤 선을 기준으로 딱 똑같이 접히는 모양이에요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100,30 L75,60 L50,90 L60,130 L100,150 L140,130 L150,90 L125,60 Z" fill="#e9d8fd" stroke="#805ad5" stroke-width="2"/>
      <line x1="100" y1="20" x2="100" y2="170" stroke="#e53e3e" stroke-width="2.5" stroke-dasharray="8,5"/>
      <text x="112" y="20" font-size="12" fill="#e53e3e" font-family="sans-serif">대칭축</text>
      <text x="100" y="188" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">선을 기준으로 접으면 딱!</text>
    </svg>`
  },
  {
    word: "분수",
    description: "전체를 똑같이 나눈 것 중 하나 이상을 나타내요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="70" width="160" height="60" fill="#feebc8" stroke="#d69e2e" stroke-width="2" rx="4"/>
      <line x1="60" y1="70" x2="60" y2="130" stroke="#d69e2e" stroke-width="2"/>
      <line x1="100" y1="70" x2="100" y2="130" stroke="#d69e2e" stroke-width="2"/>
      <line x1="140" y1="70" x2="140" y2="130" stroke="#d69e2e" stroke-width="2"/>
      <rect x="20" y="70" width="40" height="60" fill="#f6ad55" rx="4"/>
      <rect x="60" y="70" width="40" height="60" fill="#f6ad55"/>
      <text x="40" y="105" text-anchor="middle" font-size="22" fill="white" font-family="sans-serif" font-weight="bold">1</text>
      <text x="80" y="105" text-anchor="middle" font-size="22" fill="white" font-family="sans-serif" font-weight="bold">1</text>
      <text x="100" y="158" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">4칸 중 2칸 = 2/4 = 1/2</text>
    </svg>`
  },
  {
    word: "평행",
    description: "두 선이 아무리 길게 이어져도 만나지 않는 상태예요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="80" x2="180" y2="80" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="120" x2="180" y2="120" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <polygon points="175,74 192,80 175,86" fill="#3182ce"/>
      <polygon points="175,114 192,120 175,126" fill="#3182ce"/>
      <polygon points="25,74 8,80 25,86" fill="#3182ce"/>
      <polygon points="25,114 8,120 25,126" fill="#3182ce"/>
      <text x="100" y="160" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">절대 만나지 않아요</text>
    </svg>`
  },
  {
    word: "수직",
    description: "두 선이 90도로 만나는 것을 말해요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="100" y1="20" x2="100" y2="170" stroke="#3182ce" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="95" x2="180" y2="95" stroke="#38a169" stroke-width="3" stroke-linecap="round"/>
      <rect x="100" y="77" width="18" height="18" fill="none" stroke="#e53e3e" stroke-width="2.5"/>
      <text x="50" y="72" font-size="13" fill="#d69e2e" font-family="sans-serif" font-weight="bold">90°</text>
      <text x="100" y="190" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">두 선이 직각으로 만나요</text>
    </svg>`
  },
  {
    word: "넓이",
    description: "평면이 차지하는 크기예요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" y="30" width="150" height="120" fill="#c6f6d5" stroke="#38a169" stroke-width="2" rx="2"/>
      <line x1="55" y1="30" x2="55" y2="150" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="85" y1="30" x2="85" y2="150" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="115" y1="30" x2="115" y2="150" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="145" y1="30" x2="145" y2="150" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="25" y1="60" x2="175" y2="60" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="25" y1="90" x2="175" y2="90" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <line x1="25" y1="120" x2="175" y2="120" stroke="#38a169" stroke-width="1" stroke-dasharray="4,3" opacity="0.6"/>
      <text x="100" y="100" text-anchor="middle" font-size="18" fill="#276749" font-family="sans-serif" font-weight="bold">가로 × 세로</text>
      <text x="100" y="175" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">평면의 크기를 나타내요</text>
    </svg>`
  },
  {
    word: "부피",
    description: "공간을 차지하는 크기예요.",
    hint: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="55,155 55,65 130,65 130,155" fill="#bee3f8" stroke="#3182ce" stroke-width="2"/>
      <polygon points="55,65 95,35 170,35 130,65" fill="#90cdf4" stroke="#3182ce" stroke-width="2"/>
      <polygon points="130,65 170,35 170,125 130,155" fill="#63b3ed" stroke="#3182ce" stroke-width="2"/>
      <line x1="55" y1="105" x2="130" y2="105" stroke="#3182ce" stroke-width="1" stroke-dasharray="5,4" opacity="0.7"/>
      <line x1="55" y1="65" x2="55" y2="155" stroke="#3182ce" stroke-width="1" opacity="0.4"/>
      <text x="92" y="110" text-anchor="middle" font-size="15" fill="#2c5282" font-family="sans-serif" font-weight="bold">가×세×높</text>
      <text x="100" y="182" text-anchor="middle" font-size="13" fill="#555" font-family="sans-serif">입체 공간의 크기예요</text>
    </svg>`
  },
];
