/* =========================================================
   한나희 포트폴리오 - app.js
   사이트의 모든 동작을 이 파일 하나에 모았다. (index.html에서 defer로 연결)

   구성
     1. 다크 모드            initTheme()
     2. 네비게이션 & 스크롤  initNavigation()
     3. 애니메이션           initAnimations()
     4. Projects (GitHub API) initProjects()
     5. Contact 폼           initContactForm()
     6. 실행                 맨 아래에서 위 함수들을 차례로 호출

   모든 기능은 같은 흐름으로 만들었다.
     [이벤트] → [상태 변경: setXxx()] → [화면 업데이트: renderXxx()]
   기능마다 init 함수로 감싸서 변수 이름(state 등)이 서로 섞이지 않게 했다.
   ========================================================= */

/* =========================================================
   1. 다크 모드
   흐름: [토글 클릭] → [테마 상태 변경] → [화면 업데이트]
   화면 업데이트는 두 가지를 같은 상태(themeState)로 함께 바꾼다.
     - 속성: <html data-theme="dark">  → CSS 변수(색상)가 다크 모드 값으로 바뀜
     - 클래스: <html class="dark-mode">, 토글 버튼 .active → classList.toggle로 관리,
               아이콘(달/해) 전환과 버튼 눌림 표시에 쓰임
   - 사용자가 고른 테마는 localStorage에 저장해 새로고침 후에도 유지한다
   - 저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다 (보너스)
   ========================================================= */
const initTheme = () => {
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const toggleButton = document.querySelector('#theme-toggle');
  const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  // JS가 동작한다는 표시. 스크롤 애니메이션 CSS가 이 클래스가 있을 때만 적용된다
  root.classList.add('js');

  // localStorage는 브라우저 설정에 따라 막혀 있을 수 있어 try/catch로 감싼다
  const getSavedTheme = () => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // 저장할 수 없어도 현재 화면의 테마 전환은 그대로 동작한다
    }
  };

  const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');

  // ① 상태: 현재 테마
  let themeState = {
    theme: getSavedTheme() ?? getSystemTheme(),
  };

  // ③ 렌더링: 상태를 화면에 반영한다
  const renderTheme = () => {
    const { theme } = themeState;
    const isDark = theme === 'dark';

    // 속성: CSS 변수(색상) 전환
    root.setAttribute('data-theme', theme);

    // 클래스: 테마 상태를 클래스로도 반영 (아이콘 전환, 버튼 눌림 표시)
    root.classList.toggle('dark-mode', isDark);
    toggleButton.classList.toggle('active', isDark);

    toggleButton.setAttribute('aria-pressed', String(isDark));
    toggleButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  // ② 상태 변경 함수: 상태를 바꾸면 항상 renderTheme()을 다시 부른다
  const setTheme = (nextTheme) => {
    themeState = { ...themeState, theme: nextTheme };
    renderTheme();
  };

  // 이벤트: 토글 버튼 클릭
  toggleButton.addEventListener('click', () => {
    const nextTheme = themeState.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    saveTheme(nextTheme);
  });

  // 이벤트: 시스템 테마가 바뀌었을 때 (사용자가 직접 고른 적이 없을 때만 따라간다)
  systemDarkQuery.addEventListener('change', (event) => {
    if (getSavedTheme()) return;
    setTheme(event.matches ? 'dark' : 'light');
  });

  // 처음 한 번 그리기
  renderTheme();
};

/* =========================================================
   2. 네비게이션 & 스크롤 인터랙션
   1) 햄버거 메뉴 토글      [클릭] → [메뉴 상태 변경] → [.active 클래스 토글]
   2) 부드러운 스크롤       [메뉴 클릭] → 기본 이동 막고 해당 섹션으로 부드럽게 이동
   3) 네비게이션 스타일 변경 [스크롤 60px 이상] → 헤더에 .scrolled
   4) 스크롤 탑 버튼        [스크롤 300px 이상] → 버튼에 .visible, 클릭 시 맨 위로
   ========================================================= */
