const menu = document.querySelector('#menu');
const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!event.target.closest('header') || event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
const legacy = ['home','about-us','clients','candidates','contact','current-openings'];
const route = location.hash.slice(1);
if (legacy.includes(route) && route !== 'home' && /\/(index\.html)?$/.test(location.pathname)) {
  location.replace(route + '.html');
}
const form = document.querySelector('#inquiry');
if (form) {
  const type = new URLSearchParams(location.search).get('type');
  const topic = form.elements.topic;
  if (['hiring','career','general'].includes(type)) topic.value = type;
  const status = document.querySelector('#status');
  const fallback = document.querySelector('#fallback');
  const message = () => {
    const data = Object.fromEntries(new FormData(form));
    return [topic.selectedOptions[0].text, '', data.message, '', data.person, data.email, data.phone].join('\n').trim();
  };
  form.addEventListener('input', () => { status.textContent = ''; fallback.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.textContent = 'Send the draft in your email app. If it didn’t open, copy your message and email info@execusearchchi.com.';
    location.href = 'mailto:info@execusearchchi.com?subject=' + encodeURIComponent('ExecuSearch | ' + topic.selectedOptions[0].text) + '&body=' + encodeURIComponent(message());
  });
  document.querySelector('#copy').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const text = message();
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied. Paste into your email and send to info@execusearchchi.com.';
    } catch {
      fallback.hidden = false;
      fallback.value = text;
      fallback.select();
      status.textContent = 'Copy the selected text and email it to info@execusearchchi.com.';
    }
  });
}

document.querySelectorAll('.roles').forEach(section => {
  const buttons = section.querySelectorAll('.choices button');
  function select(active) {
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button === active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = button !== active;
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  select(buttons[0]);
});
if (form) {
  const role = new URLSearchParams(location.search).get('role');
  const names = new Map([['field','territory sales'],['accounts','key accounts'],['leaders','sales leadership']]);
  if (names.has(role) && !form.elements.message.value) form.elements.message.value = 'I’d like to discuss a search for ' + names.get(role) + '. ';
}
