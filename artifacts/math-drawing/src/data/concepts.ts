export interface Concept {
  word: string;
  description: string;
}

export const CONCEPTS: Concept[] = [
  { word: "점", description: "아주 작은 위치를 나타내요. 크기가 없어요." },
  { word: "선", description: "점이 이어져서 만들어진 것이에요." },
  { word: "직선", description: "양쪽으로 끝없이 뻗어 있는 곧은 선이에요." },
  { word: "선분", description: "두 점을 이은 곧은 선이에요." },
  { word: "각", description: "두 선이 한 점에서 만나서 생기는 모양이에요." },
  { word: "직각", description: "두 선이 딱 90도로 만나는 각이에요." },
  { word: "삼각형", description: "세 개의 선분으로 둘러싸인 도형이에요." },
  { word: "사각형", description: "네 개의 선분으로 둘러싸인 도형이에요." },
  { word: "원", description: "한 점에서 같은 거리에 있는 점들이 이어진 동그란 모양이에요." },
  { word: "대칭", description: "어떤 선을 기준으로 딱 똑같이 접히는 모양이에요." },
  { word: "분수", description: "전체를 똑같이 나눈 것 중 하나 이상을 나타내요." },
  { word: "평행", description: "두 선이 아무리 길게 이어져도 만나지 않는 상태예요." },
  { word: "수직", description: "두 선이 90도로 만나는 것을 말해요." },
  { word: "넓이", description: "평면이 차지하는 크기예요." },
  { word: "부피", description: "공간을 차지하는 크기예요." },
];
