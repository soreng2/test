# Other than Works Mail Club — v6 (5 페이지 + `/admin`)

월 $15 글로벌 일러스트 우편 구독 사이트입니다. **소개 · 지난 호 · 가입 · 후기** 네 페이지, 호 하나를 보여 주는 **상세 페이지(`issue.html`)**, 그리고 소형 님이 직접 사진과 글을 올리는 **`/admin`** 으로 이루어져 있습니다.

- **라이브**: https://soreng2.github.io/test/mail-club/
- **관리자**: https://soreng2.github.io/test/mail-club/admin/
- 원본(워크스페이스): `documents/vintage-mail-club/` → `soreng2/test` 레포의 `mail-club/` 로 올립니다.
- 디자인: 흰 종이(#FFFFFF) · 검정 잉크(#111111) · 1px 헤어라인 · 포인트 컬러 1개(#E2542C) · Instrument Serif + Gowun Batang + Noto Serif KR + IBM Plex Mono.

## v6에서 달라진 것

1. **발송일로 이번 호 / 지난 호가 저절로 갈립니다.** 관리자에서 `발송일`(예: 2026-12-26)을 넣으면, 오늘(한국 시간 `Asia/Seoul`)보다 뒤면 **이번 호**, 지났으면 **지난 호**입니다. 필요하면 `표시 방법`에서 직접 고를 수도 있습니다.
   - `archive.html` — 이번 호는 맨 위 **"이번 달 우편"** 큰 카드로 따로, 지난 호만 아래 그리드에 쌓입니다. (12월 26일 발송 예정인 호가 옛 편지처럼 섞이지 않습니다.)
   - `index.html` · `subscribe.html` — 이번 호가 있으면 대표 사진·제목·발송 예정일이 든 카드가 자동으로 나타납니다.
2. **블로그형 블록 편집기.** 짧은 설명 한 칸 대신 `＋ 소제목` · `＋ 글` · `＋ 사진` 블록을 원하는 순서로 넣고 `↑ ↓ ×` 로 옮기고 지웁니다. 사진은 아이폰 사진첩에서 고르면 1600px JPEG(품질 0.86)로 줄여 깃허브에 올라갑니다.
3. **`issue.html?id=…`** — 한 호를 매거진처럼 보여 주는 공유용 상세 페이지(제목 · 발송일 · `이번 호`/`지난 호` 표시 · 구성 · 블록 순서 그대로). 지난 호 게시판·이번 호 카드가 모두 여기로 연결됩니다.
4. **올린 호를 다시 고칠 수 있습니다.** 목록에서 `편집` → 칸이 그대로 불러와지고, 고치고 `수정 저장` 하면 같은 호가 바뀝니다(새로 생기지 않음).

## 파일

| 경로 | 내용 |
|---|---|
| `index.html` | 소개(About) — 히어로 편지, **이번 호 카드**, 구성 5종(아트 프린트 · 스티커 · 드로잉 미션 접힌 노트 · 빈 A5 드로잉 종이 · 봉투), 발송 일정, 지난 호 미리보기, FAQ |
| `archive.html` | 지난 호 게시판 — **이번 달 우편**(발송 전) + **지난 호** 그리드, 각 호는 `issue.html?id=…` 로 연결 |
| `issue.html` | 한 호의 상세 페이지 — 제목 · 발송일 · 이번 호/지난 호 표시 · 사진 · 소제목/글/사진 블록 · 구성 · 구독 CTA |
| `subscribe.html` | 가입 안내 — $15/월, **이달의 드로잉 미션 안내**, 멤버십 ID 카드, 생일 달 미니 프린트, **이번 호 구성 카드**, 결제 버튼 |
| `reviews.html` | 후기 게시판 — `data/reviews.json` 목록 + ‘후기 남기기’ 폼 |
| `admin/index.html` | 관리자 — 로그인 → 호 작성·편집(발송일 · 블록) · 후기 관리 · 결제 링크 설정 |
| `assets/style.css` | 모든 공개 페이지가 함께 쓰는 스타일시트 (한 곳만 고치면 전체 반영) |
| `assets/issues.js` | **이번 호 / 지난 호 규칙 한 곳** — 한국 시간 오늘, 발송일, 표시 override, 블록·사진 정리, 정렬 |
| `assets/fonts/*.woff2` | 라틴 5종 + 한글 3종 (오프라인에서도 세리프로 보이도록) |
| `data/archive.json` | 호 목록 (최신이 위) |
| `data/reviews.json` | 후기 목록 |
| `data/config.json` | 결제 링크 · 후기 웹훅 주소 |
| `index-standalone.html` | 소개 페이지의 폰트·CSS·스크립트를 모두 심은 단독 파일 |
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

### 3) 호 쓰기 — `호 쓰기 · 관리` 탭

**① 발송일과 제목**
- **발송일** — 이 날짜 하나로 `이번 호 / 지난 호` 가 정해집니다. 아래에 `지금은 이번 호 · 2026년 12월 26일 발송 예정` 처럼 바로 보여 줍니다. 비워 두면 저장되지 않습니다.
- **표시 방법** — `자동(날짜 기준)` 그대로 두면 됩니다. 특별한 경우에만 `이번 호로 표시` / `지난 호로 표시` 로 직접 고정합니다.
- **제목 (한국어)** 를 먼저 쓰고, **제목 (영어)** 은 비워도 됩니다(비우면 영어 화면에도 한국어가 그대로 나옵니다). 소개·구성도 같습니다.
- **영어 ↔ 한국어 바꾸기** — 두 칸을 서로 바꿉니다. 영어 칸에 한글을 썼을 때 한 번에 바로잡는 버튼입니다.
- **한 줄 소개** 는 지난 호 카드에 한 줄로 나오는 문장입니다.

**② 편지 내용 — 블로그처럼**
- `＋ 소제목` · `＋ 글` · `＋ 사진` 을 눌러 **원하는 순서대로** 넣습니다.
- 각 블록의 `↑`(위로) `↓`(아래로) `×`(지우기).
- 사진은 **첫 번째 사진이 대표 사진**(목록 카드·히어로)이 됩니다. 사진마다 설명을 달 수 있습니다(한국어/영어).
- 글은 줄을 바꾸면 상세 페이지에서도 그대로 줄이 바뀝니다.

**③ 저장**
- `사이트에 저장` — 사진을 줄여 올리고, `data/archive.json` 에 호를 씁니다. 1분 안에 사이트에 보입니다.
- 같은 달에 호가 이미 있으면 **한 번 물어봅니다**(한 달에 한 호가 보통이므로). 기존 호를 고치려면 목록에서 `편집`.
- 저장하면 `사이트에서 보기 ⇒` 로 그 호의 상세 페이지를 바로 열 수 있습니다.

**④ 목록에서**
- `이번 호` / `지난 호` 표시 · 발송일 · 사진 수가 보입니다.
- `보기` = 상세 페이지, `편집` = 위 편집기로 불러오기, `삭제` = 목록에서 지우기(사진 파일은 남습니다).

### 4) 후기 관리
이름 · 계신 곳 · 별점 · 호 · 내용 → (사진 선택) → **사이트에 올리기**. 손님이 사이트 폼으로 보낸 후기도 여기서 확인·정리합니다.

### 5) 설정 — 결제 링크
**정기결제는 PayPal이 기본**입니다(Payhip 정기결제는 Stripe가 필요한데 한국 판매자에게 열려 있지 않음). PayPal 구독 링크가 생기면 **설정** 탭에 붙여넣고 저장하세요. 그러면 `subscribe.html` 의 첫 버튼이 그 링크(PayPal)로 바뀌고, Payhip 링크가 있으면 옆에 ‘카드로 결제’ 버튼으로 붙습니다(둘 다 없으면 “메일로 가입” 안내가 나옵니다).

## 데이터 형식

`data/archive.json` (배열, 최신 호가 위)

```json
[{
  "id": "2026-12-mc4x1z",
  "month": "2026-12",
  "publish_date": "2026-12-26",
  "dispatch": "2026-12-26",
  "status_override": "auto",
  "title_ko": "12월 — 포근한 겨울",
  "title_en": "December — Cozy Winter",
  "items_ko": ["아트 프린트 A5", "스티커 시트", "접힌 미니 진", "손으로 쓴 봉투"],
  "items_en": ["Art print A5", "Sticker sheet", "Folded mini zine", "Hand-addressed envelope"],
  "note_ko": "겨울 창문을 그린 그림 한 장을 작게 인쇄했습니다.",
  "note_en": "One drawing of the winter window, printed small.",
  "cover": "assets/archive/2026-12-mc4x1z-abc1-1.jpg",
  "images": ["assets/archive/2026-12-mc4x1z-abc1-1.jpg", "assets/archive/2026-12-mc4x1z-abc1-2.jpg"],
  "blocks": [
    { "type": "heading", "text_ko": "창가에서 그린 것", "text_en": "Drawn at the window" },
    { "type": "text", "text_ko": "12월의 창문은 늘 김이 서려 있습니다.", "text_en": "The December window is always fogged." },
    { "type": "image", "src": "assets/archive/2026-12-mc4x1z-abc1-1.jpg", "caption_ko": "겨울 창문, 20 × 20 cm", "caption_en": "Winter window, 20 × 20 cm" }
  ],
  "created_at": "2026-12-01T09:00:00.000Z",
  "updated_at": "2026-12-01T09:00:00.000Z"
}]
```

- `publish_date` 가 없으면 `dispatch` 를, 그것도 없으면 `month` 의 26일을 발송일로 봅니다. (예전에 올린 호가 그대로 동작하도록.)
- `status_override`: `auto`(기본) / `current`(이번 호로 고정) / `past`(지난 호로 고정).
- `blocks` 가 없는 예전 호는 `note` + `cover` + `images` 로 상세 페이지를 그립니다. 관리자에서 `편집` → 저장하면 블록으로 바뀝니다(사진은 그대로, 설명만 블록으로).
- `dispatch` 는 옛 페이지와의 호환을 위해 같이 씁니다.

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

## 이번 호 / 지난 호 규칙 (한 곳에서만)

`assets/issues.js` 의 `statusOf()` 하나가 정합니다. 관리자·지난 호 페이지·소개·가입·상세 페이지가 모두 이 파일을 씁니다.

- 오늘은 **한국 시간**(`Asia/Seoul`) 기준입니다. 손님의 기기 시간대와 상관없이 같은 결과가 나옵니다.
- `발송일 >= 오늘` → **이번 호** · `발송일 < 오늘` → **지난 호** (발송일이 오늘인 날은 이번 호).
- `status_override` 가 있으면 그쪽이 우선입니다.

## 후기 접수 — 지금과 나중

- **지금**: 손님이 폼을 채우고 **후기 보내기**를 누르면 메일 앱이 열리며 내용이 미리 적혀 있습니다(주소 `mon.mut.friends@gmail.com`). ‘내용 복사하기’로 복사해 DM으로 보내도 됩니다.
- **나중**: 구글 앱스 스크립트 웹훅 주소를 `review_webhook_url` 에 넣으면, 사이트에서 바로 접수됩니다(`text/plain` POST). 그 뒤 관리자에서 확인·게시.

## 문구·가격 고치기

- 공개 페이지 문구는 `<span class="t-en">English</span><span class="t-ko">한국어</span>` 쌍입니다. 두 span의 글자만 바꾸면 EN/KR 모두 반영됩니다.
- 가격은 지금 `$15 / $20` 이 페이지 안에 직접 적혀 있습니다. 바꿀 때는 페이지들에서 `$15`, `$20` 을 찾아 함께 고쳐 주세요(`subscribe.html` 이 중심).
- 색·여백·글자 크기는 `assets/style.css` 한 곳에서 바뀝니다.

## 디자인 규칙 (깨지지 않게)

- **EN | KR 토글은 JavaScript 0줄**: `<body>` 맨 위 라디오 2개 + 헤더의 `<label for="lang-en">`/`<label for="lang-ko">` + CSS `:checked`. 아이폰 인앱 뷰어가 스크립트를 막아도 작동합니다. 새 문구를 넣을 때도 `.t-en` / `.t-ko` 쌍으로 넣어 주세요.
- 헤더·푸터·페이지 머리는 5개 페이지가 같은 구조입니다. 한 곳을 고치면 나머지도 같이 고쳐야 합니다.
- 목록·상세는 자바스크립트로 JSON을 읽어 그립니다(데이터가 있어야 보입니다). `<noscript>` 안내는 각 페이지에 있습니다.
- `.blk` 안에서는 `.t-en`/`.t-ko` 가 `block` 이어야 해서 `assets/style.css` v6 구역에 따로 규칙이 있습니다. 새 블록 종류를 넣으면 같은 규칙을 따라 주세요.
- `[hidden]` 은 `display:none !important` 로 잡아 두었습니다(flex 카드가 hidden 을 무시하지 않도록).

## 검증

```bash
python3 tools/verify_local.py --shots      # 4페이지 × 1440/390, EN|KR, JS OFF, 콘솔·404·가로스크롤
python3 tools/verify_fixtures.py           # 샘플 데이터로 발송일 규칙·이번 호 카드·지난 호 그리드·issue.html 블록 순서 확인
python3 tools/verify_admin_mock.py         # /admin 블록 편집·저장·편집(수정)·override·삭제를 가짜 GitHub API로 끝까지 확인
python3 tools/capture_live.py              # 라이브 URL 캡처 (preview/live-*.png)
python3 tools/build_standalone.py          # index-standalone.html 다시 만들기
```

## 배포

이 폴더의 `index.html`·`archive.html`·`issue.html`·`subscribe.html`·`reviews.html`·`admin/`·`assets/`·`data/`·`README.md` 를 `soreng2/test` 레포의 `mail-club/` 에 그대로 올립니다. 레포 루트의 `.nojekyll` 은 지우지 마세요(이 레포는 Jekyll 빌드가 실패해서 끈 상태입니다). 실제 홈페이지 레포 `otherthanworks-pages` 는 건드리지 않습니다.

> ⚠️ `data/archive.json` 은 **사이트에서 이미 쓰고 있는 실제 데이터**입니다. 코드를 새로 올릴 때 이 파일과 `assets/archive/` 사진은 덮어쓰지 말고 그대로 두세요.

## 아직 남은 것

1. **결제 연동** — PayPal 구독 링크 미연결(기본 결제). 링크가 나오면 관리자 **설정** 탭에 붙여넣기만 하면 됩니다.
2. **로그인 잠금의 한계** — 정적 페이지라 소스를 보면 해시가 보입니다(비밀번호 자체는 없음). 사이트 내용은 공개 정보이고, 수정은 토큰이 있어야만 가능합니다.
3. **인스타 핸들** — `@other.than.works` 임시.
4. **후기 사진** — 공개 폼에는 사진 첨부가 없습니다(저장할 곳이 없어서). 사진 후기는 메일/DM으로 받아 관리자에서 올립니다.
5. **영어 번역** — 블록의 영어 칸을 비우면 한국어가 그대로 나옵니다. 영어 손님이 늘면 번역을 채워 넣는 것이 다음 일입니다.
