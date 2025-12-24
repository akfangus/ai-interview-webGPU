---
description: 커스텀 아키텍처 기반 새로운 기능(Feature) 생성
---

# 커스텀 아키텍처 기반 신규 기능 생성 워크플로우

이 워크플로우는 사용자가 새로운 페이지나 기능을 추가할 때, 프로젝트의 커스텀 레이어링 구조에 맞는 뼈대를 자동으로 생성합니다.

## 실행 단계

1. **기능 이름 정의**

   - 생성할 기능의 이름을 `kebab-case`로 결정합니다 (예: `user-profile`).

2. **디렉토리 구조 생성**
   // turbo

   - `mkdir -p features/[feature_name]/hooks features/[feature_name]/components`

3. **표준 파일 뼈대 생성**

   - `features/[feature_name]/main.tsx`: UI와 로직을 조립하는 엔트리 포인트 생성. (Named Export 사용)
   - `features/[feature_name]/index.tsx`: Barrel Export 정의.
   - `features/[feature_name]/hooks/index.tsx`: 훅 내보내기 정의.
   - `features/[feature_name]/components/index.tsx`: 컴포넌트 내보내기 정의.

4. **사용자 확인**
   - `notify_user`를 통해 생성된 구조를 알리고 상세 구현(UI/Logic)을 시작할 에이전트를 지정합니다.
