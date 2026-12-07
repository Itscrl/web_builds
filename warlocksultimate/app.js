(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = value => `₱${value.toLocaleString('en-PH')}`;
  const catalog = {
    ribs: { name: 'Smoked Ribs', price: 800 },
    'smoked-belly': { name: 'Smoked Pork Belly', price: 800 },
    'crispy-belly': { name: 'Crispy Pork Belly', price: 680 },
    'white-bbq': { name: 'Warlock’s White BBQ', price: 35 },
    'bacon-roses': { name: 'Bacon Roses (12)', price: 720 },
    potatoes: { name: 'Baked Potatoes (3 pieces)', price: 100 }
  };
  const storage = {
    get(key, fallback) { try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* Optional persistence. */ } }
  };
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  // Automatic motion ignores the retired play/pause preference.
  const forceMotion = new URLSearchParams(location.search).get('motion') === 'on';
  let motionPaused = !forceMotion && motionQuery.matches;
  let updateEmbers = () => {};
  function setMotion() {
    motionPaused = !forceMotion && motionQuery.matches;
    document.documentElement.classList.toggle('motion-paused', motionPaused);
    document.documentElement.classList.toggle('motion-full', forceMotion);
    updateEmbers();
  }
  motionQuery.addEventListener('change', setMotion);
  setMotion();

  // Reveal only when an observer is available; otherwise keep every section visible.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    $$('.reveal').forEach((element, index) => {
      if (!motionPaused) element.classList.add('pending');
      element.style.transitionDelay = `${element.classList.contains('menu-card') ? index % 3 * 70 : 0}ms`;
      observer.observe(element);
    });
  }

  // One small canvas, capped particles, and no work while hidden or off screen.
  const canvas = $('#embers');
  const ctx = canvas.getContext('2d');
  if (ctx && 'IntersectionObserver' in window) {
    let inView = true, frame = 0, width = 0, height = 0, previous = 0;
    let particles = [];
    const makeParticle = (scatter = false) => ({ x: Math.random() * width, y: scatter ? Math.random() * height : height + 5, speed: 10 + Math.random() * 24, radius: .6 + Math.random() * 1.4, drift: Math.random() * 12 - 6, alpha: .1 + Math.random() * .5 });
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * ratio; canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: width < 700 ? 16 : 34 }, () => makeParticle(true));
      updateEmbers();
    }
    function paint(time) {
      frame = 0;
      if (motionPaused || !inView || document.hidden) return;
      const step = Math.min((time - previous) / 1000 || 0, .04);
      previous = time;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.y -= particle.speed * step; particle.x += particle.drift * step;
        if (particle.y < -10) particles[index] = makeParticle();
        ctx.beginPath(); ctx.fillStyle = `rgba(244,151,60,${particle.alpha})`;
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2); ctx.fill();
      });
      frame = requestAnimationFrame(paint);
    }
    updateEmbers = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!motionPaused && inView && !document.hidden) { previous = performance.now(); frame = requestAnimationFrame(paint); }
      else ctx.clearRect(0, 0, width, height);
    };
    const heroObserver = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; updateEmbers(); });
    heroObserver.observe($('.hero'));
    addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', updateEmbers);
    resize();
  }

  const navButton = $('.mobile-toggle');
  const nav = $('#mobile-nav');
  function closeNav() { nav.hidden = true; navButton.setAttribute('aria-expanded', 'false'); navButton.setAttribute('aria-label', 'Open navigation'); }
  navButton.addEventListener('click', () => {
    const opening = nav.hidden; nav.hidden = !opening;
    navButton.setAttribute('aria-expanded', String(opening));
    navButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  });
  $$('a', nav).forEach(link => link.addEventListener('click', closeNav));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !nav.hidden) { closeNav(); navButton.focus(); } });
  document.addEventListener('click', event => { if (!nav.hidden && !$('.site-header').contains(event.target)) closeNav(); });
  matchMedia('(min-width: 801px)').addEventListener('change', closeNav);

  const cards = $$('.menu-card');
  $$('.filter').forEach(button => button.addEventListener('click', () => {
    $$('.filter').forEach(filter => { const active = filter === button; filter.classList.toggle('active', active); filter.setAttribute('aria-pressed', String(active)); });
    let count = 0;
    cards.forEach(card => {
      const show = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !show;
      if (show) {
        card.classList.remove('pending'); card.classList.add('visible');
        if (!motionPaused) card.animate([{ opacity: 0, transform: 'translateY(24px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: count * 55, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        count++;
      }
    });
    $('#filter-status').textContent = `${count} menu ${count === 1 ? 'item' : 'items'} shown: ${button.textContent.trim().replace('06', '').trim()}.`;
  }));

  let toastTimer;
  function toast(message) {
    $('.toast').textContent = message;
    $('.toast').classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('.toast').classList.remove('visible'), 2600);
  }
  const feast = new Map();
  const savedFeast = storage.get('warlocks-feast', {});
  if (savedFeast && typeof savedFeast === 'object') Object.entries(savedFeast).forEach(([id, count]) => { if (catalog[id] && Number.isInteger(count) && count > 0 && count <= 99) feast.set(id, count); });
  const feastDialog = $('#feast-dialog');
  function renderFeast() {
    const count = [...feast.values()].reduce((sum, quantity) => sum + quantity, 0);
    const total = [...feast].reduce((sum, [id, quantity]) => sum + catalog[id].price * quantity, 0);
    $$('.bag-count').forEach(element => element.textContent = count);
    $('.bag-button').setAttribute('aria-label', `Open your feast, ${count} ${count === 1 ? 'item' : 'items'}`);
    $('.floating-total').textContent = money(total);
    $('.floating-feast').hidden = count === 0;
    $('.feast-summary').hidden = count === 0;
    $('#feast-total').textContent = money(total);
    $('#copy-status').textContent = '';
    storage.set('warlocks-feast', Object.fromEntries(feast));
    if (!count) {
      $('#feast-items').innerHTML = '<div class="feast-empty"><svg aria-hidden="true"><use href="#icon-bag"/></svg><h3>HUNGER STARTS HERE.</h3><p>Add your favorites from the menu.<br>Your next feast is only a few cravings away.</p><button class="button button-red" data-browse-menu>Explore the menu <span>↗</span></button></div>';
      return;
    }
    $('#feast-items').innerHTML = [...feast].map(([id, quantity]) => {
      const item = catalog[id];
      return `<article class="feast-item"><img src="assets/site/${id}-small.webp" width="68" height="78" alt=""><div><div class="feast-item-top"><h3>${item.name}</h3><span class="feast-item-price">${money(item.price * quantity)}</span></div><div class="feast-item-actions"><button class="qty-button" data-quantity="${id}" data-change="-1" aria-label="Decrease ${item.name} quantity">−</button><span class="qty-output"><span class="sr-only">Quantity </span>${quantity}</span><button class="qty-button" data-quantity="${id}" data-change="1" aria-label="Increase ${item.name} quantity" ${quantity >= 99 ? 'disabled' : ''}>+</button><button class="remove-item" data-remove="${id}" aria-label="Remove ${item.name}">Remove</button></div></div></article>`;
    }).join('');
    $('#feast-copy').value = 'My Warlock’s feast shortlist:\n' + [...feast].map(([id, quantity]) => `${quantity} × ${catalog[id].name} — ${money(catalog[id].price * quantity)}`).join('\n') + `\nMenu estimate: ${money(total)}\nPlease confirm current prices and availability.`;
  }
  let feastOpener;
  $$('[data-open-feast]').forEach(button => button.addEventListener('click', () => { closeNav(); feastOpener = button; feastDialog.returnValue = ''; feastDialog.showModal(); document.body.classList.add('dialog-open'); }));
  $('[data-close-feast]').addEventListener('click', () => feastDialog.close());
  feastDialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (feastDialog.returnValue === 'browse') { location.hash = 'menu'; $('.filter').focus({ preventScroll: true }); }
    else (feastOpener && !feastOpener.hidden ? feastOpener : $('.bag-button')).focus();
  });
  feastDialog.addEventListener('click', event => {
    const browse = event.target.closest('[data-browse-menu]');
    if (browse) { feastDialog.close('browse'); return; }
    const quantityButton = event.target.closest('[data-quantity]');
    if (quantityButton) {
      const id = quantityButton.dataset.quantity, change = Number(quantityButton.dataset.change);
      const count = Math.max(0, Math.min(99, (feast.get(id) || 0) + change));
      if (count) feast.set(id, count); else feast.delete(id);
      renderFeast();
      const nextButton = $(`[data-quantity="${id}"][data-change="${change}"]`, feastDialog);
      (nextButton && !nextButton.disabled ? nextButton : $('[data-close-feast]')).focus();
    }
    const remove = event.target.closest('[data-remove]');
    if (remove) { feast.delete(remove.dataset.remove); renderFeast(); $('[data-close-feast]').focus(); }
  });
  $$('[data-add]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.add;
    if ((feast.get(id) || 0) >= 99) { toast('Maximum 99 of each item in a shortlist.'); return; }
    feast.set(id, (feast.get(id) || 0) + 1); renderFeast();
    toast(`${catalog[id].name} added to your feast.`);
    if (!motionPaused) button.animate([{ transform: 'scale(.8) rotate(0deg)' }, { transform: 'scale(1.13) rotate(90deg)' }, { transform: 'scale(1) rotate(90deg)' }], { duration: 330 });
  }));
  $('#clear-feast').addEventListener('click', () => { feast.clear(); renderFeast(); $('[data-browse-menu]').focus(); });
  $('#copy-feast').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText($('#feast-copy').value);
      $('#copy-status').textContent = 'Shortlist copied. Nothing has been sent or ordered.';
    } catch {
      $('#feast-copy').focus(); $('#feast-copy').select();
      $('#copy-status').textContent = 'Select and copy the summary above (Ctrl+C or your device’s Copy command).';
    }
  });
  renderFeast();

  const feedbackDialog = $('#feedback-dialog');
  let feedbackIndex = 0, feedbackOpener;
  function showFeedback(index) {
    feedbackIndex = (index + 6) % 6;
    const source = `assets/site/feedback-${feedbackIndex + 1}.webp`;
    $('#feedback-full').src = source;
    $('#feedback-full').alt = `Original Warlock’s customer message screenshot ${feedbackIndex + 1} of 6`;
    $('#feedback-original').href = source;
    $('#feedback-counter').textContent = `${feedbackIndex + 1} / 6`;
  }
  $$('[data-feedback]').forEach(button => button.addEventListener('click', () => { feedbackOpener = button; showFeedback(Number(button.dataset.feedback)); feedbackDialog.showModal(); document.body.classList.add('dialog-open'); }));
  $('[data-close-feedback]').addEventListener('click', () => feedbackDialog.close());
  $('#feedback-prev').addEventListener('click', () => showFeedback(feedbackIndex - 1));
  $('#feedback-next').addEventListener('click', () => showFeedback(feedbackIndex + 1));
  feedbackDialog.addEventListener('keydown', event => { if (event.key === 'ArrowRight') { event.preventDefault(); showFeedback(feedbackIndex + 1); } if (event.key === 'ArrowLeft') { event.preventDefault(); showFeedback(feedbackIndex - 1); } });
  feedbackDialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); feedbackOpener?.focus(); });
  [feastDialog, feedbackDialog].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    // Keep Tab cycling inside the modal, including after its contents change.
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const targets = $$('button:not([disabled]),a[href],textarea,input,select,[tabindex="0"]', dialog).filter(element => element.getClientRects().length > 0);
      const first = targets[0], last = targets[targets.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) { event.preventDefault(); first.focus(); }
    });
  });
  $('#year').textContent = new Date().getFullYear();
})();