const initNavigation = () => {
  const NAV_SCROLL_THRESHOLD = 60;   // 네비게이션 배경이 바뀌는 기준(px)
  const SCROLL_TOP_THRESHOLD = 300;  // 스크롤 탑 버튼이 나타나는 기준(px)
  const TABLET_MIN_WIDTH = 768;

  const header = document.querySelector('.site-header');
  const hamburger = document.querySelector('#hamburger');
  const navMenu = document.querySelector('#nav-menu');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const scrollTopButton = document.querySelector('#scroll-top');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const getScrollBehavior = () => (reducedMotionQuery.matches ? 'auto' : 'smooth');

  /* ---------- 1. 햄버거 메뉴 ---------- */
  let menuState = { isOpen: false };

  const renderMenu = () => {
    const { isOpen } = menuState;

    navMenu.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  const setMenuOpen = (isOpen) => {
    menuState = { ...menuState, isOpen };
    renderMenu();
  };

  hamburger.addEventListener('click', () => {
    setMenuOpen(!menuState.isOpen);
  });

  // Esc 키로 메뉴 닫기
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuState.isOpen) {
      setMenuOpen(false);
      hamburger.focus();
    }
  });

  // 화면이 태블릿 크기 이상으로 넓어지면 열려 있던 모바일 메뉴를 닫는다
  window.addEventListener('resize', () => {
    if (window.innerWidth >= TABLET_MIN_WIDTH && menuState.isOpen) {
      setMenuOpen(false);
    }
  });

  /* ---------- 2. 부드러운 스크롤 ---------- */
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      const target = targetId.length > 1 ? document.querySelector(targetId) : null;
      if (!target) return;

      event.preventDefault(); // 앵커의 기본 동작(순간 이동)을 막는다
      target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      history.pushState(null, '', targetId);
      setMenuOpen(false);
    });
  });

  /* ---------- 3 & 4. 스크롤 위치에 따른 변화 ---------- */
  const handleScroll = () => {
    const { scrollY } = window;

    if (scrollY >= NAV_SCROLL_THRESHOLD) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (scrollY >= SCROLL_TOP_THRESHOLD) {
      scrollTopButton.classList.add('visible');
    } else {
      scrollTopButton.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // 새로고침 시 이미 스크롤된 위치일 수 있으므로 처음에도 한 번 실행

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
  });
};

/* =========================================================
   3. 애니메이션
   1) 스크롤 애니메이션: Intersection Observer로 .reveal 요소가
      화면에 20% 이상 보이면 .is-visible을 붙인다 (threshold 0.2)
   2) 타이핑 효과 (보너스): Hero 문구를 한 글자씩 쓰고 지운다
   ========================================================= */
const initAnimations = () => {
  const REVEAL_THRESHOLD = 0.2;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. 스크롤 애니메이션 ---------- */
  const revealTargets = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target); // 한 번 나타난 요소는 더 지켜볼 필요가 없다
      });
    },
    { threshold: REVEAL_THRESHOLD }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));

  /* ---------- 2. 타이핑 효과 ---------- */
  const typingTarget = document.querySelector('#typing-text');
  const phrases = [
    '미술교육을 전공하고 있어요.',
    '웹을 디자인하고 직접 코딩해요.',
    '중등 컴퓨터 · 미술 교사를 꿈꿔요.',
  ];

  const TYPE_SPEED = 110;    // 한 글자 쓰는 간격(ms)
  const DELETE_SPEED = 45;   // 한 글자 지우는 간격(ms)
  const HOLD_TIME = 1800;    // 다 쓴 뒤 멈춰 있는 시간(ms)

  // 움직임 줄이기 설정이면 첫 문구만 바로 보여 준다
  if (reducedMotionQuery.matches) {
    typingTarget.textContent = phrases[0];
    return;
  }

  let typingState = { phraseIndex: 0, charCount: 0, isDeleting: false };

  const renderTyping = () => {
    const { phraseIndex, charCount } = typingState;
    typingTarget.textContent = phrases[phraseIndex].slice(0, charCount);
  };

  const tick = () => {
    const { phraseIndex, charCount, isDeleting } = typingState;
    const currentPhrase = phrases[phraseIndex];
    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && charCount === currentPhrase.length) {
      // 다 썼으면 잠시 멈췄다가 지우기 시작
      typingState = { ...typingState, isDeleting: true };
      delay = HOLD_TIME;
    } else if (isDeleting && charCount === 0) {
      // 다 지웠으면 다음 문구로
      typingState = {
        phraseIndex: (phraseIndex + 1) % phrases.length,
        charCount: 0,
        isDeleting: false,
      };
    } else {
      typingState = { ...typingState, charCount: charCount + (isDeleting ? -1 : 1) };
    }

    renderTyping();
    setTimeout(tick, delay);
  };

  tick();
};

