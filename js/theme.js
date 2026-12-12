/* =========================================================
   다크 모드
   흐름: [토글 클릭] → [테마 상태 변경] → [<html data-theme> 갱신 = 전체 화면 스타일 변경]
   - 사용자가 고른 테마는 localStorage에 저장해 새로고침 후에도 유지한다
   - 저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다 (보너스)
   ========================================================= */
(() => {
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

    root.setAttribute('data-theme', theme);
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
})();
