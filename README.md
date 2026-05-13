# Career Landing — 임은정 취업·진로 컨설팅

면접까지 가는 가장 빠른 길. 4년제 졸업예정자와 1~3년차 이직 준비자를 위한 1:1 맞춤 취업·진로 컨설팅 1인 컨설턴트 홍보 랜딩페이지입니다. 빌드 도구 없이 브라우저에서 바로 열리는 정적 사이트로, 모바일 우선 다크 모드 디자인과 시맨틱 마크업으로 만들어졌습니다.

## 사용 기술

- **HTML5 / CSS3 / Vanilla JavaScript** — 외부 프레임워크·번들러 없음
- **Pretendard** 한글 웹폰트 (jsDelivr CDN)
- **CSS Custom Properties** 기반 다크 모드 디자인 토큰 시스템
- 모바일 우선 반응형 (320px+ 지원, 주요 브레이크포인트 600 / 768 / 880 / 900px)
- 시맨틱 HTML + ARIA 접근성 (스킵 링크, `aria-required`, `aria-labelledby`, `prefers-reduced-motion`)
- CSS `scroll-snap`으로 모바일 후기 캐러셀, JS 없는 캐러셀↔그리드 전환

## 폴더 구조

```
career-landing/
├── index.html      # 6개 섹션: Hero → About → Programs → Testimonials → Apply → Footer
├── style.css       # 디자인 토큰 + 섹션별 모듈
├── script.js       # 네비 토글, 푸터 연도, 전화번호 자동 하이픈, 폼 검증
└── README.md
```

## 로컬 실행법

빌드 도구가 필요 없습니다. 폴더를 받은 뒤 `index.html`을 더블클릭하면 브라우저에서 바로 열립니다.

간단한 로컬 서버로 띄우려면 다음 중 하나:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code Live Server 확장 사용도 가능
```

접속: <http://localhost:8000>

## 디자인 시스템 요약

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--bg` | `#0E1525` | 페이지 배경 |
| `--accent` | `#FF8C42` | 주 액센트 (CTA, 카운터, 배지) |
| `--text` | `#E7ECF3` | 본문 |
| `--text-muted` | `#A9B4C7` | 부속 정보 |
| 본문 폰트 | Pretendard | Apple SD Gothic Neo / Noto Sans KR fallback |

모든 본문 텍스트 컬러 대비는 WCAG AA 기준 **4.5:1 이상**을 충족합니다.

## 라이선스

© 2026 임은정 Career Consulting. All rights reserved.
