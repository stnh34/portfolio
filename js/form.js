/* =========================================================
   Contact 폼
   흐름: [입력/제출] → [값·에러·전송 상태 변경] → [에러 메시지 표시/숨김, 결과 메시지 표시]
   - 필수값 검증 + 이메일 형식 검증
   - 에러 메시지는 각 입력 필드 바로 아래에 표시
   - 제출 시 event.preventDefault()로 새로고침을 막고 성공 메시지를 보여 준다
   - (보너스) FORMSPREE_ID를 넣으면 Formspree로 실제 이메일이 전송된다
   ========================================================= */
(() => {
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
})();
