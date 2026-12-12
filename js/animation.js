/* =========================================================
   애니메이션
   1) 스크롤 애니메이션: Intersection Observer로 .reveal 요소가
      화면에 20% 이상 보이면 .is-visible을 붙인다 (threshold 0.2)
   2) 타이핑 효과 (보너스): Hero 문구를 한 글자씩 쓰고 지운다
   ========================================================= */
(() => {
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
})();
