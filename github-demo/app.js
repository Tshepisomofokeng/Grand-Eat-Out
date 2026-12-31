// Lucide SVG paths, bundled locally so icons work offline.
const icons = {
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  'arrow-down-right': '<path d="m7 7 10 10M7 17h10V7"/>',
  'arrow-up': '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  'map-pin': '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck: '<path d="M1 5h13v12H1zM14 9h4l4 4v4h-8"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7l-1.3 1.3a16 16 0 0 0 5.9 5.9l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  'parking-circle': '<circle cx="12" cy="12" r="10"/><path d="M9 17V7h5a3 3 0 0 1 0 6H9"/>',
  accessibility: '<circle cx="16" cy="4" r="2"/><path d="m13 6-3 5 5 2 3 6h4M10 11a6 6 0 1 0 7 8"/>',
  wifi: '<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01"/>',
  armchair: '<path d="M5 12V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M5 16h14M6 20v-3m12 3v-3M5 16H3v-4a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4h-2"/>',
  trees: '<path d="m8 2-5 8h3l-4 6h12l-4-6h3L8 2Zm0 14v6m9-16 4 6h-2l3 5h-6m2 0v5"/>',
  'credit-card': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/>'
};
function renderIcon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ''}</svg>`;
}
document.querySelectorAll('[data-icon]').forEach(element => {
  element.innerHTML = renderIcon(element.dataset.icon);
});

// Prices are provisional. Leave price empty for items without a supplied price.
const menu = [
  { id: 'family', category: 'family', name: 'Family Meal', price: 'R150', description: 'Full chicken, chips, 4 bread rolls and Greek salad.' },
  { id: 'burger', category: 'family', name: 'Lamb Burger & Chips', price: 'R90', description: 'Lamb burger served with chips.' },
  { id: 'lamb', category: 'family', name: 'Lamb burgers', description: 'Enquire about lamb burgers.' },
  { id: 'ribs', category: 'grill', name: 'BBQ ribs', description: 'Enquire about BBQ ribs.' },
  { id: 'steak', category: 'grill', name: 'Grilled steak', description: 'Enquire about grilled steak.' },
  { id: 'wors', category: 'grill', name: 'Wors', description: 'Enquire about wors.' },
  { id: 'chicken', category: 'grill', name: 'Chicken', description: 'Enquire about chicken.' },
  { id: 'baby-ribs', category: 'grill', name: 'Baby back ribs', description: 'Enquire about baby back ribs.' },
  { id: 'platters', category: 'grill', name: 'Sharing platters', description: 'Enquire about sharing platters.' },
  { id: 'cocktails', category: 'drinks', name: 'Cocktails', description: 'Ask about the cocktail selection.' },
  { id: 'refreshments', category: 'drinks', name: 'Refreshments', description: 'Ask about available refreshments.' },
  { id: 'cold-drinks', category: 'drinks', name: 'Cold drinks', description: 'Ask about available cold drinks.' }
];
document.querySelectorAll('[data-price-for]').forEach(element => {
  element.textContent = menu.find(item => item.id === element.dataset.priceFor)?.price || '';
});
const tabs = [...document.querySelectorAll('[data-category]')];
const panel = document.querySelector('#menu-panel');
function selectCategory(tab, focus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', tab.id);
  const category = tab.dataset.category;
  panel.innerHTML = menu.filter(item => category === 'all' || item.category === category)
    .map((item, index) => `<button class="menu-item" data-item="${item.id}" style="--i:${Math.min(index, 6)}">
      <span><strong>${item.name}</strong><small>${item.description}</small></span>
      <span>${item.price || 'Enquire'} ${renderIcon('arrow-up-right')}</span></button>`).join('');
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectCategory(tab));
  tab.addEventListener('keydown', event => {
    const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (event.key in next) { event.preventDefault(); selectCategory(tabs[next[event.key]], true); }
  });
});
selectCategory(tabs[0]);

const toggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('#mobile-nav');
let navCloseTimer;
function closeNavigation() {
  if (toggle.getAttribute('aria-expanded') !== 'true') return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  toggle.querySelector('[data-icon]').innerHTML = renderIcon('menu');
  mobileNav.inert = true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mobileNav.hidden = true;
    return;
  }
  mobileNav.classList.add('is-closing');
  navCloseTimer = window.setTimeout(() => {
    mobileNav.hidden = true;
    mobileNav.classList.remove('is-closing');
  }, 180);
}
toggle.addEventListener('click', event => {
  event.stopPropagation();
  if (toggle.getAttribute('aria-expanded') === 'true') return closeNavigation();
  window.clearTimeout(navCloseTimer);
  mobileNav.classList.remove('is-closing');
  mobileNav.inert = false;
  mobileNav.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Close navigation');
  toggle.querySelector('[data-icon]').innerHTML = renderIcon('x');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { closeNavigation(); toggle.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeNavigation();
});
window.matchMedia('(min-width: 1000px)').addEventListener('change', closeNavigation);

const dialog = document.querySelector('#detail-dialog');
const enquiryForm = document.querySelector('#enquiry-form');
const detail = document.querySelector('#item-detail');
const dialogStatus = document.querySelector('#dialog-status');
function localDate(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function prepareDialog(title, kicker) {
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-kicker').textContent = kicker;
  detail.hidden = true;
  enquiryForm.hidden = true;
  dialogStatus.hidden = true;
  enquiryForm.reset();
  enquiryForm.elements.date.min = localDate(new Date());
}
function showItem(id) {
  const item = menu.find(entry => entry.id === id);
  if (!item) return;
  prepareDialog(item.name, 'From the menu');
  document.querySelector('#item-description').textContent = item.description;
  document.querySelector('#item-price').textContent = item.price ? item.price + ' · provisional price' : 'Price available on enquiry';
  const order = document.querySelector('#item-order');
  order.href = 'https://wa.me/27640382015?text=' + encodeURIComponent('Hello Grand Eat Out, I would like to enquire about ' + item.name + '.');
  detail.hidden = false;
  dialog.showModal();
}
function showEnquiry(title) {
  prepareDialog(title, 'Enquiry');
  enquiryForm.hidden = false;
  dialog.showModal();
}
document.addEventListener('click', event => {
  const item = event.target.closest('[data-item]');
  const enquiry = event.target.closest('[data-enquiry]');
  if (item) showItem(item.dataset.item);
  else if (enquiry) showEnquiry(enquiry.dataset.enquiry);
});
document.querySelector('#detail-dialog .dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
function validateText(form) {
  for (const field of form.querySelectorAll('input:not([type="date"]), textarea')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Please fill out this field.');
  }
  return form.reportValidity();
}
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('input', event => event.target.setCustomValidity(''));
});
enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!validateText(enquiryForm)) return;
  if (enquiryForm.elements.date.value < localDate(new Date())) return;
  enquiryForm.hidden = true;
  dialogStatus.textContent = 'Your demo enquiry is complete. No message was sent or stored.';
  dialogStatus.hidden = false;
  document.querySelector('#detail-dialog .dialog-close').focus();
});
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!validateText(contactForm)) return;
  const status = contactForm.querySelector('.form-status');
  status.textContent = 'Your demo enquiry is complete. No message was sent or stored.';
  status.hidden = false;
  contactForm.reset();
});

// Gallery navigation shares one dialog and retains the invoking button's focus.
const galleryDialog = document.querySelector('#gallery-dialog');
const galleryTiles = [...document.querySelectorAll('[data-gallery]')];
let galleryIndex = 0;
function showGalleryImage(index) {
  galleryIndex = (index + galleryTiles.length) % galleryTiles.length;
  const tile = galleryTiles[galleryIndex];
  const source = tile.querySelector('img');
  const image = document.querySelector('#gallery-image');
  image.src = source.src;
  image.alt = source.alt;
  document.querySelector('#gallery-caption').textContent = `${galleryIndex + 1} / ${galleryTiles.length} · ${tile.querySelector('span').textContent.trim()}`;
}
galleryTiles.forEach((tile, index) => tile.addEventListener('click', () => {
  showGalleryImage(index);
  galleryDialog.showModal();
}));
document.querySelector('#gallery-prev').addEventListener('click', () => showGalleryImage(galleryIndex - 1));
document.querySelector('#gallery-next').addEventListener('click', () => showGalleryImage(galleryIndex + 1));
document.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryImage(galleryIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
galleryDialog.addEventListener('click', event => {
  if (event.target !== galleryDialog) return;
  const bounds = galleryDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) galleryDialog.close();
});

// Observe individual elements so text and photographs can reveal independently.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-enabled');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' });
  document.querySelectorAll('.section-index, .about-copy, .about-photo, .feature, .menu-browser, .events-intro, .event-list article, .gallery-tile, .hire-grid figure, .hire-grid > div, .amenities, .visit-grid > div, .contact-grid > div, .contact-form, .footer-top').forEach((element, index) => {
    if (element.matches('.image-frame, .feature, .gallery-tile')) element.classList.add('image-reveal');
    element.style.setProperty('--delay', `${(index % 3) * 65}ms`);
    element.classList.add('reveal-pending');
    observer.observe(element);
  });
}

const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
const parallax = [...document.querySelectorAll('.about-photo, .hire-grid figure')];
parallax.forEach(element => element.classList.add('parallax'));
let scheduled = false;
function updateScroll() {
  scheduled = false;
  const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atBottom ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= 120);
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (!reducedMotion.matches && window.matchMedia('(min-width: 1000px) and (pointer: fine)').matches) {
    parallax.forEach(element => {
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const progress = (bounds.top + bounds.height / 2 - innerHeight / 2) / innerHeight;
      element.style.setProperty('--drift', `${Math.max(-9, Math.min(9, progress * -14))}px`);
    });
  }
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
window.addEventListener('resize', updateScroll);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    document.documentElement.classList.remove('motion-enabled');
    document.querySelectorAll('.reveal-pending').forEach(element => element.classList.remove('reveal-pending'));
    parallax.forEach(element => element.style.removeProperty('--drift'));
  }
});
// A small pointer response on the primary action is limited to fine pointers.
const primaryAction = document.querySelector('.hero-actions .button-orange');
primaryAction.addEventListener('pointermove', event => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  const bounds = primaryAction.getBoundingClientRect();
  primaryAction.style.setProperty('--pull-x', `${(event.clientX - bounds.left - bounds.width / 2) * .025}px`);
  primaryAction.style.setProperty('--pull-y', `${(event.clientY - bounds.top - bounds.height / 2) * .08}px`);
});
primaryAction.addEventListener('pointerleave', () => {
  primaryAction.style.removeProperty('--pull-x');
  primaryAction.style.removeProperty('--pull-y');
});
updateScroll();
document.querySelector('#year').textContent = new Date().getFullYear();
