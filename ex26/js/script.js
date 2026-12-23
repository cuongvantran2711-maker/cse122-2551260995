function getSelectedSkill(form) {
  const checkedSkill = form.querySelector('input[name="kn"]:checked');
  return checkedSkill ? checkedSkill.value : '';
}

function formatRegistrationMessage(fullName, studentId, className, skill) {
  return `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
}

function hideResultAlert(resultBox) {
  resultBox.textContent = '';
  resultBox.classList.add('d-none');
}

function handleFormSubmit(event, form, resultBox) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    hideResultAlert(resultBox);
    return;
  }

  const fullName = form.elements.hoTen.value.trim();
  const studentId = form.elements.maSv.value.trim();
  const className = form.elements.lop.value;
  const skill = getSelectedSkill(form);

  resultBox.textContent = formatRegistrationMessage(fullName, studentId, className, skill);
  resultBox.classList.remove('d-none');
}

function initClubRegistrationForm() {
  const form = document.getElementById('frmClb');
  const resultBox = document.getElementById('ketQua');

  if (!form || !resultBox) {
    return;
  }

  form.addEventListener('submit', (event) => handleFormSubmit(event, form, resultBox));
  form.addEventListener('reset', () => hideResultAlert(resultBox));
}

initClubRegistrationForm();
