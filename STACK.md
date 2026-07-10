# STACK.md — 기술 스택/의존성 고정

## 원칙
- 모든 패키지는 설치 시점의 최신(`@latest`) 버전으로 설치한다.
- 설치 직후 실제 resolved(잠긴) 버전을 아래 표에 기록한다.
- 패키지 **종류**를 추가/교체할 때는 반드시 사용자 승인을 먼저 받는다.

## 스택 구성

| 구분 | 기술 | 버전 | 용도 |
| --- | --- | --- | --- |
| 마크업 | HTML5 | - | 시멘틱 마크업 |
| 스타일 | Tailwind CSS | 4.3.2 | utility-first CSS |
| 스타일 연동 | @tailwindcss/vite | 4.3.2 | Vite용 Tailwind 공식 플러그인 |
| 개발 서버/빌드 | Vite | 8.1.4 | localhost 실시간 미리보기(HMR) + 정적 빌드 |
| 스크립트 | Vanilla JS | - | 모바일 내비게이션 토글 |
| 폰트 | Public Sans (구글 폰트 CDN) | 300/400/700 | 전체 타이포그래피 |

## npm 스크립트
- `npm run dev`: Vite 개발 서버 (localhost 실시간 미리보기)
- `npm run build`: 정적 산출물(`dist/`) 빌드
