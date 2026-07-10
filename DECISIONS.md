# DECISIONS.md — 구조적 결정 기록

- **CSS 작성 방식**: Tailwind CSS 유틸리티 클래스를 HTML 요소에 직접 적용. 별도 커스텀 CSS 파일 없음(토큰 정의용 `src/style.css`만 유지).
- **개발 서버**: 로컬 미리보기는 `npm run dev`(Vite HMR) 사용 — 저장 즉시 브라우저 반영.
- **디자인 토큰**: `style-guide.md`의 값을 `src/style.css`의 `@theme` 블록에 등록. 임의 hex 코드/px 값 사용 금지.
- **의존성 버전**: 항상 `@latest`로 설치하고 실제 resolved 버전은 `STACK.md`에 기록. 패키지 종류 추가/교체는 사용자 승인 필요.
- **모바일 내비게이션**: JS 토글 방식(체크박스 트릭 대신) — `aria-expanded` 접근성 제어가 명확해서 채택.
- **폴더 구조**: 루트에 `index.html`(Vite 엔트리), `src/`에 style.css·main.js, `images/`는 기존 그대로 사용.
- **스페이싱**: 8~80px는 Tailwind 기본 스케일 사용, 72px(`--spacing-18`)·120px(`--spacing-30`)만 커스텀 키 추가.
- **헤더 높이**: 로고+토글 버튼(`h-6`)+`py-5` 조합으로 375~1023px 폭에서 항상 64px 고정. 헤더 하단에 붙는 오버레이 등 절대/고정 배치 요소는 이 64px(`top-16`)을 기준으로 맞출 것 — 매직 넘버를 임의로 다시 추측하지 말 것.
- **아이콘 토글 버튼**: 서로 다른 크기의 아이콘(햄버거/닫기)을 토글하는 버튼은 항상 고정 크기 박스(`flex h-6 w-6 items-center justify-center`)로 감싸 아이콘 전환 시 레이아웃이 흔들리지 않게 한다.
