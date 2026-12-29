'use strict';
const menuButton = document.querySelector('.toggle');
const nav = document.getElementById('navigation');
function setMenu(open) {
  nav.classList.toggle('shown', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}
menuButton.addEventListener('click', event => {
  setMenu(!nav.classList.contains('shown'));
  if (nav.classList.contains('shown') && event.detail === 0) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('shown')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(max-width:980px)').addEventListener('change', () => setMenu(false));
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
let lastActive;
function markSection() {
  const position = Math.min(innerHeight * 0.32, 230);
  let active = sections.filter(section => section.getBoundingClientRect().top <= position).length-1;
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight-2) active = links.length-1;
  if (lastActive === active) return;
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  lastActive = active;
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
markSection();

const projects = Array.from(document.querySelectorAll('[data-category]'));
const filters = Array.from(document.querySelectorAll('[data-filter]'));
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects.forEach(card => card.hidden = category !== 'all' && card.dataset.category !== category);
  const selected = projects.filter(card => !card.hidden);
  document.querySelector('#results').textContent = selected.length === 1 ?
    'Projet affiché : ' + selected[0].querySelector('h3').textContent : 'Les trois projets sont affichés.';
  markSection();
}));

const copyButton = document.querySelector('.copy');
const address = document.querySelector('.address a');
const statusText = document.querySelector('#copied');
let copyTimer;
copyButton.addEventListener('click', async () => {
  clearTimeout(copyTimer);
  const selectEmail = () => {
    const range = document.createRange();
    range.selectNodeContents(address);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  };
  try {
    try { await navigator.clipboard.writeText(address.textContent.trim()); }
    catch {
      selectEmail();
      if (!document.execCommand('copy')) throw new Error('manual');
      getSelection().removeAllRanges();
    }
    copyButton.classList.add('ok');
    statusText.textContent = 'Adresse copiée';
  } catch {
    selectEmail();
    statusText.textContent = 'Adresse sélectionnée, utilisez Copier.';
  }
  copyTimer=setTimeout(() => {
    copyButton.classList.remove('ok');
    statusText.textContent = '';
  },2400);
});
