const themeSwitch = document.querySelector('.cong-gat');
const statusText = document.querySelector('footer');

themeSwitch.addEventListener('click', () => {
  const dark = document.body.classList.toggle('toi');
  themeSwitch.setAttribute('aria-checked', String(dark));
  statusText.textContent = dark
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang tắt chế độ tối).';
});
