
document.querySelector('.announce-close')?.addEventListener('click', function () {
  this.closest('.announce-bar').style.display = 'none';
});


const grid = document.getElementById('productsGrid');

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

   
    grid.classList.remove('grid3', 'list', 'compact');
    const view = btn.dataset.view;
    if (view !== 'grid2') grid.classList.add(view);
  });
});

document.querySelectorAll('.btn-wishlist').forEach(btn => {
  btn.addEventListener('click', function () {
    const heart = this.querySelector('.heart');
    const isActive = heart.textContent === '♥';
    heart.textContent  = isActive ? '♡' : '♥';
    heart.style.color  = isActive ? '' : '#E8001D';
    this.style.color   = isActive ? '' : '#E8001D';
  });
});


const badge = document.querySelector('.cart-badge');

document.querySelectorAll('.btn-cart').forEach(btn => {
  btn.addEventListener('click', function () {
    const count = parseInt(badge.textContent) + 1;
    badge.textContent = count;

    // Bounce animation
    badge.style.transform = 'scale(1.5)';
    setTimeout(() => (badge.style.transform = ''), 300);

    // Brief button feedback
    this.style.background = '#E8001D';
    setTimeout(() => (this.style.background = ''), 500);
  });
});


document.querySelector('.btn-more')?.addEventListener('click', function () {
  this.textContent = 'Loading...';
  setTimeout(() => {
    this.textContent = 'No more models right now';
    this.disabled = true;
    this.style.opacity = '.4';
    this.style.cursor = 'default';
  }, 800);
});

document.querySelector('.nl-btn')?.addEventListener('click', function () {
  const input = document.querySelector('.nl-input');
  const val = input.value.trim();

  if (!val || !val.includes('@')) {
    input.style.borderBottom = '1px solid #E8001D';
    input.placeholder = 'Enter a valid email';
    return;
  }

  this.textContent = '✓ Done!';
  this.style.color = '#E8001D';
  input.value = '';
  input.placeholder = 'Email address';
  input.style.borderBottom = '';

  setTimeout(() => {
    this.textContent = 'Signup';
    this.style.color = '';
  }, 3000);
});