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
│   └── style.css           # 전체 스타일 (변수 → 기본 → 섹션별 → 태블릿 → 데스크톱 순서)
├── js/
│   ├── theme.js            # 다크 모드 + localStorage + 시스템 설정 감지
│   ├── navigation.js       # 햄버거 메뉴, 부드러운 스크롤, 네비 배경 변경, 스크롤 탑 버튼
│   ├── animation.js        # 스크롤 애니메이션(Intersection Observer), 타이핑 효과
│   ├── projects.js         # GitHub API 연동, 로딩/성공/에러/빈 상태, 언어별 필터
│   └── form.js             # 문의 폼 유효성 검사, 전송(Formspree)
├── images/
│   ├── profile.jpg         # 프로필 사진
│   ├── favicon.svg         # 탭 아이콘
│   └── screenshots/        # README 스크린샷
├── .vscode/                # Live Server 권장 확장 · 설정
└── README.md
```

JavaScript는 기능별로 파일을 나누고, 모두 `<head>`에서 `defer`로 연결했어요.
`defer`를 쓰면 HTML을 다 읽은 뒤 적힌 순서대로 실행되기 때문에 `querySelector`로 요소를 바로 찾을 수 있어요.
각 파일은 `(() => { ... })();` 즉시 실행 함수로 감싸서 파일끼리 변수 이름이 겹치지 않게 했습니다.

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
- [x] 외부 스타일시트(`css/style.css`)와 JavaScript 파일을 HTML에 연결
- [x] VS Code + Live Server 개발 환경 (`.vscode/extensions.json`에 Live Server 권장 등록)

### HTML 구조 (시맨틱 마크업)
- [x] `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- [x] Hero(인사말, CTA 버튼) / About(자기소개, 프로필 이미지) / Skills(기술 스택) / Projects(GitHub API 카드) / Contact(문의 폼) / Footer(저작권, 소셜 링크)
- [x] 네비게이션의 앵커 링크(`#about`, `#skills`, `#projects`, `#contact`)로 각 섹션 이동
- [x] 모든 이미지에 의미 있는 `alt` 속성
- [x] 폼 `<label for="...">` ↔ `<input id="...">` 연결

### CSS 스타일링
- [x] 외부 스타일시트 `css/style.css`
- [x] `:root`에 색상·폰트·간격 변수 정의
- [x] `[data-theme="dark"]`에 다크 모드 변수 별도 정의
- [x] 네비게이션: Flexbox (로고 왼쪽, 메뉴 오른쪽)
- [x] Projects 카드: Grid `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`
- [x] 모바일 퍼스트 작성, 브레이크포인트 768px(태블릿) · 1024px(데스크톱)
- [x] 모바일(767px 이하)에서 메뉴가 숨겨지고 햄버거 버튼 표시
- [x] 버튼·카드 hover 효과 + transition, 카드 box-shadow

### JavaScript 기초
- [x] 모든 JS 파일 `defer`로 연결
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
- [x] 다크 모드 — 토글로 전환, `localStorage`에 저장되어 새로고침 후에도 유지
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
| 스크롤 탑 버튼이 나타나는 스크롤 위치 | **300px** | `js/navigation.js` → `SCROLL_TOP_THRESHOLD` |
| 네비게이션 배경이 바뀌는 스크롤 위치 | **60px** | `js/navigation.js` → `NAV_SCROLL_THRESHOLD` |
| Intersection Observer 임계값 | **0.2** (요소가 20% 보이면 애니메이션) | `js/animation.js` → `REVEAL_THRESHOLD` |
| 브레이크포인트 | **768px**(태블릿), **1024px**(데스크톱) | `css/style.css` 15·16번 영역 |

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

이벤트 핸들러는 DOM을 직접 건드리지 않고 **상태만 바꿉니다**. 화면은 `render()`만 바꿔요.
그래서 "화면이 왜 이렇게 보이지?"가 궁금하면 상태 객체만 보면 됩니다. 이게 React의 `useState` + 렌더링과 같은 구조예요.

