(function initAxaAscendraPrime() {
  if (window.__AXA_ASCENDRA_INIT__) return;
  window.__AXA_ASCENDRA_INIT__ = true;

  var FB_PAGE_URL = 'https://www.facebook.com/profile.php?id=61596932825809';
  var EMAIL_ADDRESS = 'ascendramanagement.ph@gmail.com';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var root = document.getElementById('axa-site');
    if (!root) return;

    // 1. Dynamic footer year
    var yearEl = root.querySelector('[data-axa-year]');
    if (yearEl) {
      var nowYear = new Date().getFullYear();
      if (nowYear >= 2026) yearEl.textContent = String(nowYear);
    }

    // 2. Mobile Navigation Drawer
    var menuToggle = root.querySelector('#axa-menu-toggle');
    var mobileDrawer = root.querySelector('#axa-mobile-drawer');

    function closeDrawer(restoreFocus) {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
      if (typeof syncFloatCta === 'function') syncFloatCta();
      if (restoreFocus) menuToggle.focus();
    }

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', function () {
        var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        mobileDrawer.hidden = expanded;
        if (typeof syncFloatCta === 'function') syncFloatCta();
      });

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          closeDrawer(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !mobileDrawer.hidden) {
          closeDrawer(true);
        }
      });
    }

    // 3. Interactive Planning Pillars Tabs (Click + Keyboard Arrows)
    var tabList = root.querySelector('[role="tablist"]');
    var tabs = tabList ? Array.prototype.slice.call(tabList.querySelectorAll('[role="tab"]')) : [];
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));

    function activateTab(tab, focusTab) {
      tabs.forEach(function (t) {
        var isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
        t.tabIndex = isCurrent ? 0 : -1;
      });

      var targetId = tab.getAttribute('aria-controls');
      panels.forEach(function (p) {
        var match = p.id === targetId;
        p.hidden = !match;
        p.classList.toggle('is-active', match);
      });

      if (focusTab) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });

      tab.addEventListener('keydown', function (e) {
        var nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });

    // 4. Consultation Studio State & Helpers
    var form = root.querySelector('#axa-consult-form');
    var chipButtons = Array.prototype.slice.call(root.querySelectorAll('#axa-topic-chips .axa-chip'));
    var nameInput = root.querySelector('#axa-name');
    var nameError = root.querySelector('#axa-name-error');
    var contactInput = root.querySelector('#axa-contact');
    var formatSelect = root.querySelector('#axa-format');
    var scheduleSelect = root.querySelector('#axa-schedule');
    var notesInput = root.querySelector('#axa-notes');
    var briefOutput = root.querySelector('#axa-brief-output');
    var statusBanner = root.querySelector('#axa-status-banner');
    var copyOnlyBtn = root.querySelector('#axa-copy-only');
    var mailtoBtn = root.querySelector('#axa-mailto-btn');

    var selectedTopic = 'Financial Advisor Career';

    function setTopic(topicValue) {
      var matched = false;
      chipButtons.forEach(function (btn) {
        var isMatch = btn.getAttribute('data-value') === topicValue;
        if (isMatch) matched = true;
        btn.classList.toggle('is-selected', isMatch);
        btn.setAttribute('aria-checked', String(isMatch));
      });
      if (matched) {
        selectedTopic = topicValue;
      }
      updateBrief();
    }

    chipButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTopic(btn.getAttribute('data-value') || 'General Financial Checkup');
      });
    });

    // Pillar CTA buttons -> select topic + scroll to consultation studio
    root.querySelectorAll('[data-select-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var topic = btn.getAttribute('data-select-topic');
        if (topic) setTopic(topic);
        var consultSection = root.querySelector('#consult');
        if (consultSection) consultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (nameInput) {
          window.setTimeout(function () { nameInput.focus(); }, 420);
        }
      });
    });

    // 5. Interactive 5-Questions Readiness Checklist
    var q5Cards = Array.prototype.slice.call(root.querySelectorAll('.axa-q5-card'));
    var q5CountEl = root.querySelector('#axa-q5-count');
    var q5TransferBtn = root.querySelector('#axa-q5-transfer');

    function getCheckedQuestions() {
      var list = [];
      q5Cards.forEach(function (card) {
        var box = card.querySelector('.axa-q5-check');
        if (box) {
          card.classList.toggle('is-checked', box.checked);
          if (box.checked) list.push(box.value);
        }
      });
      return list;
    }

    function syncQ5State() {
      var checked = getCheckedQuestions();
      if (q5CountEl) {
        q5CountEl.textContent = checked.length + ' of ' + q5Cards.length + ' selected';
      }
    }

    q5Cards.forEach(function (card) {
      var box = card.querySelector('.axa-q5-check');
      if (box) {
        box.addEventListener('change', syncQ5State);
      }
    });

    if (q5TransferBtn) {
      q5TransferBtn.addEventListener('click', function () {
        var checked = getCheckedQuestions();
        if (notesInput && checked.length > 0) {
          notesInput.value = 'Priorities from the 5-Question Readiness Check:\n- ' + checked.join('\n- ');
          updateBrief();
        }
        var consultSection = root.querySelector('#consult');
        if (consultSection) consultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (nameInput) {
          window.setTimeout(function () { nameInput.focus(); }, 420);
        }
      });
    }

    // 6. Live Consultation Brief Composer
    function buildBriefText() {
      var name = nameInput ? nameInput.value.trim() : '';
      var contact = contactInput ? contactInput.value.trim() : '';
      var format = formatSelect ? formatSelect.value : 'Online Video Call';
      var schedule = scheduleSelect ? scheduleSelect.value : 'Flexible';
      var notes = notesInput ? notesInput.value.trim() : '';

      var isCareerTopic =
        selectedTopic === 'Financial Advisor Career' ||
        selectedTopic === 'Leadership Development';

      var introLine = isCareerTopic
        ? 'I would like to inquire about building a career / leadership path with AXA Ascendra Prime.'
        : 'I would like to inquire about booking a financial protection consultation with AXA Ascendra Prime.';

      var lines = [
        'Hello AXA Ascendra Prime (Unit Head Mary May Guerrero & Team),',
        introLine,
        '',
        'Name: ' + (name || '[Please add your name]'),
        'Inquiry Focus: ' + selectedTopic,
        'Preferred Mode: ' + format,
        'Preferred Schedule: ' + schedule
      ];
      if (contact) {
        lines.push('Contact Info: ' + contact);
      }
      if (notes) {
        lines.push('');
        lines.push('Notes / Questions:');
        lines.push(notes);
      }
      lines.push('');
      lines.push('Thank you! Looking forward to hearing your available slots.');
      return lines.join('\n');
    }

    function updateBrief() {
      var text = buildBriefText();
      if (briefOutput) briefOutput.value = text;
      if (mailtoBtn) {
        var subject = encodeURIComponent('Consultation Inquiry — ' + selectedTopic + ' (AXA Ascendra Prime)');
        var body = encodeURIComponent(text);
        mailtoBtn.setAttribute('href', 'mailto:' + EMAIL_ADDRESS + '?subject=' + subject + '&body=' + body);
      }
    }

    function showStatus(message, isWarn) {
      if (!statusBanner) return;
      statusBanner.textContent = message;
      statusBanner.classList.toggle('is-warn', Boolean(isWarn));
      statusBanner.hidden = false;
    }

    async function copyBriefToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (_err) {
          // Fall through to manual selection
        }
      }
      if (briefOutput) {
        briefOutput.focus();
        briefOutput.select();
        try {
          return document.execCommand('copy');
        } catch (_err2) {
          return false;
        }
      }
      return false;
    }

    [nameInput, contactInput, formatSelect, scheduleSelect, notesInput].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () {
        if (el === nameInput && nameInput.value.trim()) {
          nameInput.classList.remove('is-invalid');
          if (nameError) nameError.textContent = '';
        }
        updateBrief();
      });
      el.addEventListener('change', updateBrief);
    });

    if (copyOnlyBtn) {
      copyOnlyBtn.addEventListener('click', async function () {
        var text = buildBriefText();
        var ok = await copyBriefToClipboard(text);
        if (ok) {
          showStatus('Consultation brief copied to clipboard. You can paste it into Facebook Messenger, SMS, or email.', false);
        } else {
          showStatus('Clipboard permission was blocked by the browser. Your consultation brief is highlighted above — press Ctrl+C / Cmd+C to copy it.', true);
        }
      });
    }

    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var nameVal = nameInput ? nameInput.value.trim() : '';
        if (!nameVal) {
          if (nameInput) {
            nameInput.classList.add('is-invalid');
            nameInput.focus();
          }
          if (nameError) {
            nameError.textContent = 'Please enter your name so our advisor knows how to address you.';
          }
          showStatus('Please add your full name before opening Facebook Messenger.', true);
          return;
        }

        if (nameInput) nameInput.classList.remove('is-invalid');
        if (nameError) nameError.textContent = '';

        var text = buildBriefText();
        var copied = await copyBriefToClipboard(text);

        if (copied) {
          showStatus('Your consultation brief is copied! AXA Ascendra Prime’s official Facebook page is opening — paste your message there so the team can confirm your schedule.', false);
        } else {
          showStatus('AXA Ascendra Prime’s official Facebook page is opening. Copy the highlighted brief above (Ctrl+C / Cmd+C) and paste it into Messenger.', true);
        }

        window.open(FB_PAGE_URL, '_blank', 'noopener,noreferrer');
      });
    }

    // Initialize default view
    syncQ5State();
    updateBrief();

    // 7. Sticky Header Scroll Elevation & Progressive Scroll Reveals
    var headerEl = root.querySelector('#axa-header');
    function syncHeaderShadow() {
      if (!headerEl) return;
      headerEl.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    syncHeaderShadow();
    window.addEventListener('scroll', syncHeaderShadow, { passive: true });

    var revealTargets = Array.prototype.slice.call(root.querySelectorAll('[data-reveal]'));
    if (revealTargets.length > 0 && 'IntersectionObserver' in window) {
      root.classList.add('axa-motion-ready');
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealTargets.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('is-revealed');
        } else {
          observer.observe(el);
        }
      });
    }
    // 8. Mobile-Only Floating Consultation Pill (appears when no consultation CTA is visible)
    var floatWrap = root.querySelector('#axa-float-cta');
    var floatLink = floatWrap ? floatWrap.querySelector('a') : null;
    var visibleCtas = new Set();

    function syncFloatCta() {
      if (!floatWrap) return;
      var drawerOpen = mobileDrawer ? !mobileDrawer.hidden : false;
      var shouldShow = window.scrollY > 140 && visibleCtas.size === 0 && !drawerOpen;
      floatWrap.classList.toggle('is-visible', shouldShow);
      floatWrap.setAttribute('aria-hidden', String(!shouldShow));
      if (floatLink) floatLink.tabIndex = shouldShow ? 0 : -1;
    }

    if (floatWrap && 'IntersectionObserver' in window) {
      var ctaWatchList = root.querySelectorAll(
        '.axa-hero-cta-row, .axa-panel-footer, .axa-q5-summary-card, .axa-emma-bar, .axa-bento-cta, #consult'
      );
      var ctaObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              visibleCtas.add(entry.target);
            } else {
              visibleCtas.delete(entry.target);
            }
          });
          syncFloatCta();
        },
        { threshold: 0.05 }
      );
      ctaWatchList.forEach(function (el) {
        ctaObserver.observe(el);
      });
      window.addEventListener('scroll', syncFloatCta, { passive: true });
      syncFloatCta();
    }
  });
})();
