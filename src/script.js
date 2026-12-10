// Menu do celular: abre e fecha o painel com os links
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconOpen = document.getElementById('menuIconOpen');
const menuIconClose = document.getElementById('menuIconClose');

function setMenuOpen(open) {
    mobileMenu.classList.toggle('is-open', open);
    menuIconOpen.classList.toggle('hidden', open);
    menuIconClose.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
    setMenuOpen(!mobileMenu.classList.contains('is-open'));
});

document.querySelector('header').addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('click', (event) => {
    if (!event.target.closest('header')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
});

const balance = document.getElementById('balance');
const toggleBalance = document.getElementById('toggleBalance');
const EXAMPLE_BALANCE = 'R$ 2.450,75';
const HIDDEN_BALANCE = '••••••';

toggleBalance.addEventListener('click', () => {
    const show = toggleBalance.getAttribute('aria-pressed') !== 'true';
    balance.textContent = show ? EXAMPLE_BALANCE : HIDDEN_BALANCE;
    toggleBalance.textContent = show ? 'Ocultar saldo' : 'Mostrar saldo';
    toggleBalance.setAttribute('aria-pressed', String(show));
});
