# HANDOFF.md — 도구 간 인계 메모

작업을 이어받는 에이전트는 이 파일을 먼저 읽고, 이어서 `PROGRESS.md` → `DECISIONS.md` → `MEMORY.md` 순으로 확인하세요.

## 지금까지 한 일
- Frontend Mentor "Digitalbank landing page" 챌린지를 Vite + Tailwind CSS 4 + Vanilla JS로 전체 구현 완료 (`index.html`, `src/style.css`, `src/main.js`)
- 디자인 토큰(컬러/타이포그래피/스페이싱)을 `style-guide.md` ↔ `src/style.css`의 `@theme`로 전부 동기화, 375/768/1440px 반응형 및 hover/focus 상태를 스크린샷으로 검증 완료
- 모바일 내비 토글 버그 2건(헤더 높이 밀림, Gradient 2 오버레이 위치 어긋남)을 원인 분석 후 수정 완료 — 상세 원인은 `MEMORY.md` 참고
- 히어로 이미지와 배경의 DOM 분리 및 마진 병합 우회(top 오프셋 활용)를 통한 독립 포지셔닝 튜닝 완료
- 기사 카드 패딩(py-6 px-8), 모서리 반경(rounded-[5px]), 그림자 삭제 및 최신 기사 섹션 배경색 흰색 변경 완료

## 다음에 할 일
- (선택) 히어로 데스크톱 배경 블롭 위치 미세 조정 — 시안 대비 ±수 px 수준 차이, `PROGRESS.md` "남은 개선 후보" 참고
- (선택) `README-template.md` → `README.md`로 챌린지 제출용 문서 작성
- 그 외 사용자의 추가 요청이 있기 전까지 신규 작업 없음 (현재 상태로 제출 가능한 완성도)

## 주의할 점
- 의존성 추가/버전 변경은 `STACK.md` 원칙(항상 `@latest`, 패키지 종류 추가는 사용자 승인 필요) 그대로 따를 것
- 헤더 높이는 375~1023px 폭에서 항상 **64px**로 고정됨(`DECISIONS.md` 참고) — 헤더 하단에 붙는 절대/고정 배치 요소는 이 값을 기준으로 맞추고 매직 넘버를 임의로 재추측하지 말 것
- 로컬 확인은 `npm run dev` (포트 5173이 사용 중이면 5174로 자동 전환됨, 실행 로그에서 실제 포트 확인) / 최종 검증은 `npm run build`
