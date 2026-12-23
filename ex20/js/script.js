const image = document.querySelector('.khung-anh img');
const buttons = document.querySelectorAll('.thanh-nut button');

function selectEffect(selected) {
  // Thay lớp cũ để các hiệu ứng không cộng dồn.
  image.className = selected.dataset.effect;
  for (const button of buttons) {
    const active = button === selected;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => selectEffect(button));
}
