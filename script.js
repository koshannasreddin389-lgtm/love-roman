document.addEventListener('DOMContentLoaded', () => {
  const field = document.querySelector('.starfield');
  if (!field) return;
  const count = window.innerWidth < 600 ? 90 : 170;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement('span');
    star.className = `star${Math.random() > 0.9 ? ' large' : ''}`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty('--duration', `${2 + Math.random() * 4}s`);
    star.style.setProperty('--delay', `${Math.random() * -6}s`);
    fragment.appendChild(star);
  }
  field.appendChild(fragment);
});
