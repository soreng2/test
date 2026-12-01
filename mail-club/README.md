# Other than Works Mail Club — v5 (배포본)

월 $15 글로벌 일러스트 우편 구독 사이트. **소개 · 지난 호 · 가입 · 후기** 4개 페이지와, 소형 님이 직접 사진을 올리는 **`/admin`** 으로 이루어져 있습니다.

- **라이브**: https://soreng2.github.io/test/mail-club/
- **관리자**: https://soreng2.github.io/test/mail-club/admin/
- 원본(워크스페이스): `documents/vintage-mail-club/` → `soreng2/test` 레포의 `mail-club/` 로 올립니다.
- 디자인: 흰 종이(#FFFFFF) · 검정 잉크(#111111) · 1px 헤어라인 · 포인트 컬러 1개(#E2542C) · Instrument Serif + Gowun Batang + Noto Serif KR + IBM Plex Mono.

## 파일

| 경로 | 내용 |
|---|---|
| `index.html` | 소개(About) — 히어로 편지, 구성 4종, 발송 일정, 지난 호 미리보기, FAQ |
| `archive.html` | 지난 호 게시판 — `data/archive.json` 을 읽어 1px 그리드로 표시, 클릭하면 큰 사진 + 구성 + 설명 |
| `subscribe.html` | 가입 안내 — $15/월, 멤버십 ID 카드, 생일 달 미니 프린트, 발송 일정, 결제 버튼 |
| `reviews.html` | 후기 게시판 — `data/reviews.json` 목록 + ‘후기 남기기’ 폼 |
| `admin/index.html` | 관리자 — 로그인 → 사진 업로드 · 후기 관리 · 결제 링크 설정 |
| `assets/style.css` | 4개 공개 페이지가 함께 쓰는 스타일시트 (한 곳만 고치면 전체 반영) |
| `assets/fonts/*.woff2` | 라틴 5종 + 한글 3종 (오프라인에서도 세리프로 보이도록) |
| `data/archive.json` | 지난 호 목록 (지금은 빈 배열 `[]`) |
| `data/reviews.json` | 후기 목록 (지금은 빈 배열 `[]`) |
| `data/config.json` | 결제 링크 · 후기 웹훅 주소 (지금은 비어 있음) |
| `index-standalone.html` | 폰트·CSS를 모두 심은 단독 파일 (파일만 보내도 그대로 보임) |
| `tools/` | 검증·캡처·단독파일 생성 스크립트 |
| `preview/` | 미리보기 캡처 |

## `/admin` 사용법

### 1) 열기
`https://soreng2.github.io/test/mail-club/admin/` → 아이디 `soreng2` + 비밀번호.
- 비밀번호는 **파일에 저장되어 있지 않습니다.** `admin/index.html` 에는 SHA-256 해시만 있습니다(입력값을 브라우저에서 해시로 바꿔 비교).
- 한 번 열면 그 브라우저에서는 다시 묻지 않습니다(`localStorage`). 공용 기기라면 상단 **잠그기**.
- 이 잠금은 ‘아무나 들어와서 만지는 것’을 막는 편의 장치입니다. 실제 보호는 **GitHub 토큰**입니다 — 토큰 없이는 아무것도 바꿀 수 없습니다.

### 2) GitHub 토큰 한 번만 연결
1. https://github.com/settings/personal-access-tokens/new
2. **Repository access** → `Only select repositories` → `test` 하나만.
   **Permissions** → **Repository permissions** → `Contents` 를 **Read and write**.
3. **Generate token** → `github_pat_…` 복사 → 관리자 화면 위 칸에 붙여넣고 **연결 저장**.

토큰은 그 브라우저의 `localStorage` 에만 들어가고 **레포 파일에는 절대 저장되지 않습니다**. 아이패드·PC에서 쓰려면 그 기기에서 한 번 더 붙여넣으면 됩니다.

### 3) 지난 호 사진 올리기
호(`2026-12`) · 제목(영/한) · 구성(한 줄에 하나) · 짧은 설명 → **사진 고르기**(여러 장 가능) → **사이트에 바로 올리기**.
- 폰 사진은 올리기 전에 브라우저에서 **가로 1600px JPEG(품질 0.86)** 로 줄여서 올립니다(원본 8MB → 보통 300~600KB).
- 첫 번째 사진이 대표 사진이 되고, 나머지는 상세 화면의 썸네일로 붙습니다.
- 사진은 `assets/archive/2026-12-01.jpg` 처럼, 목록은 `data/archive.json` 에 저장됩니다.
- 1분 안에 https://soreng2.github.io/test/mail-club/archive.html 에 나타납니다.
- **삭제**는 목록의 각 항목에서. (사진 파일은 남습니다 — 다시 쓰지 않으면 그냥 쌓입니다.)

### 4) 후기 관리
이름 · 계신 곳 · 별점 · 호 · 내용 → (사진 선택) → **사이트에 올리기**. 손님이 사이트 폼으로 보낸 후기도 여기서 확인·정리합니다.

### 5) 설정 — 결제 링크
Payhip/PayPal 구독 링크가 생기면 **설정** 탭에 붙여넣고 저장. 그러면 `subscribe.html` 의 결제 버튼이 자동으로 그 링크로 바뀝니다(그전에는 “메일로 가입” 안내가 나옵니다).

## 데이터 형식

`data/archive.json` (배열, 최신 호가 위)

```json
[{
  "id": "2026-12-mc4x1z",
  "month": "2026-12",
  "dispatch": "2026-12-26",
  "title_en": "December — Cozy Winter",
  "title_ko": "12월 — 포근한 겨울",
  "items_en": ["Art print A5", "Sticker sheet", "Folded mini zine", "Hand-addressed envelope"],
  "items_ko": ["아트 프린트 A5", "스티커 시트", "접힌 미니 진", "손으로 쓴 봉투"],
  "note_en": "One drawing of the winter window, printed small.",
  "note_ko": "겨울 창문을 그린 그림 한 장을 작게 인쇄했습니다.",
  "cover": "assets/archive/2026-12-01.jpg",
  "images": ["assets/archive/2026-12-01.jpg", "assets/archive/2026-12-02.jpg"],
  "created_at": "2026-12-26T09:00:00.000Z"
}]
```

`data/reviews.json`

```json
[{
  "id": "rv-mc4x1z",
  "name": "클레어",
  "location": "Berlin",
  "rating": 5,
  "month": "2026-12",
  "comment": "Arrived in three weeks.",
  "photo": "assets/reviews/rv-mc4x1z.jpg",
  "created_at": "2026-12-27T10:00:00.000Z"
}]
```

`data/config.json`

```json
{
  "payhip_url": "",
  "paypal_url": "",
  "review_webhook_url": "",
  "email": "mon.mut.friends@gmail.com",
  "instagram": "other.than.works",
  "price_monthly_usd": 15,
  "price_archive_usd": 20
}
```

## 후기 접수 — 지금과 나중

- **지금**: 손님이 폼을 채우고 **후기 보내기**를 누르면 메일 앱이 열리며 내용이 미리 적혀 있습니다(주소 `mon.mut.friends@gmail.com`). ‘내용 복사하기’로 복사해 DM으로 보내도 됩니다.
- **나중**: 구글 앱스 스크립트 웹훅 주소를 `review_webhook_url` 에 넣으면, 사이트에서 바로 접수됩니다(`text/plain` POST). 그 뒤 관리자에서 확인·게시.

## 문구·가격 고치기

- 공개 페이지 문구는 `<span class="t-en">English</span><span class="t-ko">한국어</span>` 쌍입니다. 두 span의 글자만 바꾸면 EN/KR 모두 반영됩니다.
- 가격은 지금 `$15 / $20` 이 페이지 안에 직접 적혀 있습니다. 바꿀 때는 4개 페이지에서 `$15`, `$20` 을 찾아 함께 고쳐 주세요(`subscribe.html` 이 중심).
- 색·여백·글자 크기는 `assets/style.css` 한 곳에서 바뀝니다.

## 디자인 규칙 (깨지지 않게)

- **EN | KR 토글은 JavaScript 0줄**: `<body>` 맨 위 라디오 2개 + 헤더의 `<label for="lang-en">`/`<label for="lang-ko">` + CSS `:checked`. 아이폰 인앱 뷰어가 스크립트를 막아도 작동합니다. 새 문구를 넣을 때도 `.t-en` / `.t-ko` 쌍으로 넣어 주세요.
- 헤더·푸터·페이지 머리는 4개 페이지가 같은 구조입니다. 한 곳을 고치면 나머지도 같이 고쳐야 합니다.
- 지난 호/후기 목록은 자바스크립트로 JSON을 읽어 그립니다(데이터가 있어야 보입니다). `<noscript>` 안내는 각 페이지에 있습니다.

## 검증

```bash
python3 tools/verify_local.py --shots      # 4페이지 × 1440/390, EN|KR, JS OFF, 콘솔·404·가로스크롤
python3 tools/verify_fixtures.py           # 샘플 데이터로 지난 호 그리드·상세·후기 목록 렌더 확인 (임시 폴더에서만)
python3 tools/verify_admin_mock.py         # /admin 업로드·삭제·설정을 가짜 GitHub API로 끝까지 확인
python3 tools/capture_live.py              # 라이브 URL 캡처 (preview/live-*.png)
python3 tools/build_standalone.py          # index-standalone.html 다시 만들기
```

## 배포

이 폴더의 `index.html`·`archive.html`·`subscribe.html`·`reviews.html`·`admin/`·`assets/`·`data/`·`README.md` 를 `soreng2/test` 레포의 `mail-club/` 에 그대로 올립니다. 레포 루트의 `.nojekyll` 은 지우지 마세요(이 레포는 Jekyll 빌드가 실패해서 끈 상태입니다). 실제 홈페이지 레포 `otherthanworks-pages` 는 건드리지 않습니다.

## 아직 남은 것

1. **결제 연동** — Payhip/PayPal 링크 미연결. 링크가 나오면 관리자 **설정** 탭에 붙여넣기만 하면 됩니다.
2. **로그인 잠금의 한계** — 정적 페이지라 소스를 보면 해시가 보입니다(비밀번호 자체는 없음). 사이트 내용은 공개 정보이고, 수정은 토큰이 있어야만 가능합니다.
3. **인스타 핸들** — `@other.than.works` 임시.
4. **후기 사진** — 공개 폼에는 사진 첨부가 없습니다(저장할 곳이 없어서). 사진 후기는 메일/DM으로 받아 관리자에서 올립니다.
