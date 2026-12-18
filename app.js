/* PortoWeb interactions — theme switcher, opt-in menu blips, typewriter, mail form. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var announcer = document.getElementById('announcer');

  function say(message) {
    if (announcer) announcer.textContent = message;
  }

  function store(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* file:// or blocked storage */ }
  }
  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  /* ---------- Window color themes ---------- */
  var themes = {
    mako:     { tl: '#0000b0', tr: '#000080', bl: '#000050', br: '#000020', label: 'Mako blue' },
    midnight: { tl: '#202060', tr: '#101040', bl: '#080830', br: '#020210', label: 'Midnight' },
    emerald:  { tl: '#006644', tr: '#004d33', bl: '#00251c', br: '#000f0b', label: 'Emerald' },
    crimson:  { tl: '#800020', tr: '#600010', bl: '#2b0008', br: '#140004', label: 'Crimson' },
    gold:     { tl: '#806000', tr: '#5a4200', bl: '#261b00', br: '#120d00', label: 'Gold' }
  };

  function applyTheme(name, announce) {
    var theme = themes[name] || themes.mako;
    root.style.setProperty('--win-tl', theme.tl);
    root.style.setProperty('--win-tr', theme.tr);
    root.style.setProperty('--win-bl', theme.bl);
    root.style.setProperty('--win-br', theme.br);

    document.querySelectorAll('.swatch').forEach(function (button) {
      var active = button.dataset.theme === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    var readout = document.getElementById('theme-readout');
    if (readout) readout.textContent = 'WINDOW: ' + name.toUpperCase();
    store('portoweb:theme', name);
    if (announce) say('Window color ' + theme.label + ' selected');
  }

  document.querySelectorAll('.swatch').forEach(function (button) {
    button.addEventListener('click', function () {
      applyTheme(button.dataset.theme, true);
    });
  });
  applyTheme(read('portoweb:theme') || 'mako', false);

  var optionsToggle = document.getElementById('options-toggle');
  var controlsPanel = document.getElementById('site-controls');
  if (optionsToggle && controlsPanel) {
    optionsToggle.addEventListener('click', function () {
      var open = controlsPanel.classList.toggle('is-open');
      optionsToggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------- Optional Web Audio menu blips (off by default) ---------- */
  var audioContext = null;
  var soundOn = false;
  var soundButton = document.getElementById('sound-toggle');

  function blip(kind) {
    if (!soundOn) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioContext) audioContext = new Ctx();
      if (audioContext.state === 'suspended') audioContext.resume();

      var now = audioContext.currentTime;
      var oscillator = audioContext.createOscillator();
      var gain = audioContext.createGain();
      oscillator.type = 'square';
      oscillator.frequency.value = kind === 'confirm' ? 880 : kind === 'open' ? 620 : 440;
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.08);
    } catch (e) { /* audio is a nice-to-have */ }
  }

  if (soundButton) {
    if (read('portoweb:sound') === 'on') {
      soundOn = true;
      soundButton.textContent = 'SOUND: ON';
      soundButton.setAttribute('aria-pressed', 'true');
    }
    soundButton.addEventListener('click', function () {
      soundOn = !soundOn;
      soundButton.textContent = soundOn ? 'SOUND: ON' : 'SOUND: OFF';
      soundButton.setAttribute('aria-pressed', String(soundOn));
      store('portoweb:sound', soundOn ? 'on' : 'off');
      say(soundOn ? 'Menu sounds on' : 'Menu sounds off');
      if (soundOn) blip('confirm');
    });
  }

  var lastHover = 0;
  document.addEventListener('pointerover', function (event) {
    var target = event.target.closest && event.target.closest('a, button, summary');
    if (!target || Date.now() - lastHover < 80) return;
    lastHover = Date.now();
    blip('move');
  });
  document.addEventListener('click', function (event) {
    var target = event.target.closest && event.target.closest('a, button, summary');
    blip(target ? 'confirm' : 'move');
  }, true);
  document.addEventListener('toggle', function (event) {
    if (event.target.matches && event.target.matches('details')) blip('open');
  }, true);

  /* ---------- One typewriter moment in the message log ---------- */
  var typeTarget = document.getElementById('typewriter');
  if (typeTarget) {
    var text = (typeTarget.textContent || '').trim();
    if (reduceMotion || !('IntersectionObserver' in window)) {
      typeTarget.textContent = text;
    } else {
      typeTarget.textContent = '';
      typeTarget.classList.add('is-typing');
      var observer = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        var index = 0;
        (function step() {
          index += 1;
          typeTarget.textContent = text.slice(0, index);
          if (index < text.length) window.setTimeout(step, 8);
          else typeTarget.classList.remove('is-typing');
        })();
      }, { threshold: 0.3 });
      observer.observe(typeTarget);
    }
  }

  /* ---------- Highlight the section being read ---------- */
  window.addEventListener('scroll', function () {
    if (window.scrollY < 180) {
      navLinks.forEach(function (link) { link.classList.remove('is-current'); });
    }
  }, { passive: true });

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-current', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['work', 'experience', 'about', 'skills', 'contact'].forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ---------- Contact form composes a real mailto message ---------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (form) {
    form.noValidate = true;
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
    inputs.forEach(function (input) {
      var errorEl = document.getElementById('err-' + input.id.replace('cf-', ''));
      input.addEventListener('input', function () {
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
        if (status) status.textContent = '';
      });
      input.addEventListener('invalid', function () {
        var message = input.id === 'cf-email' ? 'ENTER A VALID EMAIL ADDRESS.'
          : input.id === 'cf-name' ? 'ENTER YOUR NAME.' : 'WRITE A MESSAGE.';
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
        if (status) status.textContent = message;
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim();
      var message = String(data.get('message') || '').trim();
      var firstInvalid = null;

      inputs.forEach(function (input) { input.removeAttribute('aria-invalid'); });

      function reject(input, text) {
        input.setAttribute('aria-invalid', 'true');
        var errorEl = document.getElementById('err-' + input.id.replace('cf-', ''));
        if (errorEl) errorEl.textContent = text;
        if (status) status.textContent = text;
        if (!firstInvalid) firstInvalid = input;
      }
      if (!name) reject(document.getElementById('cf-name'), 'ENTER YOUR NAME.');
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) reject(document.getElementById('cf-email'), 'ENTER A VALID EMAIL ADDRESS.');
      if (!message) reject(document.getElementById('cf-message'), 'WRITE A MESSAGE.');
      if (firstInvalid) { firstInvalid.focus(); return; }

      var subject = 'Portfolio message from ' + name;
      var body = message + '\n\nFrom: ' + name + '\nEmail: ' + email;
      if (status) status.textContent = 'OPENING YOUR EMAIL APP...';
      window.location.href = 'mailto:ringganovalll@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      window.setTimeout(function () {
        if (status) status.textContent = 'IF NOTHING OPENS, EMAIL ME AT ringganovalll@gmail.com.';
      }, 1200);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
