# 한나희 포트폴리오

외부 라이브러리 없이 **순수 HTML · CSS · JavaScript**로 처음부터 만든 반응형 포트폴리오 웹사이트입니다.
코디세이 「AI/SW 기초 · 웹 기초와 프론트엔드」 미션 결과물이에요.

- **배포 URL**: https://stnh34.github.io/portfolio/
- **저장소 URL**: https://github.com/stnh34/portfolio

디자인 콘셉트는 리소그래프·실크스크린 인쇄물이에요. 파랑·분홍 두 가지 별색 잉크가 살짝 어긋나게 겹쳐 찍힌 느낌을 이름, 제목, 그림자에 썼습니다.

---

## 스크린샷

### 데스크톱
![데스크톱 화면 - Hero 섹션](images/screenshots/desktop-hero.png)

<details>
<summary>데스크톱 전체 페이지 보기</summary>

![데스크톱 전체 페이지](images/screenshots/desktop.png)
</details>

### 다크 모드
![다크 모드 화면 - Hero 섹션](images/screenshots/dark-hero.png)

<details>
<summary>다크 모드 전체 페이지 보기</summary>

![다크 모드 전체 페이지](images/screenshots/dark.png)
</details>

### 모바일 · 태블릿

| 모바일 첫 화면 | 햄버거 메뉴 열림 |
| --- | --- |
| <img src="images/screenshots/mobile-hero.png" alt="모바일 첫 화면" width="300"> | <img src="images/screenshots/mobile-menu.png" alt="모바일에서 햄버거 메뉴를 연 화면" width="300"> |

<details>
<summary>모바일 · 모바일 다크 · 태블릿 전체 페이지 보기</summary>

| 모바일 | 모바일 다크 모드 | 태블릿 (768px) |
| --- | --- | --- |
| <img src="images/screenshots/mobile.png" alt="모바일 전체 페이지" width="240"> | <img src="images/screenshots/mobile-dark.png" alt="모바일 다크 모드 전체 페이지" width="240"> | <img src="images/screenshots/tablet.png" alt="태블릿 전체 페이지" width="300"> |
</details>

### 상태별 UI

| 로딩 중 | 에러 (레이트 리밋 403) | 빈 데이터 |
| --- | --- | --- |
| ![스피너와 로딩 중 문구](images/screenshots/state-loading.png) | ![프로젝트를 불러올 수 없습니다 메시지와 다시 시도 버튼](images/screenshots/state-error.png) | ![표시할 프로젝트가 없습니다 메시지](images/screenshots/state-empty.png) |

### 폼 유효성 검사
![빈 필드로 제출했을 때 각 입력칸 아래에 에러 메시지가 표시된 화면](images/screenshots/form-validation.png)

---

## 사용 기술

| 구분 | 내용 |
| --- | --- |
| HTML | 시맨틱 태그(`header` `nav` `main` `section` `article` `footer` `figure` `dl`), 접근성 속성(`aria-*`) |
| CSS | CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리(모바일 퍼스트), transition, keyframes 애니메이션 |
| JavaScript (ES6+) | `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 전개 연산자, `map`/`filter`/`forEach`, `fetch` + `async`/`await`, `try`/`catch`, Intersection Observer, `localStorage`, `matchMedia` |
| API | GitHub REST API `https://api.github.com/users/stnh34/repos` |
| 폰트 | Google Fonts – Black Han Sans(제목), IBM Plex Sans KR(본문) |
| 개발 환경 | VS Code + Live Server, Chrome 최신 버전 |
| 배포 | GitHub Pages |

React, Vue, jQuery, Bootstrap, Tailwind CSS 같은 외부 라이브러리는 쓰지 않았어요. 아이콘도 SVG를 직접 넣었습니다.

---

## 폴더 구조

```
portfolio/
├── index.html              # 메인 페이지 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── styles.css          # 전체 스타일 (변수 → 기본 → 섹션별 → 태블릿 → 데스크톱 순서)
├── js/
│   └── app.js              # 모든 동작 (다크 모드, 네비, 애니메이션, GitHub API, 폼)
├── images/
│   ├── profile.jpg         # 프로필 사진
│   ├── favicon.svg         # 탭 아이콘
│   └── screenshots/        # README 스크린샷
├── .vscode/                # Live Server 권장 확장 · 설정
└── README.md
```

- **HTML · CSS · JS 분리**: 구조는 `index.html`, 모양은 `css/styles.css`, 동작은 `js/app.js` 한 파일에 담았어요. 세 파일은 `index.html`의 `<link>`와 `<script defer>`로만 연결돼요.
- `js/app.js`는 `<head>`에서 **`defer`**로 연결했어요. HTML을 끝까지 읽은 다음 실행되기 때문에 `querySelector`로 요소를 바로 찾을 수 있어요.
- `app.js` 안은 기능별 **init 함수 5개**로 나눴고, 맨 아래에서 차례로 실행해요. 함수로 감싸서 기능끼리 변수 이름(`state` 등)이 섞이지 않아요.

| `app.js` 안의 구역 | 하는 일 |
| --- | --- |
| 1. `initTheme()` | 다크 모드 토글, localStorage 저장, 시스템 설정 감지 |
| 2. `initNavigation()` | 햄버거 메뉴, 부드러운 스크롤, 네비 배경 변경(60px), 스크롤 탑 버튼(300px) |
| 3. `initAnimations()` | 스크롤 애니메이션(Intersection Observer, 0.2), 타이핑 효과 |
| 4. `initProjects()` | GitHub API 호출, 로딩·성공·빈·에러 상태, 재시도, 언어별 필터 |
| 5. `initContactForm()` | 문의 폼 검증, 에러 메시지, 성공 메시지, Formspree 전송 |
| 6. 실행 | 위 다섯 함수를 순서대로 호출 (다크 모드를 가장 먼저) |

---

## 실행 방법 (VS Code + Live Server)

