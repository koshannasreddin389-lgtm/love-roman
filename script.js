document.addEventListener('DOMContentLoaded', () => {
  const field = document.querySelector('.starfield');
  if (field) {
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
  }

  if (!document.querySelector('link[data-heart-fix]')) {
    const heartStyles = document.createElement('link');
    heartStyles.rel = 'stylesheet';
    heartStyles.href = 'heart.css';
    heartStyles.dataset.heartFix = 'true';
    document.head.appendChild(heartStyles);
  }

  const art = document.querySelector('.cosmos-art');
  const heart = document.querySelector('.cosmos-art .heart-3d');
  if (art && heart && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    art.addEventListener('pointermove', (event) => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heart.style.transform = `rotateY(${x * 12}deg) rotateX(${y * -12}deg) translateY(-4px)`;
    });
    art.addEventListener('pointerleave', () => {
      heart.style.transform = '';
    });
  }
});
