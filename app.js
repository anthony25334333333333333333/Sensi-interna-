document.documentElement.classList.add('has-js');
document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = String(new Date().getFullYear()); });

const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const tabLogin = document.querySelector('#tab-login');
const tabRegister = document.querySelector('#tab-register');
const panelLogin = document.querySelector('#panel-login');
const panelRegister = document.querySelector('#panel-register');
function selectAccountTab(register) {
  if (!tabLogin || !tabRegister || !panelLogin || !panelRegister) return;
  tabLogin.classList.toggle('active', !register);
  tabRegister.classList.toggle('active', register);
  tabLogin.setAttribute('aria-selected', String(!register));
  tabRegister.setAttribute('aria-selected', String(register));
  panelLogin.hidden = register;
  panelRegister.hidden = !register;
}
if (tabLogin) tabLogin.addEventListener('click', () => selectAccountTab(false));
if (tabRegister) tabRegister.addEventListener('click', () => selectAccountTab(true));

document.querySelectorAll('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const kind = form.dataset.formKind;
    const message = kind === 'activation'
      ? 'Demo: la clave no fue validada ni enviada. El canje de productos aún no está conectado.'
      : kind === 'register'
        ? 'Demo: no se creó una cuenta. El registro seguro estará disponible cuando exista el backend.'
        : 'Demo: no se inició sesión. No se envió ni guardó la contraseña.';
    const status = form.querySelector('.form-status');
    if (status) status.textContent = message;
    form.querySelectorAll('input').forEach((input) => { input.value = ''; });
  });
});

document.querySelectorAll('[data-local-info]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  const status = link.closest('form')?.querySelector('.form-status');
  if (status) status.textContent = 'Demo: la recuperación de contraseña aún no está conectada.';
}));
