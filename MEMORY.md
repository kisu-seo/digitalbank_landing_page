# MEMORY.md — 에러/교훈 로그

작업 중 디버깅 과정에서 얻은 교훈을 한 줄씩 기록합니다.

- [2026-07-10] Digitalbank 챌린지: Edge/Chrome 헤드리스 `--window-size` 최소 폭이 500px이라 375px 스크린샷이 잘못 나옴 → puppeteer-core `setViewport`로 해결 (페이지 버그로 오인 주의)
- [2026-07-10] Digitalbank 챌린지: 모바일 히어로 배경 SVG를 `bg-bottom`으로 놓으면 블롭이 위쪽에 있어 거의 안 보임 → `bg-top` + `bg-[length:100%_auto]`로 수정
- [2026-07-10] Digitalbank 챌린지: `fixed inset-0` 오버레이가 header의 자식이면 header 배경까지 덮어 어둡게 만듦 → 오버레이를 헤더 높이 아래에서 시작시켜 해결 (최초 `top-15`로 적용했으나 실제 헤더 높이와 어긋나 이후 `top-16`으로 재수정됨, 아래 항목 참고)
- [2026-07-10] Digitalbank 챌린지: Tailwind v4는 spacing이 동적 스케일(0.25rem 단위)이라 72px(`gap-18`)·120px(`gap-30`)도 커스텀 키 없이 기본 지원됨
- [2026-07-10] Digitalbank 챌린지: 모바일 내비 토글 시 화면이 아래로 밀리는 버그 → 햄버거(24×11px)와 닫기(18×19px) 아이콘의 세로 크기가 달라 `items-center` 헤더 행 높이가 아이콘 전환마다 바뀌었던 것. 버튼에 고정 크기(`h-6 w-6 flex items-center justify-center`)를 줘서 해결 — 아이콘 토글 버튼은 항상 고정 박스 크기를 갖게 할 것
- [2026-07-10] Digitalbank 챌린지: 모바일 메뉴 오버레이(Gradient 2)가 헤더 안까지 올라와 보이는 버그 → 오버레이 `top` 값(top-15=60px)을 헤더 높이 확정 전에 임의로 하드코딩해서 실제 헤더 높이(64px)와 어긋났던 것. 헤더 높이가 바뀔 수 있는 값은 매직 넘버로 하드코딩하지 말고, 실측 후 정확히 맞추거나 header에 `relative` + 오버레이를 `absolute top-full`로 붙이는 방식을 우선 고려할 것
