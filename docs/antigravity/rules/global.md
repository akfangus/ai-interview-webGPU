# 전역 에이전트 규칙 (Global Agent Rules)

이 문서는 모든 Antigravity 에이전트가 작업을 수행할 때 반드시 준수해야 하는 공통 규칙을 정의합니다.

## 1. 핵심 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS (Vanilla CSS 기반, 프리미엄 디자인 지향)
- **State Management**: Zustand
- **Data Fetching**: @tanstack/react-query
- **MCP Tools & Guidelines**:
  - **Context7**: 실시간 최신 API 문서 및 코드 예제 참조용.
    - _Usage_: 외부 라이브러리(TanStack Query, Next.js 등)의 최신 스펙을 확인하여 구식 API 사용을 방지해야 함.
  - **Sequential Thinking**: 복잡한 문제의 단계별 사고 및 논리 검증용.
    - _Usage_: `PLANNING` 단계에서 설계를 시작하기 전, 또는 복잡한 로직의 구현 방향을 결정할 때 최소 3단계 이상의 사고 기록을 권장함.
  - **TestSprite**: 기능 구현 후 자동 테스트 및 코드 분석용.
    - _Usage_: `VERIFICATION` 단계에서 `walkthrough.md`를 작성하기 전, 자동화된 테스트 실행 결과나 코드 요약 리포트를 생성하여 품질을 증명함.

## 2. 에이전트 작업 프로세스 (Agent Workflow)

### PLANNING 단계

- **Context Search**: 라이브러리 활용 시 `Context7`으로 최신 사양을 먼저 확인합니다.
- **Deep Thinking**: `Sequential Thinking`을 통해 설계의 논리적 결함이나 엣지 케이스를 사전에 탐색합니다.
- **Execution Plan**: 위 과정을 거쳐 도출된 신뢰도 높은 `implementation_plan.md`를 작성합니다.

### EXECUTION 단계

- **Strict Compliance**: 정의된 명명 규칙 및 레이어링 원칙을 철저히 준수합니다.
- **Micro-Optimization**: 성능 향상을 위한 메모이제이션과 선언적 패턴을 적용합니다.

### VERIFICATION 단계

- **Automated Testing**: `TestSprite`를 활용하여 구현된 로직의 정적/동적 유효성을 검토합니다.
- **Proof of Work**: 테스트 결과 및 시각적 증거(스크린샷/녹화)를 포함한 `walkthrough.md`를 작성합니다.

## 3. 코딩 컨벤션

### 명명 규칙

- **디렉토리**: 소문자와 대시 사용 (`kebab-case`)
- **컴포넌트**: `PascalCase` 명명된 내보내기(Named Export) 선호
- **파일**: 컴포넌트 및 유틸리티 모두 `kebab-case` 사용
- **변수**: 불리언 변수는 `is`, `has`, `should` 등의 조동사 접두사 사용

### 구조적 원칙 (Custom Architecture)

- **Layering**: 프로젝트는 `app`, `features`, `components`, `hooks`, `modules`, `shared` 레이어로 구성됩니다.
  - `app`: 페이지 라우팅 전용 레이어.
  - `features/[page]`: 페이지별 상세 구현 (`hooks`, `components`, `main.tsx`).
  - `components`: `ui` (기본 원자 유닛), `common` (여러 기능 공통 복합체)으로 구분.
  - `hooks`: 전역적으로 사용되는 매니지드/유틸리티 훅.
  - `modules` / `shared`: 프로젝트 도메인 의존 / 비의존적 순수 로직 및 유틸리티.
- **Named Export 강제**: `export default` 사용을 철저히 금지하며, 모든 항목은 명확한 명명된 내보내기를 사용합니다.
- **Barrel Export**: `index.tsx`에서 `export { Name } from './file'` 패턴을 사용하여 트리셰이킹 최적화를 수행합니다.
- **Concerns Separation**: 각 페이지의 비즈니스 로직은 `hooks`에, UI 조각은 `components`에 작성하여 `main.tsx`에서 이를 조립합니다.

## 3. 디자인 원칙 (Aesthetics)

- **Premium UI**: 단순히 기능적인 UI를 넘어, 애니메이션(Framer Motion 등), 그라데이션, 유리질 효과(Glassmorphism)를 적극 활용하여 'WOW' 포인트를 생성할 것.
- **Responsive**: 모든 컴포넌트는 모바일 퍼스트 및 반응형으로 설계.
- **Accessibility**: 시각적 흐름 뿐만 아니라 접근성 표준 준수.

## 4. 에이전트 협업 규칙 (Agent Collaboration)

- 에이전트는 작업을 시작하기 전 `implementation_plan.md`를 작성하여 승인을 받아야 함.
- 작업 완료 후 `walkthrough.md`를 통해 변경 사항과 테스트 결과를 공유함.
- 불확실한 요구사항은 추측하기보다 `notify_user`를 통해 질문함.
