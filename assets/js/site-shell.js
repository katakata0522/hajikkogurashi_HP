/**
 * Corner Neighbor Shared Site Shell
 * Unifies readability toggles (font mode/size), mobile navigation drawer,
 * back-to-top scrolling, and lightweight WebAudio feedback across pages.
 */
(function initCornerNeighborShell(globalScope) {
  'use strict';

  const STORAGE_KEYS = {
    fontMode: 'cn_font_mode',
    fontSize: 'cn_font_size_v2',
    fontSizeLegacy: 'cn_font_size',
  };

  function resolveReadabilityState(storedMode, storedSize, fallbackMode = 'pixel', fallbackSize = 'lg') {
    const mode = storedMode === 'standard' || storedMode === 'pixel' ? storedMode : fallbackMode;
    const size = storedSize === 'lg' || storedSize === 'md' ? storedSize : fallbackSize;
    return { mode, size };
  }

  function toggleFontMode(currentMode) {
    return currentMode === 'standard' ? 'pixel' : 'standard';
  }

  function toggleFontSize(currentSize) {
    return currentSize === 'lg' ? 'md' : 'lg';
  }

  function isSafeNavigationUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return false;
    const trimmed = url.trim();
    if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  let sharedAudioCtx = null;
  let customSoundHandler = null;

  function play8BitSound(type) {
    if (typeof customSoundHandler === 'function') {
      customSoundHandler(type);
      return;
    }
    if (typeof globalScope === 'undefined' || !globalScope.window) return;
    try {
      const AudioContextClass = globalScope.AudioContext || globalScope.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioContextClass();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();

      const now = sharedAudioCtx.currentTime;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);

      if (type === 'tab') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(880, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    } catch {
      // Ignore WebAudio restrictions in restricted environments.
    }
  }

  function setSoundHandler(fn) {
    customSoundHandler = typeof fn === 'function' ? fn : null;
  }

  function safeStorageGet(key) {
    try {
      return globalScope.localStorage ? globalScope.localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      if (globalScope.localStorage) globalScope.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }

  function mountShell() {
    if (typeof document === 'undefined') return;
    const rootEl = document.documentElement;
    if (rootEl.getAttribute('data-cn-shell-init') === 'true') return;
    rootEl.setAttribute('data-cn-shell-init', 'true');

    const bodySfxEnabled = document.body && document.body.getAttribute('data-shell-sfx') === 'true';
    const triggerShellSfx = (type) => {
      if (typeof customSoundHandler === 'function') {
        customSoundHandler(type);
      } else if (bodySfxEnabled) {
        play8BitSound(type);
      }
    };

    // 1. Readability Controls (Font Mode & Font Size)
    const initial = resolveReadabilityState(
      safeStorageGet(STORAGE_KEYS.fontMode),
      safeStorageGet(STORAGE_KEYS.fontSize),
      rootEl.getAttribute('data-font-mode') || 'pixel',
      rootEl.getAttribute('data-font-size') || 'lg'
    );
    let currentFontMode = initial.mode;
    let currentFontSize = initial.size;

    function syncReadabilityUI() {
      rootEl.setAttribute('data-font-mode', currentFontMode);
      rootEl.setAttribute('data-font-size', currentFontSize);

      const isStandard = currentFontMode === 'standard';
      document.querySelectorAll('.js-font-mode-toggle').forEach((btn) => {
        btn.classList.toggle('active', isStandard);
        btn.classList.toggle('is-active', isStandard);
        btn.setAttribute('aria-pressed', isStandard ? 'true' : 'false');
        btn.setAttribute(
          'title',
          isStandard
            ? '現在：くっきり標準文字（クリックでドット文字に戻す）'
            : '現在：ドット文字（クリックで読みやすい標準文字にする）'
        );
      });

      const isLarge = currentFontSize === 'lg';
      document.querySelectorAll('.js-font-size-toggle').forEach((btn) => {
        btn.classList.toggle('active', isLarge);
        btn.classList.toggle('is-active', isLarge);
        btn.setAttribute('aria-pressed', isLarge ? 'true' : 'false');
        btn.setAttribute(
          'title',
          isLarge
            ? '現在：快適大サイズ（クリックでコンパクト表示）'
            : '現在：コンパクト表示（クリックで大サイズ表示）'
        );
      });
    }

    syncReadabilityUI();

    document.querySelectorAll('.js-font-mode-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFontMode = toggleFontMode(currentFontMode);
        safeStorageSet(STORAGE_KEYS.fontMode, currentFontMode);
        syncReadabilityUI();
        triggerShellSfx('select');
      });
    });

    document.querySelectorAll('.js-font-size-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFontSize = toggleFontSize(currentFontSize);
        safeStorageSet(STORAGE_KEYS.fontSize, currentFontSize);
        safeStorageSet(STORAGE_KEYS.fontSizeLegacy, currentFontSize);
        syncReadabilityUI();
        triggerShellSfx('select');
      });
    });

    // 2. Mobile Navigation Drawer
    const menuBtn = document.getElementById('btn-mobile-menu');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (menuBtn && drawer) {
      const closeDrawer = (restoreFocus) => {
        if (!drawer.classList.contains('open')) return;
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        if (restoreFocus) menuBtn.focus();
      };

      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        triggerShellSfx('select');
      });

      drawer.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => {
          if (!el.classList.contains('btn-sfx-toggle') && !el.classList.contains('btn-header-util')) {
            closeDrawer(false);
          }
        });
      });

      document.addEventListener('click', (e) => {
        if (drawer.classList.contains('open') && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
          closeDrawer(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const modal = document.getElementById('retro-modal-backdrop');
        if (modal && modal.classList.contains('open')) return;
        if (drawer.classList.contains('open')) {
          closeDrawer(true);
          triggerShellSfx('select');
        }
      });
    }

    // 3. Floating Back-to-Top Button (rAF-throttled passive scroll listener)
    const btnTop = document.getElementById('btn-back-to-top');
    if (btnTop) {
      const threshold = Number(btnTop.getAttribute('data-scroll-threshold')) || 240;
      let scrollTicking = false;

      const updateTopVisibility = () => {
        scrollTicking = false;
        btnTop.classList.toggle('visible', window.scrollY > threshold);
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateTopVisibility);
          }
        },
        { passive: true }
      );
      updateTopVisibility();

      btnTop.addEventListener('click', () => {
        triggerShellSfx(btnTop.getAttribute('data-top-sfx') || 'select');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  const api = {
    resolveReadabilityState,
    toggleFontMode,
    toggleFontSize,
    isSafeNavigationUrl,
    play8BitSound,
    setSoundHandler,
    mountShell,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    globalScope.CornerNeighborShell = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountShell);
      } else {
        mountShell();
      }
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
