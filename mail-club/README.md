# Other than Works Mail Club — v11 (6 페이지 + `/admin`)

월 $13 정기(또는 단회 $15) 글로벌 일러스트 우편 구독 사이트입니다. **소개 · 지난 호 · 작업실 · 가입 · 후기** 다섯 페이지, 호 하나를 보여 주는 **상세 페이지(`issue.html`)**, 그리고 소형 님이 직접 사진과 글을 올리는 **`/admin`** 으로 이루어져 있습니다.

- **라이브**: https://soreng2.github.io/test/mail-club/
- **관리자**: https://soreng2.github.io/test/mail-club/admin/
- 원본(워크스페이스): `documents/vintage-mail-club/` → `soreng2/test` 레포의 `mail-club/` 로 올립니다.
- 디자인: 흰 종이(#FFFFFF) · 검정 잉크(#111111) · 1px 헤어라인 · 포인트 컬러 1개(#E2542C) · Instrument Serif + Gowun Batang + Noto Serif KR + IBM Plex Mono.

## v11에서 달라진 것 (2026-12-02, 가입 창 단일화)

소형 님이 "아예 나눈거여? 나누면 나중에 가입하기가 어려워지잖아"라고 한 뒤, "가입창 하나만 두고 안에서 테스트멤버 선택하게. 정회원 누르면 결제되게 만들자"로 방향이 정해졌습니다. v10에서 두 트랙을 화면에 세로로 나눠 놓은 `subscribe.html`을 **가입 창 하나**로 합쳤습니다.

1. **가입 창은 페이지에 하나뿐.** `#member` 별도 섹션과 두 번째 이메일 폼(정회원 오픈 알림 자리)을 없앴습니다. 페이지 순서: 첫 화면 → 가입 창(봉투 사진 + 신청) → 안내 표(언제 / 주소 / 비용) → FAQ.
2. **가입 창 맨 위에 회원 유형 선택 두 칸** (`#mt-beta` / `#mt-regular` 라디오). 창 안의 내용은 CSS(`:checked`)만으로 바뀌어 JavaScript가 없어도 동작합니다.
   - **테스트 멤버**(베타 기간 기본): 선착순 50명 무료 신년 레터 — 7문항 신청서(구글폼 `formResponse`, 숨은 iframe, 보내면 완료 카드).
   - **정회원**: **월 $13 정기 구독 / 단회 $15** — 값과 구성 3줄. `patreon_url`(정기)·`gumroad_url`(정기)·`gumroad_single_url`(단회)·`paypal_url`(정기)·`paypal_single_url`(단회)·`payhip_url`(카드)이 모두 비어 있는 동안에는 "곧 열어요" 안내와 오픈 알림 한 줄(Waitlist 구글폼)만, 하나라도 채워지면 같은 자리에 결제 버튼이 나갑니다. 정기 링크만 있고 단회 링크가 없으면 단회 자리에 "아직 준비 중" 한 줄(`#paySingleSoon`)이 남습니다.
3. **안내 표가 고른 유형을 따라갑니다.** 테스트 멤버는 신년 발송 기준, 정회원은 25일 마감·26일 발송에 월 $13·단회 $15.
4. **`data/config.json`** — `paypal_single_url`을 추가하고 `price_monthly_usd`를 13, `price_single_usd`를 15로 맞췄습니다(`price_archive_usd` 20은 그대로).
5. **뺀 것** — `#member` plan 블록, 정회원 perks 섹션(내용은 정회원 탭의 3줄로 옮겼습니다), 이달의 드로잉 제안·정회원 발송 안내 섹션(소개 페이지에 같은 내용이 있습니다), '지난 호를 살 수 있나요' FAQ, kit 플랫레이 사진(가입 창의 봉투 사진과 겹칩니다).
   - **아직 남은 것**: `index.html` 히어로·FAQ와 `archive.html`은 **월 $15 · 지난 호 $20**으로 적혀 있습니다. 값이 $13 / $15로 정해졌으니 다음 정리 때 사이트 전체를 통일해야 합니다.

> **결제 링크는 2026-12-02 밤에 다시 내렸습니다(오픈 알림 상태로 복귀).** 같은 날 저녁 Gumroad로 붙였던 정기($13)·단회($15) 링크를 `gumroad_url`·`gumroad_single_url` 두 칸에서 `""`으로 비웠습니다 — Gumroad 약관(`Things not allowed on Gumroad`)이 **실물 상품(Physical products)** 을 판매 제한 항목으로 명시하는데, 이 클럽은 실제 종이 편지를 우편으로 보내는 상품이라 그대로 두면 계정 정지 위험이 있기 때문입니다. 이제 정회원 탭은 **'정회원 · 준비 중'** 이고 결제 버튼 자리에 **오픈 알림(Waitlist)** 한 줄이 나갑니다 — 위 v11 2번 규칙 그대로, 링크가 비면 저절로 그렇게 됩니다. Gumroad 상품 페이지 자체는 손대지 않았습니다(사이트에서 링크만 뺐습니다). PayPal은 은행 연결에서 막혀 `""` 그대로이고, 실물 우편을 지원하는 결제 수단(패트리온·크티 등 검토 중)이 정해지면 관리자 **설정** 탭에 붙여넣는 순간 결제 버튼이 다시 나갑니다(`subscribe.html` → `#payRow`, `#regLabel`, `#faqRegEn`/`#faqRegKo`). → **같은 날 밤 Patreon으로 연결했습니다** — 아래 `Patreon 결제 연결 (2026-12-02 밤)` 항을 보세요.

## Patreon 결제 연결 (2026-12-02 밤)

Gumroad가 실물 배송 상품을 막아 링크를 내린 뒤, 정회원 결제를 **Patreon** 으로 붙였습니다.

1. **`data/config.json` 에 `patreon_url` 추가** — `https://www.patreon.com/OtherthanWorksMailClub/membership` (Patreon 등급 `Other than Works Mail Club — Monthly`, 월 $13, 결제 단계에서 배송 주소 받기 켜짐). `gumroad_url`·`gumroad_single_url` 은 `" "` 아닌 `""` 그대로 두었습니다.
2. **정회원 칸 첫 버튼이 '월 $13 정기구독 · Patreon'** — `#payRow` 맨 위에 나갑니다(다른 링크를 나중에 채우면 그 아래로 붙습니다). 단회($15) 링크가 없으므로 같은 자리에 `#paySingleSoon` 한 줄("한 통만 받는 단회 결제($15)는 아직 준비 중이에요…")이 나가고, 오픈 알림 대장(`#paySoon`)은 숨겨집니다.
3. **상단 CTA 판단에도 patreon_url 포함** — `assets/issues.js` 의 `applyWaitlistCta()` 가 patreon_url 을 '결제 있음'으로 보지 않으면, 시범 발송이 끝나는 순간 상단 버튼이 '오픈 알림 받기'로 되돌아가 버리므로 함께 고쳤습니다.
4. **관리자 설정에 Patreon 칸 추가** — `/admin` → 설정 → **Patreon 멤버십 링크**. 앞으로 주소가 바뀌면 여기서 붙여넣고 저장하면 됩니다.
5. **Gumroad 상품 2종은 그대로 공개 상태입니다** — `otherthanworks.gumroad.com/l/mail-club-monthly`·`/l/mail-club-single`. 사이트에서 링크를 빼 두었을 뿐이고, 정지 위험을 없애려면 Gumroad에서 **비공개/초안으로 돌려 두는 것이 안전합니다**(소형 님 결정 필요).
6. **Patreon은 국가에 따라 결제 단계에서 VAT를 더합니다** — 사이트의 "배송비 포함"은 그대로고, 나라별 세금은 FAQ의 관세 안내와 같은 성격입니다.
7. **영수증·해지는 Patreon 계정에서** — 영수증의 멤버십 관리 링크나 메일 한 통으로 해지되고, 26일 발송 전이면 그달 금액을 환불합니다(Patreon에서 직접 환불).

### 가입 창 손질 (2026-12-02 밤, 외부 검수 반영)

1. **배송 지역 기본값을 비웠습니다.** `국내 (Korea)` 가 미리 찍혀 있으면 해외 손님이 그대로 보내기 쉬워, 아무것도 고르지 않은 상태로 열립니다. 고르지 않고 보내면 “배송 지역을 골라 주세요” 안내가 뜨고, 고르면 사라집니다(구글폼의 배송 지역 문항이 필수라 빈 채로 보내면 조용히 실패할 수 있어 보내기 전에 막습니다).
2. **이메일을 필수로** — 라벨 `Email` + `required` + 스크립트 검증(형식). 발송일·봉투 안내가 메일로 가므로 빠지면 안 되는 칸이 되었습니다.
3. **회원 유형을 바꾸면 머리글도 바뀝니다** — 테스트 멤버를 고른 동안은 “신년 레터 한 통, 무료로.”, 정회원을 고르면 “매달, 그림 편지 한 통.”으로 제목·소개·봉투 설명·`<title>`·설명 메타가 함께 바뀌고, 다시 테스트 멤버로 돌아오면 원래 문구로 되돌아갑니다(`snapshotHead()` / `restoreBetaHead()` / `regularHead()`).

## v10에서 달라진 것 (2026-12-02)

1. **작업실 탭을 따로 뺐습니다.** 소개 페이지에 있던 작업실·가게 사진 여덟 장을 걷어내고 `studio.html` 한 페이지로 옮겼습니다. 소개 페이지에는 한 줄 안내(`#studio-link`)와 링크만 남겼습니다.
2. **작업실 페이지는 편집 사진 두 장입니다.** 소형 님이 고른 최종 이미지 두 장을 1000px 칸 안에서 세로로, 넉넉한 여백을 두고 걸었습니다(1px 테두리). 사진마다 카드를 만들지 않아 페이지가 조용합니다.
   - `downloads/otw_equip_v2_real.png` → `assets/studio-equipment.jpg` (1400px · JPEG q88) — 캡션 `Binding, printing, cutting & heat press in our studio / 작업실에서 직접 인쇄·재단·제본·굿즈 마감을 해요.`
   - `downloads/otw_shop_v2_real.png` → `assets/studio-shop.jpg` (1400px · JPEG q88) — 캡션 `Bookshelves, desk & studio shop space / 작업실 한쪽의 작은 책방과 굿즈 공간이에요.`
3. **상단 메뉴·푸터에 `Studio / 작업실`** 이 여섯 페이지 모두에 들어갔습니다(소개 · 지난 호 · 작업실 · 가입 · 후기 · 상세). 순서는 소개 → 지난 호 → 작업실 → 가입 → 후기.
4. **오픈 알림이 진짜 명단이 됐습니다.** `subscribe.html` 의 `mailto:` 버튼을 **이메일 한 줄 + `Notify me / 오픈 알림 받기`** 로 바꿨습니다. 보내면 화면을 떠나지 않고 감사 문구로 바뀝니다. 주소는 **구글 설문지 `Other than Works Mail Club — Waitlist`**(mon.mut.friends@gmail.com 계정)로 바로 들어갑니다.
   - 응답 보기(편집): https://docs.google.com/forms/d/1TLaC2zBR74IpQ5LKZQK-Q3a5elsRPI75lq4hzOZ64-Y/edit
   - 손님용 주소: https://docs.google.com/forms/d/e/1FAIpQLSf0TLhsPQaejjRJpANw-qyjJeDBWy1jYuim9KaY2h8n26FAXg/viewform
   - 문항은 `Email Address (이메일 주소)` 하나, 필수. 전송 주소는 `…/formResponse`, 칸 이름은 `entry.673760116`.
   - JavaScript 가 없으면 같은 폼이 설문지 응답 페이지로 그대로 넘어갑니다(그래도 명단에 들어갑니다).
5. **가입 페이지 첫 카드의 한국어를 `첫 결제` → `첫 봉투에 함께`** 로 고쳤습니다.
6. **25일 기준을 한 곳에서.** 이번 호 미리보기(`#joinFeatEmpty`)와 첫 편지 안내(`#firstIssue`)가 같은 `nextDispatch()`(한국 시간 오늘 · 25일 마감 → 26일 발송)를 씁니다. 사진이 아직 없을 때 보이는 자리도 "12월 편지 · 12월 26일에 보내요"처럼 같은 기준으로 적힙니다.
7. **검사 추가.** `tools/verify_local.py` 가 (a) 작업실 페이지 사진이 **정해 준 두 장**이고 1000px를 넘지 않으며 실제로 불러와지는지, (b) 오픈 알림 입력·버튼이 화면 안에 있고(JS OFF 포함) 잘못된 주소는 막고 맞는 주소는 감사 문구로 바뀌는지, (c) 모든 페이지의 모든 사진이 `naturalWidth > 0` 인지 확인합니다. 전송은 가로채서 실제 명단에 테스트 응답을 남기지 않습니다.

## v9에서 달라진 것 (2026-12-02)

소형 님이 고른 **작업실·가게 사진 여덟 장**을 소개 페이지에 넣었습니다(`index.html` 의 `#studio`, `#inside` 다음 · 발송 일정 앞).

1. **`From the studio / 작업실`** — 장비 세 장(`assets/studio-1~3.jpg`, 인쇄·재단 / 제본·압착 / 커팅·굿즈 마감). 3칸 · 16:9.
2. **`The shop / 가게`** — 가게 사진 다섯 장(`assets/shop-1~5.jpg`). 12칸 격자에 **7칸 전경 + 5칸 테이블**, 그 아래 **4+4+4**. 760px 이하에서는 전경이 한 줄 전체, 나머지가 2+2로 내려갑니다.
3. **색은 CSS 로만 아주 살짝 눌렀습니다** — `filter:saturate(.84) contrast(1.03) brightness(1.01)`. 흰 종이 화면에서 노란 기가 튀지 않게 하는 정도이고, 마우스를 올리면 원래 색에 가깝게 돌아옵니다(`.st-fig:hover`). 사진 파일 자체는 손대지 않았습니다(최대 폭 1200px · JPEG q86 로만 줄임).
4. **문구는 한/영 쌍**(`.t-en` / `.t-ko`)이고 사진 설명은 `data-alt-ko` 로 언어를 따라갑니다(`assets/issues.js` 의 `applyLangAlt()`).

`tools/capture_live_studio.py` 가 라이브에서 여덟 장이 실제로 불러와지는지 확인하고 `preview/live-studio-section-1440-kr.png` · `-390-kr.png` 를 남깁니다.

## v8에서 달라진 것 (2026-12-01 밤)

1. **손글씨 봉투 문구를 전부 걷어냈습니다.** 소형 님이 봉투 주소를 손으로 쓰지 않고 **라벨을 인쇄해 붙이기로** 해서, 공개 페이지·관리자 예시·`data/archive.json` 구성·README 에 남아 있던 "손글씨 봉투" · "손으로 쓴 봉투" · "hand-addressed envelope" · "addressed by hand" 를 **"전용 봉투 / custom paper envelope"** 로 통일했습니다(영수증처럼 "인쇄 라벨 없음 · 바코드 없음" 도 같이 뺐습니다 — 라벨을 붙이니까).
2. **창립 멤버 001–050 은 그대로, 근거만 바꿨습니다.** "봉투 주소를 손으로 쓰니까 50명까지" 대신 **창립 멤버에게 001–050 번호가 들어간 창립 멤버십 ID 카드를 함께 보내는 창립 런**으로 설명합니다(가입 페이지 첫 화면 줄 + 혜택 01). 050번이 차면 클럽은 그대로 이어지고 번호만 051부터.
3. **결제 링크가 비어 있는 동안의 CTA.** `data/config.json` 의 `paypal_url` · `payhip_url` 이 둘 다 비어 있으면 상단 `Subscribe / 구독하기` 와 히어로 `Subscribe — $15 / month` 가 **`Join waitlist / 오픈 알림 받기`**(히어로는 `Join the waitlist — $15 / month`)로 바뀌고 `subscribe.html#join` 으로 갑니다. 링크를 하나라도 채우면 스크립트가 아무것도 하지 않아 **페이지에 적힌 `Subscribe` 로 저절로 돌아옵니다**(`assets/issues.js` → `applyWaitlistCta()`).
4. **후기 링크는 상단·푸터 둘 다.** `data/reviews.json` 이 비어 있으면 상단 메뉴와 **푸터의 `후기` 링크도** `hidden` 이고, 후기가 하나라도 있으면 `revealReviews()` 가 둘 다 보여 줍니다(`reviews.html` 에도 `assets/issues.js` 를 넣었습니다).
5. **대기 명단 상자에 창립 멤버 한 줄.** `subscribe.html` 의 오픈 알림 상자 아래에 "오픈 알림을 신청하시면 창립 멤버(No. 001–050) 오픈 소식을 가장 먼저 보내드립니다" 한 줄을 넣었습니다.
6. **검사 추가.** `tools/verify_local.py` 가 (a) 손글씨 봉투 계열 문구 0개, (b) 결제 링크가 비면 상단·히어로 CTA 가 대기 명단 문구이고 히어로가 `#join` 으로 가는지(링크를 채우면 `Subscribe` 로 돌아오는지), (c) 후기 0개일 때 상단 **· 푸터** 후기 링크가 숨겨지는지, (d) 대기 명단 상자에 창립 멤버 안내가 있는지를 확인합니다.

`data/archive.json` 의 테스트 호(2026-12)와 샘플 사진은 손대지 않았습니다 — 구성 두 줄(`손글씨 봉투` → `전용 봉투`, `Hand-addressed envelope` → `Custom paper envelope`)만 바꿨습니다.

## v7에서 달라진 것 (2026-12-01 크로스체크 반영)

ChatGPT·Claude 감사를 합쳐 반영한 판입니다. **디자인 규칙(흰 종이 1px 격자 · JS 0줄 EN|KR 토글)은 그대로**입니다.

1. **구성 문구를 고정하지 않았습니다.** 소개 페이지의 "다섯 가지" 칸을 **매달 기본**(아트 프린트 A5 · 드로잉 미션 + 빈 A5 · 전용 봉투)과 **달마다 달라지는 구성**(스티커 · 진 · 엽서 · 작업실 메모 — 그달 그림에 따라) 두 칸으로 나눴습니다. 오른쪽 칸 아래에는 `data/archive.json` 의 **이번 호 `items` 를 그대로 불러와** 실제 구성을 보여 줍니다(없으면 나오지 않음). "50g 이내", "따로 낼 비용 없음", 쪽수 약속은 공개 페이지에서 모두 뺐습니다.
2. **결제가 열리기 전에는 "오픈 알림 신청"만 받습니다.** `data/config.json` 의 `paypal_url` · `payhip_url` 이 둘 다 비어 있으면 가입 페이지 버튼이 **짧은 메일(mailto)** 을 열고, 보낸 주소로 소식을 알려 줍니다. **집 주소·생일은 구독이 열린 뒤에** 받습니다. PayPal/Stripe 사정 같은 내부 이야기는 페이지에서 뺐습니다.
3. **가입 페이지 첫 화면에서 바로 가입할 수 있습니다.** 제목 아래에 **이번 호 카드 + `$15` + 알림/결제 버튼 + 창립 멤버 안내**를 모아 두어, 스크롤 없이 버튼이 보입니다. 아래로 내려가는 순서는 구독에 포함되는 것 → 드로잉 미션 → 혜택 → 발송 안내 → FAQ.
4. **창립 멤버 No. 001–050** — 초기 50명에게 001번부터 050번까지 고유 번호가 적힌 창립 멤버십 ID 카드를 함께 보냅니다(050번이 차면 클럽은 그대로, 번호만 051부터). 멤버십 ID 카드·생일 달 미니 프린트와 함께 세 칸으로 보여 줍니다.
5. **휴대폰에서는 그림이 먼저.** 760px 이하에서 히어로 사진이 글보다 위에 오고(높이 72%), 편지 글은 그 아래로 내려갑니다.
6. **후기는 한 개라도 올라오면 메뉴에 나타납니다.** `data/reviews.json` 이 비어 있는 동안 상단 메뉴의 `후기` 링크는 `hidden` 이고(`assets/issues.js` 의 `revealReviews()` 가 채워지면 보여 줌), `reviews.html` 주소·푸터 링크·`/admin` 으로는 그대로 들어갈 수 있습니다.
7. **한글 제목을 얇게.** Gowun Batang 을 **400 굵기 + 자간 -0.035em** 으로 낮춰 Instrument Serif 의 가는 결에 맞췄습니다.
8. **EN | KR 선택이 페이지를 넘어도 유지됩니다.** 라디오 두 개 + CSS 는 그대로 두고, JS 가 있을 때만 `localStorage`(`otw_mc_lang`)에 기억하고 **화면을 그리기 전에** 체크합니다(영어가 번쩍이지 않음). `index.html?lang=ko` 처럼 주소에 적어도 됩니다(공유용). 저장이 막힌 인앱 뷰어에서는 `sessionStorage` → 그래도 안 되면 지금처럼 EN 으로 시작합니다.
9. **지역은 "한국 / Korea" 로만.** 페이지에서 "경기 고양" · "Goyang" 을 뺐습니다. 푸터 크레딧(`DRAWINGS BY SORENG · KOREA`)과 서명 줄은 한국어 화면에서도 영어 그대로입니다.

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
| `index.html` | 소개(About) — 히어로 편지 + 한 줄 카피("One print to keep. One sheet to make your own."), **이번 호 카드**, 구성(**매달 기본** / **달마다 달라지는 구성** — 이번 호 `items` 자동), 발송 일정, 지난 호 미리보기, FAQ |
| `archive.html` | 지난 호 게시판 — **이번 달 우편**(발송 전) + **지난 호** 그리드, 각 호는 `issue.html?id=…` 로 연결 |
| `studio.html` | 작업실 — 편집 사진 두 장(장비 · 책방/굿즈)과 두 줄 소개, 구독 CTA |
| `issue.html` | 한 호의 상세 페이지 — 제목 · 발송일 · 이번 호/지난 호 표시 · 사진 · 소제목/글/사진 블록 · 구성 · 구독 CTA |
| `subscribe.html` | 가입 — **가입 창 하나**(회원 유형 두 칸: 테스트 멤버 신청서 / 정회원 월 $13·단회 $15), 안내 표, FAQ |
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
**정기결제는 Patreon이 기본**입니다(2026-12-02 밤부터). `data/config.json` 의 `patreon_url` 에 멤버십 주소가 들어 있고, **설정** 탭의 **Patreon 멤버십 링크** 칸에서 바꿉니다. 붙여넣고 저장하면 `subscribe.html` 정회원 칸의 첫 버튼이 그 주소로 나갑니다. Gumroad·PayPal·Payhip 칸은 비워 두면 버튼이 나가지 않고, 채우면 Patreon 버튼 아래에 줄을 따라 붙습니다(모두 비면 **“오픈 알림 신청”** 버튼이 나옵니다).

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
  "items_ko": ["아트 프린트 A5", "스티커 시트", "접힌 미니 진", "전용 봉투"],
  "items_en": ["Art print A5", "Sticker sheet", "Folded mini zine", "Custom paper envelope"],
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
  "patreon_url": "https://www.patreon.com/OtherthanWorksMailClub/membership",
  "gumroad_url": "",
  "gumroad_single_url": "",
  "payhip_url": "",
  "paypal_url": "",
  "paypal_single_url": "",
  "review_webhook_url": "",
  "email": "mon.mut.friends@gmail.com",
  "instagram": "other.than.works",
  "price_monthly_usd": 13,
  "price_single_usd": 15,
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
- **언어 기억 스크립트**는 라디오 바로 뒤, `.page` 앞의 작은 `<script>` 하나입니다(6페이지 모두). 이 자리를 지켜야 화면을 그리기 전에 KR 이 체크되어 영어가 번쩍이지 않고, `#lang-ko:checked~.page` 선택자도 그대로입니다. 값을 읽고 쓰는 곳은 `localStorage('otw_mc_lang')` + `?lang=ko` 두 곳뿐입니다.
- **상단 후기 메뉴**는 `hidden` 으로 적혀 있고 `revealReviews()` 가 채웁니다. `hidden` 을 지우지 마세요(후기가 0개인 동안은 감추는 것이 규칙).
- 헤더·푸터·페이지 머리는 6개 페이지가 같은 구조입니다. 한 곳을 고치면 나머지도 같이 고쳐야 합니다.
- 목록·상세는 자바스크립트로 JSON을 읽어 그립니다(데이터가 있어야 보입니다). `<noscript>` 안내는 각 페이지에 있습니다.
- `.blk` 안에서는 `.t-en`/`.t-ko` 가 `block` 이어야 해서 `assets/style.css` v6 구역에 따로 규칙이 있습니다. 새 블록 종류를 넣으면 같은 규칙을 따라 주세요.
- `[hidden]` 은 `display:none !important` 로 잡아 두었습니다(flex 카드가 hidden 을 무시하지 않도록).
- 사진 캡션의 `.t-en` / `.t-ko` 에는 **`display` 규칙을 새로 주지 마세요** — `.page .t-ko{display:none}` 을 이겨서 두 언어가 같이 보입니다. (`.blk` 만 예외로 `#lang-ko:checked~.page` 로 명시해 두었습니다.) 스튜디오·가게 사진도 그 규칙을 그대로 따릅니다.

## 테스트 멤버 (2027 신년 레터 무료 시범) — 2026-12-02

가입 페이지(`subscribe.html`)는 지금 **두 트랙**입니다.

| 트랙 | 무엇 | 어디로 저장되나 |
|---|---|---|
| **테스트 멤버** (선착순 50명, 무료) | 2027 신년 카드·레터 무료 시범 발송 신청 — `#join` 구역의 7문항 폼(`#betaForm`) | 구글 설문지 `2027 신년카드 · 레터 시범 발송 신청서` → `formResponse` POST, 시트 `New Year Mail Test` |
| **정회원** (월 US$13 정기 · 단회 $15, 준비 중) | Patreon 결제 버튼(`#payRow`) — 정기 $13만 열려 있고 단회 $15는 ‘아직 준비 중’ 한 줄(`#paySingleSoon`) | Patreon 멤버십(배송 주소는 Patreon 결제 단계에서 받음) |

- **구글폼 화면은 방문자에게 보이지 않습니다.** `#betaForm` 은 숨은 iframe(`#otwBetaSink`)을 `target` 으로 POST 하고, 보내면 페이지 안에서 완료 카드(`#betaOk`)로 바뀝니다. `entry.<id>` 와 라디오 `value` 는 `handoffs/💌-신년카드-베타-테스트-구글폼-생성/work/entry_map.json` 과 글자까지 같아야 합니다(폼에서 선택지 문구를 고치면 HTML 도 같이).
- **자동 마감(2026-12-02 추가)은 `data/config.json` 두 값으로**:
  - `"beta_deadline": "2026-12-25T23:59:59+09:00"` — 이 시각이 지나면 방문자 브라우저가 스스로 마감으로 판단합니다(서버·스케줄러 필요 없음).
  - `"beta_closed": false` — **50자리가 다 차면 `true` 로** 바꿉니다. `/admin` → **설정** 탭의 “신년 레터 시범(테스트 멤버 무료) 접수 마감” 체크박스로 한 번에 바꿀 수 있고, 깃허브에서 `config.json` 을 직접 고쳐도 됩니다.
  둘 중 하나라도 참이면 `assets/issues.js` 의 `betaClosed()` 가 마감으로 보고, 상단 CTA(`data-beta-cta`)를 `Subscribe / 구독하기` 로 바꾸며(`applyBetaCta()`), `subscribe.html` 은 테스트 멤버 탭·신청서·시범 안내 표·시범 FAQ 를 내리고 **정회원 결제 칸만** 남깁니다(머리글도 정회원 안내로 바뀜).
  설정을 못 읽거나 날짜가 깨져 있으면 **마감이 아닌 것**으로 봅니다 — 무료 신청 창이 그대로 보이는 쪽이 안전합니다.
  ⚠️ 별도 서버가 없으므로 **50명 도달을 세어 주는 자동화는 아직 없습니다.** 50번째 신청이 들어오면 관리자 설정 탭에서 체크 한 번, 그게 마감입니다. 날짜(12/25)는 체크를 잊어도 알아서 닫힙니다.
- **예전 방식의 모드 전환도 그대로**: `"mode": "beta"` (지금) / `"waitlist"` (시범 발송을 손수 닫고 `#betaClosed` 안내 한 줄을 남김). `"beta": { "spots": 50, "form_action": "...", "iframe_name": "otwBetaSink" }` 로 폼 주소도 바꿀 수 있습니다. `patreon_url`·`gumroad_url`·`gumroad_single_url`·`paypal_url`·`paypal_single_url`·`payhip_url` 중 하나라도 채워지면 정회원 카드에 결제 버튼이 나오고 오픈 알림은 숨습니다.
- 배송 지역 라디오를 바꾸면 주소 칸 이름·안내·예시가 국내(도로명+우편번호) / 해외(영문 주소)로 바뀝니다.
- 상단·히어로 CTA 는 6페이지 모두 베타 문구로 적혀 있고, `mode` 가 `waitlist` 로 돌아가면 `assets/issues.js` 가 오픈 알림 문구로 되돌립니다(`data-waitlist-cta`). 마감(`beta_closed`·`beta_deadline`)이면 `data-beta-cta` 쪽이 `Subscribe / 구독하기` 로 바꿉니다.
- 가짜 잔여 인원 카운터는 넣지 않았습니다. "50" 은 정원 표시일 뿐, 실시간 숫자가 아닙니다.

- **CSS 캐시**: 모든 페이지가 `assets/style.css?v=11` 로 부릅니다. `style.css` 를 고치면 이 숫자(`v=11`)를 올려 주세요 — GitHub Pages 가 10분 캐시를 주기 때문에, 안 올리면 방문자가 옛 스타일을 봅니다.

## 검증

```bash
python3 tools/verify_local.py --shots      # 6페이지 × 1440/390, EN|KR, JS OFF, 콘솔·404·가로스크롤,
                                          # 작업실 사진 한 장·오픈 알림 폼 동작·모든 사진 로드,
                                          # 문구 점검(50g·따로 낼 비용·Goyang 없음), 후기 메뉴, 알림 버튼,
                                          # KR 고르고 페이지를 넘어도 KR 유지 + ?lang=ko
python3 tools/verify_fixtures.py           # 샘플 데이터로 발송일 규칙·이번 호 카드·지난 호 그리드·issue.html 블록 순서 확인
python3 tools/verify_admin_mock.py         # /admin 블록 편집·저장·편집(수정)·override·삭제를 가짜 GitHub API로 끝까지 확인
python3 tools/capture_live.py              # 라이브 URL 캡처 (preview/live-*.png)
python3 tools/capture_live_studio.py       # 라이브 작업실·가게 섹션 캡처 + 사진 8장 로드 확인
                                           # (preview/live-studio-section-1440-kr.png · -390-kr.png)
python3 tools/build_standalone.py          # index-standalone.html 다시 만들기
```

## 배포

이 폴더의 `index.html`·`archive.html`·`studio.html`·`issue.html`·`subscribe.html`·`reviews.html`·`admin/`·`assets/`·`data/`·`README.md` 를 `soreng2/test` 레포의 `mail-club/` 에 그대로 올립니다. 레포 루트의 `.nojekyll` 은 지우지 마세요(이 레포는 Jekyll 빌드가 실패해서 끈 상태입니다). 실제 홈페이지 레포 `otherthanworks-pages` 는 건드리지 않습니다.

> ⚠️ `data/archive.json` 은 **사이트에서 이미 쓰고 있는 실제 데이터**입니다. 코드를 새로 올릴 때 이 파일과 `assets/archive/` 사진은 덮어쓰지 말고 그대로 두세요.

## 아직 남은 것

1. **결제 연동 — 끝났습니다(2026-12-02 밤).** 정기(월 $13)는 **Patreon** 으로 받습니다(`patreon_url`). 단회($15)는 아직 준비 중이라 가입 페이지에 ‘아직 준비 중’ 한 줄만 나가고, 결제 수단이 정해지면 `gumroad_single_url`·`paypal_single_url` 같은 칸에 넣으면 그 자리에 버튼이 나갑니다.
2. **로그인 잠금의 한계** — 정적 페이지라 소스를 보면 해시가 보입니다(비밀번호 자체는 없음). 사이트 내용은 공개 정보이고, 수정은 토큰이 있어야만 가능합니다.
3. **인스타 핸들** — `@other.than.works` 임시.
4. **후기 사진** — 공개 폼에는 사진 첨부가 없습니다(저장할 곳이 없어서). 사진 후기는 메일/DM으로 받아 관리자에서 올립니다.
5. **영어 번역** — 블록의 영어 칸을 비우면 한국어가 그대로 나옵니다. 영어 손님이 늘면 번역을 채워 넣는 것이 다음 일입니다.
