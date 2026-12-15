const feedbackForm = document.querySelector('.feedback-form');
const opinionInput = document.querySelector('#feedback-opinion');
const opinionError = document.querySelector('#feedback-error');
let hasLeftOpinion = false;

function validateOpinion() {
  const length = Array.from(opinionInput.value.trim()).length;
  let message = '';

  if (length > 1000) {
    message = '의견은 1,000자 이내로 입력해 주세요.';
  } else if (hasLeftOpinion && length === 0) {
    message = '의견을 입력해 주세요.';
  }

  if (message) {
    opinionInput.setAttribute('aria-invalid', 'true');
  } else {
    opinionInput.removeAttribute('aria-invalid');
  }

  if (opinionError.textContent !== message) {
    opinionError.textContent = message;
  }
}

opinionInput.addEventListener('input', validateOpinion);
opinionInput.addEventListener('blur', () => {
  hasLeftOpinion = true;
  validateOpinion();
});
feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  hasLeftOpinion = true;
  validateOpinion();
});
