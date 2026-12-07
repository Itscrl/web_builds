'use strict';

// All imagery is local. Each pair follows the before/after order in the source presentation.
const restorations = {
  'deep-clean': { label: 'Deep Clean', brand: 'Puma', title: 'The everyday favorite, refreshed.', pairs: 3 },
  'full-reglue': { label: 'Full Reglue', brand: 'Adidas Samba', title: 'Back together. Back in rotation.', pairs: 2 },
  'repaint': { label: 'Repaint', brand: 'Anta', title: 'A fresh finish. The same character.', pairs: 2 },
  'sole-whitening': { label: 'Sole Whitening', brand: 'Striped sneakers', title: 'A brighter outlook for a favorite pair.', pairs: 2 },
};
let activeService = 'deep-clean';
let angle = 0;
const tabs = [...document.querySelectorAll('[data-result]')];
const range = document.querySelector('#comparison-range');
const comparison = document.querySelector('.comparison');
const before = document.querySelector('#before-image');
const after = document.querySelector('#after-image');

function updateComparison() {
  const amount = Number(range.value);
  comparison.style.setProperty('--position', `${amount}%`);
  range.setAttribute('aria-valuetext', `${amount} percent before, ${100 - amount} percent after`);
}

function showResult(service, nextAngle = 0) {
  if (!restorations[service]) return;
  activeService = service;
  const entry = restorations[service];
  angle = (nextAngle + entry.pairs) % entry.pairs;
  before.src = `assets/site/${service}-${angle * 2 + 1}.webp`;
  after.src = `assets/site/${service}-${angle * 2 + 2}.webp`;
  before.alt = `${entry.brand} before ${entry.label.toLowerCase()}, view ${angle + 1}`;
  after.alt = `${entry.brand} after ${entry.label.toLowerCase()}, view ${angle + 1}`;
  document.querySelector('#result-name').textContent = entry.title;
  document.querySelector('#result-caption').textContent = `${entry.brand} · ${entry.label}`;
  document.querySelector('#angle-counter').textContent = `${String(angle + 1).padStart(2, '0')} / ${String(entry.pairs).padStart(2, '0')}`;
  document.querySelector('#result-panel').setAttribute('aria-labelledby', `tab-${service}`);
  tabs.forEach(tab => {
    const selected = tab.dataset.result === service;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  range.value = '50';
  updateComparison();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showResult(tab.dataset.result));
  tab.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight') target = tabs[(index + 1) % tabs.length];
    if (event.key === 'ArrowLeft') target = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === 'Home') target = tabs[0];
    if (event.key === 'End') target = tabs[tabs.length - 1];
    if (target) { event.preventDefault(); showResult(target.dataset.result); target.focus(); }
  });
});
range.addEventListener('input', updateComparison);
document.querySelector('#previous-angle').addEventListener('click', () => showResult(activeService, angle - 1));
document.querySelector('#next-angle').addEventListener('click', () => showResult(activeService, angle + 1));
document.querySelectorAll('[data-show-service]').forEach(link => link.addEventListener('click', () => showResult(link.dataset.showService)));

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); mobileNav.hidden = true; }
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !opening;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); }
});
window.matchMedia('(min-width: 951px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const dialog = document.querySelector('#assessment-dialog');
const form = document.querySelector('#assessment-form');
const preview = document.querySelector('#message-preview');
const status = document.querySelector('#assessment-status');
const message = document.querySelector('#prepared-message');
let opener;

document.querySelectorAll('[data-assessment]').forEach(trigger => trigger.addEventListener('click', event => {
  // Preserve ordinary in-page links when <dialog> is unavailable.
  if (typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  opener = trigger;
  closeMenu();
  document.querySelector('#service').value = trigger.dataset.service || 'not-sure';
  form.hidden = false;
  preview.hidden = true;
  status.textContent = '';
  document.querySelector('#copy-message').textContent = 'Copy message ⧉';
  dialog.showModal();
  document.body.classList.add('dialog-open');
  document.querySelector('#service').focus();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  opener?.focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const key = document.querySelector('#service').value;
  const service = restorations[key]?.label || "I'm not sure which service my shoes need";
  const model = document.querySelector('#shoe-model').value.trim();
  const condition = document.querySelector('#shoe-condition').value.trim();
  message.value = ['Hi RessuKicks! I would like to request a shoe repair assessment.',
    `Service: ${service}`, model && `Shoes: ${model}`, condition && `Condition: ${condition}`,
    'I can send photos of the pair. Could you advise on suitable care, pricing, and the next steps?']
    .filter(Boolean).join('\n\n');
  form.hidden = true;
  preview.hidden = false;
  status.textContent = 'Your message is ready. Nothing has been sent.';
  message.focus();
});
document.querySelector('#edit-message').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  status.textContent = '';
  document.querySelector('#service').focus();
});
document.querySelector('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Copied. Open Facebook, paste your message, and add your photos.';
    document.querySelector('#copy-message').textContent = 'Message copied ✓';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Your browser could not copy automatically. The message is selected; copy it manually, then open Facebook.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