1. VS Code에서 이 폴더를 엽니다. (`파일 > 폴더 열기`)
2. 오른쪽 아래에 **"이 작업 영역에 권장 확장이 있습니다"** 알림이 뜨면 **설치**를 누릅니다.
   알림이 없으면 확장(Extensions) 탭에서 `Live Server`(만든 이: Ritwick Dey)를 검색해 설치합니다.
3. `index.html`을 연 상태에서 오른쪽 아래 **Go Live**를 누르면 `http://127.0.0.1:5500` 에서 사이트가 열립니다.
4. 파일을 저장할 때마다 브라우저가 자동으로 새로고침됩니다.

---

## 기능 요구사항 체크리스트

### 프로젝트 기본 구성
- [x] `index.html`, `css/`, `js/`, `images/` 역할 분리
- [x] 외부 스타일시트(`css/styles.css`)와 JavaScript 파일(`js/app.js`)을 HTML에 연결
- [x] VS Code + Live Server 개발 환경 (`.vscode/extensions.json`에 Live Server 권장 등록)

### HTML 구조 (시맨틱 마크업)
- [x] `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- [x] Hero(인사말, CTA 버튼) / About(자기소개, 프로필 이미지) / Skills(기술 스택) / Projects(GitHub API 카드) / Contact(문의 폼) / Footer(저작권, 소셜 링크)
- [x] 네비게이션의 앵커 링크(`#about`, `#skills`, `#projects`, `#contact`)로 각 섹션 이동
- [x] 모든 이미지에 의미 있는 `alt` 속성
- [x] 폼 `<label for="...">` ↔ `<input id="...">` 연결

