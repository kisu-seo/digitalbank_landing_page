# PROGRESS.md — 진행 상황

- [x] 하네스 파일 생성 (STACK / PROGRESS / MEMORY / DECISIONS / GLOSSARY)
- [x] Vite + Tailwind 최신 버전 셋업 (`npm install`, vite.config.js, src/style.css 토큰 등록)
- [x] 마크업 (index.html 시멘틱 구조 재작성)
- [x] 모바일 스타일 (375px 기준)
- [x] 데스크톱 스타일 (md: / lg: 반응형 확장)
- [x] JS 모바일 내비 토글 (src/main.js)
- [x] hover / focus 상태 (active-states.jpg 대조)
- [x] QA 검증 (npm run build ✓, 375/768/1440 반응형 ✓, 가로 오버플로우 0 ✓, hover/focus ✓)

## 버그 수정 및 레이아웃 개선 이력
- [x] 모바일 내비 토글 시 화면이 아래로 밀리는 버그 (헤더 높이 변동) 수정
- [x] 모바일 메뉴 오버레이(Gradient 2)가 헤더 영역까지 올라오는 버그 수정
- [x] 히어로 배경 래퍼와 목업 이미지의 DOM 구조 분리 및 개별 포지셔닝 적용
- [x] 히어로 콘텐츠 텍스트 영역 피그마 규격(327x236px, gap-6, pt-0) 적용
- [x] 최신 기사(Latest Articles) 카드 패딩(py-6 px-8), 라운딩(rounded-[5px]), 그림자 제거 적용
- [x] 최신 기사 섹션 배경색을 bg-white로 변경

## 남은 개선 후보 (선택)
- [ ] 히어로 데스크톱 배경 블롭 위치 미세 조정 (시안 대비 ±수 px 수준)
- [ ] README-template.md → README.md 작성 (챌린지 제출용)
