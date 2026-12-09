(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.CornerNeighborCartridges = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (globalScope) {
  'use strict';

  const CARTRIDGE_SPECS = {
    'kanji-slicer': {
      id: 'kanji-slicer',
      code: 'CN-01',
      title: 'KANJI SLICER',
      edition: 'NEON',
      finish: 'gloss',
      glow: 'rgba(235, 24, 153, 0.52)',
      shell: {
        top: '#ff5cc2',
        topHi: '#ffb3e1',
        body: '#df168d',
        sideLight: '#f447ae',
        sideDark: '#9e0b62',
        rib: '#7d084d',
        ribHi: '#ff79cc',
        base: '#bf1077',
        baseDark: '#7a084c',
        recess: '#6b0742',
        labelBg: '#160b2b',
        labelBorder: '#431a6b',
        accentA: '#00f5ff',
        accentB: '#ff4db8',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#0d061f"/>
        <!-- Cyber Dojo Horizon & Neon Grid -->
        <rect x="30" y="35" width="160" height="22" fill="#140a2e"/>
        <rect x="30" y="73" width="160" height="11" fill="#1c0f3c"/>
        <rect x="30" y="73" width="160" height="1" fill="#5b21b6"/>
        <rect x="30" y="78" width="160" height="1" fill="#3b1578"/>
        <rect x="52" y="74" width="2" height="10" fill="#2e1065"/>
        <rect x="84" y="74" width="2" height="10" fill="#2e1065"/>
        <rect x="116" y="74" width="2" height="10" fill="#2e1065"/>
        <rect x="148" y="74" width="2" height="10" fill="#2e1065"/>
        <!-- Dojo Pillars & Shoji Neon Lanterns -->
        <rect x="35" y="36" width="9" height="37" fill="#201140"/>
        <rect x="43" y="36" width="1" height="37" fill="#4c1d95"/>
        <rect x="176" y="36" width="9" height="37" fill="#201140"/>
        <rect x="176" y="36" width="1" height="37" fill="#4c1d95"/>
        <rect x="48" y="38" width="5" height="7" fill="#ff2a9d" opacity="0.75"/>
        <rect x="49" y="39" width="3" height="5" fill="#fbcfe8"/>
        <rect x="167" y="38" width="5" height="7" fill="#00f5ff" opacity="0.75"/>
        <rect x="168" y="39" width="3" height="5" fill="#cffafe"/>
        <!-- Slicable Stone Kanji Block (Top-Left Split Half) -->
        <g class="cart-anim-split-top">
          <rect x="58" y="40" width="32" height="14" fill="#281654"/>
          <rect x="58" y="40" width="32" height="1" fill="#00f5ff"/>
          <rect x="58" y="40" width="1" height="14" fill="#00f5ff"/>
          <rect x="89" y="40" width="1" height="14" fill="#0891b2"/>
          <!-- Pixel Kanji Strokes (Top Half) -->
          <rect x="63" y="43" width="22" height="2" fill="#e0f2fe"/>
          <rect x="73" y="41" width="2" height="11" fill="#00f5ff"/>
          <rect x="64" y="47" width="7" height="2" fill="#67e8f9"/>
          <rect x="77" y="47" width="7" height="2" fill="#67e8f9"/>
          <rect x="67" y="50" width="4" height="2" fill="#22d3ee"/>
          <rect x="77" y="50" width="4" height="2" fill="#22d3ee"/>
        </g>
        <!-- Slicable Stone Kanji Block (Bottom-Right Split Half) -->
        <g class="cart-anim-split-bot">
          <rect x="63" y="57" width="32" height="14" fill="#2e154f"/>
          <rect x="63" y="70" width="32" height="1" fill="#ff4db8"/>
          <rect x="94" y="57" width="1" height="14" fill="#ff4db8"/>
          <rect x="63" y="57" width="1" height="14" fill="#be185d"/>
          <!-- Pixel Kanji Strokes (Bottom Half) -->
          <rect x="68" y="59" width="22" height="2" fill="#fbcfe8"/>
          <rect x="78" y="58" width="2" height="10" fill="#ff4db8"/>
          <rect x="69" y="63" width="6" height="3" fill="#f472b6"/>
          <rect x="82" y="63" width="6" height="3" fill="#f472b6"/>
          <rect x="72" y="67" width="14" height="2" fill="#f9a8d4"/>
        </g>
        <!-- Cyber Ninja in Dynamic Iaido Slash Pose -->
        <g class="cart-anim-float">
          <!-- Flowing Magenta Cyber Scarf -->
          <rect x="139" y="45" width="12" height="3" fill="#ff0099"/>
          <rect x="148" y="42" width="12" height="3" fill="#ff4db8"/>
          <rect x="157" y="39" width="8" height="2" fill="#f9a8d4"/>
          <!-- Head & Hood -->
          <rect x="125" y="41" width="13" height="11" fill="#090d18"/>
          <rect x="126" y="40" width="11" height="2" fill="#1e293b"/>
          <rect x="125" y="45" width="9" height="3" fill="#00f5ff"/>
          <rect x="126" y="45" width="3" height="2" fill="#ffffff"/>
          <!-- Armor Torso -->
          <polygon points="120,52 141,52 145,69 116,69" fill="#0f172a"/>
          <polygon points="124,54 137,54 140,67 121,67" fill="#1e3a5f"/>
          <rect x="128" y="54" width="5" height="12" fill="#00f5ff" opacity="0.45"/>
          <rect x="120" y="61" width="22" height="2" fill="#ff2a9d"/>
          <!-- Katana Hilt -->
          <rect x="111" y="53" width="8" height="3" fill="#facc15"/>
          <rect x="115" y="51" width="2" height="7" fill="#ffffff"/>
          <!-- Stance Legs -->
          <rect x="117" y="69" width="7" height="9" fill="#090d18"/>
          <rect x="136" y="69" width="7" height="9" fill="#090d18"/>
          <rect x="117" y="76" width="7" height="2" fill="#00f5ff"/>
          <rect x="136" y="76" width="7" height="2" fill="#ff2a9d"/>
        </g>
        <!-- Blinding Diagonal Katana Laser Slash & Sparks -->
        <g class="cart-anim-slash">
          <polygon points="46,66 154,37 157,42 49,71" fill="#00f5ff" opacity="0.42"/>
          <polygon points="48,65 152,38 154,40 50,67" fill="#ffffff"/>
          <rect x="57" y="55" width="3" height="3" fill="#ff0099"/>
          <rect x="86" y="51" width="4" height="4" fill="#ffffff"/>
          <rect x="97" y="45" width="3" height="3" fill="#00f5ff"/>
          <rect x="104" y="56" width="2" height="2" fill="#ff4db8"/>
          <rect x="70" y="45" width="2" height="2" fill="#fef08a"/>
        </g>
      `,
    },

    'lumen-mirror': {
      id: 'lumen-mirror',
      code: 'CN-02',
      title: 'LUMEN MIRROR',
      edition: 'CLEAR',
      finish: 'translucent',
      glow: 'rgba(0, 245, 255, 0.5)',
      shell: {
        top: '#5eead4',
        topHi: '#cffafe',
        body: '#0ea5c6',
        sideLight: '#38bdf8',
        sideDark: '#0369a1',
        rib: '#075985',
        ribHi: '#7dd3fc',
        base: '#0284c7',
        baseDark: '#0c4a6e',
        recess: '#082f49',
        pcbBg: '#0b2538',
        pcbTrace: '#38bdf8',
        pcbChip: '#0f172a',
        labelBg: '#09182c',
        labelBorder: '#1d4ed8',
        accentA: '#00f5ff',
        accentB: '#f472b6',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#061121"/>
        <!-- Optical Chamber Architectural Grid -->
        <rect x="30" y="47" width="160" height="1" fill="#0f2947"/>
        <rect x="30" y="60" width="160" height="1" fill="#0f2947"/>
        <rect x="30" y="73" width="160" height="1" fill="#0f2947"/>
        <rect x="54" y="35" width="1" height="49" fill="#0f2947"/>
        <rect x="84" y="35" width="1" height="49" fill="#0f2947"/>
        <rect x="114" y="35" width="1" height="49" fill="#0f2947"/>
        <rect x="144" y="35" width="1" height="49" fill="#0f2947"/>
        <!-- Chamber Stone Obstacles -->
        <rect x="88" y="55" width="22" height="20" fill="#132a47"/>
        <rect x="88" y="55" width="22" height="2" fill="#295285"/>
        <rect x="92" y="59" width="14" height="12" fill="#0c1d33"/>
        <rect x="97" y="63" width="4" height="4" fill="#1e3a5f"/>
        <!-- Laser Emitter Turret (Bottom-Left) -->
        <rect x="34" y="60" width="14" height="14" fill="#334155"/>
        <rect x="36" y="62" width="10" height="10" fill="#1e293b"/>
        <rect x="38" y="64" width="5" height="6" fill="#0f172a"/>
        <rect x="46" y="64" width="5" height="6" fill="#00f5ff"/>
        <rect x="48" y="65" width="3" height="4" fill="#ffffff"/>
        <!-- Multi-Bounce Optical Laser Beam -->
        <g class="cart-anim-pulse">
          <rect x="51" y="64" width="26" height="6" fill="#00f5ff" opacity="0.32"/>
          <rect x="71" y="43" width="6" height="27" fill="#00f5ff" opacity="0.32"/>
          <rect x="71" y="41" width="56" height="6" fill="#00f5ff" opacity="0.32"/>
          <polygon points="124,42 155,58 152,63 121,47" fill="#00f5ff" opacity="0.32"/>
          <!-- Crisp Laser Core -->
          <rect x="51" y="66" width="24" height="2" fill="#ffffff"/>
          <rect x="73" y="44" width="2" height="24" fill="#ffffff"/>
          <rect x="73" y="43" width="53" height="2" fill="#ffffff"/>
          <polygon points="124,43 154,59 153,61 123,45" fill="#ffffff"/>
          <!-- Prismatic Split Secondary Ray -->
          <polygon points="154,60 176,48 177,50 155,62" fill="#ff4db8" opacity="0.7"/>
          <polygon points="154,60 176,72 175,74 153,62" fill="#38bdf8" opacity="0.7"/>
        </g>
        <!-- Mirror 1 (Bottom-Left /) -->
        <polygon points="67,72 79,60 82,63 70,75" fill="#e2e8f0"/>
        <polygon points="69,71 78,62 80,64 71,73" fill="#67e8f9"/>
        <!-- Mirror 2 (Top-Left /) -->
        <polygon points="67,49 79,37 82,40 70,52" fill="#e2e8f0"/>
        <polygon points="69,48 78,39 80,41 71,50" fill="#67e8f9"/>
        <!-- Mirror 3 (Top-Right \) -->
        <polygon points="118,37 130,49 127,52 115,40" fill="#e2e8f0"/>
        <polygon points="119,39 128,48 126,50 117,41" fill="#67e8f9"/>
        <!-- Faceted Target Lumen Crystal Prism -->
        <g class="cart-anim-spark">
          <polygon points="154,46 167,60 154,74 141,60" fill="#ff4db8" opacity="0.34"/>
          <polygon points="154,49 164,60 154,71 144,60" fill="#00f5ff"/>
          <polygon points="154,49 154,71 144,60" fill="#67e8f9"/>
          <polygon points="154,53 160,60 154,67 148,60" fill="#ffffff"/>
          <rect x="153" y="42" width="2" height="3" fill="#ffffff"/>
          <rect x="169" y="59" width="3" height="2" fill="#67e8f9"/>
          <rect x="153" y="75" width="2" height="3" fill="#ff4db8"/>
          <rect x="137" y="59" width="3" height="2" fill="#ffffff"/>
        </g>
      `,
    },

    'mikiri-issen': {
      id: 'mikiri-issen',
      code: 'CN-03',
      title: 'MIKIRI ISSEN',
      edition: 'GOLD',
      finish: 'gold',
      glow: 'rgba(245, 158, 11, 0.55)',
      shell: {
        top: '#fde68a',
        topHi: '#fffbeb',
        body: '#d99b16',
        sideLight: '#f5be36',
        sideDark: '#925d08',
        rib: '#784605',
        ribHi: '#fef08a',
        base: '#b87d0b',
        baseDark: '#6b3e04',
        recess: '#5c3303',
        labelBg: '#22130c',
        labelBorder: '#6b4214',
        accentA: '#fde047',
        accentB: '#ef4444',
        titleColor: '#fef9c3',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#180814"/>
        <!-- Crimson-to-Amber Twilight Sky Bands -->
        <rect x="30" y="45" width="160" height="10" fill="#3b1024"/>
        <rect x="30" y="55" width="160" height="12" fill="#701a2f"/>
        <rect x="30" y="65" width="160" height="8" fill="#a83815"/>
        <rect x="30" y="70" width="160" height="4" fill="#d97706"/>
        <!-- Luminous Full Moon -->
        <circle cx="110" cy="56" r="18" fill="#fde68a" opacity="0.28"/>
        <circle cx="110" cy="56" r="14" fill="#fef3c7"/>
        <circle cx="106" cy="53" r="3" fill="#fde68a" opacity="0.55"/>
        <!-- Distant Mountain Ridge -->
        <polygon points="30,74 58,61 86,74" fill="#1e0a16"/>
        <polygon points="134,74 166,59 190,74" fill="#1e0a16"/>
        <!-- Alert [!] Signal Box -->
        <g class="cart-anim-alert">
          <rect x="103" y="37" width="14" height="12" fill="#dc2626"/>
          <rect x="103" y="37" width="14" height="1" fill="#fef08a"/>
          <rect x="103" y="48" width="14" height="1" fill="#fef08a"/>
          <rect x="103" y="37" width="1" height="12" fill="#fef08a"/>
          <rect x="116" y="37" width="1" height="12" fill="#fef08a"/>
          <rect x="109" y="39" width="2" height="5" fill="#ffffff"/>
          <rect x="109" y="45" width="2" height="2" fill="#ffffff"/>
        </g>
        <!-- Left Ronin Samurai Silhouette (Kasa Hat + Low Iai Stance) -->
        <polygon points="48,54 74,49 69,55 51,57" fill="#090408"/>
        <rect x="57" y="55" width="8" height="6" fill="#090408"/>
        <rect x="61" y="56" width="4" height="2" fill="#38bdf8"/>
        <polygon points="52,61 69,61 73,74 47,74" fill="#090408"/>
        <rect x="67" y="65" width="14" height="2" fill="#fef3c7"/>
        <!-- Right Rival Samurai Silhouette -->
        <rect x="150" y="49" width="5" height="4" fill="#090408"/>
        <rect x="146" y="53" width="9" height="6" fill="#090408"/>
        <rect x="147" y="55" width="4" height="2" fill="#ef4444"/>
        <polygon points="142,59 158,59 162,74 139,74" fill="#090408"/>
        <polygon points="144,61 130,52 132,50 146,59" fill="#090408"/>
        <!-- Blinding Horizontal-Diagonal Iai Lightning Slash -->
        <g class="cart-anim-slash">
          <polygon points="34,69 185,46 186,51 35,73" fill="#fbbf24" opacity="0.65"/>
          <polygon points="36,69 183,47 184,49 37,71" fill="#ffffff"/>
          <rect x="109" y="57" width="4" height="4" fill="#ffffff"/>
        </g>
        <!-- Pitch-Black Ground & Pampas Grass -->
        <rect x="30" y="74" width="160" height="10" fill="#080408"/>
        <rect x="36" y="69" width="2" height="5" fill="#080408"/>
        <rect x="41" y="70" width="2" height="4" fill="#080408"/>
        <rect x="174" y="68" width="2" height="6" fill="#080408"/>
        <rect x="180" y="70" width="2" height="4" fill="#080408"/>
        <rect x="184" y="69" width="2" height="5" fill="#080408"/>
      `,
    },

    'girigiri-brake': {
      id: 'girigiri-brake',
      code: 'CN-04',
      title: 'GIRIGIRI BRAKE',
      edition: 'TURBO',
      finish: 'gloss',
      glow: 'rgba(239, 68, 68, 0.52)',
      shell: {
        top: '#f87171',
        topHi: '#fecaca',
        body: '#dc2626',
        sideLight: '#ef4444',
        sideDark: '#991b1b',
        rib: '#7f1d1d',
        ribHi: '#fca5a5',
        base: '#b91c1c',
        baseDark: '#691212',
        recess: '#5c0e0e',
        labelBg: '#160910',
        labelBorder: '#571222',
        accentA: '#00f5ff',
        accentB: '#facc15',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#080c18"/>
        <!-- Night Highway Skyline -->
        <rect x="34" y="40" width="10" height="18" fill="#172338"/>
        <rect x="47" y="43" width="12" height="15" fill="#111b2d"/>
        <rect x="63" y="38" width="11" height="20" fill="#1b2a44"/>
        <rect x="78" y="42" width="14" height="16" fill="#132036"/>
        <rect x="97" y="39" width="10" height="19" fill="#192740"/>
        <rect x="37" y="43" width="2" height="2" fill="#00f5ff"/>
        <rect x="51" y="46" width="2" height="2" fill="#ff2a9d"/>
        <rect x="67" y="41" width="2" height="2" fill="#fef08a"/>
        <rect x="83" y="45" width="2" height="2" fill="#38bdf8"/>
        <rect x="100" y="43" width="2" height="2" fill="#f472b6"/>
        <!-- Crescent Moon -->
        <rect x="132" y="38" width="5" height="6" fill="#fef08a"/>
        <rect x="134" y="38" width="4" height="4" fill="#080c18"/>
        <!-- Highway Roadway & Abyss Cliff -->
        <rect x="30" y="57" width="131" height="27" fill="#1e2436"/>
        <rect x="30" y="57" width="131" height="2" fill="#334155"/>
        <rect x="34" y="69" width="16" height="2" fill="#e2e8f0" opacity="0.65"/>
        <rect x="60" y="69" width="16" height="2" fill="#e2e8f0" opacity="0.65"/>
        <!-- Cliff Drop-Off Abyss -->
        <rect x="161" y="57" width="29" height="27" fill="#05070d"/>
        <rect x="157" y="57" width="4" height="27" fill="#eab308"/>
        <rect x="157" y="60" width="4" height="4" fill="#09090b"/>
        <rect x="157" y="68" width="4" height="4" fill="#09090b"/>
        <rect x="157" y="76" width="4" height="4" fill="#09090b"/>
        <!-- Warning Signpost at Edge -->
        <rect x="163" y="47" width="5" height="12" fill="#ef4444"/>
        <rect x="163" y="50" width="5" height="3" fill="#ffffff"/>
        <rect x="164" y="44" width="3" height="3" fill="#facc15" class="cart-anim-blink"/>
        <!-- Headlight Beam Shining Over the Cliff! -->
        <polygon points="150,62 188,57 188,74 150,67" fill="#fef08a" opacity="0.22" class="cart-anim-pulse"/>
        <!-- Detailed Red Turbo Sports Car Braking Hard -->
        <rect x="106" y="61" width="44" height="11" fill="#dc2626"/>
        <rect x="108" y="61" width="40" height="2" fill="#f87171"/>
        <rect x="115" y="55" width="22" height="7" fill="#1e293b"/>
        <rect x="118" y="56" width="16" height="4" fill="#67e8f9"/>
        <rect x="104" y="57" width="6" height="4" fill="#991b1b"/>
        <!-- Brake Light Glow & Headlight -->
        <rect x="105" y="63" width="3" height="4" fill="#ff0055" class="cart-anim-blink"/>
        <rect x="148" y="63" width="3" height="3" fill="#fef08a"/>
        <!-- Wheels -->
        <rect x="112" y="69" width="8" height="7" fill="#090d16"/>
        <rect x="114" y="71" width="4" height="3" fill="#94a3b8"/>
        <rect x="137" y="69" width="8" height="7" fill="#090d16"/>
        <rect x="139" y="71" width="4" height="3" fill="#94a3b8"/>
        <!-- Skid Marks & Animated Tire Smoke -->
        <rect x="74" y="74" width="38" height="2" fill="#090d16"/>
        <g class="cart-anim-smoke">
          <rect x="92" y="64" width="10" height="8" fill="#f8fafc" opacity="0.82"/>
          <rect x="82" y="66" width="9" height="6" fill="#cbd5e1" opacity="0.65"/>
          <rect x="72" y="68" width="8" height="5" fill="#94a3b8" opacity="0.45"/>
          <rect x="101" y="72" width="3" height="2" fill="#facc15"/>
        </g>
      `,
    },

    'blackhole-sweeper': {
      id: 'blackhole-sweeper',
      code: 'CN-05',
      title: 'BLACKHOLE SWEEPER',
      edition: 'CLEAR',
      finish: 'translucent',
      glow: 'rgba(168, 85, 247, 0.55)',
      shell: {
        top: '#d8b4fe',
        topHi: '#f3e8ff',
        body: '#9333ea',
        sideLight: '#a855f7',
        sideDark: '#581c87',
        rib: '#4c1d95',
        ribHi: '#e9d5ff',
        base: '#7e22ce',
        baseDark: '#3b0764',
        recess: '#2e1065',
        pcbBg: '#1c0d36',
        pcbTrace: '#c084fc',
        pcbChip: '#0f172a',
        labelBg: '#110622',
        labelBorder: '#4c1d95',
        accentA: '#c084fc',
        accentB: '#00f5ff',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#070212"/>
        <!-- Deep Space Starfield -->
        <rect x="36" y="39" width="2" height="2" fill="#ffffff"/>
        <rect x="58" y="42" width="2" height="2" fill="#c084fc"/>
        <rect x="168" y="40" width="2" height="2" fill="#ffffff"/>
        <rect x="44" y="74" width="2" height="2" fill="#38bdf8"/>
        <rect x="158" y="76" width="2" height="2" fill="#f472b6"/>
        <rect x="180" y="62" width="1" height="1" fill="#ffffff"/>
        <rect x="38" y="57" width="1" height="1" fill="#a855f7"/>
        <!-- Cyan Sweeper Lasso Loop -->
        <g class="cart-anim-pulse">
          <polygon points="56,50 108,38 158,48 164,68 112,79 62,72" fill="none" stroke="#00f5ff" stroke-width="2.5" opacity="0.58"/>
          <polygon points="59,51 108,40 155,49 161,67 112,77 64,71" fill="none" stroke="#ffffff" stroke-width="1"/>
        </g>
        <!-- Swirling Blackhole Accretion Vortex -->
        <g class="cart-anim-spark">
          <ellipse cx="110" cy="59" rx="22" ry="15" fill="#9333ea" opacity="0.35"/>
          <ellipse cx="110" cy="59" rx="16" ry="11" fill="#a855f7" opacity="0.65"/>
          <ellipse cx="110" cy="59" rx="11" ry="8" fill="#4c1d95"/>
          <ellipse cx="110" cy="59" rx="7" ry="5" fill="#000000"/>
          <rect x="109" y="58" width="2" height="2" fill="#ffffff"/>
          <rect x="92" y="54" width="4" height="2" fill="#00f5ff"/>
          <rect x="125" y="63" width="4" height="2" fill="#ff4db8"/>
        </g>
        <!-- Pixel Bug Creatures Getting Pulled In -->
        <g class="cart-anim-float">
          <rect x="74" y="52" width="7" height="7" fill="#22c55e"/>
          <rect x="76" y="54" width="2" height="2" fill="#ffffff"/>
          <rect x="79" y="54" width="2" height="2" fill="#052e16"/>
          <rect x="139" y="60" width="8" height="7" fill="#ec4899"/>
          <rect x="141" y="62" width="2" height="2" fill="#ffffff"/>
          <rect x="144" y="62" width="2" height="2" fill="#500724"/>
          <rect x="92" y="70" width="6" height="6" fill="#eab308"/>
          <rect x="94" y="71" width="2" height="2" fill="#ffffff"/>
        </g>
      `,
    },

    'sorting-factory': {
      id: 'sorting-factory',
      code: 'CN-06',
      title: 'SORTING FACTORY',
      edition: 'IND.',
      finish: 'industrial',
      glow: 'rgba(234, 179, 8, 0.5)',
      shell: {
        top: '#fef08a',
        topHi: '#fefce8',
        body: '#eab308',
        sideLight: '#facc15',
        sideDark: '#a16207',
        rib: '#713f12',
        ribHi: '#fef9c3',
        base: '#ca8a04',
        baseDark: '#713f12',
        recess: '#422006',
        labelBg: '#181509',
        labelBorder: '#57460c',
        accentA: '#fde047',
        accentB: '#38bdf8',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#0f1219"/>
        <!-- Factory Girders & Pipes -->
        <rect x="30" y="38" width="160" height="4" fill="#334155"/>
        <rect x="52" y="35" width="5" height="16" fill="#475569"/>
        <rect x="163" y="35" width="5" height="16" fill="#475569"/>
        <!-- Conveyor Belt Deck -->
        <rect x="38" y="62" width="144" height="7" fill="#1e293b"/>
        <rect x="38" y="62" width="144" height="1" fill="#475569"/>
        <g class="cart-anim-belt">
          <rect x="42" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="58" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="74" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="90" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="106" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="122" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="138" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="154" y="64" width="6" height="3" fill="#e2e8f0"/>
          <rect x="170" y="64" width="6" height="3" fill="#e2e8f0"/>
        </g>
        <!-- Left Blue Bin [OK] & Right Red Bin [NG] -->
        <rect x="38" y="70" width="26" height="12" fill="#1d4ed8"/>
        <rect x="41" y="73" width="20" height="3" fill="#60a5fa"/>
        <rect x="156" y="70" width="26" height="12" fill="#b91c1c"/>
        <rect x="159" y="73" width="20" height="3" fill="#f87171"/>
        <!-- Central Hydraulic Sorting Claw -->
        <g class="cart-anim-float">
          <rect x="106" y="39" width="8" height="11" fill="#eab308"/>
          <rect x="101" y="49" width="18" height="4" fill="#fde047"/>
          <rect x="98" y="52" width="4" height="6" fill="#ca8a04"/>
          <rect x="118" y="52" width="4" height="6" fill="#ca8a04"/>
        </g>
        <!-- Blue Tech Gear (Left) -->
        <rect x="72" y="52" width="10" height="10" fill="#38bdf8"/>
        <rect x="75" y="55" width="4" height="4" fill="#ffffff"/>
        <!-- Red Bomb with Blinking Fuse Spark (Right) -->
        <circle cx="138" cy="57" r="5" fill="#ef4444"/>
        <rect x="136" y="54" width="2" height="2" fill="#fca5a5"/>
        <rect x="140" y="49" width="2" height="4" fill="#ca8a04"/>
        <rect x="141" y="47" width="3" height="3" fill="#fef08a" class="cart-anim-blink"/>
      `,
    },

    'stealth-slacker': {
      id: 'stealth-slacker',
      code: 'CN-07',
      title: 'STEALTH SLACKER',
      edition: 'MATTE',
      finish: 'matte',
      glow: 'rgba(244, 63, 94, 0.52)',
      shell: {
        top: '#475569',
        topHi: '#94a3b8',
        body: '#1e2433',
        sideLight: '#334155',
        sideDark: '#0f1420',
        rib: '#0a0d16',
        ribHi: '#fb7185',
        base: '#151926',
        baseDark: '#090b12',
        recess: '#090b12',
        labelBg: '#190a12',
        labelBorder: '#be123c',
        accentA: '#fb7185',
        accentB: '#00f5ff',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#0d101b"/>
        <!-- Office Partition & Night Window -->
        <rect x="30" y="45" width="58" height="39" fill="#1b2235"/>
        <rect x="35" y="59" width="52" height="25" fill="#334155"/>
        <rect x="39" y="50" width="15" height="9" fill="#0f172a"/>
        <rect x="41" y="52" width="11" height="5" fill="#38bdf8"/>
        <!-- Slacking Employee Playing Hidden Phone -->
        <rect x="63" y="48" width="10" height="10" fill="#fca5a5"/>
        <rect x="62" y="47" width="12" height="3" fill="#0f172a"/>
        <rect x="61" y="58" width="14" height="14" fill="#38bdf8"/>
        <rect x="55" y="61" width="6" height="8" fill="#00f5ff" class="cart-anim-pulse"/>
        <rect x="57" y="63" width="2" height="4" fill="#ffffff"/>
        <!-- Animated Cold Sweat Drops -->
        <g class="cart-anim-float">
          <rect x="76" y="46" width="2" height="4" fill="#38bdf8"/>
          <rect x="80" y="50" width="2" height="3" fill="#7dd3fc"/>
        </g>
        <!-- Boss Vision Cone -->
        <polygon points="129,54 84,45 84,68" fill="#ef4444" opacity="0.2" class="cart-anim-pulse"/>
        <!-- Stern Boss Turning Around -->
        <rect x="128" y="46" width="15" height="12" fill="#fcd34d"/>
        <rect x="127" y="44" width="17" height="4" fill="#0f172a"/>
        <rect x="129" y="50" width="5" height="3" fill="#ffffff"/>
        <rect x="136" y="50" width="5" height="3" fill="#ffffff"/>
        <rect x="130" y="50" width="3" height="3" fill="#ef4444"/>
        <rect x="137" y="50" width="3" height="3" fill="#ef4444"/>
        <rect x="124" y="58" width="23" height="26" fill="#1e293b"/>
        <rect x="133" y="58" width="5" height="13" fill="#ef4444"/>
        <!-- Flashing Red Warning [!] -->
        <g class="cart-anim-alert">
          <rect x="155" y="38" width="6" height="14" fill="#ef4444"/>
          <rect x="155" y="55" width="6" height="4" fill="#ef4444"/>
          <rect x="157" y="40" width="2" height="10" fill="#fef08a"/>
        </g>
      `,
    },

    'wall-jumper': {
      id: 'wall-jumper',
      code: 'CN-08',
      title: 'WALL JUMPER',
      edition: 'CLEAR',
      finish: 'translucent',
      glow: 'rgba(220, 38, 38, 0.52)',
      shell: {
        top: '#fca5a5',
        topHi: '#fee2e2',
        body: '#dc2626',
        sideLight: '#ef4444',
        sideDark: '#991b1b',
        rib: '#7f1d1d',
        ribHi: '#fecaca',
        base: '#b91c1c',
        baseDark: '#691212',
        recess: '#450a0a',
        pcbBg: '#2b090e',
        pcbTrace: '#f87171',
        pcbChip: '#0f172a',
        labelBg: '#18090c',
        labelBorder: '#7f1d1d',
        accentA: '#fca5a5',
        accentB: '#facc15',
        titleColor: '#ffffff',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#0b0d16"/>
        <!-- Left & Right Shaft Walls -->
        <rect x="30" y="35" width="24" height="49" fill="#1e293b"/>
        <rect x="52" y="35" width="2" height="49" fill="#475569"/>
        <rect x="30" y="47" width="24" height="1" fill="#334155"/>
        <rect x="30" y="61" width="24" height="1" fill="#334155"/>
        <rect x="30" y="74" width="24" height="1" fill="#334155"/>
        <rect x="166" y="35" width="24" height="49" fill="#1e293b"/>
        <rect x="166" y="35" width="2" height="49" fill="#475569"/>
        <rect x="166" y="44" width="24" height="1" fill="#334155"/>
        <rect x="166" y="58" width="24" height="1" fill="#334155"/>
        <rect x="166" y="72" width="24" height="1" fill="#334155"/>
        <!-- Bottom Hazard Spikes -->
        <polygon points="54,84 59,75 64,84" fill="#ef4444"/>
        <polygon points="64,84 69,75 74,84" fill="#ef4444"/>
        <polygon points="74,84 79,75 84,84" fill="#ef4444"/>
        <polygon points="84,84 89,75 94,84" fill="#ef4444"/>
        <polygon points="94,84 99,75 104,84" fill="#ef4444"/>
        <polygon points="104,84 109,75 114,84" fill="#ef4444"/>
        <polygon points="114,84 119,75 124,84" fill="#ef4444"/>
        <polygon points="124,84 129,75 134,84" fill="#ef4444"/>
        <polygon points="134,84 139,75 144,84" fill="#ef4444"/>
        <polygon points="144,84 149,75 154,84" fill="#ef4444"/>
        <polygon points="154,84 159,75 164,84" fill="#ef4444"/>
        <!-- Wall-Kick Dust Burst -->
        <g class="cart-anim-spark">
          <polygon points="54,65 68,58 64,63" fill="#ffffff" opacity="0.85"/>
          <polygon points="54,68 74,64 68,68" fill="#fca5a5" opacity="0.65"/>
        </g>
        <!-- Mid-Air Triangle-Jump Red Acrobat -->
        <g class="cart-anim-float">
          <rect x="96" y="48" width="13" height="15" fill="#ef4444"/>
          <rect x="99" y="43" width="8" height="6" fill="#f8fafc"/>
          <rect x="100" y="45" width="6" height="2" fill="#090d16"/>
          <rect x="89" y="57" width="8" height="4" fill="#dc2626"/>
          <rect x="108" y="46" width="8" height="4" fill="#ef4444"/>
          <rect x="98" y="51" width="9" height="2" fill="#fef08a"/>
        </g>
        <!-- Floating Golden Coin Target -->
        <g class="cart-anim-pulse">
          <circle cx="144" cy="43" r="5" fill="#eab308"/>
          <circle cx="144" cy="43" r="3" fill="#fef08a"/>
        </g>
      `,
    },

    'kage-mane-dojo': {
      id: 'kage-mane-dojo',
      code: 'CN-09',
      title: 'KAGE MANE DOJO',
      edition: 'GOLD',
      finish: 'gold',
      glow: 'rgba(202, 138, 4, 0.5)',
      shell: {
        top: '#fef08a',
        topHi: '#fefce8',
        body: '#c08408',
        sideLight: '#eab308',
        sideDark: '#784705',
        rib: '#633804',
        ribHi: '#fde047',
        base: '#9a6506',
        baseDark: '#573103',
        recess: '#422006',
        labelBg: '#161108',
        labelBorder: '#5c420e',
        accentA: '#fef08a',
        accentB: '#00f5ff',
        titleColor: '#fef9c3',
      },
      art: () => `
        <rect x="30" y="35" width="160" height="49" fill="#0c101b"/>
        <!-- Full Moon Behind Shoji Window -->
        <circle cx="110" cy="49" r="17" fill="#fef08a" opacity="0.28"/>
        <circle cx="110" cy="49" r="11" fill="#fef08a" opacity="0.85"/>
        <!-- Shoji Lattice Frames -->
        <rect x="40" y="38" width="140" height="2" fill="#334155"/>
        <rect x="74" y="38" width="2" height="26" fill="#334155"/>
        <rect x="144" y="38" width="2" height="26" fill="#334155"/>
        <!-- Wooden Dojo Tatami Floor -->
        <rect x="30" y="65" width="160" height="19" fill="#1f2937"/>
        <rect x="30" y="65" width="160" height="2" fill="#475569"/>
        <rect x="30" y="74" width="160" height="1" fill="#374151"/>
        <!-- Sensei Silhouette (Left) -->
        <rect x="64" y="51" width="10" height="16" fill="#0f172a"/>
        <rect x="66" y="44" width="7" height="7" fill="#f8fafc"/>
        <rect x="65" y="46" width="9" height="2" fill="#ef4444"/>
        <polygon points="75,47 92,39 94,42 77,50" fill="#ca8a04"/>
        <!-- Disciple Mirror Silhouette (Right) -->
        <rect x="146" y="52" width="10" height="15" fill="#1e293b"/>
        <rect x="147" y="45" width="7" height="7" fill="#f8fafc"/>
        <rect x="146" y="47" width="9" height="2" fill="#38bdf8"/>
        <polygon points="145,55 127,49 128,46 146,52" fill="#eab308"/>
        <!-- Flowing Ki Resonance Energy -->
        <g class="cart-anim-pulse">
          <rect x="97" y="45" width="24" height="3" fill="#00f5ff" opacity="0.72"/>
          <rect x="103" y="49" width="14" height="2" fill="#ffffff"/>
          <rect x="108" y="42" width="4" height="2" fill="#fef08a"/>
        </g>
      `,
    },
  };

  function getCartridgeSpec(gameId) {
    return CARTRIDGE_SPECS[gameId] || null;
  }

  function renderPcbInternals(s) {
    return `
      <!-- Translucent Skeleton Shell Internal PCB Board & Traces -->
      <g data-layer="pcb-internals" opacity="0.58">
        <!-- Internal Green/Tinted PCB Board -->
        <rect x="24" y="24" width="172" height="84" fill="${s.pcbBg || '#0b2538'}"/>
        <!-- Upper Mounting Posts -->
        <rect x="18" y="13" width="6" height="6" fill="${s.sideDark}"/>
        <rect x="20" y="15" width="2" height="2" fill="${s.topHi}"/>
        <rect x="196" y="13" width="6" height="6" fill="${s.sideDark}"/>
        <rect x="198" y="15" width="2" height="2" fill="${s.topHi}"/>
        <!-- Lower PCB Circuit Traces Leading to Gold Pins -->
        <rect x="38" y="92" width="2" height="22" fill="${s.pcbTrace || '#38bdf8'}"/>
        <rect x="52" y="90" width="2" height="24" fill="${s.pcbTrace || '#38bdf8'}"/>
        <rect x="66" y="93" width="2" height="21" fill="${s.pcbTrace || '#38bdf8'}"/>
        <rect x="152" y="93" width="2" height="21" fill="${s.pcbTrace || '#38bdf8'}"/>
        <rect x="166" y="90" width="2" height="24" fill="${s.pcbTrace || '#38bdf8'}"/>
        <rect x="180" y="92" width="2" height="22" fill="${s.pcbTrace || '#38bdf8'}"/>
        <!-- Internal ROM IC Chips visible on sides -->
        <rect x="15" y="48" width="8" height="22" fill="${s.pcbChip || '#0f172a'}"/>
        <rect x="16" y="51" width="2" height="2" fill="#fbbf24"/>
        <rect x="16" y="57" width="2" height="2" fill="#fbbf24"/>
        <rect x="16" y="63" width="2" height="2" fill="#fbbf24"/>
        <rect x="197" y="48" width="8" height="22" fill="${s.pcbChip || '#0f172a'}"/>
        <rect x="202" y="51" width="2" height="2" fill="#fbbf24"/>
        <rect x="202" y="57" width="2" height="2" fill="#fbbf24"/>
        <rect x="202" y="63" width="2" height="2" fill="#fbbf24"/>
        <!-- Diagonal Clear Plastic Glint -->
        <polygon points="16,12 36,12 22,42 16,42" fill="#ffffff" opacity="0.22"/>
        <polygon points="184,12 202,12 194,32 178,32" fill="#ffffff" opacity="0.16"/>
      </g>
    `;
  }

  function renderFinishOverlay(spec) {
    const s = spec.shell;
    if (spec.finish === 'gold') {
      return `
        <!-- Collector Metallic Gold Diagonal Luster Bands -->
        <g data-layer="metallic-luster" opacity="0.32">
          <polygon points="24,10 52,10 26,96 16,96" fill="#fffbeb"/>
          <polygon points="154,10 176,10 150,96 132,96" fill="#fffbeb"/>
          <polygon points="180,10 190,10 164,96 156,96" fill="#fef08a"/>
        </g>
      `;
    }
    if (spec.finish === 'industrial') {
      return `
        <!-- Industrial Caution Hazard Stripes on Lower Grip -->
        <g data-layer="industrial-stripes">
          <rect x="34" y="96" width="24" height="6" fill="#18181b"/>
          <rect x="36" y="96" width="4" height="6" fill="#facc15"/>
          <rect x="44" y="96" width="4" height="6" fill="#facc15"/>
          <rect x="52" y="96" width="4" height="6" fill="#facc15"/>
          <rect x="162" y="96" width="24" height="6" fill="#18181b"/>
          <rect x="164" y="96" width="4" height="6" fill="#facc15"/>
          <rect x="172" y="96" width="4" height="6" fill="#facc15"/>
          <rect x="180" y="96" width="4" height="6" fill="#facc15"/>
        </g>
      `;
    }
    if (spec.finish === 'matte') {
      return `
        <!-- Stealth Tactical Crimson Accent Strips -->
        <g data-layer="matte-accents">
          <rect x="14" y="14" width="3" height="72" fill="#f43f5e" opacity="0.8"/>
          <rect x="203" y="14" width="3" height="72" fill="#f43f5e" opacity="0.8"/>
          <rect x="34" y="97" width="22" height="3" fill="#f43f5e"/>
          <rect x="164" y="97" width="22" height="3" fill="#00f5ff"/>
        </g>
      `;
    }
    return `
      <!-- Glossy Molded Plastic Specular Edge -->
      <g data-layer="gloss-specular" opacity="0.24">
        <rect x="18" y="12" width="184" height="3" fill="#ffffff"/>
        <rect x="16" y="14" width="3" height="70" fill="${s.sideLight}"/>
      </g>
    `;
  }

  function buildCartridgeSvgMarkup(gameId, options) {
    const spec = getCartridgeSpec(gameId);
    if (!spec) return '';
    const s = spec.shell;
    const uid = `${spec.id}-${options && options.suffix ? options.suffix : 'main'}`;
    const shellOpacity = spec.finish === 'translucent' ? '0.78' : '1';
    const baseOpacity = spec.finish === 'translucent' ? '0.82' : '1';

    // Gold PCB connector pins (14 distinct crisp contact pins at bottom edge)
    const pcbPins = [];
    for (let i = 0; i < 14; i++) {
      const px = 40 + i * 10;
      pcbPins.push(`<rect x="${px}" y="114" width="6" height="8" fill="#d97706"/>`);
      pcbPins.push(`<rect x="${px}" y="114" width="6" height="2" fill="#fde047"/>`);
      pcbPins.push(`<rect x="${px + 1}" y="116" width="2" height="5" fill="#fef08a"/>`);
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" class="cartridge-svg cartridge-finish-${spec.finish}" data-cartridge-rendered="true" data-game-id="${spec.id}" data-finish="${spec.finish}" width="220" height="126" viewBox="0 0 220 126" shape-rendering="crispEdges" role="img" aria-label="${spec.title} レトロゲームカセット" style="filter: drop-shadow(0 6px 14px ${spec.glow});">
      <defs>
        <clipPath id="clip-label-${uid}">
          <rect x="28" y="21" width="164" height="65"/>
        </clipPath>
      </defs>

      <!-- Bottom Slot Connector Housing & Gold PCB Pins -->
      <g data-layer="pcb-pins">
        <rect x="30" y="110" width="160" height="13" fill="#090b12"/>
        <rect x="33" y="112" width="154" height="11" fill="#141824"/>
        ${pcbPins.join('')}
        <rect x="33" y="122" width="154" height="2" fill="#05070c"/>
      </g>

      ${spec.finish === 'translucent' ? renderPcbInternals(s) : ''}

      <!-- Main Molded Cartridge Shell with 3D Pixel Bevels -->
      <g data-layer="cartridge-shell">
        <!-- Upper Crown Cap -->
        <rect x="20" y="4" width="180" height="10" fill="${s.top}" fill-opacity="${shellOpacity}"/>
        <rect x="24" y="4" width="172" height="2" fill="${s.topHi}"/>
        <!-- Top Molded Finger-Grip Traction Grooves -->
        <rect x="64" y="7" width="92" height="2" fill="${s.sideDark}" opacity="0.6"/>
        <rect x="64" y="10" width="92" height="2" fill="${s.sideDark}" opacity="0.5"/>
        <rect x="64" y="12" width="92" height="1" fill="${s.topHi}" opacity="0.55"/>

        <!-- Main Body -->
        <rect x="14" y="12" width="192" height="78" fill="${s.body}" fill-opacity="${shellOpacity}"/>
        <!-- 3D Left Highlight & Right Shadow Bevels -->
        <rect x="14" y="12" width="3" height="78" fill="${s.sideLight}" opacity="0.85"/>
        <rect x="203" y="12" width="3" height="78" fill="${s.sideDark}"/>
        <rect x="14" y="88" width="192" height="3" fill="${s.sideDark}"/>

        <!-- Left & Right Ribbed Shoulder Grips (5 sculpted ribs each side) -->
        <rect x="8" y="18" width="6" height="5" fill="${s.rib}"/>
        <rect x="8" y="18" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="8" y="26" width="6" height="5" fill="${s.rib}"/>
        <rect x="8" y="26" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="8" y="34" width="6" height="5" fill="${s.rib}"/>
        <rect x="8" y="34" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="8" y="42" width="6" height="5" fill="${s.rib}"/>
        <rect x="8" y="42" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="8" y="50" width="6" height="5" fill="${s.rib}"/>
        <rect x="8" y="50" width="6" height="1" fill="${s.ribHi}"/>

        <rect x="206" y="18" width="6" height="5" fill="${s.rib}"/>
        <rect x="206" y="18" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="206" y="26" width="6" height="5" fill="${s.rib}"/>
        <rect x="206" y="26" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="206" y="34" width="6" height="5" fill="${s.rib}"/>
        <rect x="206" y="34" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="206" y="42" width="6" height="5" fill="${s.rib}"/>
        <rect x="206" y="42" width="6" height="1" fill="${s.ribHi}"/>
        <rect x="206" y="50" width="6" height="5" fill="${s.rib}"/>
        <rect x="206" y="50" width="6" height="1" fill="${s.ribHi}"/>

        <!-- Lower Stepped Grip Base -->
        <rect x="24" y="90" width="172" height="22" fill="${s.base}" fill-opacity="${baseOpacity}"/>
        <rect x="24" y="90" width="3" height="22" fill="${s.sideLight}" opacity="0.65"/>
        <rect x="193" y="90" width="3" height="22" fill="${s.baseDark}"/>
        <rect x="24" y="109" width="172" height="3" fill="${s.baseDark}"/>

        <!-- Molded Corner Screw Indents -->
        <rect x="17" y="79" width="4" height="4" fill="${s.baseDark}"/>
        <rect x="18" y="80" width="2" height="2" fill="${s.topHi}" opacity="0.6"/>
        <rect x="199" y="79" width="4" height="4" fill="${s.baseDark}"/>
        <rect x="200" y="80" width="2" height="2" fill="${s.topHi}" opacity="0.6"/>

        <!-- Center Embossed Insert Direction Arrow (▼) -->
        <polygon points="103,95 117,95 110,104" fill="${s.baseDark}"/>
        <polygon points="105,96 115,96 110,102" fill="${s.topHi}" opacity="0.4"/>
        <!-- Lower Horizontal Grip Ridges -->
        <rect x="64" y="96" width="30" height="2" fill="${s.baseDark}" opacity="0.65"/>
        <rect x="64" y="101" width="30" height="2" fill="${s.baseDark}" opacity="0.65"/>
        <rect x="126" y="96" width="30" height="2" fill="${s.baseDark}" opacity="0.65"/>
        <rect x="126" y="101" width="30" height="2" fill="${s.baseDark}" opacity="0.65"/>
      </g>

      ${renderFinishOverlay(spec)}

      <!-- Recessed Sticker Label Frame -->
      <rect x="25" y="18" width="170" height="71" fill="${s.recess}"/>
      <rect x="27" y="20" width="166" height="67" fill="${s.labelBg}" stroke="${s.labelBorder}" stroke-width="2"/>

      <!-- Clipped Label Content: Header + Wide Pixel Art + Gold Starburst Seal + Sheen -->
      <g clip-path="url(#clip-label-${uid})">
        <!-- Label Header Bar -->
        <rect x="28" y="21" width="164" height="13" fill="#090b15" opacity="0.88"/>
        <rect x="28" y="33" width="164" height="1" fill="${s.accentA}" opacity="0.5"/>
        <!-- ROM Code Tag -->
        <rect x="31" y="23" width="24" height="9" fill="${s.accentA}" opacity="0.18"/>
        <rect x="31" y="23" width="2" height="9" fill="${s.accentA}"/>
        <text x="35" y="30" fill="${s.accentA}" font-family="'Share Tech Mono', monospace" font-weight="bold" font-size="7.5" letter-spacing="0.2">${spec.code}</text>
        <!-- Crisp Game Title -->
        <text x="59" y="30" fill="${s.titleColor}" font-family="'Share Tech Mono', monospace" font-weight="bold" font-size="10.5" letter-spacing="0.45">${spec.title}</text>
        <!-- Edition Indicator Pill -->
        <rect x="165" y="23" width="24" height="8" fill="${s.accentB}" opacity="0.22"/>
        <text x="177" y="29.5" text-anchor="middle" fill="${s.accentB}" font-family="'Share Tech Mono', monospace" font-weight="bold" font-size="6.5">${spec.edition}</text>

        <!-- Wide 160x49 High-Density Pixel Artwork -->
        <g data-layer="label-artwork">
          ${spec.art()}
        </g>

        <!-- Pixelated Official Gold Starburst Seal (Bottom-Right of Label) -->
        <g data-layer="official-seal">
          <rect x="176" y="69" width="10" height="12" fill="#b45309"/>
          <rect x="174" y="71" width="14" height="8" fill="#b45309"/>
          <rect x="177" y="70" width="8" height="10" fill="#f59e0b"/>
          <rect x="175" y="72" width="12" height="6" fill="#f59e0b"/>
          <rect x="178" y="72" width="6" height="6" fill="#fef3c7"/>
          <rect x="179" y="73" width="2" height="2" fill="#ffffff"/>
          <rect x="181" y="75" width="2" height="2" fill="#d97706"/>
        </g>

        <!-- Hover Holographic / Laminated Gloss Sheen Sweep -->
        <g class="cart-sheen-layer" pointer-events="none">
          <polygon class="cart-sheen-bar" points="-28,20 -6,20 -36,88 -58,88" fill="#ffffff" opacity="0.24"/>
          <polygon class="cart-sheen-bar cart-sheen-thin" points="-2,20 4,20 -26,88 -32,88" fill="${s.accentA}" opacity="0.32"/>
        </g>
      </g>
    </svg>`;
  }

  function mountCartridgeArt(root) {
    const scope = root || (globalScope && globalScope.document);
    if (!scope || typeof scope.querySelectorAll !== 'function') return 0;
    const wells = scope.querySelectorAll('.cartridge-well[data-game-id]');
    let count = 0;

    wells.forEach((well, index) => {
      const gameId = well.getAttribute('data-game-id');
      if (!gameId || !CARTRIDGE_SPECS[gameId]) return;
      const existingSvg = well.querySelector('svg.cartridge-svg');
      if (!existingSvg || existingSvg.getAttribute('data-cartridge-rendered') === 'true') return;

      const markup = buildCartridgeSvgMarkup(gameId, { suffix: `idx-${index}` });
      if (!markup || typeof DOMParser === 'undefined') return;

      const parsed = new DOMParser().parseFromString(markup, 'image/svg+xml');
      const newSvg = parsed.documentElement;
      if (
        !newSvg ||
        newSvg.nodeName.toLowerCase() !== 'svg' ||
        newSvg.namespaceURI !== 'http://www.w3.org/2000/svg' ||
        parsed.querySelector('parsererror')
      ) {
        return;
      }

      const imported = scope.ownerDocument
        ? scope.ownerDocument.importNode(newSvg, true)
        : scope.importNode(newSvg, true);

      existingSvg.replaceWith(imported);
      well.setAttribute('data-cartridge-finish', CARTRIDGE_SPECS[gameId].finish);
      count += 1;
    });

    return count;
  }

  if (globalScope && globalScope.document) {
    const runMount = () => mountCartridgeArt(globalScope.document);
    if (globalScope.document.readyState === 'loading') {
      globalScope.document.addEventListener('DOMContentLoaded', runMount, { once: true });
    } else {
      runMount();
    }
  }

  return {
    CARTRIDGE_SPECS,
    getCartridgeSpec,
    buildCartridgeSvgMarkup,
    mountCartridgeArt,
  };
});