/* =========================================================
   4. Projects: GitHub API 연동
   흐름: [API 호출] → [loading → success / empty / error 상태 변경] → [Projects 섹션 다시 그리기]
         [필터 버튼 클릭] → [filter 상태 변경] → [카드 목록 다시 그리기] (보너스)
   - fetch + async/await로 요청하고 try/catch로 에러를 처리한다
   - 인증 없이 호출하면 시간당 60회 제한이 있다. 초과하면 403 응답 → 에러 상태 UI
   ========================================================= */
const initProjects = () => {
  const GITHUB_USERNAME = 'stnh34';
  const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
  const ALL = 'all';
  const NO_LANGUAGE = '기타';

  const statusBox = document.querySelector('#projects-status');
  const grid = document.querySelector('#projects-grid');
  const filterBar = document.querySelector('#project-filters');

  // ① 상태
  // status: 'loading' | 'success' | 'empty' | 'error'
  let projectsState = {
    status: 'loading',
    repos: [],
    filter: ALL,
    errorMessage: '',
  };

  /* ---------- 도우미 함수 ---------- */

  // API 데이터를 innerHTML에 넣기 전에 HTML 특수문자를 바꿔 안전하게 만든다
  const escapeHTML = (value) =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const getLanguage = ({ language }) => language ?? NO_LANGUAGE;

  // 'Jupyter Notebook' → 'jupyter-notebook', 'C++' → 'cpp' (CSS 클래스 이름용)
  const toClassName = (language) =>
    language.toLowerCase().replaceAll('++', 'pp').replaceAll('#', 'sharp').replace(/[^a-z0-9]+/g, '-');

  const formatDate = (isoString) =>
    new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(isoString));

  const getRateLimitMessage = (resetHeader) => {
    if (!resetHeader) return 'GitHub API 요청 한도(시간당 60회)를 넘었어요. 잠시 후 다시 시도해 주세요.';
    const resetTime = new Date(Number(resetHeader) * 1000).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `GitHub API 요청 한도(시간당 60회)를 넘었어요. ${resetTime} 이후에 다시 시도해 주세요.`;
  };

  /* ---------- 카드 HTML 만들기 (템플릿 리터럴 + 구조분해 할당) ---------- */
  const createCardHTML = (repo) => {
    const {
      name,
      description,
      html_url: htmlUrl,
      homepage,
      stargazers_count: stars,
      pushed_at: pushedAt,
    } = repo;
    const language = getLanguage(repo);

    return `
      <article class="card">
        <h3 class="card__title">
          <a href="${escapeHTML(htmlUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
        </h3>
        <p class="card__desc">${description ? escapeHTML(description) : '아직 설명이 없는 저장소예요.'}</p>
        <ul class="card__meta">
          <li><span class="lang-dot lang-${toClassName(language)}" aria-hidden="true"></span>${escapeHTML(language)}</li>
          <li><span aria-hidden="true">★</span> Stars: ${stars}</li>
          <li><time datetime="${escapeHTML(pushedAt)}">${formatDate(pushedAt)} 업데이트</time></li>
        </ul>
        <div class="card__links">
          <a class="card__link" href="${escapeHTML(htmlUrl)}" target="_blank" rel="noopener noreferrer">코드 보기</a>
          ${homepage ? `<a class="card__link" href="${escapeHTML(homepage)}" target="_blank" rel="noopener noreferrer">사이트 보기</a>` : ''}
        </div>
      </article>
    `;
  };

  /* ---------- ③ 렌더링 ---------- */
  const renderFilters = () => {
    const { repos, filter } = projectsState;
    // 저장소들의 언어 목록을 중복 없이 뽑는다
    const languages = [ALL, ...new Set(repos.map(getLanguage))];

    filterBar.innerHTML = languages
      .map((language) => {
        const label = language === ALL ? '전체' : language;
        return `<button type="button" class="filter-btn" data-filter="${escapeHTML(language)}" aria-pressed="${language === filter}">${escapeHTML(label)}</button>`;
      })
      .join('');
  };

  const renderProjects = () => {
    const { status, repos, filter, errorMessage } = projectsState;

    statusBox.classList.remove('is-error');
    statusBox.innerHTML = '';
    grid.innerHTML = '';
    filterBar.hidden = status !== 'success';

    if (status === 'loading') {
      statusBox.innerHTML = `
        <div class="spinner" aria-hidden="true"></div>
        <p class="status__title">로딩 중...</p>
      `;
      return;
    }

    if (status === 'error') {
      statusBox.classList.add('is-error');
      statusBox.innerHTML = `
        <p class="status__title">프로젝트를 불러올 수 없습니다.</p>
        <p class="status__detail"></p>
        <button type="button" class="btn btn--primary" data-action="retry">다시 시도</button>
      `;
      statusBox.querySelector('.status__detail').textContent = errorMessage;
      return;
    }

    if (status === 'empty') {
      statusBox.innerHTML = '<p class="status__title">표시할 프로젝트가 없습니다.</p>';
      return;
    }

    // success: filter로 고른 언어의 저장소만 → map으로 카드 HTML로 변환
    const visibleRepos = filter === ALL ? repos : repos.filter((repo) => getLanguage(repo) === filter);

    renderFilters();
    grid.innerHTML = visibleRepos.map(createCardHTML).join('');
  };

  // ② 상태 변경 함수: 상태를 바꾸고 항상 다시 그린다
  const setProjectsState = (nextState) => {
    projectsState = { ...projectsState, ...nextState };
    renderProjects();
  };

  /* ---------- 데이터 가져오기 (fetch + async/await + try/catch) ---------- */
  const loadProjects = async () => {
    setProjectsState({ status: 'loading', errorMessage: '' });

    try {
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      // 403/429: 요청 한도 초과
      if (response.status === 403 || response.status === 429) {
        throw new Error(getRateLimitMessage(response.headers.get('X-RateLimit-Reset')));
      }

      if (response.status === 404) {
        throw new Error(`GitHub 사용자 '${GITHUB_USERNAME}'을(를) 찾을 수 없어요.`);
      }

      if (!response.ok) {
        throw new Error(`GitHub 서버가 응답하지 않아요. (오류 코드 ${response.status})`);
      }

      const data = await response.json();

      // 포크한 저장소는 빼고 내가 만든 저장소만 보여 준다 (filter)
      const ownRepos = data.filter(({ fork }) => !fork);

      setProjectsState({
        status: ownRepos.length > 0 ? 'success' : 'empty',
        repos: ownRepos,
        filter: ALL,
      });
    } catch (error) {
      // fetch 자체가 실패하면(네트워크 끊김 등) TypeError가 난다
      const errorMessage =
        error instanceof TypeError ? '네트워크 연결을 확인한 뒤 다시 시도해 주세요.' : error.message;
      setProjectsState({ status: 'error', errorMessage });
    }
  };

  /* ---------- 이벤트 ---------- */
  // 재시도 버튼은 나중에 그려지므로, 부모(statusBox)에서 클릭을 받아 처리한다 (이벤트 위임)
  statusBox.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="retry"]')) {
      loadProjects();
    }
  });

  // 필터 버튼 클릭 → filter 상태 변경 → 목록 다시 그리기
  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    setProjectsState({ filter: button.dataset.filter });
  });

  loadProjects();
};

