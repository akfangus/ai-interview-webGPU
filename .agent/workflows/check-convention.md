---
description: 프로젝트 컨벤션 및 아키텍처 규칙 검증
---

# 프로젝트 컨벤션 및 아키텍처 규칙 검증 워크플로우

이 워크플로우는 프로젝트의 커스텀 아키텍처와 `Named Export` 규칙이 준수되고 있는지 자동으로 점검합니다.

## 실행 단계

1. **Named Export 규칙 위반 탐색 (export default 사용 금지)**

   - 프로젝트 내의 `.ts`, `.tsx` 파일에서 `export default` 키워드가 사용되었는지 스캔합니다.
     // turbo
   - `grep -r "export default" src/ features/ components/ app/ modules/ shared/ --exclude-dir=node_modules`

2. **금지된 레이어 구조 탐색**

   - 사용이 금지된 `pages/`, `widgets/`, `entities/` 디렉토리가 존재하는지 확인합니다.
     // turbo
   - `ls -d pages widgets entities 2>/dev/null`

3. **기능(Feature) 구조 무결성 탐색**

   - `features/` 하위의 각 폴더가 `hooks/`, `components/`, `main.tsx`, `index.tsx`를 포함하는지 샘플링 확인합니다.

4. **결과 보고**
   - 위반 사항이 발견되면 `Verifier` 에이전트에게 전달하여 수정 계획을 수성하도록 요청합니다.
