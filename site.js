const pages = [...document.querySelectorAll('[data-page]')];
const menu = document.querySelector('#menuBtn');
const mobile = document.querySelector('#mobileMenu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  mobile.classList.toggle('open', open);
}
function navigate(focus) {
  const page = pages.find(item => item.id === location.hash.slice(1)) || pages[0];
  pages.forEach(item => item.classList.toggle('active', item === page));
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const current = link.hash === '#' + page.id;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  toggleMenu(false);
  document.title = (page.id === 'home' ? 'Healthcare Recruiting' : page.querySelector('h1').textContent) + ' | ExecuSearch of Chicago';
  if (focus) document.querySelector('main').focus({preventScroll:true});
  window.scrollTo(0,0);
}
menu.onclick = () => toggleMenu(!mobile.classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) toggleMenu(false);
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) navigate(true);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
window.addEventListener('hashchange', () => navigate(true));
navigate(false);
const form = document.querySelector('#inquiry');
const statusLine = form.querySelector('[role=status]');
const fallback = form.querySelector('[readonly]');
function message() {
  const data = new FormData(form);
  return ['Name: ' + data.get('person'), 'Email: ' + data.get('email'), 'Phone: ' + data.get('phone'), '', data.get('comment')].join('\n');
}
form.onsubmit = event => {
  event.preventDefault();
  statusLine.textContent = 'Send the draft from your email app. If it did not open, copy your message and email info@execusearchchi.com.';
  location.href = 'mailto:info@execusearchchi.com?subject=ExecuSearch%20Website%20Inquiry&body=' + encodeURIComponent(message());
};
form.oninput = () => { fallback.hidden = true; statusLine.textContent = ''; };
form.querySelector('.copy-btn').onclick = async () => {
  if (!form.reportValidity()) return;
  const text = message();
  try {
    await navigator.clipboard.writeText(text);
    statusLine.textContent = 'Copied. Paste your message into an email to info@execusearchchi.com.';
  } catch {
    fallback.value = text;
    fallback.hidden = false;
    fallback.select();
    statusLine.textContent = 'Copy the selected message and email info@execusearchchi.com.';
  }
};