### CSS 스타일링
- [x] 외부 스타일시트 `css/styles.css`
- [x] `:root`에 색상·폰트·간격·그림자 변수 정의
- [x] `[data-theme="dark"]`에 다크 모드 변수 별도 정의
- [x] 네비게이션: Flexbox (로고 왼쪽, 메뉴 오른쪽)
- [x] Projects 카드: Grid `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`
- [x] 모바일 퍼스트 작성, 브레이크포인트 768px(태블릿) · 1024px(데스크톱) — [반응형 설계](#반응형-설계-모바일-퍼스트) 참고
- [x] 모바일(767px 이하)에서 메뉴가 숨겨지고 햄버거 버튼 표시
- [x] 버튼·카드 hover 효과 + transition, 카드 box-shadow

### JavaScript 기초
- [x] `js/app.js`를 `defer`로 연결
- [x] `var` 없이 `const`, `let`만 사용
- [x] HTML에 `onclick` 없이 `addEventListener`로 이벤트 연결
- [x] `querySelector`, `querySelectorAll`로 요소 선택
- [x] `textContent`, `innerHTML`로 내용 변경
- [x] `classList.add`, `classList.remove`, `classList.toggle`로 클래스 조작
- [x] `click`, `submit`, `scroll`, `input` 이벤트 처리
- [x] `event.preventDefault()`로 기본 동작 방지 (앵커 이동, 폼 제출)

### 인터랙션
- [x] 햄버거 메뉴 토글 — 클릭하면 열리고 다시 클릭하면 닫힘 (`classList.toggle('active', ...)`)
- [x] 부드러운 스크롤 — 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- [x] 스크롤 탑 버튼 — **300px** 이상에서 나타나고 클릭 시 맨 위로 이동
- [x] 네비게이션 스타일 변경 — **60px** 이상에서 배경색 변경
- [x] 다크 모드 — 토글로 전환(`data-theme` 속성 + `classList.toggle('dark-mode')`), `localStorage`에 저장되어 새로고침 후에도 유지
- [x] 스크롤 애니메이션 — Intersection Observer, threshold **0.2**

### 폼 UX
- [x] 이름 · 이메일 · 메시지 입력 폼
- [x] 필수값 검증 (빈 필드는 제출 불가)
- [x] 이메일 형식 검증
- [x] 각 입력 필드 바로 아래에 에러 메시지 표시
- [x] 제출 시 `event.preventDefault()` 후 성공 메시지 표시

### ES6+ 문법 & 배열 메서드
- [x] 화살표 함수 (모든 이벤트 핸들러·도우미 함수)
- [x] 템플릿 리터럴로 카드·필터 버튼 HTML 생성
- [x] 구조분해 할당 (`const { name, description, html_url: htmlUrl } = repo` 등)
- [x] `map`: GitHub 데이터 → HTML 카드 / `filter`: 포크 제외, 언어별 필터 / `forEach`: 요소·옵저버 순회

### 비동기 처리 & API 연동
- [x] `fetch` + `async`/`await`로 `https://api.github.com/users/stnh34/repos` 호출
- [x] 로딩 상태: 스피너 + "로딩 중..."
- [x] 성공 상태: 카드 리스트 렌더링
- [x] 에러 상태: "프로젝트를 불러올 수 없습니다" + **다시 시도** 버튼
- [x] 빈 상태: "표시할 프로젝트가 없습니다"
- [x] `try`/`catch`로 에러 처리, 레이트 리밋(403) 시 에러 상태 UI

### 배포
- [x] GitHub Pages 배포: https://stnh34.github.io/portfolio/
- [x] README에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷 포함

### 보너스 과제
- [x] **프로젝트 필터링** — 저장소 언어로 필터 버튼을 자동 생성, `array.filter()`로 목록 변경
- [x] **타이핑 효과** — Hero 문구가 한 글자씩 써지고 지워지며 세 문장을 순환
- [x] **폼 실제 전송** — Formspree 연동 코드 완성 (아래 [Formspree 설정](#formspree-설정-보너스) 참고)
- [x] **시스템 다크 모드 감지** — `matchMedia('(prefers-color-scheme: dark)')`로 첫 방문 테마 결정, 시스템 설정 변경도 따라감

---

## 기준값

과제에서 자유롭게 바꿀 수 있다고 한 값들이에요. 모두 상수로 빼 두어서 한 곳만 고치면 됩니다.

| 항목 | 값 | 위치 |
| --- | --- | --- |
| 스크롤 탑 버튼이 나타나는 스크롤 위치 | **300px** | `js/app.js` → `initNavigation()`의 `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경이 바뀌는 스크롤 위치 | **60px** | `js/app.js` → `initNavigation()`의 `NAV_SCROLL_THRESHOLD` |
| Intersection Observer 임계값 | **0.2** (요소가 20% 보이면 애니메이션) | `js/app.js` → `initAnimations()`의 `REVEAL_THRESHOLD` |
| 브레이크포인트 | **768px**(태블릿), **1024px**(데스크톱) | `css/styles.css` 15·16번 영역 |

---

## 반응형 설계: 모바일 퍼스트

> **한 줄 요약:** viewport 메타 태그가 "화면 폭 = 기기 폭"으로 맞춰 주면, 그 폭이 768px 이상일 때 태블릿 규칙이, 1024px 이상일 때 데스크톱 규칙이 기본(모바일) 스타일 위에 더해져요.
>
> **모바일 퍼스트의 장점 한 문장:** 가장 작은 화면을 기본으로 두고 넓어질 때만 규칙을 더하니, 휴대폰은 꼭 필요한 스타일만 읽고(성능) CSS는 위에서 아래로 한 방향으로만 읽으면 돼요(진입점 단순화).

`<meta name="viewport" content="width=device-width, initial-scale=1.0">`로 기기 폭을 기준으로 잡고, CSS의 **기본 스타일은 가장 좁은 휴대폰 화면**에 맞춰 썼어요. 화면이 넓어질 때만 `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 규칙을 **덧붙입니다**.

| 기기 폭 | 적용되는 규칙 |
| --- | --- |
| 767px 이하 | 기본 스타일만 (1열, 햄버거 메뉴) |
| 768px ~ 1023px | 기본 + `@media (min-width: 768px)` |
| 1024px 이상 | 기본 + 768px 규칙 + `@media (min-width: 1024px)` |

### 왜 모바일 퍼스트로 했나

| 이유 | 설명 |
| --- | --- |
| **점진적 향상** | 좁은 화면에서 꼭 필요한 1열 레이아웃을 먼저 완성하고, 넓어질 때 열·간격을 "더해요". 데스크톱 레이아웃을 만들고 모바일에서 하나씩 "빼는" 것보다 덮어쓰는 코드가 적어요. |
| **성능** | 휴대폰은 기본 스타일만 쓰고 `min-width` 규칙은 적용하지 않아요. 데스크톱용 규칙을 다시 덮어쓰는 계산이 휴대폰에서 일어나지 않아요. |
| **진입점 단순화** | 기본(모바일) 한 가지에 768px, 1024px 두 단계만 덧붙여요. "이 화면 폭에서는 어떤 규칙이 적용되나?"를 CSS를 위에서 아래로 읽으면 바로 알 수 있어요. |
| **내용 우선** | 좁은 화면부터 설계하면 꼭 보여야 하는 내용(이름, 소개, 프로젝트, 연락 방법)부터 정하게 돼요. |

### 구간별 레이아웃 변화

| 영역 | 기본 (~767px, 휴대폰) | 768px~ (태블릿) | 1024px~ (데스크톱) |
| --- | --- | --- | --- |
| 네비게이션 | 로고 + 다크 모드 + **햄버거**, 메뉴는 펼침 패널 | 햄버거 숨김, **메뉴 가로 배치** | 같음 |
| About | 사진 위, 글 아래 **1열** | 사진 12rem \| 글 **2열** | 사진 15rem \| 글, 간격 넓힘 |
| Skills | **1열** | **2열** | **3열** |
| 자격증 묶음 | 1열 | 2열 | 2열 |
| Projects 카드 | `auto-fit` + `minmax(260px)`로 폭에 따라 **자동 1 → 2 → 3열** (미디어 쿼리 없이) | ← | ← |
| Contact | 안내 위, 폼 아래 1열 | 1열 | 안내 \| 폼 **2열** |
| Footer | 저작권·링크 세로 | 가로 양 끝 정렬 | 같음 |
| 여백 | 섹션 위아래 4rem, 좌우 1.25rem | 6rem, 좌우 2rem, 제목 크게 | 같음 |

> 768px은 휴대폰을 가로로 돌리거나 태블릿을 세웠을 때부터 메뉴 네 개가 한 줄에 들어가는 폭이고, 1024px은 기술 카드 세 개와 폼 2열이 답답하지 않게 들어가는 폭이라 이 두 값을 골랐어요.

---

## Flexbox와 Grid: 어디에 무엇을 썼나

기준은 **"한 줄로 흐르면 Flexbox(1차원), 행과 열의 칸이 있으면 Grid(2차원)"** 예요.

- **유연성 차이:** Flexbox는 **내용 크기가 자리를 정해요.** 칩 글자가 길면 그 칩이 넓어지고, 넘치면 다음 줄로 흘러가요. Grid는 **틀이 자리를 정해요.** 카드 내용이 달라도 같은 줄의 카드는 같은 폭·같은 높이로 맞춰져요.
- 그래서 개수와 길이가 제각각인 것(메뉴, 칩, 버튼)은 Flexbox, 줄을 맞춰야 보기 좋은 것(카드 목록, 사진|글 같은 두 칸 배치)은 Grid를 골랐어요.

| 영역 | 선택 | 선택 근거 |
| --- | --- | --- |
| 네비게이션 | Flexbox | 로고·메뉴·버튼이 한 줄. `justify-content: space-between` 하나로 양 끝 정렬 |
| Hero 버튼 묶음 | Flexbox | 버튼 두 개를 한 줄로, 좁으면 `flex-wrap`으로 줄바꿈 |
| 기술 칩 · 자격증 칩 | Flexbox | 개수가 제각각인 칩을 한 줄씩 흘려 놓고 넘치면 다음 줄로 |
| 카드 안 링크, Footer | Flexbox | 짧은 항목 몇 개를 가로로 나열 |
| Projects 카드 목록 | Grid | 카드 크기를 맞춘 행·열 칸. `auto-fit` + `minmax`로 열 수 자동 조절 |
| About | Grid | 사진 칸(고정 폭) \| 글 칸(나머지) 두 칸 |
| Skills | Grid | 1열 → 2열 → 3열로 칸 수만 바꾸면 됨 |
| Contact | Grid | 안내 \| 폼 두 칸, 폼 칸을 더 넓게(`1fr 1.4fr`) |

---

## CSS 변수 활용

`:root`에 디자인 값을 이름 붙여 모으고, 다크 모드에서는 `[data-theme="dark"]`에서 **같은 이름의 값만** 바꿔요.

| 종류 | 변수 예시 | 쓰는 곳 |
| --- | --- | --- |
| 색상 | `--color-paper`, `--color-ink`, `--color-blue`, `--color-pink` | 배경, 글자, 버튼, 그림자 색 (다크 모드에서 값 교체) |
| 폰트 · 글자 크기 | `--font-display`, `--font-body`, `--fs-sm` ~ `--fs-hero` | 제목·본문 글꼴, 글자 크기 단계 |
| 간격 | `--space-1` ~ `--space-24`, `--gutter` | 모든 padding·margin·gap |
| 레이아웃 | `--container`, `--header-height`, `--radius` | 본문 최대 폭, 고정 헤더 높이, 모서리 둥글기 |
| 그림자 | `--shadow-print`, `--shadow-print-hover`, `--shadow-header` | 카드·폼의 판화 그림자, hover 그림자, 스크롤된 헤더 |
| 움직임 | `--transition` | 버튼·카드·메뉴의 전환 속도 |

브레이크포인트에서는 `--gutter`, `--header-height`, `--fs-xl` 같은 변수 값만 바꿔서, 그 변수를 쓰는 모든 곳이 한 번에 바뀌게 했어요.

```css
/* 카드 하나에 색·간격·모서리·그림자·움직임 변수를 모두 씀 */
.card {
  padding: var(--space-6);
  background-color: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-print);
  transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover { box-shadow: var(--shadow-print-hover); }
```

---

## 인터랙션: 트리거 → 결과

| 기능 | 트리거 (이벤트) | 결과 (화면 변화) |
| --- | --- | --- |
| 햄버거 메뉴 | 햄버거 버튼 `click` | 메뉴와 버튼에 `.active` 토글 → 메뉴 펼침/접힘, 버튼이 X 모양으로 |
| 메뉴 닫기 | 메뉴 링크 클릭, `Esc` 키(`keydown`), 화면이 768px 이상으로 넓어짐(`resize`) | 열린 메뉴가 닫힘 |
| 부드러운 스크롤 | `#`으로 시작하는 링크 `click` | `preventDefault()`로 순간 이동을 막고 `scrollIntoView({ behavior: 'smooth' })`로 이동, 주소창 해시 갱신 |
| 네비 배경 변경 | `scroll`, 위치 **60px 이상** | 헤더에 `.scrolled` 추가 → 배경색·그림자 생김 (60px 미만이면 제거) |
| 스크롤 탑 버튼 | `scroll`, 위치 **300px 이상** | 버튼에 `.visible` 추가 → 나타남. 버튼 `click` 시 맨 위로 부드럽게 이동 |
| 다크 모드 | 토글 버튼 `click` / 시스템 테마 변경(`change`) | `data-theme` 속성과 `.dark-mode` 클래스 변경 → 전체 색상·아이콘 전환, localStorage 저장 |
| 스크롤 애니메이션 | 요소가 화면에 **20% 이상** 보임 (Intersection Observer) | `.is-visible` 추가 → 제목은 분홍 그림자가 제자리로 들어오고, 내용은 살짝 아래에서 떠오름. 한 번 나타나면 관찰 해제 |
| 타이핑 효과 | 페이지 로드 (타이머) | Hero 문구를 한 글자씩 쓰고 지우며 세 문장 순환 |
| 언어 필터 | 필터 버튼 `click` | 그 언어 카드만 다시 그림, 눌린 버튼 표시 |
| 다시 시도 | 에러 화면의 버튼 `click` | 다시 로딩 상태로 → API 재요청 |
| 폼 | `input`, `focusout`, `submit` | 아래 [폼 피드백 규칙](#폼-피드백-규칙) 참고 |

움직임을 줄이는 운영체제 설정(`prefers-reduced-motion`)이 켜져 있으면 애니메이션·타이핑 효과·부드러운 스크롤을 끄고 바로 보여 줘요.

---

## 상태 관리 패턴: 이벤트 → 상태 변경 → 화면 업데이트

모든 기능을 같은 모양으로 만들었어요.

```js
let state = { ... };                 // ① 상태: 지금 화면이 어떤 상황인지 담은 객체

const render = () => { ... };        // ③ 렌더링: 상태를 읽어서 DOM을 바꾼다

const setState = (nextState) => {    // ② 상태 변경: 상태를 바꾸고 항상 다시 그린다
  state = { ...state, ...nextState };
  render();
};

button.addEventListener('click', () => setState({ ... }));  // 이벤트 → 상태 변경
```

### setState와 render를 나눈 이유

> **한 줄 요약:** 상태를 한 곳(state 객체)에서만 바꾸고 화면은 render 한 곳에서만 바꾸니, 어떤 경로로 기능을 써도 화면이 항상 같은 규칙으로 일관되게 그려져요.

- **화면을 바꾸는 곳이 한 군데뿐이에요.** 이벤트 핸들러는 DOM을 직접 건드리지 않고 상태만 바꿔요. 예를 들어 메뉴는 링크 클릭·Esc·화면 넓힘 세 곳에서 닫히는데, 셋 다 `setMenuOpen(false)`만 부르고 실제 클래스·`aria-expanded` 변경은 `renderMenu()` 한 곳에서 해요. 한 곳을 빠뜨려서 화면이 어긋나는 일이 없어요.
- **화면이 왜 이렇게 보이는지 상태만 보면 알아요.** 디버깅할 때 상태 객체 하나만 확인하면 돼요.
- **새 객체로 바꿔요.** `{ ...state, ...nextState }`로 이전 상태를 직접 고치지 않고 바뀐 부분만 덮어쓴 새 객체를 만들어요. React의 `setState`도 같은 방식이에요.
- **단점도 있어요.** `render()`가 매번 해당 영역을 통째로 다시 그려서, 항목이 아주 많아지면 느려질 수 있어요. 이 사이트는 카드가 몇 개라 문제없고, React는 바뀐 부분만 찾아서 고치는 일을 자동으로 해 줘요.

### 흐름 5개 한눈에 보기

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 토글 클릭 | `themeState.theme`: `'light'` ↔ `'dark'` | `data-theme` 속성 + `.dark-mode` 클래스 → 전체 색상, 아이콘, 버튼 `.active` |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectsState.status`: `'loading'` → `'success'` · `'empty'` · `'error'` | 스피너 / 카드 리스트 / 빈 상태 / 에러 메시지 + 재시도 버튼 |
| 3 | 폼 입력(`input`) · 칸 벗어남(`focusout`) · 제출(`submit`) | `formState.values`, `errors`, `touched`, `status` | 필드 아래 에러 메시지 표시/숨김, 빨간 테두리, 버튼 "보내는 중...", 성공 메시지 |
| 4 | 언어 필터 버튼 클릭 | `projectsState.filter`: `'all'` → `'Python'` 등 | 해당 언어 카드만 다시 그리고 버튼 눌림 표시 |
| 5 | 햄버거 버튼 클릭 | `menuState.isOpen`: `true` ↔ `false` | 메뉴·버튼 `.active` 토글, `aria-expanded` 변경 |

### 상태 전이 자세히

**다크 모드** (`themeState.theme`)

첫 테마를 정하는 우선순위:
1. **localStorage에 저장된 값**이 있으면 그 값 (사용자가 토글을 한 번이라도 누른 적이 있음)
2. 없으면 **시스템 설정**(`prefers-color-scheme`)
3. 시스템 설정이 바뀌는 것은 **저장된 값이 없을 때만** 따라가요. 사용자가 직접 고른 테마를 시스템이 덮어쓰지 않게요.

```
처음 방문: localStorage 값 → 없으면 시스템 설정(prefers-color-scheme)
light ──[토글 클릭]──▶ dark ──[토글 클릭]──▶ light      (클릭할 때마다 localStorage 저장)
(저장된 값이 없을 때만) 시스템 테마 변경 ──▶ 시스템과 같은 값
```

**Projects** (`projectsState.status`)

```
          ┌──▶ success  (내 저장소 1개 이상)  ──[필터 클릭]──▶ success (filter만 변경)
loading ──┼──▶ empty    (응답은 정상인데, 포크를 뺀 내 저장소가 0개)
          └──▶ error    (403/429, 404, 그 밖의 서버 오류, 네트워크 끊김)
error ──[다시 시도 클릭]──▶ loading
```

상태별 메시지와 버튼을 한 표로 보면 이래요.

| 상태 | 보이는 메시지 | 버튼 | 버튼을 누르면 |
| --- | --- | --- | --- |
| `loading` | 스피너 + "로딩 중..." | 없음 | — |
| `success` | 카드 리스트 | 언어 필터 버튼 | 그 언어 카드만 표시 (`filter` 상태 변경) |
| `empty` | "표시할 프로젝트가 없습니다." | 없음 | — |
| `error` | "프로젝트를 불러올 수 없습니다." + 이유 한 줄 | **다시 시도** | `loading`으로 돌아가 API 재요청 |

| 상태 | 들어가는 조건 | 화면 | 빠져나오는 방법 |
| --- | --- | --- | --- |
| `loading` | 페이지를 열 때, 다시 시도를 누를 때 | 스피너 + "로딩 중..." | 응답이 오면 자동으로 다음 상태 |
| `success` | 응답이 정상이고 포크를 뺀 저장소가 1개 이상 | 언어 필터 + 카드 리스트 | 필터 클릭 시 `filter`만 바뀌고 계속 success |
| `empty` | 응답은 정상(200)인데 보여 줄 저장소가 0개 | "표시할 프로젝트가 없습니다." | 실패가 아니라서 재시도 버튼은 두지 않았어요. 저장소를 만든 뒤 새로고침하면 다시 loading부터 시작 |
| `error` | 아래 [오류 처리](#api-오류-처리)의 경우 | "프로젝트를 불러올 수 없습니다." + 이유 + 다시 시도 버튼 | 다시 시도 → loading |

**문의 폼** (`formState.status`)

```
idle ──[빈칸·잘못된 이메일로 제출]──▶ invalid ──[고쳐서 입력]──▶ idle
idle ──[올바르게 제출]──▶ sending ──▶ success (폼 비움) ──[다시 입력]──▶ idle
                               └──▶ failed  (Formspree 응답 오류)
```

**햄버거 메뉴** (`menuState.isOpen`)

```
false ──[햄버거 클릭]──▶ true ──[햄버거 클릭 / 메뉴 링크 클릭 / Esc / 768px 이상으로 넓어짐]──▶ false
```

---

## 폼 피드백 규칙

입력하는 도중에 빨간 글씨가 먼저 뜨면 불편해서, 언제 에러를 보여 줄지 규칙을 정했어요.

> **한 줄 요약:** 입력 중에는 숨김 → 칸을 벗어나면(이탈) 그 칸만 표시 → 제출 직후에는 모든 칸을 한꺼번에 표시하고 첫 번째 틀린 칸으로 이동 → 고치는 즉시 사라짐.

| 시점 | 하는 일 |
| --- | --- |
| 처음 입력하는 동안 (`input`) | 값과 에러를 계속 다시 계산하지만, **아직 건드리지 않은 칸은 에러를 숨겨요** |
| 칸을 벗어날 때 (`focusout`) | 그 칸을 "건드림(touched)"으로 표시 → 그 칸의 에러가 있으면 칸 바로 아래에 표시 |
| 건드린 칸을 다시 고칠 때 (`input`) | 글자를 칠 때마다 바로 다시 검사 → 맞게 고치는 순간 에러와 빨간 테두리가 사라짐 |
| 제출 (`submit`) | `preventDefault()`로 새로고침을 막고, 세 칸을 모두 "건드림"으로 바꿔 에러를 한꺼번에 표시. 첫 번째 틀린 칸으로 커서 이동 |
| 제출 성공 | 폼을 비우고 에러·touched를 모두 초기화, 성공 메시지 표시. 다시 입력을 시작하면 성공 메시지는 사라짐 |

검사 규칙: 이름·메시지는 공백만 있으면 빈 칸으로 봐요(`trim()`). 이메일은 비어 있으면 "이메일을 입력해 주세요.", 형식이 틀리면 "이메일 형식이 올바르지 않아요. 예: name@example.com"이라고 알려 줘요.

---

## 데이터 변환 단계: API 응답 → 카드

`initProjects()` 안에서 단계마다 맡은 일을 나눴어요. **배열 변환**(`filter`로 거르기)과 **카드 생성**(`map` + `createCardHTML`), **화면 반영**(`renderProjects`)을 서로 다른 단계로 분리했어요.

| 단계 | 코드 | 책임 |
| --- | --- | --- |
| 1. 가져오기 | `await fetch(API_URL)` → `await response.json()` | 서버에서 저장소 배열을 받아 옴 |
| 2. 거르기 (`filter`) | `data.filter(({ fork }) => !fork)` | 포크한 저장소를 빼고 내가 만든 것만 상태(`repos`)에 저장 |
| 3. 선택 필터 (`filter`) | `repos.filter((repo) => getLanguage(repo) === filter)` | 화면에 보여 줄 것만 고름. 원본 `repos`는 그대로 둠 |
| 4. 카드 만들기 (`map`) | `visibleRepos.map(createCardHTML)` | 저장소 하나 → 카드 HTML 하나. `createCardHTML`은 구조분해로 필요한 값만 꺼내 템플릿 리터럴에 채우는 일만 함 |
| 5. 화면에 넣기 | `grid.innerHTML = ....join('')` | `renderProjects()`만 DOM을 바꿈 |

API에서 받은 글자는 `escapeHTML()`로 `< > & " '`를 안전한 글자로 바꾼 뒤 `innerHTML`에 넣어요.

---

## API 오류 처리

`fetch`는 403·404 같은 응답도 "응답을 받았다"고 보고 에러를 던지지 않아요. 그래서 `response.status`와 `response.ok`를 직접 확인해서 `throw` 했어요.

| 경우 | 확인 방법 | 화면에 보이는 이유 |
| --- | --- | --- |
| 요청 한도 초과 | `status === 403` 또는 `429` | "GitHub API 요청 한도(시간당 60회)를 넘었어요. (응답 헤더 `X-RateLimit-Reset`으로 계산한 시각) 이후에 다시 시도해 주세요." |
| 사용자 없음 | `status === 404` | "GitHub 사용자 'stnh34'을(를) 찾을 수 없어요." |
| 그 밖의 서버 오류 | `!response.ok` (500 등) | "GitHub 서버가 응답하지 않아요. (오류 코드 ○○○)" |
| 네트워크 끊김 | `fetch`가 `TypeError`를 던짐 | "네트워크 연결을 확인한 뒤 다시 시도해 주세요." |

네 경우 모두 `catch`에서 `status: 'error'`로 바꾸고, "프로젝트를 불러올 수 없습니다." 아래에 이유와 **다시 시도** 버튼을 보여 줘요. 응답은 정상인데 저장소가 없을 때는 실패가 아니라 `empty` 상태예요.

---

## 이벤트 위임: 나중에 생기는 버튼 처리

"다시 시도" 버튼과 언어 필터 버튼은 처음 HTML에는 없고, 데이터를 받은 뒤 `innerHTML`로 **새로 만들어지는** 버튼이에요.

- 버튼마다 `addEventListener`를 붙이면, 다시 그릴 때마다 버튼이 새로 생겨서 매번 다시 등록해야 해요. 깜빡하면 버튼이 동작하지 않고, 남아 있는 요소에 중복으로 등록하면 한 번 클릭에 두 번 실행될 수도 있어요.
- 그래서 **항상 그대로 있는 부모**(`#projects-status`, `#project-filters`)에 **처음 한 번만** 등록했어요. 버튼을 누르면 클릭 이벤트가 부모까지 올라오고(버블링), 부모에서 `event.target.closest('[data-action="retry"]')`, `closest('[data-filter]')`로 어떤 버튼이 눌렸는지 확인해요.
- 덕분에 필터를 몇 번 바꿔 다시 그려도 리스너는 부모에 1개씩만 있어요.
- **부모 한 곳에만 등록하는 장점:** 버튼이 몇 개가 되든, 몇 번 다시 그려지든 등록은 처음 한 번으로 끝나서 중복 등록이나 등록 누락이 생길 수 없고, 클릭 처리 코드도 한곳에 모여 있어 고치기 쉬워요.

```js
filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;                       // 버튼 사이 빈 곳을 누른 경우
  setProjectsState({ filter: button.dataset.filter });
});
```

---

## 과제 목표 정리 — 스스로 설명하기

### 1. 시맨틱 태그를 쓴 이유와 구조 설계 기준
`div`만 쓰면 브라우저·검색엔진·스크린 리더가 "이 영역이 무엇인지" 알 수 없어요.
`header`(사이트 머리), `nav`(이동 메뉴), `main`(본문, 페이지에 하나), `section`(제목이 있는 주제 묶음), `article`(혼자 떼어 내도 뜻이 통하는 콘텐츠), `footer`(사이트 꼬리)를 쓰면 구조 자체가 의미를 가집니다.

각 태그가 스크린 리더 사용자에게 주는 이점이에요. 스크린 리더는 이 태그들을 "랜드마크"로 읽어서, 페이지를 처음부터 다 듣지 않고 원하는 곳으로 바로 건너뛸 수 있게 해 줘요. 맨 위 `header`(배너)부터 `nav`(메뉴), `main`(본문), 맨 아래 `footer`(콘텐츠 정보)까지 페이지 전체가 랜드마크로 나뉘어 있어요.

| 태그 | 스크린 리더에서 | 이 사이트에서 |
| --- | --- | --- |
| `header` | "배너" 영역으로 알려 줌 | 로고·메뉴가 있는 맨 위 |
| `nav` (+ `aria-label="주요 메뉴"`) | "주요 메뉴 탐색" 영역으로 바로 이동 | 소개 · 기술 · 프로젝트 · 연락하기 링크 |
| `main` | "본문"으로 바로 이동. "본문으로 건너뛰기" 링크도 `#main`을 가리킴 | Hero부터 Contact까지 |
| `section` (+ `aria-labelledby`) | 섹션 제목(h2)을 이름으로 읽어 줌 | 소개, 기술 스택, 프로젝트, 연락하기 |
| `article` | 독립된 항목 하나로 읽어 줌 | 프로젝트 카드, 기술 묶음 |
| `footer` | "콘텐츠 정보" 영역으로 알려 줌 | 저작권, 소셜 링크 |
| `h1`~`h3` | 제목 목록만 모아 듣고 이동 가능 | h1 이름 → h2 섹션 → h3 카드 |
| `label for` / `alt` | 입력칸 이름, 사진 설명을 읽어 줌 | "이름", "이메일", 프로필 사진 설명 |

제가 정한 구조 기준은 이래요.
- 페이지 전체에 한 번 나오는 영역 → `header`, `main`, `footer`
- 메뉴 링크 묶음 → `nav` 안의 `ul > li > a`
- 네비게이션에서 이동할 수 있는 큰 주제 → `section` + `id` + `h2` 제목 (`aria-labelledby`로 제목과 연결)
- 독립된 콘텐츠 한 덩어리 → 프로젝트 카드 하나, 기술 묶음 하나를 `article`로
- 사진과 설명 → `figure`, 인용구 → `blockquote` + `figcaption`, "항목: 값" 목록 → `dl`, `dt`, `dd`
- 제목 단계는 `h1`(이름, 한 번) → `h2`(섹션) → `h3`(카드) 순서를 건너뛰지 않음

### 2. Flexbox와 Grid의 차이, 언제 무엇을 쓰는가
- **Flexbox는 1차원**(한 줄) 배치예요. 가로 또는 세로 한 방향으로 늘어놓고 간격과 정렬을 맞출 때 씁니다.
- **Grid는 2차원**(행과 열) 배치예요. 칸을 먼저 나누고 그 칸에 요소를 넣을 때 씁니다.
- Projects는 `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`로 만들어서 미디어 쿼리 없이도 화면 폭에 따라 1열 → 2열 → 3열로 자동으로 바뀌어요.
- 기준: **"한 줄로 흐르는가?" → Flexbox, "표처럼 칸이 있는가?" → Grid**. 영역별 선택 근거는 [Flexbox와 Grid: 어디에 무엇을 썼나](#flexbox와-grid-어디에-무엇을-썼나) 표에 있어요.

### 3. querySelector → addEventListener 흐름
1. `document.querySelector('#hamburger')`로 CSS 선택자를 써서 요소를 찾아 변수에 담고
2. `hamburger.addEventListener('click', handler)`로 "이 요소에서 click이 일어나면 handler를 실행해 줘"라고 등록하면
3. 사용자가 클릭할 때 브라우저가 `event` 객체와 함께 handler를 호출합니다.

여러 개는 `querySelectorAll`로 받아 `forEach`로 각각 등록했고(메뉴 앵커 링크),
나중에 생기는 요소(재시도 버튼, 필터 버튼)는 부모에 한 번만 등록하고 `event.target.closest()`로 누가 눌렸는지 확인하는 **이벤트 위임**을 썼어요. ([이벤트 위임](#이벤트-위임-나중에-생기는-버튼-처리) 참고)

### 4. 화살표 함수, 구조분해 할당, map/filter
- **화살표 함수** `(x) => x * 2`: 짧게 쓸 수 있어 콜백에 잘 맞아요. `map((repo) => ...)`, `addEventListener('click', () => ...)`
- **구조분해 할당**: 객체에서 필요한 값만 이름으로 꺼내요. API 데이터는 필드가 수십 개라 특히 편해요.
  ```js
  const { name, description, html_url: htmlUrl, stargazers_count: stars } = repo;
  const { scrollY } = window;
  entries.forEach(({ isIntersecting, target }) => { ... });
  ```
- **map**: 배열의 각 항목을 다른 모양으로 바꿔 새 배열을 만들어요. 저장소 객체 배열 → 카드 HTML 문자열 배열 → `join('')` → `innerHTML`
- **filter**: 조건에 맞는 항목만 남긴 새 배열을 만들어요. 포크 저장소 빼기, 선택한 언어만 남기기
- 둘 다 원래 배열을 바꾸지 않아서, 필터를 바꿔도 원본 `repos`는 그대로 남아 있어요. 단계별 책임은 [데이터 변환 단계](#데이터-변환-단계-api-응답--카드) 참고.

### 5. fetch + async/await, 로딩·성공·실패 UI
```js
const loadProjects = async () => {
  setProjectsState({ status: 'loading' });          // 요청 전: 스피너 + "로딩 중..."
  try {
    const response = await fetch(API_URL);           // 응답이 올 때까지 기다림
    if (response.status === 403) throw new Error(...);   // 레이트 리밋
    if (!response.ok) throw new Error(...);          // 그 밖의 서버 오류
    const data = await response.json();
    const ownRepos = data.filter(({ fork }) => !fork);
    setProjectsState({ status: ownRepos.length > 0 ? 'success' : 'empty', repos: ownRepos });
  } catch (error) {
    setProjectsState({ status: 'error', errorMessage: ... });  // 에러 + 다시 시도 버튼
  }
};
```
단계별로 나누면 이래요.

1. **요청 전** — 상태를 `loading`으로 → 스피너 표시
2. **요청** — `await fetch(API_URL)`로 응답을 기다림
3. **응답 확인** — `status`가 403/429면 한도 초과, 404면 사용자 없음, 그 밖에 `!response.ok`면 서버 오류로 보고 `throw`
4. **응답 처리** — `await response.json()` → 포크 제외 → 1개 이상이면 `success`, 0개면 `empty`
5. **오류** — 3단계의 `throw`와 네트워크 끊김(`TypeError`)은 모두 `catch`로 와서 `error` → 이유 + 다시 시도 버튼

- `fetch`는 404·403 같은 응답에도 에러를 던지지 않아서 `response.ok`와 `status`를 직접 확인해 `throw` 했어요. 경우별 메시지는 [API 오류 처리](#api-오류-처리) 표에 있어요.
- "다시 시도" 버튼은 `loadProjects()`를 다시 부를 뿐이에요. 상태가 다시 `loading`이 되면서 화면도 따라 바뀌어요.

### 6. 하나의 기능 = 이벤트 → 상태 변경 → DOM 업데이트
다크 모드를 예로 들면,
1. **이벤트**: 토글 버튼 `click`
2. **상태 변경**: `setTheme('dark')` → `themeState = { theme: 'dark' }`, `localStorage`에도 저장
3. **DOM 업데이트**: `renderTheme()`이 `<html data-theme="dark">`로 바꾸면 CSS의 `[data-theme="dark"]` 변수가 적용되어 페이지 전체 색이 바뀌고, `classList.toggle('dark-mode', true)`로 아이콘이 해 모양으로, 토글 버튼에는 `.active`가 붙음

햄버거 메뉴도 같은 흐름이에요.
1. **이벤트**: 햄버거 버튼 `click`
2. **상태 변경**: `setMenuOpen(true)` → `menuState = { isOpen: true }`
3. **DOM 업데이트**: `renderMenu()`가 메뉴와 버튼에 `classList.toggle('active', true)` → 메뉴가 펼쳐지고 버튼이 X 모양으로, `aria-expanded="true"`, 버튼 이름 "메뉴 닫기"

React에서는 3번을 React가 대신 해 줘요. `const [theme, setTheme] = useState('light')`에서 `setTheme`를 부르면 React가 컴포넌트를 다시 그립니다.
이 미션에서는 그 "다시 그리기"를 `render` 함수로 직접 만들어 본 셈이에요.

---

## Formspree 설정 (보너스)

지금은 `FORMSPREE_ID`가 비어 있어서, 제출하면 검증 후 성공 메시지만 보여 주고 실제 메일은 가지 않아요. (성공 메시지에 이 사실과 이메일 주소를 함께 안내해요.)

1. https://formspree.io 에 가입하고 **New Form**을 만듭니다. 받을 이메일은 `onecandy25@gmail.com`.
2. 만들어진 폼 주소 `https://formspree.io/f/xxxxxxxx`에서 `xxxxxxxx` 부분을 복사합니다.
3. `js/app.js`의 `initContactForm()` 맨 위 `const FORMSPREE_ID = '';`를 `const FORMSPREE_ID = 'xxxxxxxx';`로 바꾸고 커밋·푸시합니다.
4. 처음 제출하면 Formspree가 확인 메일을 보내요. 메일의 확인 버튼을 누르면 그 뒤부터 메일이 옵니다.

---

## GitHub API 사용 시 주의사항

- 인증 없이 호출하면 **IP당 시간당 60회**까지만 요청할 수 있어요. 개발 중에 새로고침을 너무 자주 하지 않도록 했어요.
- 한도를 넘으면 GitHub가 **403**을 보내고, 이때 에러 상태 UI("프로젝트를 불러올 수 없습니다" + 다시 시도 가능 시각 + 다시 시도 버튼)가 표시돼요.
- 내 저장소만 보여 주기 위해 포크한 저장소는 `filter`로 뺐어요.
- 카드 설명은 GitHub 저장소의 **About → Description**에서 가져와요. 설명을 적어 두면 카드에도 바로 나와요.

---

## 코드 규칙 확인

- `var` 0개, HTML `onclick` 0개, 인라인 `style="..."` 0개
- JS는 `js/app.js` 하나를 `defer`로 연결
- API에서 받은 글자는 `escapeHTML`로 바꾼 뒤 `innerHTML`에 넣어 HTML이 섞여 들어오지 않게 함

## 접근성

- 키보드 사용자를 위한 "본문으로 건너뛰기" 링크, 포커스 표시(`:focus-visible`)
- 햄버거 버튼 `aria-expanded`·`aria-controls`, 다크 모드 버튼 `aria-pressed`, Esc로 메뉴 닫기
- 프로젝트 상태 영역 `aria-live`, 폼 에러 `aria-invalid`·`aria-describedby`
- 운영체제의 "동작 줄이기" 설정(`prefers-reduced-motion`)이면 애니메이션·타이핑 효과를 멈춤

---

## 제출물

- GitHub 저장소: https://github.com/stnh34/portfolio
- 배포 사이트: https://stnh34.github.io/portfolio/
- 스크린샷: 이 README의 [스크린샷](#스크린샷) (데스크톱 / 모바일 / 다크 모드)
