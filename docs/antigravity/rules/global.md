# 전역 에이전트 규칙 (Global Agent Rules)

이 문서는 모든 Antigravity 에이전트가 작업을 수행할 때 반드시 준수해야 하는 공통 규칙을 정의합니다.

## 1. 핵심 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS (Vanilla CSS 기반, 프리미엄 디자인 지향)
- **State Management**: Zustand
- **Data Fetching**: @tanstack/react-query
- **Icons**: Lucide React

## 2. 코딩 컨벤션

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