| # | 이벤트 | 상태 변경 | 화면 업데이트 | 파일 |
| --- | --- | --- | --- | --- |
| 1 | 다크 모드 토글 클릭 | `themeState.theme`: `'light'` ↔ `'dark'` | `<html data-theme>` 변경 → CSS 변수가 바뀌어 전체 색상 변경, 아이콘·`aria-label` 변경 | `theme.js` |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectsState.status`: `'loading'` → `'success'` · `'empty'` · `'error'` | 스피너 / 카드 리스트 / 빈 상태 / 에러 메시지 + 재시도 버튼 | `projects.js` |
| 3 | 폼 입력(`input`) · 칸 벗어남(`focusout`) · 제출(`submit`) | `formState.values`, `errors`, `touched`, `status` | 필드 아래 에러 메시지 표시/숨김, 빨간 테두리, 버튼 "보내는 중...", 성공 메시지 | `form.js` |
| 4 | 언어 필터 버튼 클릭 | `projectsState.filter`: `'all'` → `'Python'` 등 | 해당 언어 카드만 다시 그리고 버튼 눌림 표시 | `projects.js` |
| 5 | 햄버거 버튼 클릭 | `menuState.isOpen`: `true` ↔ `false` | 메뉴·버튼에 `.active` 토글, `aria-expanded` 변경 | `navigation.js` |

---

## 과제 목표 정리 — 스스로 설명하기

### 1. 시맨틱 태그를 쓴 이유와 구조 설계 기준
`div`만 쓰면 브라우저·검색엔진·스크린 리더가 "이 영역이 무엇인지" 알 수 없어요.
`header`(사이트 머리), `nav`(이동 메뉴), `main`(본문, 페이지에 하나), `section`(제목이 있는 주제 묶음), `article`(혼자 떼어 내도 뜻이 통하는 콘텐츠), `footer`(사이트 꼬리)를 쓰면 구조 자체가 의미를 가집니다.

제가 정한 기준은 이래요.
- 페이지 전체에 한 번 나오는 영역 → `header`, `main`, `footer`
- 메뉴 링크 묶음 → `nav` 안의 `ul > li > a`
- 네비게이션에서 이동할 수 있는 큰 주제 → `section` + `id` + `h2` 제목 (`aria-labelledby`로 제목과 연결)
- 독립된 콘텐츠 한 덩어리 → 프로젝트 카드 하나, 기술 묶음 하나를 `article`로
- 사진과 설명 → `figure`, 인용구 → `blockquote` + `figcaption`, "항목: 값" 목록 → `dl`, `dt`, `dd`
- 제목 단계는 `h1`(이름, 한 번) → `h2`(섹션) → `h3`(카드) 순서를 건너뛰지 않음

### 2. Flexbox와 Grid의 차이, 언제 무엇을 쓰는가
- **Flexbox는 1차원**(한 줄) 배치예요. 가로 또는 세로 한 방향으로 늘어놓고 간격과 정렬을 맞출 때 씁니다.
  → 네비게이션(로고 ↔ 메뉴 ↔ 버튼), 버튼 묶음, 기술 칩, 카드 안 링크, 푸터
- **Grid는 2차원**(행과 열) 배치예요. 칸을 먼저 나누고 그 칸에 요소를 넣을 때 씁니다.
  → 프로젝트 카드 목록, About(사진 | 글), Skills 3열, Contact(안내 | 폼)
- Projects는 `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`로 만들어서 미디어 쿼리 없이도 화면 폭에 따라 1열 → 2열 → 3열로 자동으로 바뀌어요.
- 기준: **"한 줄로 흐르는가?" → Flexbox, "표처럼 칸이 있는가?" → Grid**

### 3. querySelector → addEventListener 흐름
1. `document.querySelector('#hamburger')`로 CSS 선택자를 써서 요소를 찾아 변수에 담고
2. `hamburger.addEventListener('click', handler)`로 "이 요소에서 click이 일어나면 handler를 실행해 줘"라고 등록하면
3. 사용자가 클릭할 때 브라우저가 `event` 객체와 함께 handler를 호출합니다.

여러 개는 `querySelectorAll`로 받아 `forEach`로 각각 등록했고(메뉴 앵커 링크),
나중에 생기는 요소(재시도 버튼, 필터 버튼)는 부모에 한 번만 등록하고 `event.target.closest()`로 누가 눌렸는지 확인하는 **이벤트 위임**을 썼어요.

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
- 둘 다 원래 배열을 바꾸지 않아서, 필터를 바꿔도 원본 `repos`는 그대로 남아 있어요.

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
- `fetch`는 404·403 같은 응답에도 에러를 던지지 않아서 `response.ok`와 `status`를 직접 확인해 `throw` 했어요.
- 인터넷이 끊기면 `fetch`가 `TypeError`를 던지므로 "네트워크 연결을 확인해 주세요"로 바꿔 보여 줘요.
- 403이면 응답 헤더 `X-RateLimit-Reset`을 읽어 "몇 시 이후에 다시 시도"를 안내해요.
- "다시 시도" 버튼은 `loadProjects()`를 다시 부를 뿐이에요. 상태가 다시 `loading`이 되면서 화면도 따라 바뀌어요.

### 6. 하나의 기능 = 이벤트 → 상태 변경 → DOM 업데이트
다크 모드를 예로 들면,
1. **이벤트**: 토글 버튼 `click`
2. **상태 변경**: `setTheme('dark')` → `themeState = { theme: 'dark' }`, `localStorage`에도 저장
3. **DOM 업데이트**: `renderTheme()`이 `<html data-theme="dark">`로 바꾸면 CSS의 `[data-theme="dark"]` 변수가 적용되어 페이지 전체 색이 바뀜

React에서는 3번을 React가 대신 해 줘요. `const [theme, setTheme] = useState('light')`에서 `setTheme`를 부르면 React가 컴포넌트를 다시 그립니다.
이 미션에서는 그 "다시 그리기"를 `render` 함수로 직접 만들어 본 셈이에요.

---

## Formspree 설정 (보너스)

지금은 `FORMSPREE_ID`가 비어 있어서, 제출하면 검증 후 성공 메시지만 보여 주고 실제 메일은 가지 않아요. (성공 메시지에 이 사실과 이메일 주소를 함께 안내해요.)

1. https://formspree.io 에 가입하고 **New Form**을 만듭니다. 받을 이메일은 `onecandy25@gmail.com`.
2. 만들어진 폼 주소 `https://formspree.io/f/xxxxxxxx`에서 `xxxxxxxx` 부분을 복사합니다.
3. `js/form.js` 맨 위의 `const FORMSPREE_ID = '';`를 `const FORMSPREE_ID = 'xxxxxxxx';`로 바꾸고 커밋·푸시합니다.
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
- 모든 JS는 `defer`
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
