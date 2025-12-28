export interface InterviewQuestion {
  id: string;
  category: "React" | "TypeScript" | "Next.js" | "Web" | "CS";
  question: string;
  keywords: string[];
}

export const interviewQuestions: InterviewQuestion[] = [
  {
    id: "r1",
    category: "React",
    question:
      "React의 가상 DOM(Virtual DOM)이 무엇인지, 그리고 실제 DOM과의 차이점에 대해 설명해주세요.",
    keywords: [
      "재조정",
      "reconciliation",
      "diffing algorithm",
      "메모리",
      "성능 최적화",
    ],
  },
  {
    id: "r2",
    category: "React",
    question:
      "useEffect의 의존성 배열(dependency array)을 사용할 때 주의할 점은 무엇인가요?",
    keywords: ["무한 루프", "클로저", "참조 부등성", "unmount", "cleanup"],
  },
  {
    id: "t1",
    category: "TypeScript",
    question:
      "TypeScript에서 인터페이스(Interface)와 타입 별칭(Type Alias)의 차이점은 무엇인가요?",
    keywords: [
      "확장성",
      "선언 병합",
      "union types",
      "tuple",
      "computed properties",
    ],
  },
  {
    id: "n1",
    category: "Next.js",
    question:
      "Next.js의 App Router에서 Server Component와 Client Component의 주된 차이점과 사용 기준은 무엇인가요?",
    keywords: ["hydration", "단점", "SEO", "hooks", "interactive"],
  },
  {
    id: "w1",
    category: "Web",
    question:
      "브라우저의 렌더링 과정(Critical Rendering Path)에 대해 설명해주세요.",
    keywords: [
      "DOM 트리",
      "CSSOM 트리",
      "Layout",
      "Paint",
      "Reflow",
      "Repaint",
    ],
  },
];
