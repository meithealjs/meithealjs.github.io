const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileNav.hidden = !open;
});

mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  mobileNav.hidden = true;
}));

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const status = button.querySelector('.copy-status');
      if (status) status.textContent = 'Copied';
      else button.textContent = 'Copied';
      window.setTimeout(() => {
        if (status) status.textContent = '';
        else button.textContent = 'Copy';
      }, 1800);
    } catch {
      const status = button.querySelector('.copy-status');
      if (status) status.textContent = 'Unable to copy';
      else button.textContent = 'Unable to copy';
    }
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
