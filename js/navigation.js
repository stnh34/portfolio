/* =========================================================
   네비게이션 & 스크롤 인터랙션
   1) 햄버거 메뉴 토글      [클릭] → [메뉴 상태 변경] → [.active 클래스 토글]
   2) 부드러운 스크롤       [메뉴 클릭] → 기본 이동 막고 해당 섹션으로 부드럽게 이동
   3) 네비게이션 스타일 변경 [스크롤 60px 이상] → 헤더에 .scrolled
   4) 스크롤 탑 버튼        [스크롤 300px 이상] → 버튼에 .visible, 클릭 시 맨 위로
   ========================================================= */
(() => {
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
})();
