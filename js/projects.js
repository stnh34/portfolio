/* =========================================================
   Projects: GitHub API 연동
   흐름: [API 호출] → [loading → success / empty / error 상태 변경] → [Projects 섹션 다시 그리기]
         [필터 버튼 클릭] → [filter 상태 변경] → [카드 목록 다시 그리기] (보너스)
   - fetch + async/await로 요청하고 try/catch로 에러를 처리한다
   - 인증 없이 호출하면 시간당 60회 제한이 있다. 초과하면 403 응답 → 에러 상태 UI
   ========================================================= */
(() => {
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
})();
