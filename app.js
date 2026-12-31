(() => {
  'use strict';
  const root = document.documentElement;
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const nav = $('#navigation'), menu = $('.toggle');
  const desktop = matchMedia('(min-width: 961px)');
  const indicator = $('.indicator');
  const navLinks = all('nav a');
  const sections = navLinks.map(link => $(link.hash));

  function setMenu(open) {
    nav.classList.toggle('shown', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  function highlight() {
    root.style.setProperty('--scroll', Math.min(1, Math.max(0, scrollY / Math.max(1,root.scrollHeight - innerHeight))));
    const threshold = Math.min(230, window.innerHeight * .32);
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= threshold) index = i;
    });
    if (Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 2) {
      const certTop = $('#certifications').getBoundingClientRect().top;
      index = location.hash === '#certifications' && certTop >= $('header').offsetHeight-2
        ? sections.length - 2 : sections.length - 1;
    }
    navLinks.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const target = navLinks[index];
    const contact = $('.contact-link');
    if (target.hash === '#contact') contact.setAttribute('aria-current','location');
    else contact.removeAttribute('aria-current');
    indicator.style.opacity = target.offsetWidth ? 1 : 0;
    if (target.offsetWidth) {
      indicator.style.width = target.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + target.offsetLeft + 'px)';
    }
  }
  let requested = false;
  function scheduleHighlight() {
    if (requested) return;
    requested = true;
    requestAnimationFrame(() => { requested = false; highlight(); });
  }
  window.addEventListener('scroll',scheduleHighlight,{passive:true});
  window.addEventListener('resize',scheduleHighlight);
  window.addEventListener('hashchange',scheduleHighlight);
  document.fonts.ready.then(highlight);
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('shown');
    setMenu(open);
    if (open) navLinks[0].focus({preventScroll:true});
  });
  document.addEventListener('click',event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown',event => {
    if (event.key === 'Escape' && nav.classList.contains('shown')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin',event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  desktop.addEventListener('change', () => setMenu(false));
  const filters = all('[data-filter]'), cards = all('[data-category]');
  $('.filters').hidden = false;
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(f => f.setAttribute('aria-pressed', String(f === button)));
    const key = button.dataset.filter;
    cards.forEach(card => { card.hidden = key !== 'all' && card.dataset.category !== key; });
    $('.cards').classList.toggle('single',key !== 'all');
    const single = cards.find(card => !card.hidden);
    $('#results').textContent = key === 'all'
      ? ('Les quatre projets sont affichés.')
      : ('Projet affiché · ') + single.querySelector('h3').textContent;
    highlight();
  }));

  highlight();

  const views = $('.views');
  views.hidden=false;
  views.addEventListener('click', event => {
    const button=event.target.closest('[data-mode]');
    if(!button || button.getAttribute('aria-pressed')==='true') return;
    const before=cards.map(card=>card.getBoundingClientRect());
    $('.cards').classList.toggle('list',button.dataset.mode==='liste');
    all('[data-mode]').forEach(node=>node.setAttribute('aria-pressed', String(node===button)));
    if(root.dataset.motion==='on'){
      cards.forEach((card,i)=>{
        if(card.hidden)return;
        const after=card.getBoundingClientRect();
        const dx=before[i].left-after.left, dy=before[i].top-after.top;
        card.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:.25},{transform:'none',opacity:1}],{duration:410,delay:i*26,easing:'cubic-bezier(.22,.74,.2,1)'});
      });
    }
    $('#results').textContent = button.dataset.mode==='liste' ? 'Affichage en liste' : 'Affichage en galerie';
  });

  const copy = $('.copy'), address = $('.address a'), feedback = $('#copied');
  let timer;
  function selectAddress() {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
  copy.hidden = false;
  copy.addEventListener('click',async () => {
    clearTimeout(timer);
    try {
      try { await navigator.clipboard.writeText(address.textContent.trim()); }
      catch {
        selectAddress();
        if (!document.execCommand('copy')) throw new Error('manual');
        getSelection().removeAllRanges();
      }
      copy.classList.add('ok');
      feedback.textContent = 'Adresse copiée';
    } catch {
      selectAddress();
      feedback.textContent = 'Adresse sélectionnée, utilisez Copier.';
    }
    timer = setTimeout(() => {
      copy.classList.remove('ok');
      feedback.textContent = '';
    },2500);
  });
})();
