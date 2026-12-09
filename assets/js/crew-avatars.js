/**
 * Corner Neighbor Bespoke 32x32 Pixel Art Crew Avatars
 * Shared renderer for index.html (SECRET BASE CREW) and members.html.
 */
(function initCornerNeighborCrewAvatars(globalScope) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const CREW_AVATARS = {
    vorei: {
      id: 'vorei',
      name: 'Vorei',
      role: '開発 / 言いだしっぺ',
      accent: '#ff6b35',
      bgTop: '#24111b',
      bgBottom: '#100c18',
      pixels: [
        // Ambient corner spark & flame aura
        '<rect x="3" y="4" width="2" height="2" fill="#ff6b35" opacity="0.8"/>',
        '<rect x="26" y="5" width="2" height="2" fill="#00f5ff" opacity="0.85"/>',
        '<rect x="5" y="25" width="2" height="2" fill="#fbbf24" opacity="0.6"/>',
        // Shoulders & dark hoodie with cyan trim
        '<rect x="6" y="23" width="20" height="9" fill="#181c2e"/>',
        '<rect x="8" y="22" width="16" height="3" fill="#232942"/>',
        '<rect x="11" y="24" width="10" height="8" fill="#101320"/>',
        '<rect x="12" y="25" width="2" height="6" fill="#00f5ff"/>',
        '<rect x="18" y="25" width="2" height="6" fill="#00f5ff"/>',
        '<rect x="14" y="27" width="4" height="2" fill="#ff6b35"/>',
        // Neck & Head
        '<rect x="13" y="20" width="6" height="3" fill="#e6b08a"/>',
        '<rect x="10" y="10" width="12" height="11" fill="#f7c8a4"/>',
        '<rect x="9" y="13" width="1" height="4" fill="#e6b08a"/>',
        '<rect x="22" y="13" width="1" height="4" fill="#e6b08a"/>',
        // Spiky fiery-tipped dark hair
        '<rect x="9" y="6" width="14" height="5" fill="#1f172b"/>',
        '<rect x="8" y="8" width="2" height="6" fill="#1f172b"/>',
        '<rect x="22" y="8" width="2" height="6" fill="#1f172b"/>',
        '<rect x="10" y="4" width="3" height="3" fill="#2d1f3d"/>',
        '<rect x="14" y="3" width="4" height="4" fill="#ff6b35"/>',
        '<rect x="15" y="4" width="2" height="2" fill="#fde047"/>',
        '<rect x="19" y="5" width="3" height="3" fill="#2d1f3d"/>',
        // Flame Visor Glasses
        '<rect x="10" y="13" width="12" height="3" fill="#090b14"/>',
        '<rect x="11" y="14" width="4" height="1" fill="#ff6b35"/>',
        '<rect x="17" y="14" width="4" height="1" fill="#fbbf24"/>',
        '<rect x="12" y="14" width="1" height="1" fill="#ffffff"/>',
        // Confident grin
        '<rect x="14" y="18" width="4" height="1" fill="#a8573b"/>',
        '<rect x="17" y="17" width="1" height="1" fill="#a8573b"/>',
      ].join(''),
    },

    jelly: {
      id: 'jelly',
      name: 'Jelly',
      role: '開発 / エンジニア',
      accent: '#00f5ff',
      bgTop: '#0d1d33',
      bgBottom: '#0b0e1c',
      pixels: [
        // Electric sparks
        '<rect x="4" y="5" width="2" height="2" fill="#00f5ff"/>',
        '<rect x="26" y="4" width="2" height="2" fill="#fde047"/>',
        '<rect x="27" y="6" width="1" height="2" fill="#fde047"/>',
        // Coder jacket & lightning shirt
        '<rect x="6" y="23" width="20" height="9" fill="#16243d"/>',
        '<rect x="9" y="22" width="14" height="3" fill="#1e3a5f"/>',
        '<rect x="12" y="24" width="8" height="8" fill="#0b1324"/>',
        '<rect x="15" y="25" width="2" height="2" fill="#fde047"/>',
        '<rect x="14" y="27" width="3" height="1" fill="#fde047"/>',
        '<rect x="15" y="28" width="2" height="2" fill="#f59e0b"/>',
        // Neck & Face
        '<rect x="13" y="20" width="6" height="3" fill="#e5b18c"/>',
        '<rect x="10" y="10" width="12" height="11" fill="#f8cfb0"/>',
        // Indigo-cyan hair
        '<rect x="9" y="6" width="14" height="5" fill="#1d3557"/>',
        '<rect x="8" y="8" width="2" height="7" fill="#1d3557"/>',
        '<rect x="22" y="8" width="2" height="7" fill="#1d3557"/>',
        '<rect x="11" y="5" width="10" height="2" fill="#2b5082"/>',
        '<rect x="12" y="8" width="3" height="2" fill="#38bdf8"/>',
        // Cyan-rimmed Glasses
        '<rect x="10" y="13" width="5" height="4" fill="#0f172a"/>',
        '<rect x="17" y="13" width="5" height="4" fill="#0f172a"/>',
        '<rect x="15" y="14" width="2" height="1" fill="#00f5ff"/>',
        '<rect x="11" y="14" width="3" height="2" fill="#00f5ff"/>',
        '<rect x="18" y="14" width="3" height="2" fill="#00f5ff"/>',
        '<rect x="11" y="14" width="1" height="1" fill="#ffffff"/>',
        '<rect x="18" y="14" width="1" height="1" fill="#ffffff"/>',
        // Calm smile
        '<rect x="14" y="18" width="4" height="1" fill="#9c5a42"/>',
      ].join(''),
    },

    go: {
      id: 'go',
      name: 'Go',
      role: '広報 / 管理人',
      accent: '#ff2a9d',
      bgTop: '#26102b',
      bgBottom: '#100c1a',
      pixels: [
        // Arcade pixel sparkles
        '<rect x="3" y="6" width="2" height="2" fill="#ff2a9d"/>',
        '<rect x="26" y="7" width="2" height="2" fill="#00f5ff"/>',
        // Streetwear hoodie
        '<rect x="6" y="23" width="20" height="9" fill="#281636"/>',
        '<rect x="9" y="22" width="14" height="3" fill="#ff2a9d"/>',
        '<rect x="12" y="25" width="8" height="7" fill="#171226"/>',
        '<rect x="14" y="27" width="4" height="2" fill="#00f5ff"/>',
        '<rect x="13" y="27" width="1" height="2" fill="#ffffff"/>',
        // Headset cups
        '<rect x="7" y="12" width="3" height="6" fill="#00f5ff"/>',
        '<rect x="22" y="12" width="3" height="6" fill="#00f5ff"/>',
        '<rect x="8" y="13" width="1" height="4" fill="#ff2a9d"/>',
        '<rect x="23" y="13" width="1" height="4" fill="#ff2a9d"/>',
        // Neck & Face
        '<rect x="13" y="20" width="6" height="3" fill="#e5b18c"/>',
        '<rect x="10" y="11" width="12" height="10" fill="#f7c8a4"/>',
        // Arcade Cap (backwards brim)
        '<rect x="9" y="6" width="14" height="5" fill="#e11d48"/>',
        '<rect x="11" y="5" width="10" height="2" fill="#fb7185"/>',
        '<rect x="22" y="9" width="5" height="2" fill="#be123c"/>',
        '<rect x="13" y="8" width="6" height="2" fill="#ffffff"/>',
        '<rect x="15" y="8" width="2" height="2" fill="#00f5ff"/>',
        // Eyes & wide smile
        '<rect x="12" y="14" width="2" height="2" fill="#111827"/>',
        '<rect x="18" y="14" width="2" height="2" fill="#111827"/>',
        '<rect x="12" y="14" width="1" height="1" fill="#ffffff"/>',
        '<rect x="18" y="14" width="1" height="1" fill="#ffffff"/>',
        '<rect x="13" y="18" width="6" height="1" fill="#a84c38"/>',
        '<rect x="14" y="19" width="4" height="1" fill="#ffffff"/>',
      ].join(''),
    },

    kei: {
      id: 'kei',
      name: 'Kei',
      role: '2Dデザイン',
      accent: '#a855f7',
      bgTop: '#1d1433',
      bgBottom: '#0e0c1b',
      pixels: [
        // Studio stars
        '<rect x="4" y="5" width="2" height="2" fill="#f472b6"/>',
        '<rect x="26" y="6" width="2" height="2" fill="#fde047"/>',
        // Coat + Teal Artist Scarf
        '<rect x="6" y="23" width="20" height="9" fill="#231c3d"/>',
        '<rect x="9" y="22" width="14" height="3" fill="#2dd4bf"/>',
        '<rect x="10" y="25" width="4" height="6" fill="#14b8a6"/>',
        '<rect x="18" y="26" width="4" height="3" fill="#fbbf24"/>',
        // Neck & Face
        '<rect x="13" y="20" width="6" height="2" fill="#e7b694"/>',
        '<rect x="10" y="11" width="12" height="10" fill="#fce0c8"/>',
        // Hair & Artist Beret
        '<rect x="9" y="10" width="2" height="9" fill="#31244d"/>',
        '<rect x="21" y="10" width="2" height="9" fill="#31244d"/>',
        '<rect x="8" y="6" width="15" height="5" fill="#7c3aed"/>',
        '<rect x="10" y="5" width="11" height="2" fill="#a855f7"/>',
        '<rect x="15" y="4" width="2" height="1" fill="#c084fc"/>',
        '<rect x="10" y="10" width="12" height="1" fill="#4c1d95"/>',
        // Gentle expressive eyes & smile
        '<rect x="12" y="14" width="2" height="2" fill="#1e1b4b"/>',
        '<rect x="18" y="14" width="2" height="2" fill="#1e1b4b"/>',
        '<rect x="12" y="14" width="1" height="1" fill="#e9d5ff"/>',
        '<rect x="18" y="14" width="1" height="1" fill="#e9d5ff"/>',
        '<rect x="11" y="16" width="1" height="1" fill="#f9a8d4"/>',
        '<rect x="20" y="16" width="1" height="1" fill="#f9a8d4"/>',
        '<rect x="14" y="18" width="4" height="1" fill="#b46353"/>',
      ].join(''),
    },

    sususu: {
      id: 'sususu',
      name: 'Sususu',
      role: '3Dデザイン',
      accent: '#38bdf8',
      bgTop: '#131d2c',
      bgBottom: '#0b0f18',
      pixels: [
        // Moonlight pixel dots
        '<rect x="4" y="5" width="2" height="2" fill="#94a3b8"/>',
        '<rect x="25" y="4" width="2" height="2" fill="#38bdf8"/>',
        // Dark Parka & Wolf Hood
        '<rect x="6" y="23" width="20" height="9" fill="#1f2937"/>',
        '<rect x="9" y="22" width="14" height="4" fill="#334155"/>',
        '<rect x="13" y="25" width="6" height="7" fill="#0f172a"/>',
        '<rect x="15" y="25" width="2" height="7" fill="#38bdf8"/>',
        // Wolf ears on hood
        '<rect x="8" y="4" width="3" height="4" fill="#475569"/>',
        '<rect x="9" y="5" width="1" height="2" fill="#cbd5e1"/>',
        '<rect x="21" y="4" width="3" height="4" fill="#475569"/>',
        '<rect x="22" y="5" width="1" height="2" fill="#cbd5e1"/>',
        // Hood surround
        '<rect x="8" y="7" width="16" height="15" fill="#475569"/>',
        '<rect x="9" y="8" width="14" height="13" fill="#64748b"/>',
        // Face inside hood
        '<rect x="10" y="11" width="12" height="10" fill="#f6ccb0"/>',
        '<rect x="10" y="10" width="12" height="2" fill="#1e293b"/>',
        '<rect x="12" y="11" width="2" height="2" fill="#1e293b"/>',
        '<rect x="18" y="11" width="2" height="2" fill="#1e293b"/>',
        // Keen amber wolf eyes
        '<rect x="12" y="14" width="2" height="2" fill="#f59e0b"/>',
        '<rect x="18" y="14" width="2" height="2" fill="#f59e0b"/>',
        '<rect x="13" y="14" width="1" height="1" fill="#fef3c7"/>',
        '<rect x="19" y="14" width="1" height="1" fill="#fef3c7"/>',
        // Cool smirk
        '<rect x="14" y="18" width="4" height="1" fill="#9a5b44"/>',
      ].join(''),
    },

    volcano: {
      id: 'volcano',
      name: 'Volcano Yamamoto',
      role: '仕様 / かたかた',
      accent: '#f97316',
      bgTop: '#261212',
      bgBottom: '#110b12',
      pixels: [
        // Magma embers
        '<rect x="4" y="6" width="2" height="2" fill="#f97316"/>',
        '<rect x="26" y="5" width="2" height="2" fill="#ef4444"/>',
        // Structured high-collar blazer (planner / spec)
        '<rect x="6" y="23" width="20" height="9" fill="#1e1b24"/>',
        '<rect x="9" y="22" width="14" height="4" fill="#2e2436"/>',
        '<rect x="13" y="23" width="6" height="9" fill="#0f0d14"/>',
        '<rect x="15" y="24" width="2" height="7" fill="#f97316"/>',
        '<rect x="15" y="24" width="2" height="2" fill="#fde047"/>',
        // Neck & Face
        '<rect x="13" y="20" width="6" height="3" fill="#e5b08a"/>',
        '<rect x="10" y="10" width="12" height="11" fill="#f7c8a4"/>',
        // Crisp dark hair with parted bangs
        '<rect x="9" y="6" width="14" height="5" fill="#18181b"/>',
        '<rect x="9" y="10" width="2" height="5" fill="#18181b"/>',
        '<rect x="21" y="10" width="2" height="5" fill="#18181b"/>',
        '<rect x="11" y="6" width="10" height="2" fill="#27272a"/>',
        '<rect x="14" y="10" width="2" height="2" fill="#18181b"/>',
        // Intellectual rectangular glasses with fiery glint
        '<rect x="10" y="13" width="5" height="3" fill="#09090b"/>',
        '<rect x="17" y="13" width="5" height="3" fill="#09090b"/>',
        '<rect x="15" y="14" width="2" height="1" fill="#f97316"/>',
        '<rect x="11" y="14" width="3" height="1" fill="#fef3c7"/>',
        '<rect x="18" y="14" width="3" height="1" fill="#fb923c"/>',
        // Composed mouth
        '<rect x="14" y="18" width="4" height="1" fill="#8c503e"/>',
      ].join(''),
    },

    'good-sun': {
      id: 'good-sun',
      name: 'Good Sun',
      role: '進行管理',
      accent: '#fbbf24',
      bgTop: '#291e0f',
      bgBottom: '#120e17',
      pixels: [
        // Sunburst pixels
        '<rect x="3" y="5" width="2" height="2" fill="#fde047"/>',
        '<rect x="26" y="4" width="2" height="2" fill="#fbbf24"/>',
        '<rect x="27" y="7" width="1" height="1" fill="#ffffff"/>',
        // Warm jacket + drumstick accent
        '<rect x="6" y="23" width="20" height="9" fill="#2c221a"/>',
        '<rect x="9" y="22" width="14" height="3" fill="#f59e0b"/>',
        '<rect x="12" y="25" width="8" height="7" fill="#17141f"/>',
        '<rect x="14" y="26" width="4" height="4" fill="#fbbf24"/>',
        '<rect x="15" y="27" width="2" height="2" fill="#fef3c7"/>',
        // Drumstick over shoulder
        '<rect x="23" y="19" width="2" height="6" fill="#fde68a"/>',
        '<rect x="24" y="18" width="2" height="2" fill="#ffffff"/>',
        // Neck & Face
        '<rect x="13" y="20" width="6" height="3" fill="#e3a97f"/>',
        '<rect x="10" y="10" width="12" height="11" fill="#f5c39b"/>',
        // Hair + Golden Sun Headband
        '<rect x="9" y="6" width="14" height="4" fill="#3b2618"/>',
        '<rect x="9" y="9" width="14" height="2" fill="#fbbf24"/>',
        '<rect x="14" y="9" width="4" height="2" fill="#fef08a"/>',
        '<rect x="9" y="11" width="1" height="4" fill="#3b2618"/>',
        '<rect x="22" y="11" width="1" height="4" fill="#3b2618"/>',
        // Stylish warm sunglasses
        '<rect x="10" y="13" width="5" height="3" fill="#18181b"/>',
        '<rect x="17" y="13" width="5" height="3" fill="#18181b"/>',
        '<rect x="15" y="14" width="2" height="1" fill="#fbbf24"/>',
        '<rect x="11" y="14" width="2" height="1" fill="#fbbf24"/>',
        '<rect x="18" y="14" width="2" height="1" fill="#fbbf24"/>',
        // Bright sunny smile
        '<rect x="13" y="18" width="6" height="1" fill="#9a4e36"/>',
        '<rect x="14" y="19" width="4" height="1" fill="#ffffff"/>',
      ].join(''),
    },
  };

  function getCrewAvatarSpec(memberId) {
    if (typeof memberId !== 'string') return null;
    return Object.prototype.hasOwnProperty.call(CREW_AVATARS, memberId) ? CREW_AVATARS[memberId] : null;
  }

  function renderCrewAvatarSvg(memberId, options) {
    const spec = getCrewAvatarSpec(memberId);
    if (!spec) return '';
    const size = options && Number.isFinite(options.size) ? options.size : 48;
    const label = `${spec.name} ピクセルアバター`;

    return [
      `<svg xmlns="${SVG_NS}" class="crew-avatar-svg" width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" role="img" aria-label="${label}">`,
      `<rect width="32" height="18" fill="${spec.bgTop}"/>`,
      `<rect y="18" width="32" height="14" fill="${spec.bgBottom}"/>`,
      `<rect x="0" y="30" width="32" height="2" fill="${spec.accent}" opacity="0.55"/>`,
      spec.pixels,
      '</svg>',
    ].join('');
  }

  function mountCrewAvatars(root) {
    if (typeof document === 'undefined') return 0;
    const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
    const targets = scope.querySelectorAll('[data-crew-avatar]');
    const parser = typeof DOMParser !== 'undefined' ? new DOMParser() : null;
    let mounted = 0;

    targets.forEach((host) => {
      const id = host.getAttribute('data-crew-avatar');
      const spec = getCrewAvatarSpec(id);
      if (!spec) return;
      const sizeAttr = Number(host.getAttribute('data-avatar-size')) || 52;
      const markup = renderCrewAvatarSvg(id, { size: sizeAttr });
      if (!markup || !parser) return;

      const parsed = parser.parseFromString(markup, 'image/svg+xml');
      const svgEl = parsed.documentElement;
      if (!svgEl || svgEl.tagName.toLowerCase() !== 'svg' || svgEl.namespaceURI !== SVG_NS) return;

      host.textContent = '';
      host.appendChild(document.importNode(svgEl, true));
      host.setAttribute('data-avatar-mounted', 'true');
      mounted += 1;
    });

    return mounted;
  }

  const api = {
    CREW_AVATARS,
    getCrewAvatarSpec,
    renderCrewAvatarSvg,
    mountCrewAvatars,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    globalScope.CornerNeighborCrewAvatars = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => mountCrewAvatars(document));
      } else {
        mountCrewAvatars(document);
      }
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
