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

  function formatCrtActionText(text, isTouch) {
    if (typeof text !== 'string') return '';
    if (isTouch) {
      return text.replace(/\bCLICK\b/g, 'TAP').replace(/クリック/g, 'タップ');
    }
    return text.replace(/\bTAP\b/g, 'CLICK').replace(/タップ/g, 'クリック');
  }

  function shouldHandleCrtShortcut(params) {
    const {
      isCrtVisible = false,
      isModalOpen = false,
      isFocusInsideCrt = false,
      targetTag = '',
      isContentEditable = false,
      hasModifier = false,
    } = params || {};
    if (isModalOpen || hasModifier || isContentEditable) return false;
    const upperTag = typeof targetTag === 'string' ? targetTag.toUpperCase() : '';
    if (upperTag === 'INPUT' || upperTag === 'TEXTAREA' || upperTag === 'SELECT') return false;
    return Boolean(isCrtVisible || isFocusInsideCrt);
  }

  function isMidnightAtelierHour(hour) {
    return Number.isInteger(hour) && hour >= 0 && hour < 5;
  }

  const HERO_CAMERA_PRESETS = {
    desk: { mode: 'desk', fit: 'cover', objectPositionX: 0.05, objectPositionY: 0.5 },
    skyline: { mode: 'skyline', fit: 'cover', objectPositionX: 0.88, objectPositionY: 0.5 },
    full: { mode: 'full', fit: 'contain', objectPositionX: 0.5, objectPositionY: 0.5 },
    center: { mode: 'center', fit: 'cover', objectPositionX: 0.5, objectPositionY: 0.5 },
  };

  function resolveHeroCameraConfig(mode) {
    if (typeof mode === 'string' && Object.prototype.hasOwnProperty.call(HERO_CAMERA_PRESETS, mode)) {
      return { ...HERO_CAMERA_PRESETS[mode] };
    }
    return { ...HERO_CAMERA_PRESETS.desk };
  }

  function resolveHeroSceneLayout(isCompact) {
    if (isCompact) {
      const roomShiftX = -10;
      const catShiftX = -12;
      return {
        mode: 'compact',
        width: 360,
        height: 180,
        roomShiftX,
        catShiftX,
        windowX: 230,
        floorWidth: 360,
        ledgeX: 250,
        ledgeWidth: 110,
        drawerX: 292,
        rackX: 294,
        sodaX: 318,
        moonX: 322,
        moonY: 14,
        boltX: 286,
        ufoBaseX: 296,
        ufoStartX: 360,
        spinnerStartX: 232,
        spinnerSpan: 128,
        hitBoxes: {
          fan: { x1: 135 + roomShiftX, y1: 5, x2: 167 + roomShiftX, y2: 33 },
          lamp: { x1: 72 + roomShiftX, y1: 76, x2: 88 + roomShiftX, y2: 104 },
          coffee: { x1: 122 + roomShiftX, y1: 93, x2: 133 + roomShiftX, y2: 106 },
          monitor: { x1: 87 + roomShiftX, y1: 65, x2: 128 + roomShiftX, y2: 99 },
          rack: { x1: 290, y1: 104, x2: 326, y2: 126 },
          cat: { x1: 198 + catShiftX, y1: 130, x2: 236 + catShiftX, y2: 156 },
          window: { x1: 230, y1: 0, x2: 360, y2: 136 },
        },
      };
    }

    return {
      mode: 'wide',
      width: 640,
      height: 180,
      roomShiftX: 0,
      catShiftX: 0,
      windowX: 268,
      floorWidth: 388,
      ledgeX: 292,
      ledgeWidth: 98,
      drawerX: 324,
      rackX: 326,
      sodaX: 350,
      moonX: 485,
      moonY: 12,
      boltX: 418,
      ufoBaseX: 480,
      ufoStartX: 640,
      spinnerStartX: 270,
      spinnerSpan: 360,
      hitBoxes: {
        fan: { x1: 135, y1: 5, x2: 167, y2: 33 },
        lamp: { x1: 72, y1: 76, x2: 88, y2: 104 },
        coffee: { x1: 122, y1: 93, x2: 133, y2: 106 },
        monitor: { x1: 87, y1: 65, x2: 128, y2: 99 },
        rack: { x1: 322, y1: 104, x2: 356, y2: 126 },
        cat: { x1: 198, y1: 130, x2: 236, y2: 156 },
        window: { x1: 268, y1: 0, x2: 640, y2: 136 },
      },
    };
  }

  function detectHeroHitTarget(canvasX, canvasY, layout) {
    const resolved = layout && layout.hitBoxes ? layout : resolveHeroSceneLayout(false);
    const boxes = resolved.hitBoxes;
    const order = ['fan', 'lamp', 'coffee', 'monitor', 'rack', 'cat', 'window'];
    for (let i = 0; i < order.length; i++) {
      const key = order[i];
      const box = boxes[key];
      if (!box) continue;
      if (canvasX >= box.x1 && canvasX <= box.x2 && canvasY >= box.y1 && canvasY <= box.y2) {
        return key;
      }
    }
    return 'room';
  }

  function mapCanvasPointer(params) {
    const {
      clientX,
      clientY,
      rect,
      canvasWidth = 640,
      canvasHeight = 180,
      fit = 'cover',
      objectPositionX = 0.5,
      objectPositionY = 0.5,
    } = params || {};

    if (!rect || rect.width <= 0 || rect.height <= 0 || canvasWidth <= 0 || canvasHeight <= 0) {
      return { x: 0, y: 0, inBounds: false };
    }

    const posX = Math.min(1, Math.max(0, Number.isFinite(objectPositionX) ? objectPositionX : 0.5));
    const posY = Math.min(1, Math.max(0, Number.isFinite(objectPositionY) ? objectPositionY : 0.5));
    const canvasAspect = canvasWidth / canvasHeight;
    const elemAspect = rect.width / rect.height;

    let x;
    let y;

    if (fit === 'contain') {
      if (elemAspect > canvasAspect) {
        const renderedHeight = rect.height;
        const renderedWidth = renderedHeight * canvasAspect;
        const offsetX = (rect.width - renderedWidth) * posX;
        x = ((clientX - rect.left - offsetX) / renderedWidth) * canvasWidth;
        y = ((clientY - rect.top) / renderedHeight) * canvasHeight;
      } else {
        const renderedWidth = rect.width;
        const renderedHeight = renderedWidth / canvasAspect;
        const offsetY = (rect.height - renderedHeight) * posY;
        x = ((clientX - rect.left) / renderedWidth) * canvasWidth;
        y = ((clientY - rect.top - offsetY) / renderedHeight) * canvasHeight;
      }
    } else if (elemAspect < canvasAspect) {
      const renderedWidth = rect.height * canvasAspect;
      const offsetX = (renderedWidth - rect.width) * posX;
      x = ((clientX - rect.left + offsetX) / renderedWidth) * canvasWidth;
      y = ((clientY - rect.top) / rect.height) * canvasHeight;
    } else {
      const renderedHeight = rect.width / canvasAspect;
      const offsetY = (renderedHeight - rect.height) * posY;
      x = ((clientX - rect.left) / rect.width) * canvasWidth;
      y = ((clientY - rect.top + offsetY) / renderedHeight) * canvasHeight;
    }

    const inBounds = x >= 0 && x <= canvasWidth && y >= 0 && y <= canvasHeight;
    return { x, y, inBounds };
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
      if (sharedAudioCtx.state === 'suspended') {
        const resumePromise = sharedAudioCtx.resume();
        if (resumePromise && typeof resumePromise.catch === 'function') {
          resumePromise.catch(() => {});
        }
      }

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
        const reduced =
          globalScope.matchMedia && globalScope.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }

    // 4. Midnight Atelier Footer Badge (00:00-04:59 local time)
    const midnightBadge = document.getElementById('footer-midnight-badge');
    if (midnightBadge && isMidnightAtelierHour(new Date().getHours())) {
      midnightBadge.style.display = 'inline-flex';
    }
  }

  const api = {
    resolveReadabilityState,
    toggleFontMode,
    toggleFontSize,
    isSafeNavigationUrl,
    formatCrtActionText,
    shouldHandleCrtShortcut,
    isMidnightAtelierHour,
    resolveHeroCameraConfig,
    resolveHeroSceneLayout,
    detectHeroHitTarget,
    mapCanvasPointer,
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