/* =========================================================
   5. Contact 폼
   흐름: [입력/제출] → [값·에러·전송 상태 변경] → [에러 메시지 표시/숨김, 결과 메시지 표시]
   - 필수값 검증 + 이메일 형식 검증
   - 에러 메시지는 각 입력 필드 바로 아래에 표시
   - 제출 시 event.preventDefault()로 새로고침을 막고 성공 메시지를 보여 준다
   - (보너스) FORMSPREE_ID를 넣으면 Formspree로 실제 이메일이 전송된다
   ========================================================= */
const initContactForm = () => {
  // https://formspree.io 에서 폼을 만들면 받는 ID (예: 'xyzabcde')
  // 비워 두면 실제 전송 없이 성공 메시지만 보여 준다
  const FORMSPREE_ID = '';
  const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;
  const CONTACT_EMAIL = 'onecandy25@gmail.com';
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const form = document.querySelector('#contact-form');
  const inputs = form.querySelectorAll('.field__input');
  const submitButton = form.querySelector('.contact-form__submit');
  const statusMessage = document.querySelector('#form-status');

  const EMPTY_VALUES = { name: '', email: '', message: '' };

  // ① 상태
  // status: 'idle' | 'invalid' | 'sending' | 'success' | 'failed'
  let formState = {
    values: { ...EMPTY_VALUES },
    errors: {},
    touched: {},   // 사용자가 한 번이라도 건드린(포커스를 떠난) 필드
    status: 'idle',
  };

  /* ---------- 검증 ---------- */
  const validate = ({ name, email, message }) => {
    const errors = {};

    if (!name.trim()) errors.name = '이름을 입력해 주세요.';

    if (!email.trim()) {
      errors.email = '이메일을 입력해 주세요.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = '이메일 형식이 올바르지 않아요. 예: name@example.com';
    }

    if (!message.trim()) errors.message = '메시지를 입력해 주세요.';

    return errors;
  };

  const STATUS_TEXT = {
    idle: '',
    invalid: '빨간색으로 표시된 칸을 확인해 주세요.',
    sending: '',
    success: FORMSPREE_ID
      ? '메시지를 보냈어요. 확인하고 이메일로 답장할게요.'
      : `메시지가 정상적으로 제출됐어요. (지금은 실제 메일 전송 연동 전이라, 급한 일은 ${CONTACT_EMAIL} 으로 보내 주세요.)`,
    failed: `메시지를 보내지 못했어요. 잠시 후 다시 시도하거나 ${CONTACT_EMAIL} 으로 보내 주세요.`,
  };

  /* ---------- ③ 렌더링 ---------- */
  const renderForm = () => {
    const { errors, touched, status } = formState;

    inputs.forEach((input) => {
      const { name } = input;
      const errorText = touched[name] ? errors[name] ?? '' : '';
      const errorElement = form.querySelector(`#${name}-error`);

      errorElement.textContent = errorText;
      if (errorText) {
        input.classList.add('is-invalid');
      } else {
        input.classList.remove('is-invalid');
      }
      input.setAttribute('aria-invalid', String(Boolean(errorText)));
    });

    submitButton.disabled = status === 'sending';
    submitButton.textContent = status === 'sending' ? '보내는 중...' : '메시지 보내기';

    statusMessage.textContent = STATUS_TEXT[status];
    statusMessage.classList.toggle('is-success', status === 'success');
    statusMessage.classList.toggle('is-error', status === 'invalid' || status === 'failed');
  };

  // ② 상태 변경 함수
  const setFormState = (nextState) => {
    formState = { ...formState, ...nextState };
    renderForm();
  };

  /* ---------- 전송 ---------- */
  const sendMessage = async (values) => {
    if (!FORMSPREE_ID) {
      // 연동 전: 전송하는 척 잠깐 기다렸다가 성공 처리
      await new Promise((resolve) => setTimeout(resolve, 600));
      return;
    }

    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (!response.ok) throw new Error(`Formspree 응답 오류 (${response.status})`);
  };

  /* ---------- 이벤트 ---------- */
  // input: 글자를 입력할 때마다 값과 에러를 다시 계산한다
  form.addEventListener('input', (event) => {
    const { name, value } = event.target;
    if (!(name in EMPTY_VALUES)) return;

    const values = { ...formState.values, [name]: value };
    setFormState({
      values,
      errors: validate(values),
      status: formState.status === 'sending' ? 'sending' : 'idle',
    });
  });

  // focusout: 입력칸을 떠나면 그 칸을 '건드림'으로 표시해 에러를 보여 준다
  // (입력 도중에는 에러를 띄우지 않기 위해)
  form.addEventListener('focusout', (event) => {
    const { name } = event.target;
    if (!(name in EMPTY_VALUES)) return;

    setFormState({ touched: { ...formState.touched, [name]: true } });
  });

  // submit: 기본 제출(새로고침)을 막고 검증 → 전송
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const values = {
      name: form.elements.name.value,
      email: form.elements.email.value,
      message: form.elements.message.value,
    };
    const errors = validate(values);
    const touched = { name: true, email: true, message: true };

    if (Object.keys(errors).length > 0) {
      setFormState({ values, errors, touched, status: 'invalid' });
      const [firstInvalidName] = Object.keys(errors);
      form.elements[firstInvalidName].focus();
      return;
    }

    setFormState({ values, errors, touched, status: 'sending' });

    try {
      await sendMessage(values);
      form.reset();
      setFormState({ values: { ...EMPTY_VALUES }, errors: {}, touched: {}, status: 'success' });
    } catch (error) {
      setFormState({ status: 'failed' });
    }
  });

  renderForm();
};

/* =========================================================
   6. 실행
   defer로 연결했기 때문에 이 시점에는 HTML이 모두 준비되어 있다.
   다크 모드를 가장 먼저 실행해 화면 색이 처음부터 맞게 보이도록 한다.
   ========================================================= */
initTheme();
initNavigation();
initAnimations();
initProjects();
initContactForm();
