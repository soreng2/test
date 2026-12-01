# Other than Works Mail Club — 테스트 배포 폴더

`documents/vintage-mail-club/index.html` (v4)의 테스트 링크용 사본입니다.
원본은 워크스페이스의 `documents/vintage-mail-club/` 이고, 이 폴더는 GitHub Pages로 띄우기 위한 배포본입니다.

- 라이브: https://soreng2.github.io/test/mail-club/
- 이 레포(`soreng2/test`)의 기존 파일(`README.md`, `grida.html`)은 건드리지 않고 `mail-club/` 서브폴더만 추가했습니다.

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 랜딩페이지 단일 파일 (CSS 포함, JS는 모달·제목용 보조) |
| `assets/fonts/*.woff2` | Latin: Instrument Serif / Inter / IBM Plex Mono · Korean: Gowun Batang 400·700, Noto Serif KR (가변) |

## v4에서 바뀐 것

1. **EN | KR 전환이 JavaScript 없이 동작** — `<input type="radio" name="lang">` 2개 + 헤더의 `<label for="lang-en">` / `<label for="lang-ko">` + CSS `:checked` 선택자. 아이폰 인앱 파일 뷰어처럼 JS를 아예 막는 환경에서도 눌립니다.
2. **한글 세리프 적용** — 제목·편지 본문·카드 제목·FAQ 질문은 `Gowun Batang`, 본문은 `Noto Serif KR`. Google Fonts 링크 + 오프라인용 로컬 서브셋(이 페이지에 쓰인 206자)을 함께 두어, 네트워크가 없어도 세리프로 보입니다.
3. 브랜드명 `Other than Works Mail Club` / `아더댄웍스 메일 클럽`, 히어로 킥커 `From Korea · Illustration & Design` / `한국에서 · 일러스트 & 디자인`.

## 폰트 라이선스

- Gowun Batang, Noto Serif KR: SIL Open Font License 1.1 (구글 폰트, 무료 상업 사용 가능)
- Instrument Serif, Inter: SIL OFL 1.1 · IBM Plex Mono: SIL OFL 1.1

## 문구 수정

같은 문장이 `<span class="t-en">English</span><span class="t-ko">한국어</span>` 쌍으로 들어 있습니다. 두 span의 글자만 바꾸면 됩니다.
