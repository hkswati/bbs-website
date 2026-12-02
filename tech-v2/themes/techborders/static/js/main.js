const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
const backdrop = document.querySelector('.nav-backdrop');
const closeBtn = document.querySelector('.nav-close');

function openMenu() {
  links.classList.add('is-open');
  if (backdrop) backdrop.classList.add('is-open');
  toggle.setAttribute('aria-expanded', true);
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  links.classList.remove('is-open');
  if (backdrop) backdrop.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', false);
  document.body.style.overflow = '';
}

if (toggle) toggle.addEventListener('click', () => {
  links.classList.contains('is-open') ? closeMenu() : openMenu();
});
if (closeBtn) closeBtn.addEventListener('click', closeMenu);
if (backdrop) backdrop.addEventListener('click', closeMenu);

const heroTyped = document.getElementById('hero-typed');
if (heroTyped) {
  const fullText = heroTyped.textContent.trim();
  heroTyped.innerHTML = '<span id="hero-typed-text"></span><span class="typed-caret" aria-hidden="true"></span>';
  const textEl = document.getElementById('hero-typed-text');
  let hasTyped = false;
  try { hasTyped = !!sessionStorage.getItem('bb_hero_typed'); } catch(e) {}

  if (hasTyped) {
    textEl.textContent = fullText;
  } else {
    let i = 0;
    function typeChar() {
      textEl.textContent = fullText.slice(0, ++i);
      if (i < fullText.length) {
        setTimeout(typeChar, 48);
      } else {
        try { sessionStorage.setItem('bb_hero_typed', '1'); } catch(e) {}
      }
    }
    setTimeout(typeChar, 500);
  }
}

const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 8
      ? '0 2px 20px rgba(11,27,51,0.08)'
      : '';
  }, { passive: true });
}

// Accessible tabs (homepage service areas and security layers)
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n); n.focus(); }
    });
  });
});

// Blog: filter cards by area
const postGrid = document.querySelector('[data-post-grid]');
if (postGrid) {
  const chips = document.querySelectorAll('.filter-chip');
  const empty = document.querySelector('.blog-empty-filter');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip));
    let shown = 0;
    postGrid.querySelectorAll('.post-card').forEach((card) => {
      const on = f === 'All' || card.dataset.area === f;
      card.hidden = !on;
      if (on) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }));
}
