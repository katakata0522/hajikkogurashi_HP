/**
 * ====================================================================
 * 1. CORNER NEIGHBOR GAME CATALOG DATA (Featured 3 + All 9 Mini-Games)
 * ====================================================================
 */
const FEATURED_CARTRIDGES = {
  'kanji-slicer': {
    code: 'CN-ROM-01',
    enTitle: 'KANJI SLICER',
    jpTitle: '漢字スライサー・マージ',
    badge: 'OUT NOW',
    color: '#ff2a9d',
    device: '📱 スマホ最適 / 🖱️ PC対応',
    genre: 'パズル・スイカ系マージアクション',
    url: '/kanji-slicer/',
    desc: 'ネオン輝くサイバー空間で漢字パーツをスワイプ切断＆合体！同じ漢字をぶつけて進化させ、ハイスコアを狙う新感覚物理マージパズル。'
  },
  'lumen-mirror': {
    code: 'CN-ROM-02',
    enTitle: 'LUMEN MIRROR',
    jpTitle: 'LUMEN_MIRROR（ルーメン・ミラー）',
    badge: 'FREE PLAY',
    color: '#00f5ff',
    device: '📱 スマホ最適 / 🖱️ PC推奨',
    genre: '光学反射ロジックパズル',
    url: '/lumen-mirror/',
    desc: '真夜中のビル群の屋上で鏡の角度を操り、ネオンレーザーをターゲットまで導く静謐で美しい光学リフレクションパズル。'
  },
  'mikiri-issen': {
    code: 'CN-ROM-03',
    enTitle: 'MIKIRI ISSEN',
    jpTitle: 'みきり一閃（0.01秒の居合斬り）',
    badge: 'FREE PLAY',
    color: '#f59e0b',
    device: '📱 スマホ最適 / 🖱️ PC対応',
    genre: '超反応0.01秒居合アクション',
    url: '/mikiri-issen/',
    desc: '合図「斬」の瞬間を見極めろ！0.01秒の反射神経でライバルを斬り伏せる緊張感マックスの一撃必殺居合ゲーム。'
  }
};

const ALL_MINI_GAMES = [
  { jp: '漢字スライサー・マージ', en: 'KANJI SLICER', tag: 'パズル / 物理', device: '📱 スマホ最適', url: '/kanji-slicer/', color: '#ff2a9d' },
  { jp: 'LUMEN_MIRROR', en: 'LUMEN MIRROR', tag: '光学パズル', device: '📱 スマホ最適 / 🖱️ PC推奨', url: '/lumen-mirror/', color: '#00f5ff' },
  { jp: 'みきり一閃', en: 'MIKIRI ISSEN', tag: '0.01秒居合', device: '📱 スマホ最適', url: '/mikiri-issen/', color: '#f59e0b' },
  { jp: 'ブラックホール・スイーパー', en: 'VOID SWEEPER', tag: '一筆書きアクション', device: '📱 スマホ最適', url: '/blackhole-sweeper/', color: '#a855f7' },
  { jp: 'ギリギリ・ブレーキ！', en: 'EDGE BRAKE!', tag: 'チキンレース', device: '📱 スマホ最適', url: '/girigiri-brake/', color: '#ef4444' },
  { jp: '超絶！仕分け工場', en: 'CYBER FACTORY', tag: '脳トレ仕分け', device: '📱 スマホ最適', url: '/sorting-factory/', color: '#22c55e' },
  { jp: '限界！ステルスサボタージュ', en: 'STEALTH SABOTAGE', tag: 'サボりアクション', device: '📱 スマホ最適', url: '/stealth-slacker/', color: '#38bdf8' },
  { jp: 'ウォールジャンパー', en: 'WALL JUMPER', tag: '激ムズ登攀', device: '🖱️ PC推奨', url: '/wall-jumper/', color: '#eab308' },
  { jp: '影まね道場', en: 'SHADOW DOJO', tag: '記憶＆型稽古', device: '📱 スマホ対応', url: '/kage-mane-dojo/', color: '#ec4899' }
];

/**
 * ====================================================================
 * 2. 8-BIT WEB AUDIO SYNTHESIZER (Optional Retro Sound Effects)
 * ====================================================================
 */
let sfxEnabled = false;
let audioCtx = null;

function play8BitSound(type) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'coin') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.setValueAtTime(1318.51, now + 0.07); // E6
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === 'select') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(783.99, now + 0.05);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'cat') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.linearRampToValueAtTime(620, now + 0.12);
      osc.frequency.linearRampToValueAtTime(510, now + 0.25);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'rain_ambient') {
      // Gentle soothing rainfall surge (bandpass filtered noise)
      const bufferSize = Math.floor(audioCtx.sampleRate * 0.9);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.28;
      }
      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(700, now);
      filter.frequency.linearRampToValueAtTime(480, now + 0.9);
      filter.Q.value = 1.2;
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      whiteNoise.connect(filter);
      filter.connect(gain);
      whiteNoise.start(now);
      whiteNoise.stop(now + 0.9);
      return;
    } else if (type === 'thunder') {
      // Distant atmospheric rolling thunder
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 1.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc.start(now);
      osc.stop(now + 1.2);

      const bufferSize = Math.floor(audioCtx.sampleRate * 1.0);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.22;
      }
      const whiteNoise = audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, now);
      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.08, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);
      whiteNoise.start(now);
      whiteNoise.stop(now + 1.0);
      return;
    } else if (type === 'switch_click') {
      // Mechanical tactile switch ("カチッ")
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'cup_tap') {
      // Warm ceramic contact on desk ("コトッ")
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'jump') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'cartridge' || type === 'cartridge_clunk') {
      // Rich physical Famicom insertion clunk ("カシャッ / ガチャン")
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);

      // Secondary mechanical latch click
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'square';
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.frequency.setValueAtTime(620, now + 0.05);
      osc2.frequency.setValueAtTime(1100, now + 0.09);
      gain2.gain.setValueAtTime(0.09, now + 0.05);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc2.start(now + 0.05);
      osc2.stop(now + 0.22);
    } else if (type === 'tape_rewind') {
      // High pitch cassette reel rewind sound ("キュルキュル…")
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(1900, now + 0.28);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === 'sword') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.15);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === 'alert') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1760, now + 0.05);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  } catch (e) {
    // Ignore audio errors if blocked
  }
}

/**
 * ====================================================================
 * 3. UPGRADED HIGH-DENSITY PIXEL ART HERO SCENE (640x180 virtual px)
 * ====================================================================
 */
const heroCanvas = document.getElementById('hero-pixel-canvas');
const hCtx = heroCanvas.getContext('2d');

// Deterministic Rain Streaks & Rooftop Puddle Ripples
const rainDrops = [];
for (let i = 0; i < 90; i++) {
  rainDrops.push({
    x: 270 + ((i * 37) % 375),
    y: (i * 19) % 136,
    len: 4 + (i % 4),
    speed: 0.8 + (i % 4) * 0.28
  });
}

let boostPulse = 0;
let fanRunning = true;
let fanAngleTime = 0;
let manualLightning = 0;
let manualCrtMode = null;
let coffeeSteamPulse = 0;
let roomLightMode = 'cozy'; // 'cozy' (normal warm) | 'focus' (midnight focus lamp & ambient dimming)
let weatherMode = 1; // 0: drizzle (小雨), 1: steady (夜雨), 2: storm (雷雨・稲光)
let cartridgeRackPulse = 0; // Cassette insertion pulse

const windowTrickles = [
  { x: 285, y: 30, speed: 0.14, len: 4 },
  { x: 335, y: 15, speed: 0.20, len: 5 },
  { x: 410, y: 45, speed: 0.16, len: 4 },
  { x: 495, y: 20, speed: 0.24, len: 6 },
  { x: 575, y: 35, speed: 0.12, len: 3 }
];

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

const heroCompactMedia = window.matchMedia ? window.matchMedia('(max-width: 768px)') : null;

function getActiveHeroLayout() {
  const isCompact = Boolean(heroCompactMedia && heroCompactMedia.matches);
  const shellApi = window.CornerNeighborShell;
  if (shellApi && typeof shellApi.resolveHeroSceneLayout === 'function') {
    return shellApi.resolveHeroSceneLayout(isCompact);
  }
  if (isCompact) {
    return {
      mode: 'compact',
      width: 360,
      height: 180,
      roomShiftX: -10,
      catShiftX: -12,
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
  };
}

function syncHeroCanvasResolution() {
  if (!heroCanvas) return;
  const layout = getActiveHeroLayout();
  const changed = heroCanvas.width !== layout.width || heroCanvas.height !== layout.height;
  if (changed) {
    heroCanvas.width = layout.width;
    heroCanvas.height = layout.height;
  }
  heroCanvas.setAttribute('data-layout', layout.mode);
  if (changed && typeof drawHeroPixelScene === 'function') {
    drawHeroPixelScene(performance.now());
  }
}

const compactWindowTrickles = [
  { x: 242, y: 24, speed: 0.14, len: 4 },
  { x: 266, y: 12, speed: 0.20, len: 5 },
  { x: 298, y: 42, speed: 0.16, len: 4 },
  { x: 326, y: 18, speed: 0.22, len: 5 },
  { x: 348, y: 34, speed: 0.13, len: 3 }
];

function drawHeroPixelScene(time) {
  const ctx = hCtx;
  const layout = getActiveHeroLayout();
  const isCompact = layout.mode === 'compact';
  const W = layout.width;
  const H = layout.height;
  if (heroCanvas.width !== W || heroCanvas.height !== H) {
    heroCanvas.width = W;
    heroCanvas.height = H;
  }
  heroCanvas.setAttribute('data-layout', layout.mode);
  ctx.clearRect(0, 0, W, H);

  if (boostPulse > 0) boostPulse *= 0.95;
  if (manualLightning > 0) manualLightning *= 0.88;
  if (coffeeSteamPulse > 0) coffeeSteamPulse *= 0.96;
  if (cartridgeRackPulse > 0) cartridgeRackPulse *= 0.94;
  if (fanRunning) fanAngleTime += 16;

  // ====================================================================
  // A. RIGHT HALF: RAINY CYBERPUNK NIGHT SKYLINE, LIGHTNING, UFO & MOON
  // Strictly clipped to the window glass boundary (x >= 268, y <= 136)
  // so rain and weather never enter the developer room.
  // ====================================================================
  const winX = layout.windowX;
  const winW = W - winX;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, 0, winW, 136);
  ctx.clip();

  // --- 1. Lightning Timing & Ambient Sky Flash ---
  let lightningFlash = manualLightning;
  if (weatherMode === 2) {
    // Storm mode: periodic thunderclaps
    const stormCycle = 8500;
    const stormT = (time + 4000) % stormCycle;
    if (stormT < 280) {
      if (stormT < 50) lightningFlash = Math.max(lightningFlash, 0.95);
      else if (stormT < 100) lightningFlash = Math.max(lightningFlash, 0.35);
      else if (stormT < 180) lightningFlash = Math.max(lightningFlash, 0.88);
      else lightningFlash = Math.max(lightningFlash, 0.88 - (stormT - 180) / 100);
    }
  } else if (weatherMode === 1) {
    // Steady mode: gentle rare distant flash
    const lightningCycle = 26000;
    const lightningT = (time + 7500) % lightningCycle;
    if (lightningT < 300) {
      if (lightningT < 60) lightningFlash = Math.max(lightningFlash, 0.80);
      else if (lightningT < 110) lightningFlash = Math.max(lightningFlash, 0.22);
      else if (lightningT < 190) lightningFlash = Math.max(lightningFlash, 0.70);
      else lightningFlash = Math.max(lightningFlash, Math.max(0, 0.70 - (lightningT - 190) / 110));
    }
  }
  const isLightning = (lightningFlash > 0.45);

  const skyGrad = ctx.createLinearGradient(winX, 0, winX, 136);
  if (lightningFlash > 0.45) {
    skyGrad.addColorStop(0, '#384878');
    skyGrad.addColorStop(0.5, '#4f629d');
    skyGrad.addColorStop(1, '#677dbd');
  } else if (lightningFlash > 0.1) {
    skyGrad.addColorStop(0, '#1c294a');
    skyGrad.addColorStop(0.5, '#263b63');
    skyGrad.addColorStop(1, '#334e80');
  } else {
    skyGrad.addColorStop(0, '#0a1526');
    skyGrad.addColorStop(0.5, '#11243d');
    skyGrad.addColorStop(1, '#193759');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(winX, 0, winW, 136);

  // Distant Atmospheric Mist Layer
  px(ctx, winX, 95, winW, 35, lightningFlash > 0.3 ? 'rgba(165, 243, 252, 0.15)' : 'rgba(34, 211, 238, 0.05)');

  // Crescent Moon with subtle outer pixel halo
  const moonX = layout.moonX;
  const moonY = layout.moonY;
  px(ctx, moonX - 4, moonY - 2, 18, 18, 'rgba(200, 247, 255, 0.08)');
  px(ctx, moonX, moonY, 13, 15, '#d8f9ff');
  px(ctx, moonX - 2, moonY + 2, 16, 11, '#d8f9ff');
  px(ctx, moonX + 3, moonY, 12, 11, lightningFlash > 0.45 ? '#4f629d' : '#0c1a2e'); // Crescent cutout matches sky

  // Distant Flying Cyber Spinner Vehicle moving across skyline
  const spinnerX = layout.spinnerStartX + ((time * 0.015) % layout.spinnerSpan);
  px(ctx, spinnerX, 28, 5, 2, '#00f5ff');
  px(ctx, spinnerX - 2, 28, 2, 1, '#ff2a9d');

  // --- 2. Multi-Layered Background Skyscrapers ---
  const towers = isCompact
    ? [
        { x: 234, y: 36, w: 22, h: 100, c: '#132842', edge: '#234873' },
        { x: 259, y: 50, w: 20, h: 86, c: '#0d1c30', edge: '#1b3657' },
        { x: 282, y: 24, w: 24, h: 112, c: '#17304d', edge: '#2b578a' },
        { x: 309, y: 44, w: 22, h: 92, c: '#12263f', edge: '#21446e' },
        { x: 334, y: 32, w: 26, h: 104, c: '#152e4a', edge: '#295485' }
      ]
    : [
        { x: 276, y: 34, w: 30, h: 102, c: '#132842', edge: '#234873' },
        { x: 312, y: 50, w: 26, h: 86, c: '#0d1c30', edge: '#1b3657' },
        { x: 342, y: 40, w: 22, h: 96, c: '#152c47', edge: '#274f7d' },
        { x: 370, y: 36, w: 33, h: 100, c: '#11243b', edge: '#22456e' },
        { x: 408, y: 28, w: 25, h: 108, c: '#142a45', edge: '#264d7a' },
        { x: 440, y: 16, w: 30, h: 120, c: '#17304d', edge: '#2b578a' },
        { x: 475, y: 42, w: 25, h: 94, c: '#12263f', edge: '#21446e' },
        { x: 506, y: 25, w: 34, h: 111, c: '#152e4a', edge: '#295485' },
        { x: 546, y: 35, w: 30, h: 101, c: '#11233b', edge: '#204069' },
        { x: 582, y: 18, w: 38, h: 118, c: '#142b46', edge: '#285180' }
      ];

  towers.forEach((b, idx) => {
    const towerColor = lightningFlash > 0.4 ? '#050811' : b.c;
    const edgeColor = lightningFlash > 0.4 ? '#1e293b' : b.edge;
    px(ctx, b.x, b.y, b.w, b.h, towerColor);
    px(ctx, b.x, b.y, 1, b.h, edgeColor);
    // Roof antennas & blinking red beacons
    if (idx % 2 === 0) {
      px(ctx, b.x + Math.floor(b.w / 2), b.y - 6, 1, 6, lightningFlash > 0.4 ? '#090d16' : '#1e3a5f');
      if (Math.floor(time / 600 + idx) % 2 === 0) {
        px(ctx, b.x + Math.floor(b.w / 2), b.y - 7, 2, 2, '#ff2a85');
      }
    }
    // Lit pixel window grids
    for (let wy = b.y + 5; wy < Math.min(130, b.y + b.h - 8); wy += 5) {
      for (let wx = b.x + 4; wx < b.x + b.w - 4; wx += 5) {
        const seed = (wx * 7 + wy * 13 + idx * 5) % 19;
        if (seed < 4) {
          px(ctx, wx, wy, 3, 1.5, '#00f5ff');
        } else if (seed === 5) {
          px(ctx, wx, wy, 3, 1.5, '#ff2a9d');
        } else if (seed === 6) {
          px(ctx, wx, wy, 2, 1.5, '#fde047');
        }
      }
    }
  });

  // --- 3. Lightning Bolt Animation ---
  if (isLightning && lightningFlash > 0.3) {
    const bx = layout.boltX;
    const boltPoints = [
      [bx, 0], [bx - 4, 18], [bx + 5, 30], [bx - 6, 46], [bx + 1, 58], [bx - 10, 76], [bx - 4, 90], [bx - 15, 108]
    ];
    // Outer halo
    ctx.strokeStyle = 'rgba(199, 210, 254, 0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    boltPoints.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
    // Bright white electric core
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    boltPoints.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
    // Secondary fork branch
    ctx.strokeStyle = 'rgba(224, 231, 255, 0.9)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx + 5, 30);
    ctx.lineTo(bx + 18, 42);
    ctx.lineTo(bx + 23, 60);
    ctx.stroke();
  }

  // --- 4. UFO Easter Egg: Rare Alien Flyby & Rooftop Tractor Beam ---
  const ufoCycle = 48000;
  const ufoT = (time + 19000) % ufoCycle;
  if (ufoT < 7000) {
    let ufoX = layout.ufoBaseX;
    let ufoY = 24;
    let showBeam = false;
    let warpTrail = false;
    const ufoEntryDelta = layout.ufoStartX - layout.ufoBaseX;
    const ufoExitDelta = isCompact ? 110 : 260;

    if (ufoT < 1800) {
      // Phase 1: Gliding in smoothly from upper-right
      const p = ufoT / 1800;
      ufoX = layout.ufoStartX - p * ufoEntryDelta;
      ufoY = 18 + Math.sin(p * Math.PI) * 10;
    } else if (ufoT < 5200) {
      // Phase 2: Hovering above skyscraper rooftop with tractor beam
      const hp = (ufoT - 1800) / 3400;
      ufoX = layout.ufoBaseX + Math.sin(hp * Math.PI * 4) * 3;
      ufoY = 24 + Math.cos(hp * Math.PI * 3) * 2;
      showBeam = true;
    } else if (ufoT < 6000) {
      // Phase 3: Beam off, charging energy with slight wobble
      ufoX = layout.ufoBaseX + (Math.sin(time * 0.05) * 1.5);
      ufoY = 24 + (Math.cos(time * 0.05) * 1.5);
    } else {
      // Phase 4: Warp dash exit to upper-left
      const wp = (ufoT - 6000) / 1000;
      ufoX = layout.ufoBaseX - Math.pow(wp, 2.5) * ufoExitDelta;
      ufoY = 24 - wp * 36;
      warpTrail = true;
    }

    // Translucent green/cyan pulsating tractor beam cone
    if (showBeam) {
      const beamPulse = 0.16 + Math.sin(time * 0.015) * 0.08;
      const bg = ctx.createLinearGradient(ufoX, ufoY + 4, ufoX, 126);
      bg.addColorStop(0, `rgba(74, 222, 128, ${beamPulse * 1.5})`);
      bg.addColorStop(0.7, `rgba(34, 211, 238, ${beamPulse * 0.9})`);
      bg.addColorStop(1, 'rgba(34, 211, 238, 0.01)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(ufoX - 3, ufoY + 4);
      ctx.lineTo(ufoX + 15, ufoY + 4);
      ctx.lineTo(ufoX + 28, 126);
      ctx.lineTo(ufoX - 16, 126);
      ctx.closePath();
      ctx.fill();

      // Levitating scan particle & rooftop object
      const scanRingY = ufoY + 14 + ((time * 0.04) % 80);
      px(ctx, ufoX - 4 + ((time * 0.06) % 20), scanRingY, 2, 2, '#86efac');
      px(ctx, ufoX + 2, 120, 6, 4, '#fbbf24'); // Mysterious rooftop crate
    }

    // Warp dash speed trail
    if (warpTrail) {
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ufoX + 14, ufoY + 2);
      ctx.lineTo(ufoX + 54, ufoY + 8);
      ctx.stroke();
    }

    // UFO Saucer Pixel Construction
    // Cockpit glass dome (cyan with tiny alien pilot dot)
    px(ctx, ufoX + 3, ufoY - 3, 6, 4, '#38bdf8');
    px(ctx, ufoX + 4, ufoY - 2, 4, 2, '#a5f3fc');
    px(ctx, ufoX + 5, ufoY - 2, 2, 2, '#22c55e'); // Green alien dot
    // Upper hull (silver)
    px(ctx, ufoX, ufoY, 12, 3, '#94a3b8');
    px(ctx, ufoX - 2, ufoY + 1, 16, 3, '#cbd5e1');
    // Lower hull
    px(ctx, ufoX - 1, ufoY + 3, 14, 2, '#475569');
    // Rotating multicolored rim lights
    const ufoLightStep = Math.floor(time / 110) % 4;
    const ufoColors = ['#facc15', '#22c55e', '#00f5ff', '#ff2a9d'];
    px(ctx, ufoX - 1, ufoY + 2, 2, 1.5, ufoColors[ufoLightStep]);
    px(ctx, ufoX + 3, ufoY + 2, 2, 1.5, ufoColors[(ufoLightStep + 1) % 4]);
    px(ctx, ufoX + 7, ufoY + 2, 2, 1.5, ufoColors[(ufoLightStep + 2) % 4]);
    px(ctx, ufoX + 11, ufoY + 2, 2, 1.5, ufoColors[(ufoLightStep + 3) % 4]);
    // Anti-gravity emitter glow
    px(ctx, ufoX + 3, ufoY + 4, 6, 1.5, '#00f5ff');
  }

  // --- 5. Lower Foreground Rooftops & Industrial Structures ---
  if (isCompact) {
    px(ctx, 230, 122, 54, 18, '#172336');
    px(ctx, 233, 124, 48, 16, '#20304a');
    px(ctx, 282, 118, 78, 20, '#0e1b2d');
    px(ctx, 314, 124, 34, 14, '#142a42');
    px(ctx, 319, 127, 22, 4, '#00f5ff');
    // Utility poles
    px(ctx, 270, 114, 3, 24, '#090d16');
    px(ctx, 264, 119, 15, 2, '#090d16');
    px(ctx, 338, 114, 3, 24, '#090d16');
    px(ctx, 332, 119, 15, 2, '#090d16');
  } else {
    px(ctx, 365, 124, 86, 20, '#172336');
    px(ctx, 368, 126, 80, 18, '#20304a');
    px(ctx, 450, 118, 190, 20, '#0e1b2d');
    px(ctx, 482, 124, 38, 14, '#142a42');
    px(ctx, 487, 127, 25, 4, '#00f5ff');
    // Utility poles & cables
    px(ctx, 468, 116, 3, 22, '#090d16');
    px(ctx, 462, 121, 15, 2, '#090d16');
    px(ctx, 536, 114, 3, 24, '#090d16');
    px(ctx, 530, 119, 15, 2, '#090d16');
  }

  // --- 6. Animated Diagonal Pixel Rain (STRICTLY CLIPPED AT WINDOW) ---
  const rainSpeedMult = (weatherMode === 0) ? 0.42 : ((weatherMode === 2) ? 1.45 : 0.95);
  const rainSlant = (weatherMode === 2) ? 0.24 : 0.14;

  rainDrops.forEach((d, i) => {
    // In drizzle mode (mode 0), render fewer drops for a soft, calming atmosphere
    if (weatherMode === 0 && (i % 2 !== 0)) return;
    if (isCompact && (i % 2 !== 0)) return;

    const ry = (d.y + time * 0.052 * d.speed * rainSpeedMult) % 136;
    const baseRainX = isCompact ? (winX + ((i * 23) % (winW + 18))) : d.x;
    const rx = baseRainX - (ry * rainSlant);
    if (rx >= winX && rx <= W && ry <= 135) {
      const rainLen = Math.min(d.len * (weatherMode === 2 ? 1.4 : 1), 135 - ry);
      if (rainLen > 0) {
        const dropColor = lightningFlash > 0.4
          ? 'rgba(224, 231, 255, 0.85)'
          : (weatherMode === 0 ? 'rgba(125, 211, 252, 0.22)' : 'rgba(125, 211, 252, 0.38)');
        px(ctx, rx, ry, 1, rainLen, dropColor);
      }
      // Splashes on the exterior windowsill ledge at y = 134-135
      if (ry >= 132 && (weatherMode === 2 ? (i % 2 === 0) : (i % 3 === 0))) {
        px(ctx, rx - 1, 135, weatherMode === 2 ? 4 : 3, 1, 'rgba(0, 245, 255, 0.55)');
      }
    }
  });

  // Trickling droplets running down the glass pane (触覚的な雨粒の雫)
  const activeTrickles = isCompact ? compactWindowTrickles : windowTrickles;
  activeTrickles.forEach(t => {
    const trSpeed = (weatherMode === 0 ? 0.06 : (weatherMode === 1 ? 0.14 : 0.26));
    t.y = (t.y + trSpeed) % 133;
    px(ctx, t.x, t.y, 1.5, t.len, 'rgba(255, 255, 255, 0.32)');
    px(ctx, t.x, t.y + t.len, 1.5, 1.5, 'rgba(0, 245, 255, 0.50)');
  });

  // Restore clipping so developer room interior is unaffected
  ctx.restore();

  // ====================================================================
  // B. LOFT WINDOW MULLIONS, TRANSOMS & SKYLIGHT BEAMS
  // ====================================================================
  if (isCompact) {
    ctx.fillStyle = '#121324';
    ctx.beginPath();
    ctx.moveTo(196, 0);
    ctx.lineTo(256, 0);
    ctx.lineTo(312, 33);
    ctx.lineTo(196, 33);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1c3452';
    ctx.beginPath();
    ctx.moveTo(208, 3);
    ctx.lineTo(248, 3);
    ctx.lineTo(290, 28);
    ctx.lineTo(208, 28);
    ctx.closePath();
    ctx.fill();

    // Compact 3-pane loft window frame bars
    px(ctx, 230, 0, 4, 144, '#131421');
    px(ctx, 274, 14, 4, 132, '#131421');
    px(ctx, 320, 30, 4, 122, '#131421');
    px(ctx, 230, 31, 130, 3, '#131421');
    px(ctx, 230, 82, 130, 3, '#131421');
    px(ctx, 230, 125, 130, 3, '#131421');
  } else {
    ctx.fillStyle = '#121324';
    ctx.beginPath();
    ctx.moveTo(224, 0);
    ctx.lineTo(298, 0);
    ctx.lineTo(360, 35);
    ctx.lineTo(224, 35);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#1c3452';
    ctx.beginPath();
    ctx.moveTo(238, 3);
    ctx.lineTo(288, 3);
    ctx.lineTo(334, 30);
    ctx.lineTo(238, 30);
    ctx.closePath();
    ctx.fill();

    // Window Vertical & Horizontal Frame Bars
    px(ctx, 268, 0, 4, 144, '#131421');
    px(ctx, 307, 14, 4, 134, '#131421');
    px(ctx, 352, 30, 6, 126, '#131421');
    px(ctx, 268, 31, 88, 4, '#131421');
    px(ctx, 268, 82, 88, 4, '#131421');
    px(ctx, 268, 125, 88, 4, '#131421');
  }

  // ====================================================================
  // C. LEFT HALF: CYBER-DEVELOPER HIDEAWAY WALLS, FLOOR & LEDGE
  // ====================================================================
  const wallRight = winX + 2;
  px(ctx, 0, 0, wallRight, 146, '#1d1734');
  // Detailed Brick & Wall Panel Texture
  for (let wx = 16; wx < wallRight - 4; wx += 24) {
    px(ctx, wx, 0, 1, 144, '#140f26');
  }
  for (let wy = 14; wy < 135; wy += 18) {
    px(ctx, 0, wy, wallRight - 4, 1, '#241d40');
  }

  // Floor & Perspective Grid
  const floorW = layout.floorWidth;
  px(ctx, 0, 144, floorW, 36, '#1a2238');
  for (let fy = 148; fy < 180; fy += 6) {
    px(ctx, 0, fy, Math.min(floorW, isCompact ? 360 : 375), 1, '#121726');
  }
  for (let fx = 14; fx < Math.min(floorW, isCompact ? 360 : 375); fx += 26) {
    px(ctx, fx, 144, 1, 36, '#121726');
  }
  // Ambient Cyan & Pink Neon Floor Reflections
  px(ctx, 84 + layout.roomShiftX, 152, 98, 18, 'rgba(0, 245, 255, 0.13)');
  px(ctx, Math.max(4, 14 + layout.roomShiftX), 156, 48, 14, 'rgba(255, 42, 157, 0.10)');

  // Raised Window Ledge & Storage Drawer Unit
  px(ctx, layout.ledgeX, 138, layout.ledgeWidth, 22, '#232942');
  px(ctx, layout.ledgeX, 138, layout.ledgeWidth, 3, '#3b4263');
  px(ctx, layout.drawerX, 116, 36, 30, '#1d1c2b');
  px(ctx, layout.drawerX + 3, 119, 30, 11, '#2e2d42');
  px(ctx, layout.drawerX + 3, 132, 30, 11, '#2e2d42');
  px(ctx, layout.drawerX + 15, 123, 6, 2, '#7c7e96');
  px(ctx, layout.drawerX + 15, 136, 6, 2, '#7c7e96');
  // Soda Can on Drawer
  px(ctx, layout.sodaX, 108, 5, 8, '#e11d48');
  px(ctx, layout.sodaX, 108, 5, 1.5, '#ffffff');

  // Retro Mini Cartridge Rack (カセットラック: 赤・シアン・紫のミニゲーム)
  px(ctx, layout.rackX, 114, 21, 2, '#0f172a'); // Rack tray
  // Cartridge 1: Brake (Red) - lifts slightly on tap
  const c1Y = (cartridgeRackPulse > 0.4) ? 104 : 107;
  px(ctx, layout.rackX + 1, c1Y, 5, 7, '#ef4444');
  px(ctx, layout.rackX + 2, c1Y + 2, 3, 3, '#fef08a');
  // Cartridge 2: Mirror (Cyan)
  px(ctx, layout.rackX + 7, 107, 5, 7, '#00f5ff');
  px(ctx, layout.rackX + 8, 109, 3, 3, '#0f172a');
  // Cartridge 3: Mikiri (Purple)
  px(ctx, layout.rackX + 13, 107, 5, 7, '#a855f7');
  px(ctx, layout.rackX + 14, 109, 3, 3, '#fbcfe8');

  // ====================================================================
  // D. CEILING AC UNIT, FAN VENT, CABLES & NEON WALL SIGN
  // Translated cleanly by layout.roomShiftX for compact mobile composition
  // ====================================================================
  ctx.save();
  ctx.translate(layout.roomShiftX, 0);

  const acX = isCompact ? 14 : 8;
  px(ctx, acX, 4, 62, 23, '#2e294e');
  px(ctx, acX + 3, 7, 56, 17, '#3d3763');
  px(ctx, acX + 6, 18, 50, 4, '#17132b');
  px(ctx, acX + 51, 10, 4, 2.5, '#00f5ff');

  // Upgraded Industrial Wall Fan (換気扇)
  // Metallic outer chassis & bevel
  px(ctx, 139, 7, 24, 24, '#332b52');
  px(ctx, 140, 8, 22, 22, '#483f6b');
  px(ctx, 141, 9, 20, 20, '#2a2245');
  // 4 Corner Mounting Rivets / Screws
  px(ctx, 140, 8, 2, 2, '#94a3b8');
  px(ctx, 160, 8, 2, 2, '#94a3b8');
  px(ctx, 140, 28, 2, 2, '#94a3b8');
  px(ctx, 160, 28, 2, 2, '#94a3b8');
  // Recessed circular exhaust cavity
  px(ctx, 143, 11, 16, 16, '#0d091a');
  px(ctx, 144, 12, 14, 14, '#080512');
  // Smooth 4-Phase Rotating Propeller Blades (fanRunning時のみ回転)
  const fanStep = Math.floor(fanAngleTime / 260) % 4;
  const bladeColor = fanRunning ? '#7c719e' : '#554a73';
  const bladeShade = fanRunning ? '#554a73' : '#39314f';
  if (fanStep === 0) {
    px(ctx, 150, 12, 2, 6, bladeColor);
    px(ctx, 150, 20, 2, 6, bladeColor);
    px(ctx, 144, 18, 6, 2, bladeShade);
    px(ctx, 152, 18, 6, 2, bladeShade);
  } else if (fanStep === 1) {
    px(ctx, 146, 13, 4, 4, bladeColor);
    px(ctx, 152, 21, 4, 4, bladeColor);
    px(ctx, 152, 13, 4, 4, bladeShade);
    px(ctx, 146, 21, 4, 4, bladeShade);
  } else if (fanStep === 2) {
    px(ctx, 145, 14, 5, 3, bladeColor);
    px(ctx, 152, 21, 5, 3, bladeColor);
    px(ctx, 152, 14, 5, 3, bladeShade);
    px(ctx, 145, 21, 5, 3, bladeShade);
  } else {
    px(ctx, 149, 12, 3, 6, bladeColor);
    px(ctx, 150, 20, 3, 6, bladeColor);
    px(ctx, 144, 17, 6, 3, bladeShade);
    px(ctx, 152, 17, 6, 3, bladeShade);
  }
  // Central brass rotor cap
  px(ctx, 149, 17, 4, 4, '#fbbf24');
  px(ctx, 150, 18, 2, 2, '#d97706');
  // Power LED (稼働中: 緑発光 / 停止時: 控えめな消灯レッド)
  const fanLedGlow = fanRunning
    ? (Math.sin(time * 0.003) > 0 ? '#22c55e' : '#16a34a')
    : '#471822';
  px(ctx, 158, 9, 2, 2, fanLedGlow);


  // Glowing Pink/Amber Neon Sign on Left Wall
  const neonFlicker = Math.sin(time * 0.008) > -0.92 ? 1 : 0.4;
  ctx.globalAlpha = neonFlicker;
  px(ctx, 43, 39, 17, 20, 'rgba(255, 0, 128, 0.28)');
  px(ctx, 46, 42, 11, 15, '#ff2a85');
  px(ctx, 49, 45, 5, 9, '#fde047');
  ctx.globalAlpha = 1;

  // ====================================================================
  // E. FAR-LEFT ARCADE CABINET ("CORNER" / "BRICG8R")
  // ====================================================================
  px(ctx, 11, 56, 39, 110, '#231d42');
  px(ctx, 14, 57, 34, 108, '#352b5e');
  // Pink Glowing Marquee
  px(ctx, 14, 57, 32, 9, '#ff2a9d');
  px(ctx, 17, 60, 26, 4, '#ffd6ec');
  // Bright Cyan CRT Screen with animated attract-mode bars
  px(ctx, 15, 69, 27, 24, '#0b2942');
  px(ctx, 18, 72, 21, 19, '#22d3ee');
  px(ctx, 20, 74, 17, 15, '#a5f3fc');
  const attractY = Math.floor(time / 220) % 6;
  px(ctx, 21, 76 + attractY, 13, 2, '#0891b2');
  px(ctx, 21, 81, 10, 2, '#ff2a9d');
  // Control Panel (Joystick + Buttons)
  px(ctx, 14, 95, 35, 8, '#1e1b38');
  px(ctx, 20, 91, 2, 4, '#94a3b8');
  px(ctx, 19, 89, 4, 3, '#ef4444');
  px(ctx, 30, 96, 3, 2, '#00f5ff');
  px(ctx, 35, 96, 3, 2, '#ff00a0');
  // Lower Cabinet Coin Door
  px(ctx, 15, 104, 31, 60, '#261e45');
  px(ctx, 20, 111, 21, 46, '#18122e');
  px(ctx, 25, 122, 4, 5, '#ff2a9d');
  px(ctx, 33, 122, 4, 5, '#ff2a9d');

  // ====================================================================
  // F. MULTI-MONITOR DEVELOPER DESK SETUP (CALM SUB-MONITORS + DYNAMIC CRT)
  // Sub-monitors are kept calm and static to preserve focus and aesthetics.
  // Dynamic animations are focused on Main CRT, Far-Left Arcade, and Fan.
  // ====================================================================

  // Mid-upper CRT Monitor (Calm Cyan Status View)
  px(ctx, 71, 37, 34, 27, '#4a436e');
  px(ctx, 75, 41, 26, 19, '#00d4ff');
  px(ctx, 78, 44, 20, 13, '#a5f3fc');

  // Mid-small Pink CRT Monitor (Calm Pink Terminal)
  px(ctx, 106, 46, 19, 18, '#4a436e');
  px(ctx, 109, 49, 13, 12, '#ff2a9d');
  px(ctx, 111, 51, 9, 7, '#fbcfe8');

  // Mid-right Cyan CRT Monitor (Calm Code View)
  px(ctx, 127, 48, 22, 19, '#4a436e');
  px(ctx, 130, 51, 16, 13, '#22d3ee');
  px(ctx, 133, 54, 10, 8, '#cffafe');

  // Left Stacked Amber CRT & Vertical Server Tower (Static, no excessive blinking)
  px(ctx, 56, 56, 20, 22, '#5c527d');
  px(ctx, 59, 60, 14, 14, '#d97706');
  px(ctx, 61, 63, 10, 8, '#fde68a');
  px(ctx, 56, 79, 30, 72, '#2a224a');
  px(ctx, 65, 84, 16, 20, '#1d4ed8');
  px(ctx, 68, 87, 10, 14, '#60a5fa');
  px(ctx, 59, 84, 2, 2, '#f59e0b');
  px(ctx, 59, 88, 2, 2, '#22c55e');
  px(ctx, 59, 92, 2, 2, '#00f5ff');
  px(ctx, 67, 110, 14, 2, '#18122e');
  px(ctx, 67, 116, 14, 2, '#18122e');

  // ====================================================================
  // MAIN CENTER LARGE CRT MONITOR (5 Dynamic Developer Screen Modes)
  // Cycles smoothly every 5 seconds through rich development tools!
  // ====================================================================
  const pulse = Math.sin(time * 0.004) * 10 + boostPulse * 20;
  px(ctx, 87, 65, 41, 34, '#524b75');
  px(ctx, 91, 69, 33, 26, '#0f172a');
  px(ctx, 93, 71, 29, 22, '#090e1a');

  const pcMode = (manualCrtMode !== null) ? manualCrtMode : (Math.floor(time / 5000) % 5);

  if (pcMode === 0) {
    // --- MODE 0: VS Code / IDE Code Editor (Realistic Typing & Scrolling) ---
    // Line number gutter
    px(ctx, 94, 72, 3, 20, '#1e293b');

    // Full code snippet lines with syntax highlighting
    const codeLines = [
      [{ w: 4, c: '#38bdf8' }, { w: 6, c: '#facc15' }, { w: 2, c: '#94a3b8' }, { w: 4, c: '#4ade80' }], // const app = run();
      [{ w: 2, c: '#090e1a' }, { w: 3, c: '#38bdf8' }, { w: 5, c: '#facc15' }, { w: 4, c: '#a5f3fc' }], //   let speed = 4.2;
      [{ w: 2, c: '#090e1a' }, { w: 4, c: '#f472b6' }, { w: 3, c: '#38bdf8' }, { w: 3, c: '#facc15' }], //   loop(dt => {
      [{ w: 4, c: '#090e1a' }, { w: 5, c: '#facc15' }, { w: 5, c: '#4ade80' }],                         //     hero.jump();
      [{ w: 4, c: '#090e1a' }, { w: 6, c: '#4ade80' }, { w: 3, c: '#94a3b8' }],                         //     drawGame();
      [{ w: 2, c: '#090e1a' }, { w: 3, c: '#c084fc' }]                                                  //   });
    ];

    // Typing time progression within 5-second mode
    const cycleT = time % 5000;
    const lineDuration = 740; // 740ms per line
    const activeLineIdx = Math.min(codeLines.length - 1, Math.floor(cycleT / lineDuration));
    const lineElapsed = cycleT - activeLineIdx * lineDuration;
    const typingProgress = Math.min(1.0, lineElapsed / 560); // Type for 560ms, then brief pause before Enter

    // Max 4 visible lines on CRT: once activeLineIdx > 3, older lines scroll off top!
    const startLineIdx = Math.max(0, activeLineIdx - 3);

    for (let l = startLineIdx; l <= activeLineIdx; l++) {
      const rowY = 74 + (l - startLineIdx) * 4;
      if (rowY > 87) continue;

      // Gutter line number dot
      px(ctx, 95, rowY, 1.5, 1.5, '#475569');

      const tokens = codeLines[l];
      const isTypingLine = (l === activeLineIdx);
      const totalLineW = tokens.reduce((sum, tk) => sum + tk.w, 0);
      const currentVisibleW = isTypingLine ? Math.floor(typingProgress * totalLineW) : totalLineW;

      let curX = 99;
      let remainingW = currentVisibleW;
      for (let tk of tokens) {
        if (remainingW <= 0) break;
        const drawW = Math.min(tk.w, remainingW);
        if (tk.c !== '#090e1a') {
          px(ctx, curX, rowY, drawW, 1.5, tk.c);
        }
        curX += tk.w;
        remainingW -= tk.w;
      }

      // Blinking cyan cursor at the typing head of the active line
      if (isTypingLine) {
        const cursorX = 99 + currentVisibleW;
        const isCursorBlink = Math.floor(time / 220) % 2 === 0;
        if (isCursorBlink && cursorX <= 118) {
          px(ctx, cursorX + 1, rowY - 0.5, 1.5, 3, '#00f5ff');
        }
      }
    }
  } else if (pcMode === 1) {
    // --- MODE 1: Pixel Art Sprite Editor (Aseprite Style) ---
    // Checkerboard transparency canvas
    for (let cy = 73; cy <= 87; cy += 3) {
      for (let cx = 95; cx <= 118; cx += 3) {
        px(ctx, cx, cy, 3, 3, (cx + cy) % 6 === 0 ? '#1e293b' : '#334155');
      }
    }
    // Animated 8-bit Character Sprite jumping/running
    const charJump = Math.floor(time / 160) % 3;
    const charY = 76 - (charJump === 1 ? 2 : 0);
    px(ctx, 105, charY, 6, 6, '#facc15'); // Hair/Hat
    px(ctx, 105, charY + 5, 6, 4, '#38bdf8'); // Shirt
    px(ctx, 104 + (charJump === 0 ? 0 : 1), charY + 9, 3, 3, '#1e293b'); // Left leg
    px(ctx, 108 - (charJump === 0 ? 0 : 1), charY + 9, 3, 3, '#1e293b'); // Right leg
    // Palette swatch bar at bottom
    px(ctx, 96, 90, 3, 2, '#ef4444');
    px(ctx, 100, 90, 3, 2, '#facc15');
    px(ctx, 104, 90, 3, 2, '#22c55e');
    px(ctx, 108, 90, 3, 2, '#00f5ff');
    px(ctx, 112, 90, 3, 2, '#ec4899');
    // Pencil tool cursor
    px(ctx, 112, charY + 2, 2, 2, '#ffffff');
  } else if (pcMode === 2) {
    // --- MODE 2: 3D Wireframe Retro Engine (UE5 / Retro 3D) ---
    px(ctx, 93, 71, 29, 22, '#030712');
    // Rotating 3D wireframe polygon
    const rot = time * 0.0022;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const cx = 107;
    const cy = 81;
    const r1 = 8;
    const r2 = 4;
    const p1x = cx + cosR * r1;
    const p1y = cy + sinR * r2;
    const p2x = cx - sinR * r1;
    const p2y = cy + cosR * r2;
    const p3x = cx - cosR * r1;
    const p3y = cy - sinR * r2;
    const p4x = cx + sinR * r1;
    const p4y = cy - cosR * r2;

    ctx.strokeStyle = '#00f5ff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.lineTo(p4x, p4y);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = '#ff2a9d';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(p1x, p1y);
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(p2x, p2y);
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(p3x, p3y);
    ctx.moveTo(cx, cy - 8);
    ctx.lineTo(p4x, p4y);
    ctx.stroke();

    // 60 FPS counter
    px(ctx, 95, 73, 5, 2, '#4ade80');
  } else if (pcMode === 3) {
    // --- MODE 3: Build Stream Terminal ---
    px(ctx, 93, 71, 29, 22, '#050a06');
    const termScroll = Math.floor(time / 200) % 4;
    px(ctx, 95, 74 + termScroll, 12, 1.5, '#4ade80');
    px(ctx, 95, 78 + termScroll, 16, 1.5, '#22c55e');
    px(ctx, 95, 82 + termScroll, 20, 1.5, '#16a34a');
    px(ctx, 95, 87, 14, 2, '#86efac');
    // Terminal Spinner: | / - \
    const spinChars = ['|', '/', '-', '\\'];
    const spinIdx = Math.floor(time / 150) % 4;
    if (spinIdx === 0) px(ctx, 117, 86, 1, 3, '#4ade80');
    else if (spinIdx === 1) { px(ctx, 116, 88, 1, 1, '#4ade80'); px(ctx, 118, 86, 1, 1, '#4ade80'); }
    else if (spinIdx === 2) px(ctx, 116, 87, 3, 1, '#4ade80');
    else { px(ctx, 116, 86, 1, 1, '#4ade80'); px(ctx, 118, 88, 1, 1, '#4ade80'); }
  } else {
    // --- MODE 4: 2D Dino Runner Mini-Game (Realistic Ground Running & Timed Obstacle Jump) ---
    // Dark retro canvas
    px(ctx, 93, 71, 29, 22, '#071824');
    // Ground line
    px(ctx, 94, 88, 27, 1, '#1e3a5f');

    // Obstacle & Jump Cycle (2400ms per obstacle)
    const dinoCycle = time % 2400;
    // Obstacle (サボテン) moves from right (x: 126) to left (x: 86)
    const obstX = 126 - (dinoCycle / 2400) * 40;

    // Player Jump timing:
    // When dinoCycle < 1200 or > 1720: Grounded & Running (waiting for obstacle)
    // When dinoCycle 1200..1720 (520ms): Jumps cleanly over approaching obstacle!
    const isJumping = (dinoCycle >= 1200 && dinoCycle <= 1720);
    let jumpY = 0;
    if (isJumping) {
      const jumpP = (dinoCycle - 1200) / 520; // 0.0 to 1.0
      jumpY = Math.sin(jumpP * Math.PI) * 7.5;
    }

    // Moving ground dashes (speed lines)
    const groundDash = Math.floor(time / 70) % 5;
    px(ctx, 95 + groundDash, 89, 2, 1, '#22d3ee');
    px(ctx, 105 + groundDash, 89, 2, 1, '#22d3ee');
    px(ctx, 115 + groundDash, 89, 2, 1, '#22d3ee');

    // Draw Cactus / Wood Obstacle
    if (obstX >= 94 && obstX <= 121) {
      px(ctx, obstX, 84, 2, 4, '#22c55e'); // Main stem
      px(ctx, obstX - 1, 85, 1, 2, '#16a34a'); // Left arm
      px(ctx, obstX + 2, 84, 1, 2, '#16a34a'); // Right arm
    }

    // Draw Dino Runner Character at x = 100
    const dinoBaseY = 82 - jumpY;
    // Dino Head & Snout
    px(ctx, 102, dinoBaseY, 3, 2, '#38bdf8');
    px(ctx, 104, dinoBaseY + 1, 1, 1, '#ffffff'); // Eye
    // Dino Neck & Body
    px(ctx, 100, dinoBaseY + 2, 4, 3, '#0284c7');
    px(ctx, 99, dinoBaseY + 3, 1, 1, '#0284c7'); // Little tail
    // Dino Tiny Arms
    px(ctx, 103, dinoBaseY + 3, 1.5, 1, '#38bdf8');
    // Dino Legs:
    if (isJumping) {
      // Jump pose: legs tucked backwards
      px(ctx, 100, dinoBaseY + 5, 1.5, 1.5, '#0369a1');
      px(ctx, 102, dinoBaseY + 5, 1.5, 1.5, '#0369a1');
    } else {
      // Ground running: alternating legs
      const runStep = Math.floor(time / 90) % 2;
      if (runStep === 0) {
        px(ctx, 100, dinoBaseY + 5, 1.5, 1.5, '#0369a1');
        px(ctx, 102, dinoBaseY + 5, 1.5, 0.5, '#0369a1');
      } else {
        px(ctx, 100, dinoBaseY + 5, 1.5, 0.5, '#0369a1');
        px(ctx, 102, dinoBaseY + 5, 1.5, 1.5, '#0369a1');
      }
    }

    // Score HUD: "HI 0048" style counting up with time
    px(ctx, 95, 73, 8, 1.5, '#67e8f9');
    px(ctx, 105, 73, 10, 1.5, '#e0f2fe');
  }

  // RIGHT DESK CODE MONITOR (Sized to leave clean dark negative space in front of developer's face profile)
  px(ctx, 129, 68, 19, 28, '#3f395e');
  px(ctx, 131, 71, 15, 22, '#0f172a');
  px(ctx, 133, 74, 9, 1.5, '#22d3ee');
  px(ctx, 133, 78, 11, 1.5, '#4ade80');
  px(ctx, 133, 82, 7, 1.5, '#22d3ee');
  px(ctx, 133, 86, 10, 1.5, '#f472b6');

  // Steaming Coffee Mug on Desk (With ceramic handle, rim highlight & Sine-Wave Steam)
  px(ctx, 126, 97, 5, 6, '#e11d48'); // Mug body
  px(ctx, 126, 97, 1.5, 6, '#fb7185'); // Left ceramic highlight
  px(ctx, 130, 97, 1, 6, '#9f1239'); // Right shade
  px(ctx, 131, 98, 2, 1, '#f43f5e'); // Handle top
  px(ctx, 132, 99, 1, 2, '#f43f5e'); // Handle outer loop
  px(ctx, 131, 101, 2, 1, '#be123c'); // Handle bottom
  px(ctx, 127, 97, 3, 1, '#451a03'); // Dark coffee surface
  const steamHeightScale = 1 + coffeeSteamPulse * 1.5;
  for (let s = 0; s < 3; s++) {
    const steamT = (time * 0.0022 + s * 0.75) % 2.4;
    const steamY = 95 - steamT * 4.2 * steamHeightScale;
    const steamX = 127.5 + Math.sin(steamT * 4 + s) * (1.6 * (1 + coffeeSteamPulse * 0.8));
    const steamAlpha = Math.max(0, (0.65 - steamT * 0.25) * (1 + coffeeSteamPulse * 0.5));
    px(ctx, steamX, steamY, 1.5, 2, `rgba(255, 255, 255, ${steamAlpha})`);
  }

  // Desk Surface, Mechanical Keyboard, Mouse & Under-Desk PC Tower
  px(ctx, 82, 103, 78, 4, '#2e294e'); // Desk tabletop
  px(ctx, 82, 103, 78, 1.2, '#67e8f9'); // Cyan monitor reflection on desk edge
  px(ctx, 82, 107, 78, 1, '#19152c'); // Desk underside bevel
  // Mechanical Keyboard with sculpted keycaps & subtle RGB underglow
  px(ctx, 96, 100, 22, 3, '#475569'); // Keyboard frame
  px(ctx, 97, 99, 20, 1.5, '#cbd5e1'); // Keycap row
  px(ctx, 100, 99, 1, 1.5, '#334155'); // Key separation gaps
  px(ctx, 104, 99, 1, 1.5, '#334155');
  px(ctx, 109, 99, 1, 1.5, '#334155');
  px(ctx, 113, 99, 1, 1.5, '#334155');
  px(ctx, 96, 102.2, 22, 0.8, '#00f5ff'); // Cyan underglow strip
  // Mouse & Mousepad
  px(ctx, 119, 102, 6, 1, '#0f172a'); // Mousepad
  px(ctx, 120, 100, 4, 2, '#94a3b8'); // Mouse body
  px(ctx, 120.5, 100, 1, 1, '#00f5ff'); // Scroll wheel LED
  // Desk Left Leg & Compact Under-Desk PC Subwoofer (leaves clean negative space for human legs!)
  px(ctx, 85, 108, 5, 40, '#18142b');
  px(ctx, 90, 108, 1, 40, '#251f42');
  px(ctx, 93, 111, 21, 35, '#141124'); // Compact PC case
  px(ctx, 95, 113, 17, 31, '#1b1730');
  px(ctx, 97, 116, 13, 2, '#0d0b18'); // Drive bay 1
  px(ctx, 97, 120, 13, 2, '#0d0b18'); // Drive bay 2
  px(ctx, 98, 125, 2, 2, '#ef4444'); // HDD LED
  px(ctx, 102, 125, 2, 2, '#22c55e'); // Power LED

  // Retro Articulated Desk Lamp (電気スタンド)
  px(ctx, 77, 98, 8, 4, '#1e293b'); // Base
  px(ctx, 79, 97, 4, 2, '#d97706'); // Brass trim
  px(ctx, 80, 85, 2, 12, '#475569'); // Vertical stem
  px(ctx, 77, 85, 5, 2, '#334155'); // Swivel joint
  px(ctx, 74, 80, 8, 5, '#1e293b'); // Lamp shade hood
  px(ctx, 74, 84, 8, 2, '#fbbf24'); // Lamp rim
  // Power LED / switch dot on base
  const lampSwitchGlow = (roomLightMode === 'focus') ? '#fbbf24' : '#64748b';
  px(ctx, 80, 99, 2, 2, lampSwitchGlow);

  // Lamp Bulb & Conical Light Pool
  if (roomLightMode === 'focus') {
    px(ctx, 76, 85, 4, 3, '#fef08a');
    ctx.save();
    const lampCone = ctx.createRadialGradient(78, 86, 2, 85, 106, 36);
    lampCone.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
    lampCone.addColorStop(0.5, 'rgba(251, 191, 36, 0.22)');
    lampCone.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = lampCone;
    ctx.beginPath();
    ctx.moveTo(74, 86);
    ctx.lineTo(118, 108);
    ctx.lineTo(60, 108);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    px(ctx, 76, 85, 4, 2, '#fde68a');
    px(ctx, 72, 88, 16, 14, 'rgba(254, 240, 138, 0.08)');
  }

  // ====================================================================
  // G. BACKGROUND SERVER RACK / CABINET (Positioned cleanly behind chair)
  // ====================================================================
  px(ctx, 162, 43, 33, 98, '#212740');
  px(ctx, 165, 46, 27, 92, '#161b2e');
  // Top Marquee positioned at y=46 (well above developer's head so it never looks like a hat)
  px(ctx, 165, 46, 27, 6, '#be185d');
  px(ctx, 168, 48, 21, 2, '#fbcfe8');
  // Recessed Dark Glass & Status Bay
  px(ctx, 168, 56, 21, 24, '#0c1322');
  px(ctx, 174, 59, 12, 2, '#22c55e');
  px(ctx, 174, 64, 10, 2, '#38bdf8');
  px(ctx, 174, 69, 13, 2, '#eab308');

  // ====================================================================
  // H. DEVELOPER CHARACTER IN GAMING CHAIR + SLEEPING PIXEL CAT
  // Developer restored to the nostalgic retro 8-bit base (anonymous silhouette
  // with charming mottari feel), paired with clear recognizable 2 human legs
  // with knee articulation & detailed sneakers. Cat retains tabby design without white chin.
  // ====================================================================

  // --- 1. Ergonomic Gaming Chair (Backrest & Seat Base) ---
  px(ctx, 173, 68, 19, 52, '#1a162b'); // Outer backrest
  px(ctx, 176, 71, 13, 46, '#2b2442'); // Inner cushion
  px(ctx, 155, 114, 33, 8, '#1a162b'); // Seat cushion
  px(ctx, 158, 100, 16, 4, '#383054'); // Padded armrest

  // --- 2. Developer Back Leg (Left / Farther leg in deeper denim shade) ---
  px(ctx, 133, 115, 22, 6, '#172e52'); // Back thigh
  px(ctx, 128, 116, 6, 6, '#172e52');  // Back knee bend
  px(ctx, 127, 122, 6, 12, '#142847'); // Back shin/calf
  px(ctx, 126, 134, 6.5, 2, '#234270'); // Back rolled denim cuff
  px(ctx, 127, 136, 4, 2, '#cbd5e1'); // Back sock
  px(ctx, 122, 138, 9, 3, '#cbd5e1');  // Back shoe upper
  px(ctx, 119, 139, 3, 2, '#e2e8f0');  // Back toe box
  px(ctx, 124, 139, 4, 1, '#38bdf8');  // Cyan accent
  px(ctx, 119, 141, 12, 1.5, '#475569'); // Back sole

  // --- 3. Developer Torso, Red Hoodie Sleeve & Typing Arm (Nostalgic retro style) ---
  const typeBob = Math.floor(time / 180) % 2;
  px(ctx, 156, 84, 22, 33, '#271f3d'); // Retro dark torso / hoodie
  px(ctx, 146, 90 + typeBob, 16, 8, '#eab396'); // Blocky typing arm
  px(ctx, 155, 86, 9, 14, '#f43f5e'); // Red hoodie sleeve

  // --- 4. Developer Front Leg (Right / Closer leg with clear knee & cuff articulation) ---
  px(ctx, 141, 115, 22, 7, '#254c80'); // Front thigh
  px(ctx, 141, 115, 18, 1.5, '#3b6fa8'); // Thigh monitor highlight
  px(ctx, 138, 116, 6, 6, '#254c80');  // Front knee cap
  px(ctx, 138, 116, 4, 2, '#3b6fa8');  // Knee highlight
  px(ctx, 139, 122, 6.5, 13, '#254c80'); // Front shin (clean 6px gap from back leg)
  px(ctx, 139, 122, 1.5, 13, '#3b6fa8'); // Shin highlight edge
  px(ctx, 140, 129, 5.5, 7, '#1f416e'); // Lower calf tapering to ankle
  px(ctx, 139, 136, 6.5, 2, '#3b6fa8'); // Rolled denim cuff
  px(ctx, 140.5, 138, 4, 2, '#f1f5f9'); // White sock
  // Front detailed street sneaker
  px(ctx, 139, 140, 7, 3, '#f8fafc');  // Heel
  px(ctx, 136, 141, 4, 2, '#ffffff');  // Midfoot
  px(ctx, 133, 141.5, 3, 2, '#e2e8f0'); // Rounded toe cap
  px(ctx, 137, 140, 2, 1, '#94a3b8');  // Laces
  px(ctx, 139, 141.5, 4, 1.2, '#f43f5e'); // Crimson accent
  px(ctx, 133, 143.5, 13, 1.5, '#cbd5e1'); // Midsole
  px(ctx, 133, 144.8, 13, 1, '#334155'); // Dark tread

  // --- 5. Developer Head & Glowing Pink Headphones (Original retro 8-bit blocky head) ---
  px(ctx, 158, 65, 16, 16, '#eab396'); // Clean retro head (anonymous developer silhouette)
  px(ctx, 159, 62, 16, 8, '#3b251e');  // Retro hair volume
  px(ctx, 165, 64, 5, 12, '#1e1b2e');  // Headphone arch
  px(ctx, 163, 70, 7, 7, '#ff2a9d');   // Glowing pink square ear cup

  // --- 6. Chair Stand, Center Cylinder & Casters ---
  px(ctx, 170, 122, 5, 20, '#12101f'); // Center post
  px(ctx, 156, 142, 33, 4, '#1f1b33'); // 5-star base
  px(ctx, 156, 146, 4, 4, '#090812');  // Caster 1
  px(ctx, 171, 146, 4, 4, '#090812');  // Caster 2
  px(ctx, 185, 146, 4, 4, '#090812');  // Caster 3

  // End roomShiftX transform before positioning cat with catShiftX
  ctx.restore();

  // --- 7. Sleeping Tabby Cat on Cozy Woven Mat (Without white chin patch) ---
  ctx.save();
  ctx.translate(layout.catShiftX, 0);
  const catBreath = Math.floor(time / 700) % 2;
  // Cozy woven floor mat underneath cat
  px(ctx, 198, 148, 39, 5, '#101424'); // Mat floor shadow
  px(ctx, 199, 147, 37, 5, '#3b2d54'); // Mat outer border
  px(ctx, 201, 148, 33, 3, '#4c3a6e'); // Mat inner weave
  px(ctx, 204, 149, 27, 1, '#624d8a'); // Woven stitch texture
  // Curled sleeping body dome
  px(ctx, 210, 142, 21, 7, '#6e5240'); // Lower body base
  px(ctx, 211, 138 + catBreath, 19, 6, '#856550'); // Mid body arch
  px(ctx, 214, 136 + catBreath, 13, 3, '#9c7860'); // Rounded upper back dome
  px(ctx, 216, 136 + catBreath, 9, 1, '#b89278');  // Fur top sheen
  // Tabby stripes on back
  px(ctx, 217, 137 + catBreath, 2, 4, '#4f392c');
  px(ctx, 221, 137 + catBreath, 2, 5, '#4f392c');
  px(ctx, 225, 138 + catBreath, 2, 4, '#4f392c');
  px(ctx, 212, 147, 18, 2, '#4a3528'); // Belly shadow
  // Cat Head (Natural tabby brown cheeks & chin, NO white chin patch!)
  px(ctx, 205, 138, 10, 2, '#9c7860'); // Head crown
  px(ctx, 203, 140, 13, 8, '#856550'); // Full rounded head & chin (warm fur color)
  px(ctx, 209, 138, 2, 2, '#4f392c');  // Forehead tabby mark
  // Pointed Triangular Left Ear & Pink Inner Ear
  px(ctx, 203, 137, 4, 2, '#6e5240');
  px(ctx, 203, 135, 3, 2, '#6e5240');
  px(ctx, 203, 134, 1.5, 1, '#4f392c'); // Pointed ear tip
  px(ctx, 204, 136, 2, 2, '#fda4af');   // Pink inner ear
  // Pointed Triangular Right Ear & Pink Inner Ear
  px(ctx, 212, 137, 4, 2, '#6e5240');
  px(ctx, 213, 135, 3, 2, '#6e5240');
  px(ctx, 214.5, 134, 1.5, 1, '#4f392c'); // Pointed ear tip
  px(ctx, 213, 136, 2, 2, '#fda4af');     // Pink inner ear
  // Sleeping Eyes, Pink Nose & Whiskers
  px(ctx, 205, 142, 3, 1, '#271c18');   // Closed left eye
  px(ctx, 204, 141.5, 1, 1, '#271c18'); // Left eyelash curve
  px(ctx, 211, 142, 3, 1, '#271c18');   // Closed right eye
  px(ctx, 214, 141.5, 1, 1, '#271c18'); // Right eyelash curve
  px(ctx, 208.5, 143.5, 2, 1.5, '#fb7185'); // Tiny pink nose
  px(ctx, 201, 143, 2, 0.8, '#cbd5e1'); // Left whiskers
  px(ctx, 201, 144.8, 2, 0.8, '#cbd5e1');
  px(ctx, 216, 143, 2, 0.8, '#cbd5e1'); // Right whisker
  // Front Paws (Soft natural fur tone)
  px(ctx, 203, 147, 4, 2, '#786252'); // Left paw
  px(ctx, 204.5, 147.5, 1, 1.5, '#57463b'); // Paw toe line
  px(ctx, 209, 147, 4, 2, '#786252'); // Right paw
  px(ctx, 210.5, 147.5, 1, 1.5, '#57463b'); // Paw toe line
  // Curled Tail wrapping around back
  px(ctx, 229, 145, 5, 3, '#5c4333');
  px(ctx, 232, 142 - catBreath * 0.5, 3, 4, '#6e5240');
  px(ctx, 233, 140 - catBreath * 0.5, 2.5, 2, '#6e5240');

  // Tiny floating pixel "Zzz" above sleeping cat
  const zPhase = Math.floor(time / 550) % 3;
  if (zPhase >= 1) px(ctx, 220, 129, 3, 2, 'rgba(0, 245, 255, 0.65)');
  if (zPhase === 2) px(ctx, 225, 124, 4, 2, 'rgba(255, 42, 157, 0.7)');
  ctx.restore();

  // Ambient Focus Lighting: In focus mode, gently dim the room surroundings for a cozy midnight feel
  if (roomLightMode === 'focus') {
    ctx.save();
    ctx.fillStyle = 'rgba(5, 7, 16, 0.40)';
    ctx.fillRect(0, 0, winX, 180);
    // Soft radial spotlight cut out around the desk lamp and keyboard
    const spotX = 92 + layout.roomShiftX;
    const focusSpot = ctx.createRadialGradient(spotX, 92, 12, spotX, 92, 90);
    focusSpot.addColorStop(0, 'rgba(0, 0, 0, 0)');
    focusSpot.addColorStop(1, 'rgba(5, 7, 16, 0.35)');
    ctx.fillStyle = focusSpot;
    ctx.fillRect(Math.max(0, 45 + layout.roomShiftX), 45, 145, 100);
    ctx.restore();
  }
}

/**
 * ====================================================================
 * 4. OUTER BLURRED BACKDROP RENDERER (Desktop Presentation)
 * ====================================================================
 */
function drawOuterBackdrop() {
  const bgCanvas = document.getElementById('outer-bg-canvas');
  if (!bgCanvas) return;
  const ctx = bgCanvas.getContext('2d');
  const w = bgCanvas.width;
  const h = bgCanvas.height;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0c0b18');
  grad.addColorStop(0.5, '#101324');
  grad.addColorStop(1, '#090812');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Left blurred arcade cabinet silhouette
  ctx.fillStyle = '#1f1638';
  ctx.fillRect(0, 220, 210, 620);
  ctx.fillStyle = '#ff2a9d';
  ctx.fillRect(28, 250, 120, 42);
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(25, 340, 115, 130);
  ctx.fillStyle = '#a5f3fc';
  ctx.fillRect(42, 360, 80, 90);

  // Right blurred skyscrapers & bottom-right transmission echo
  ctx.fillStyle = '#122036';
  ctx.fillRect(w - 220, 120, 120, 480);
  ctx.fillStyle = '#172a45';
  ctx.fillRect(w - 110, 210, 95, 420);

  ctx.strokeStyle = '#ff00a0';
  ctx.lineWidth = 4;
  ctx.strokeRect(w - 230, h - 205, 195, 105);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(w - 210, h - 280, 160, 14);
  ctx.fillRect(w - 210, h - 180, 150, 12);
}

/**
 * ====================================================================
 * 5. INTERACTIVE UI HANDLERS, MODALS & EASTER EGGS
 * ====================================================================
 */
let toastTimer = null;
function showRetroToast(msg) {
  const toast = document.getElementById('retro-toast');
  const text = document.getElementById('retro-toast-text');
  text.textContent = msg;
  toast.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = 'none';
  }, 2800);
}

const modalBackdrop = document.getElementById('retro-modal-backdrop');
const modalContent = document.getElementById('retro-modal-content');
let lastModalTrigger = null;

function focusModalFirstElement() {
  const focusable = modalContent.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
  if (focusable.length > 0) {
    focusable[0].focus();
  }
}

function closeRetroModal() {
  modalBackdrop.classList.remove('open');
  if (typeof syncAnimationLoop === 'function') syncAnimationLoop();
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
    lastModalTrigger = null;
  }
}

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeRetroModal();
});

// Safe DOM Builder Helper (avoids raw innerHTML & inline event handlers)
function createEl(tag, options, children) {
  const el = document.createElement(tag);
  if (options) {
    if (options.id) el.id = options.id;
    if (options.className) el.className = options.className;
    if (options.text !== undefined) el.textContent = options.text;
    if (options.style) el.style.cssText = options.style;
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    }
    if (options.onClick) el.addEventListener('click', options.onClick);
  }
  if (Array.isArray(children)) {
    children.forEach((child) => {
      if (child) el.appendChild(child);
    });
  }
  return el;
}

function createModalCloseButton(label, isIcon) {
  return createEl('button', {
    text: label,
    style: isIcon
      ? 'background:#1c1e2b; border:1px solid #35394f; color:#fff; width:30px; height:30px; border-radius:4px; cursor:pointer; font-size:15px;'
      : 'background:#1b1d29; border:1px solid #34384c; color:#cbd5e1; font-family:var(--font-pixel-jp); padding:8px 16px; border-radius:5px; cursor:pointer;',
    attrs: isIcon ? { type: 'button', 'aria-label': 'モーダルを閉じる' } : { type: 'button' },
    onClick: closeRetroModal,
  });
}

// Open Single Cartridge ROM Details Modal
function openCartridgeModal(gameId) {
  const g = FEATURED_CARTRIDGES[gameId];
  if (!g) return;
  lastModalTrigger = document.activeElement;
  play8BitSound('select');

  const header = createEl('div', {
    style: 'display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid #282c3e; padding-bottom:12px; margin-bottom:16px;',
  }, [
    createEl('div', null, [
      createEl('div', { text: `${g.code} // ${g.badge}`, style: `font-size:11px; color:${g.color}; letter-spacing:1px;` }),
      createEl('h3', { id: 'retro-modal-title', text: g.enTitle, style: 'margin:4px 0 2px 0; font-size:22px; color:#ffffff; letter-spacing:0.6px;' }),
      createEl('div', { text: g.jpTitle, style: 'font-family:var(--font-pixel-jp); font-size:14px; color:#00f5ff;' }),
    ]),
    createModalCloseButton('×', true),
  ]);

  const badges = createEl('div', {
    style: 'display:flex; flex-wrap:wrap; gap:10px; margin-bottom:14px; font-family:var(--font-pixel-jp); font-size:11.5px;',
  }, [
    createEl('span', { text: `ジャンル: ${g.genre}`, style: 'background:#1a1d2b; border:1px solid #2e334d; padding:4px 10px; border-radius:4px; color:#e2e8f0;' }),
    createEl('span', { text: g.device, style: 'background:#13262e; border:1px solid #00f5ff; padding:4px 10px; border-radius:4px; color:#00f5ff;' }),
  ]);

  const desc = createEl('p', {
    text: g.desc,
    style: 'font-family:var(--font-pixel-jp); font-size:13.5px; line-height:1.75; color:#cbd5e1; margin:0 0 20px 0;',
  });

  const safeHref = window.CornerNeighborShell && window.CornerNeighborShell.isSafeNavigationUrl(g.url) ? g.url : '/minigames.html';
  const playLink = createEl('a', {
    className: 'btn-neon-play',
    text: '🕹️ INSERT COIN — 今すぐ遊ぶ ▸',
    style: 'text-decoration:none; display:inline-flex; align-items:center; gap:6px; font-family:var(--font-pixel-jp);',
    attrs: { href: safeHref, target: '_blank', rel: 'noopener' },
  });

  const actions = createEl('div', {
    style: 'display:flex; flex-wrap:wrap; gap:12px; justify-content:flex-end;',
  }, [createModalCloseButton('閉じる', false), playLink]);

  modalContent.replaceChildren(header, badges, desc, actions);
  modalBackdrop.classList.add('open');
  if (typeof syncAnimationLoop === 'function') syncAnimationLoop();
  setTimeout(focusModalFirstElement, 20);
}

// Open All 9 Corner Neighbor Mini-Games Archive Modal
function openAllGamesModal() {
  lastModalTrigger = document.activeElement;
  play8BitSound('select');

  const header = createEl('div', {
    style: 'display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #282c3e; padding-bottom:12px; margin-bottom:14px;',
  }, [
    createEl('div', null, [
      createEl('div', { text: 'CORNER NEIGHBOR ARCADE DECK', style: 'font-size:11px; color:#ff2a9d; letter-spacing:1px;' }),
      createEl('h3', { id: 'retro-modal-title', text: '世界の端っこで作ったミニゲーム全9作品', style: 'margin:2px 0 0 0; font-family:var(--font-pixel-jp); font-size:18px; color:#ffffff;' }),
    ]),
    createModalCloseButton('×', true),
  ]);

  const grid = createEl('div', {
    style: 'display:grid; grid-template-columns: repeat(auto-fill, minmax(215px, 1fr)); gap:11px; margin-bottom:16px;',
  }, ALL_MINI_GAMES.map((item, idx) => {
    const safeHref = window.CornerNeighborShell && window.CornerNeighborShell.isSafeNavigationUrl(item.url) ? item.url : '/minigames.html';
    const card = createEl('a', {
      style: 'text-decoration:none; background:#181a26; border:1.5px solid #2b2f44; border-radius:6px; padding:11px 12px; display:flex; flex-direction:column; justify-content:space-between; gap:8px; transition:all 0.15s;',
      attrs: { href: safeHref, target: '_blank', rel: 'noopener' },
    }, [
      createEl('div', null, [
        createEl('div', {
          style: `display:flex; justify-content:space-between; align-items:center; font-size:10px; color:${item.color}; margin-bottom:3px;`,
        }, [
          createEl('span', { text: `ROM #0${idx + 1} // ${item.en}` }),
          createEl('span', { text: item.device }),
        ]),
        createEl('div', { text: item.jp, style: 'font-family:var(--font-pixel-jp); font-size:13.5px; color:#ffffff; font-weight:bold;' }),
      ]),
      createEl('div', {
        style: 'display:flex; justify-content:space-between; align-items:center; font-family:var(--font-pixel-jp); font-size:10.5px; color:#8c93ab; border-top:1px solid #232638; padding-top:6px;',
      }, [
        createEl('span', { text: item.tag }),
        createEl('span', { text: 'PLAY ▸', style: 'color:#00f5ff;' }),
      ]),
    ]);
    card.addEventListener('mouseenter', () => { card.style.borderColor = item.color; });
    card.addEventListener('mouseleave', () => { card.style.borderColor = '#2b2f44'; });
    return card;
  }));

  const footer = createEl('div', {
    style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid #26293a; padding-top:12px; font-family:var(--font-pixel-jp); font-size:12px;',
  }, [
    createEl('div', { style: 'display:flex; gap:12px;' }, [
      createEl('a', { text: '▸ 作品集 (PORTFOLIO)', style: 'color:#00f5ff; text-decoration:none;', attrs: { href: '/portfolio.html' } }),
      createEl('a', { text: '▸ メンバー紹介 (MEMBERS)', style: 'color:#ff2a9d; text-decoration:none;', attrs: { href: '/members.html' } }),
      createEl('a', { text: '▸ サークル紹介 (ABOUT)', style: 'color:#fbbf24; text-decoration:none;', attrs: { href: '/aboutus.html' } }),
    ]),
    createModalCloseButton('閉じる', false),
  ]);

  modalContent.replaceChildren(header, grid, footer);
  modalBackdrop.classList.add('open');
  if (typeof syncAnimationLoop === 'function') syncAnimationLoop();
  setTimeout(focusModalFirstElement, 20);
}

// Cartridge Buttons Event Listeners (Click & Keyboard)
document.querySelectorAll('[data-game-id]').forEach(el => {
  const handleCartridgeTrigger = (e) => {
    e.stopPropagation();
    const gameId = el.getAttribute('data-game-id');
    const action = el.getAttribute('data-action');
    const g = FEATURED_CARTRIDGES[gameId];
    if (!g) return;

    if (action === 'play') {
      const shellApi = window.CornerNeighborShell;
      const isSafe = shellApi && typeof shellApi.isSafeNavigationUrl === 'function'
        ? shellApi.isSafeNavigationUrl(g.url)
        : typeof g.url === 'string' && g.url.startsWith('/') && !g.url.startsWith('//');
      if (!isSafe) return;
      play8BitSound('coin');
      showRetroToast(`🪙 [起動] 『${g.jpTitle}』を起動中...`);
      setTimeout(() => {
        window.location.assign(g.url);
      }, 140);
    } else {
      openCartridgeModal(gameId);
    }
  };

  el.addEventListener('click', handleCartridgeTrigger);
  if (el.tagName !== 'BUTTON' && el.tagName !== 'A') {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCartridgeTrigger(e);
      }
    });
  }
});

// Safe Element Listener Helper
function addListenerSafe(id, evt, handler) {
  const el = document.getElementById(id);
  if (el) el.addEventListener(evt, handler);
}

// Header & Quick Archive CTA Buttons (Opens All Games Modal)
['btn-play-now', 'btn-play-now-mobile', 'btn-play-now-drawer', 'btn-open-archive', 'btn-new-tab'].forEach(id => {
  addListenerSafe(id, 'click', openAllGamesModal);
});

// Hero Banner "ゲームを遊ぶ ▼" Dedicated Smooth Scroll to Cartridges Section
const btnEnterBase = document.getElementById('btn-enter-base');
if (btnEnterBase) {
  btnEnterBase.addEventListener('click', (e) => {
    e.preventDefault();
    play8BitSound('select');
    const gamesSec = document.getElementById('games');
    if (gamesSec) {
      gamesSec.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  });
}

// Keep hero canvas resolution synchronized with responsive desktop/mobile layout
syncHeroCanvasResolution();
window.addEventListener('resize', syncHeroCanvasResolution);
if (heroCompactMedia && typeof heroCompactMedia.addEventListener === 'function') {
  heroCompactMedia.addEventListener('change', syncHeroCanvasResolution);
}

// Interactive Physical Environment Objects inside Hero Canvas (Tap to interact)
let catBubbleTimer = null;
const heroInteractHint = document.getElementById('hero-interact-hint');
let heroHintTimer = null;

function dismissHeroHint() {
  if (heroHintTimer) {
    clearTimeout(heroHintTimer);
    heroHintTimer = null;
  }
  if (heroInteractHint && !heroInteractHint.classList.contains('is-hidden')) {
    heroInteractHint.classList.add('is-hidden');
  }
  try {
    sessionStorage.setItem('cn_hero_hint_seen', '1');
  } catch (_) {}
}

if (heroInteractHint) {
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem('cn_hero_hint_seen') === '1';
  } catch (_) {}
  if (alreadySeen) {
    heroInteractHint.classList.add('is-hidden');
  } else {
    heroHintTimer = setTimeout(dismissHeroHint, 5500);
  }
}

if (heroCanvas) {
  heroCanvas.addEventListener('click', (e) => {
    dismissHeroHint();
    const rect = heroCanvas.getBoundingClientRect();
    const layout = getActiveHeroLayout();
    const isCompact = layout.mode === 'compact';
    const shellApi = window.CornerNeighborShell;

    let canvasX;
    let canvasY;
    if (shellApi && typeof shellApi.mapCanvasPointer === 'function') {
      const mapped = shellApi.mapCanvasPointer({
        clientX: e.clientX,
        clientY: e.clientY,
        rect,
        canvasWidth: layout.width,
        canvasHeight: layout.height,
        fit: isCompact ? 'contain' : 'cover',
        objectPositionX: 0.5,
        objectPositionY: 0.5,
      });
      if (!mapped.inBounds) return;
      canvasX = mapped.x;
      canvasY = mapped.y;
    } else {
      canvasX = ((e.clientX - rect.left) / rect.width) * layout.width;
      canvasY = ((e.clientY - rect.top) / rect.height) * layout.height;
    }

    const redrawIfReduced = () => {
      if (typeof drawHeroPixelScene === 'function' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        drawHeroPixelScene(performance.now());
      }
    };

    const target = shellApi && typeof shellApi.detectHeroHitTarget === 'function'
      ? shellApi.detectHeroHitTarget(canvasX, canvasY, layout)
      : 'room';

    if (target === 'fan') {
      fanRunning = !fanRunning;
      play8BitSound('switch_click');
      showRetroToast(fanRunning ? '🌀 換気扇を ON にしました' : '🌀 換気扇を停止しました');
      redrawIfReduced();
      return;
    }

    if (target === 'lamp') {
      roomLightMode = (roomLightMode === 'cozy' ? 'focus' : 'cozy');
      play8BitSound('switch_click');
      showRetroToast(roomLightMode === 'cozy' ? '💡 暖色リラックス照明に切替' : '💡 集中モード照明に切替');
      redrawIfReduced();
      return;
    }

    if (target === 'coffee') {
      coffeeSteamPulse = 1.0;
      play8BitSound('cup_tap');
      showRetroToast('☕ 深夜のホットコーヒーでひと息...');
      redrawIfReduced();
      return;
    }

    if (target === 'monitor') {
      const cur = (manualCrtMode !== null) ? manualCrtMode : (Math.floor(performance.now() / 5000) % 5);
      manualCrtMode = (cur + 1) % 5;
      play8BitSound('select');
      showRetroToast(`🖥️ 開発モニター表示をモード ${manualCrtMode + 1} に切替`);
      redrawIfReduced();
      return;
    }

    if (target === 'rack') {
      cartridgeRackPulse = 1.0;
      manualCrtMode = 4; // Display game test mode on CRT
      play8BitSound('tape_rewind');
      showRetroToast('📼 カセットを装填！開発モニターでテスト起動');
      redrawIfReduced();
      return;
    }

    if (target === 'cat') {
      if (!catBubbleTimer) {
        play8BitSound('cat');
      }
      const bubble = document.getElementById('cat-bubble');
      if (bubble) {
        const phrases = [
          '🐾 ゴロゴロ… 世界の端っこで開発中ニャ',
          '🐾 ニャー… 今日も深夜の作業、お疲れ様ニャ',
          '🐾 Zzz… 新作カセットのデバッグ夢見てるニャ',
          '🐾 カシャッ！カセットを入れ替えて遊ぶニャ！',
          '🐾 開発室の味噌ラーメン、一口欲しいニャ…🍜',
          '🐾 0.01秒の見切り一閃、猫パンチなら負けないニャ！🐾',
          '🐾 世界の端っこで待ってるニャ。ゆっくり遊んでいってね',
          '🐾 ふぁ〜あ… 雨音を聞きながらコード書くの、落ち着くニャ'
        ];
        bubble.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.classList.add('visible');
        clearTimeout(catBubbleTimer);
        catBubbleTimer = setTimeout(() => {
          bubble.classList.remove('visible');
          catBubbleTimer = null;
        }, 2800);
      }
      return;
    }

    if (target === 'window') {
      weatherMode = (weatherMode + 1) % 3;
      const weatherNames = ['🌧️ しとしと小雨モード', '☔ 深夜の雨音モード', '⚡ 雷雨モード'];
      if (weatherMode === 2) {
        manualLightning = 1.0;
        play8BitSound('thunder');
      } else {
        play8BitSound('rain_ambient');
      }
      showRetroToast(weatherNames[weatherMode]);
      redrawIfReduced();
      return;
    }

    // Default click elsewhere in room: soft CRT boost pulse (silent, no electronic beep)
    boostPulse = 0.8;
    redrawIfReduced();
  });
}

// Header Brand Rapid-Click Easter Egg ("Corner Neighbor" -> "はじっこぐらし")
let brandClickCount = 0;
let brandClickTimer = null;
let brandFlipping = false;
const brandLink = document.getElementById('header-brand-link');
const brandTitle = document.getElementById('header-brand-title');
const cassetteIcon = document.getElementById('header-cassette-icon');

if (brandLink && brandTitle) {
  brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    brandClickCount++;
    clearTimeout(brandClickTimer);
    brandClickTimer = setTimeout(() => {
      brandClickCount = 0;
    }, 800);

    if (brandClickCount >= 3 && !brandFlipping) {
      brandFlipping = true;
      brandClickCount = 0;
      play8BitSound('tape_rewind');

      if (cassetteIcon) {
        cassetteIcon.classList.remove('cassette-spinning');
        void cassetteIcon.offsetWidth; // force reflow
        cassetteIcon.classList.add('cassette-spinning');
      }

      const origNodes = Array.from(brandTitle.childNodes).map((n) => n.cloneNode(true));
      brandTitle.classList.add('flipped');
      brandTitle.replaceChildren(
        createEl('div', {
          text: 'はじっこ',
          style: 'font-family:var(--font-pixel-jp); font-weight:bold; color:var(--neon-cyan); letter-spacing:1px; font-size:16px;',
        }),
        createEl('div', {
          text: 'ぐらし',
          style: 'font-family:var(--font-pixel-jp); font-weight:bold; color:var(--neon-pink); letter-spacing:1px; font-size:16px;',
        })
      );
      showRetroToast('📼 [REEL REWIND] キュルキュル… はじっこぐらしモード起動！');

      setTimeout(() => {
        brandTitle.classList.remove('flipped');
        brandTitle.replaceChildren(...origNodes);
        brandFlipping = false;
      }, 2400);
    }
  });
}

// Connect shared site-shell.js readability / drawer / back-to-top actions to home SFX
if (window.CornerNeighborShell && typeof window.CornerNeighborShell.setSoundHandler === 'function') {
  window.CornerNeighborShell.setSoundHandler(play8BitSound);
}

// Sound Toggle Buttons
function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  const iconText = sfxEnabled ? '🔊' : '🔇';
  const btnDesktop = document.getElementById('btn-sfx');
  const btnMobile = document.getElementById('btn-sfx-mobile');
  const btnDrawer = document.getElementById('btn-sfx-drawer');
  const iconDesktop = document.getElementById('sfx-icon');
  const iconMobile = document.getElementById('sfx-icon-mobile');

  if (btnDesktop) {
    if (iconDesktop) iconDesktop.textContent = iconText;
    btnDesktop.classList.toggle('sfx-on', sfxEnabled);
    btnDesktop.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
  }
  if (btnMobile) {
    if (iconMobile) iconMobile.textContent = iconText;
    btnMobile.classList.toggle('sfx-on', sfxEnabled);
    btnMobile.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
  }
  if (btnDrawer) {
    btnDrawer.textContent = `${iconText} SFX`;
    btnDrawer.classList.toggle('sfx-on', sfxEnabled);
    btnDrawer.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
  }
  if (sfxEnabled) {
    play8BitSound('coin');
  }
}
addListenerSafe('btn-sfx', 'click', toggleSfx);
addListenerSafe('btn-sfx-mobile', 'click', toggleSfx);
addListenerSafe('btn-sfx-drawer', 'click', toggleSfx);

// Accessible Modal Focus Trap & Escape Handling
window.addEventListener('keydown', (e) => {
  const modal = document.getElementById('retro-modal-backdrop');
  if (modal && modal.classList.contains('open')) {
    if (e.key === 'Escape') {
      closeRetroModal();
      play8BitSound('select');
      return;
    }
    if (e.key === 'Tab') {
      const focusable = modalContent.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (focusable.length > 0) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }
});

// Bottom 3 Hardware Controller Tiles (Click & Keyboard Accessible)
document.querySelectorAll('.hw-tile').forEach((tile) => {
  const activateTile = () => {
    const hw = tile.getAttribute('data-hw');
    play8BitSound('select');
    if (hw === 'dpad') {
      openAllGamesModal();
    } else if (hw === 'axis') {
      window.location.href = '/members.html';
    } else if (hw === 'gamepad') {
      window.location.href = '/aboutus.html';
    }
  };
  tile.addEventListener('click', activateTile);
  tile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activateTile();
    }
  });
});

// ====================================================================
// ATELIER HUB: EMAIL COPY (Clipboard API + Non-blocking Fallback)
// ====================================================================
function copyTextFallback(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed; top:-9999px; left:-9999px; opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

addListenerSafe('btn-copy-mail', 'click', () => {
  const email = 'hajikkogurashi.official@gmail.com';
  const onCopied = () => {
    play8BitSound('select');
    showRetroToast('📋 メールアドレスをコピーしました！');
  };
  const onFallback = () => {
    if (copyTextFallback(email)) {
      onCopied();
    } else {
      showRetroToast(`✉️ ${email}`);
    }
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(onCopied).catch(onFallback);
  } else {
    onFallback();
  }
});

// ====================================================================
// 案A: MINI CRT CONSOLE ENGINE & INTERACTIVE RETRO TV
// ====================================================================
const miniCrtCanvas = document.getElementById('mini-crt-canvas');
let miniCrtCtx = null;
if (miniCrtCanvas) {
  miniCrtCtx = miniCrtCanvas.getContext('2d');
}

let activeCart = 'brake'; // 'brake' | 'mirror' | 'mikiri' | 'duel'
let crtNoiseTimer = 0;
let crtAnimTime = 0;

// Helper to safely load and save CRT scores to localStorage
function loadCrtScore(key, defaultVal) {
  try {
    const v = localStorage.getItem(key);
    if (v !== null) {
      const num = parseFloat(v);
      if (!isNaN(num)) return num;
    }
  } catch (_) {}
  return defaultVal;
}

function saveCrtScore(key, val) {
  try {
    localStorage.setItem(key, String(val));
  } catch (_) {}
}

let crtNewRecordAnim = {
  active: false,
  timer: 0,
  cart: '',
  text: '★ NEW RECORD! ★'
};

function triggerCrtNewRecord(cart, customText) {
  crtNewRecordAnim.active = true;
  crtNewRecordAnim.timer = 150;
  crtNewRecordAnim.cart = cart;
  crtNewRecordAnim.text = customText || '★ NEW RECORD! ★';
  play8BitSound('coin');
  announceA11y(`自己ベスト更新！新記録達成！`);
  showRetroToast(`🏆 [NEW RECORD!] 自己ベスト更新！`);
}

// ==========================================
// 1. BRAKE MINI STATE (スクロール＆プログレスバー搭載チキンレース)
// ==========================================
let brakePhase = 'ready'; // 'ready' | 'accel' | 'braking' | 'stopped' | 'fell'
let brakeCarX = 30; // Global world coordinate
let brakeCarY = 136;
let brakeSpeed = 0;
const BRAKE_CLIFF_X = 2600; // Total world distance (approx 130m)
let brakeCameraX = 0;
let brakeDistance = 0;
let brakeBest = loadCrtScore('cn_crt_best_brake', 0.48); // In meters
let brakeSparks = [];
let brakeSkidMarks = []; // World coordinates { x, y, len }
let brakeVerdict = '';
let brakeTilt = 0;
let brakeFallRotation = 0;
const brakeSignboards = [
  { x: 700, text: 'あと 95m' },
  { x: 1300, text: 'あと 65m' },
  { x: 1900, text: 'あと 35m' },
  { x: 2350, text: '⚠️ DANGER! あと 12m' }
];

function isTouchPrimaryUi() {
  return Boolean(
    window.matchMedia &&
    (window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches)
  );
}

function formatCrtLabel(text) {
  const isTouch = isTouchPrimaryUi();
  const shellApi = window.CornerNeighborShell;
  if (shellApi && typeof shellApi.formatCrtActionText === 'function') {
    return shellApi.formatCrtActionText(text, isTouch);
  }
  if (typeof text !== 'string') return '';
  return isTouch
    ? text.replace(/\bCLICK\b/g, 'TAP').replace(/クリック/g, 'タップ')
    : text.replace(/\bTAP\b/g, 'CLICK').replace(/タップ/g, 'クリック');
}

function setCrtOsdAction(text) {
  const osd = document.getElementById('crt-osd-action');
  if (osd) osd.textContent = formatCrtLabel(text);
}

function resetBrakeMini() {
  brakePhase = 'ready';
  brakeCarX = 30;
  brakeCarY = 136;
  brakeSpeed = 0;
  brakeCameraX = 0;
  brakeDistance = 0;
  brakeSparks = [];
  brakeSkidMarks = [];
  brakeVerdict = '';
  brakeTilt = 0;
  brakeFallRotation = 0;
  if (activeCart === 'brake') setCrtOsdAction('CLICK TO ACCEL! 🏎️');
  const playBtn = document.getElementById('btn-mini-play-full');
  if (playBtn) playBtn.classList.remove('pulse-glow');
}

// ==========================================
// 2. LUMEN MIRROR MINI STATE (多段ステージ＆高質感光学パズル)
// ==========================================
let mirrorStage = 1; // 1 | 2 | 3
let mirrorBestStage = Math.floor(loadCrtScore('cn_crt_best_mirror', 0));
let mirrorSolved = false;
let mirrorSolvedAnim = 0;
let mirrorGlowParticles = [];

const MIRROR_STAGES = {
  1: {
    title: 'STG.01: REFLECTION (単一反射)',
    emitter: { x: 35, y: 70 },
    prism: { x: 160, y: 165 },
    mirrors: [
      { id: 'm1', x: 160, y: 70, angle: 45, target: 135 } // 45° -> sky, 135° -> down to prism
    ],
    blocks: []
  },
  2: {
    title: 'STG.02: DOUBLE ANGLE (二段階屈折)',
    emitter: { x: 35, y: 55 },
    prism: { x: 265, y: 155 },
    mirrors: [
      { id: 'm1', x: 135, y: 55, angle: 45, target: 135 },  // 135° -> down to m2
      { id: 'm2', x: 135, y: 155, angle: 45, target: 135 }  // 135° -> right to prism
    ],
    blocks: [
      { x: 195, y: 105, w: 16, h: 26 } // Optical barrier block
    ]
  },
  3: {
    title: 'STG.03: TRI-REFLECT (三段Uターン)',
    emitter: { x: 35, y: 45 },
    prism: { x: 245, y: 45 },
    mirrors: [
      { id: 'm1', x: 110, y: 45, angle: 45, target: 135 },  // 135° -> down
      { id: 'm2', x: 110, y: 160, angle: 45, target: 135 }, // 135° -> right
      { id: 'm3', x: 245, y: 160, angle: 135, target: 45 }  // 45°  -> UP to prism!
    ],
    blocks: [
      { x: 175, y: 95, w: 20, h: 40 } // Central dark core
    ]
  }
};

let currentMirrors = MIRROR_STAGES[1].mirrors.map(m => ({ ...m }));

function resetMirrorMini() {
  mirrorSolved = false;
  mirrorSolvedAnim = 0;
  mirrorGlowParticles = [];
  const stg = MIRROR_STAGES[mirrorStage] || MIRROR_STAGES[1];
  currentMirrors = stg.mirrors.map(m => ({ ...m }));
  if (activeCart === 'mirror') setCrtOsdAction('CLICK MIRRORS TO REFLECT 💎');
  const playBtn = document.getElementById('btn-mini-play-full');
  if (playBtn) playBtn.classList.remove('pulse-glow');
}

// ==========================================
// 3. MIKIRI MINI STATE (超反応みきり一閃)
// ==========================================
let mikiriPhase = 'waiting'; // 'waiting' | 'trigger' | 'hit' | 'rival_hit' | 'early'
let mikiriTriggerTime = 0;
let mikiriReactionTime = 0;
let mikiriTimer = null;
let mikiriRivalTimer = null;
let mikiriAutoResetTimer = null;
let mikiriStreak = 0;
let mikiriBest = Math.floor(loadCrtScore('cn_crt_best_mikiri', 0));
let mikiriSlashAnim = 0;
let mikiriFlash = 0;
let mikiriRank = '';
let mikiriScreenShake = 0;

function clearMikiriTimers() {
  clearTimeout(mikiriTimer);
  clearTimeout(mikiriRivalTimer);
  clearTimeout(mikiriAutoResetTimer);
  mikiriTimer = null;
  mikiriRivalTimer = null;
  mikiriAutoResetTimer = null;
}

function resetMikiriMini() {
  clearMikiriTimers();
  mikiriPhase = 'waiting';
  mikiriTriggerTime = 0;
  mikiriReactionTime = 0;
  mikiriSlashAnim = 0;
  mikiriFlash = 0;
  mikiriScreenShake = 0;
  if (activeCart === 'mikiri') setCrtOsdAction('構え — 合図「斬」を待て ⚡');
  const playBtn = document.getElementById('btn-mini-play-full');
  if (playBtn) playBtn.classList.remove('pulse-glow');
  const delay = 1600 + Math.random() * 2400;
  mikiriTimer = setTimeout(() => {
    if (activeCart === 'mikiri' && mikiriPhase === 'waiting') {
      mikiriPhase = 'trigger';
      mikiriTriggerTime = performance.now();
      mikiriFlash = 8;
      play8BitSound('alert');
      setCrtOsdAction('【 斬 】 今だ！撃て！ ⚔️');

      // Rival Reaction Timeout: Rival attacks if player doesn't react in time (balanced for human reaction)
      const rivalReactionSec = Math.max(0.38, 0.58 - (mikiriStreak * 0.025));
      mikiriRivalTimer = setTimeout(() => {
        if (activeCart === 'mikiri' && mikiriPhase === 'trigger') {
          clearTimeout(mikiriRivalTimer);
          mikiriRivalTimer = null;
          mikiriPhase = 'rival_hit';
          mikiriStreak = 0;
          mikiriSlashAnim = 20;
          mikiriScreenShake = 8;
          play8BitSound('sword');
          showRetroToast(`💥 [敗北！] 相手の一閃（${rivalReactionSec.toFixed(2)}秒）に遅れをとった！`);
          announceA11y(`敗北！相手の一閃に遅れをとった。連勝リセット`);
          setCrtOsdAction('DEFEATED... CLICK TO RETRY 🔄');
          clearTimeout(mikiriAutoResetTimer);
          mikiriAutoResetTimer = setTimeout(() => {
            if (activeCart === 'mikiri' && mikiriPhase === 'rival_hit') resetMikiriMini();
          }, 2600);
        }
      }, rivalReactionSec * 1000);
    }
  }, delay);
}

// ==========================================
// 4. POCKET DUEL MINI STATE (サイバー対決)
// ==========================================
let duelStreak = 0;
let duelBest = Math.floor(loadCrtScore('cn_crt_best_duel', 0));
let duelClashAnim = 0;
let duelVerdict = '';

function resetDuelMini() {
  duelStreak = 0;
  duelClashAnim = 0;
  duelVerdict = '';
  if (activeCart === 'duel') setCrtOsdAction('CLICK FOR LIGHTNING ⚡');
  const playBtn = document.getElementById('btn-mini-play-full');
  if (playBtn) playBtn.classList.remove('pulse-glow');
}

const CART_CONFIGS = {
  brake: {
    channel: 'CH.01 [ギリギリ・ブレーキ！]',
    action: 'CLICK TO ACCEL! 🏎️',
    desc: '崖っぷちまで突っ走れ！0.01m極限チキンレース',
    url: '/girigiri-brake/',
    ctaLabel: '🕹️ FULL PLAY ▸'
  },
  mirror: {
    channel: 'CH.02 [LUMEN MIRROR]',
    action: 'CLICK MIRRORS TO REFLECT 💎',
    desc: '鏡の角度を回転させ、光をクリスタルへ導け！',
    url: '/lumen-mirror/',
    ctaLabel: '🕹️ FULL PLAY ▸'
  },
  mikiri: {
    channel: 'CH.03 [みきり一閃]',
    action: '合図「斬」で即クリック ⚡',
    desc: '合図「斬」の瞬間を見極めろ！0.01秒の超反応居合',
    url: '/mikiri-issen/',
    ctaLabel: '🕹️ FULL PLAY ▸'
  },
  duel: {
    channel: 'CH.04 [POCKET DUEL]',
    action: 'CLICK FOR LIGHTNING ⚡',
    desc: '電脳空間の決闘！雨のサイバー秘密基地で対峙',
    url: '/minigames.html',
    ctaLabel: '🕹️ ALL GAMES ▸'
  }
};

function switchCartridge(cartId, triggerEl) {
  // Clear any pending timers from previous minigame
  clearMikiriTimers();

  activeCart = cartId;
  play8BitSound('cartridge_clunk');
  crtNoiseTimer = 16; // Frames of retro TV static

  // Physical Cartridge Insertion Animation on clicked slot
  const cartEl = triggerEl || document.querySelector(`.mini-cart-item[data-cart="${cartId}"]`);
  if (cartEl) {
    cartEl.classList.remove('cart-inserting');
    void cartEl.offsetWidth; // force reflow
    cartEl.classList.add('cart-inserting');
  }

  // CRT Bezel Power Jolt & LED Surge
  const bezel = document.getElementById('crt-screen-bezel');
  if (bezel) {
    bezel.classList.remove('crt-jolt');
    void bezel.offsetWidth;
    bezel.classList.add('crt-jolt');
  }
  const led = document.querySelector('.crt-led-power');
  if (led) {
    led.classList.remove('led-surge');
    void led.offsetWidth;
    led.classList.add('led-surge');
  }

  // Update Active Cartridge UI
  document.querySelectorAll('.mini-cart-item').forEach(el => {
    const isActive = el.getAttribute('data-cart') === cartId;
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  const conf = CART_CONFIGS[cartId];
  if (conf) {
    const osdCh = document.getElementById('crt-osd-channel');
    const descEl = document.getElementById('crt-status-desc');
    const playBtn = document.getElementById('btn-mini-play-full');
    if (osdCh) osdCh.textContent = conf.channel;
    setCrtOsdAction(conf.action);
    if (descEl) descEl.textContent = conf.desc;
    if (playBtn) {
      playBtn.href = conf.url;
      playBtn.textContent = conf.ctaLabel || '🕹️ FULL PLAY ▸';
      playBtn.classList.remove('pulse-glow');
    }
    showRetroToast(`📼 [ROM INSERTED] ガチャン！ ${conf.channel} を挿入！`);
  }

  if (cartId === 'brake') {
    resetBrakeMini();
  } else if (cartId === 'mirror') {
    resetMirrorMini();
  } else if (cartId === 'mikiri') {
    resetMikiriMini();
  } else if (cartId === 'duel') {
    resetDuelMini();
  }
}

// Announce to Screen Readers
function announceA11y(text) {
  const el = document.getElementById('crt-a11y-live');
  if (el) el.textContent = text;
}

// Unified action function for CRT console (click or keyboard Space/Enter)
function triggerCrtAction(option) {
  if (activeCart === 'brake') {
    if (brakePhase === 'ready') {
      brakePhase = 'accel';
      brakeSpeed = 2.0;
      brakeCarX = 30;
      brakeCameraX = 0;
      brakeSparks = [];
      brakeSkidMarks = [];
      play8BitSound('select');
      announceA11y('アクセル全開！崖の手前で急ブレーキ！');
      setCrtOsdAction('🛑 CLICK TO BRAKE!! 🛑');
    } else if (brakePhase === 'accel') {
      brakePhase = 'braking';
      play8BitSound('jump');
      announceA11y('急ブレーキ作動！');
      setCrtOsdAction('BRAKING... 🛑');
    } else if (brakePhase === 'stopped' || brakePhase === 'fell') {
      resetBrakeMini();
      announceA11y('ギリギリブレーキをリセットしました');
    }
  } else if (activeCart === 'mirror') {
    if (mirrorSolved) {
      mirrorStage = (mirrorStage % 3) + 1;
      resetMirrorMini();
      play8BitSound('select');
      announceA11y(`ステージ 0${mirrorStage} に進みました`);
    } else {
      const target = currentMirrors.find(m => m.id === option) || currentMirrors[0];
      if (target) {
        target.angle = target.angle === 45 ? 135 : 45;
        announceA11y(`ミラーを${target.angle}度に回転`);
        play8BitSound('select');
      }
    }
  } else if (activeCart === 'mikiri') {
    if (mikiriPhase === 'trigger') {
      clearMikiriTimers(); // Beat the rival!
      const reactionSec = (performance.now() - mikiriTriggerTime) / 1000;
      const reaction = reactionSec.toFixed(2);
      mikiriReactionTime = reaction;
      mikiriPhase = 'hit';
      mikiriStreak++;
      mikiriSlashAnim = 22;
      mikiriScreenShake = 7;

      if (reactionSec < 0.16) {
        mikiriRank = '【神速・居合の極み】 (RANK S+) 👑';
      } else if (reactionSec <= 0.23) {
        mikiriRank = '【達人・見事な一閃】 (RANK A) ⭐';
      } else if (reactionSec <= 0.32) {
        mikiriRank = '【一本！見切ったり】 (RANK B)';
      } else {
        mikiriRank = '【紙一重…】 (RANK C)';
      }

      if (mikiriStreak > mikiriBest) {
        mikiriBest = mikiriStreak;
        saveCrtScore('cn_crt_best_mikiri', mikiriBest);
        triggerCrtNewRecord('mikiri', `★ NEW RECORD! ${mikiriBest} 人斬り ★`);
      } else {
        play8BitSound('sword');
      }

      announceA11y(`一閃成功！反応速度${reaction}秒、${mikiriRank}、連勝${mikiriStreak}`);
      setCrtOsdAction(`★ 一閃成功！ 連勝: ${mikiriStreak} 人斬り [画面クリックで次へ]`);
      const playBtn = document.getElementById('btn-mini-play-full');
      if (playBtn) playBtn.classList.add('pulse-glow');
    } else if (mikiriPhase === 'waiting') {
      clearMikiriTimers();
      mikiriPhase = 'early';
      mikiriStreak = 0;
      play8BitSound('select');
      announceA11y('早すぎた！お手つき！連勝がリセットされました');
      setCrtOsdAction('早すぎた！【切腹】 CLICK TO RETRY 🔄');
      mikiriAutoResetTimer = setTimeout(() => {
        if (activeCart === 'mikiri' && mikiriPhase === 'early') resetMikiriMini();
      }, 1800);
    } else if (mikiriPhase === 'hit' || mikiriPhase === 'rival_hit' || mikiriPhase === 'early') {
      resetMikiriMini();
    }
  } else if (activeCart === 'duel') {
    duelClashAnim = 22;
    const pRoll = Math.floor(Math.random() * 6) + 1;
    const cRoll = Math.floor(Math.random() * 6) + 1;
    if (pRoll >= cRoll) {
      duelStreak++;
      duelVerdict = `⚡ 決闘勝利！(${pRoll} vs ${cRoll})`;
      if (duelStreak > duelBest) {
        duelBest = duelStreak;
        saveCrtScore('cn_crt_best_duel', duelBest);
        triggerCrtNewRecord('duel', `★ NEW RECORD! ${duelBest} WINS ★`);
      } else {
        play8BitSound('sword');
        showRetroToast(`⚡ [DUEL WIN] 決闘勝利！(${pRoll} vs ${cRoll}) 連勝: ${duelStreak}`);
      }
      announceA11y(`ポケットデュエル勝利！出目 ${pRoll} 対 ${cRoll}、連勝 ${duelStreak}`);
      setCrtOsdAction(`★ 激突勝利！ 連勝: ${duelStreak} [クリックで連戦]`);
    } else {
      duelStreak = 0;
      play8BitSound('alert');
      duelVerdict = `💥 決闘惜敗…(${pRoll} vs ${cRoll})`;
      announceA11y(`ポケットデュエル惜敗…出目 ${pRoll} 対 ${cRoll}、連勝リセット`);
      showRetroToast(`💥 [DUEL LOSE] 惜敗… (${pRoll} vs ${cRoll}) 連勝リセット`);
      setCrtOsdAction('惜敗… CLICK TO RETRY 🔄');
    }
    crtNoiseTimer = 6;
  }
}

// Cartridge buttons event binding (Click & Keyboard Enter/Space)
document.querySelectorAll('.mini-cart-item').forEach(el => {
  const selectCart = () => {
    const c = el.getAttribute('data-cart');
    if (c) {
      switchCartridge(c, el);
      document.querySelectorAll('.mini-cart-item').forEach(item => {
        item.setAttribute('aria-pressed', item === el ? 'true' : 'false');
      });
      announceA11y(`カセット${c}を読み込みました`);
    }
  };
  el.addEventListener('click', selectCart);
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectCart();
    }
  });
});

// CRT Screen click & keyboard interaction (Zero-latency pointerdown without double-trigger)
const crtScreen = document.getElementById('crt-screen-bezel');
let lastCrtPointerDownTime = 0;

function triggerCrtPrimaryAction() {
  if (activeCart === 'mirror') {
    if (mirrorSolved) {
      triggerCrtAction('next');
    } else {
      const unsolved = currentMirrors.find(m => m.angle !== m.target) || currentMirrors[0];
      triggerCrtAction(unsolved ? unsolved.id : 'm1');
    }
  } else {
    triggerCrtAction('default');
  }
}

function handleCrtInteraction(e) {
  const rect = crtScreen.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
  const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
  const canvasX = ((clientX - rect.left) / rect.width) * 320;
  const canvasY = ((clientY - rect.top) / rect.height) * 200;

  // Click interactions when round completed
  if (activeCart === 'brake' && brakePhase === 'stopped') {
    resetBrakeMini();
    return;
  }

  if (activeCart === 'mikiri' && mikiriPhase === 'hit') {
    resetMikiriMini();
    return;
  }

  // Grand clear CTA check on Mirror
  if (activeCart === 'mirror' && mirrorSolved && mirrorStage >= 3) {
    if (canvasY >= 90 && canvasY <= 118 && canvasX >= 50 && canvasX <= 270) {
      const targetUrl = CART_CONFIGS[activeCart]?.url;
      const shellApi = window.CornerNeighborShell;
      const isSafe = shellApi && typeof shellApi.isSafeNavigationUrl === 'function'
        ? shellApi.isSafeNavigationUrl(targetUrl)
        : typeof targetUrl === 'string' && targetUrl.startsWith('/') && !targetUrl.startsWith('//');
      if (isSafe) {
        showRetroToast(`🚀 [本編起動] ${CART_CONFIGS[activeCart].channel} を全画面で起動中...`);
        window.location.assign(targetUrl);
        return;
      }
    }
  }

  let opt = 'default';
  if (activeCart === 'mirror') {
    if (mirrorSolved) {
      opt = 'next';
    } else {
      let closest = null;
      let minDist = Infinity;
      currentMirrors.forEach(m => {
        const d = Math.hypot(canvasX - m.x, canvasY - m.y);
        if (d < minDist) {
          minDist = d;
          closest = m;
        }
      });
      opt = closest ? closest.id : 'm1';
    }
  }
  triggerCrtAction(opt);
}

if (crtScreen) {
  crtScreen.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const now = performance.now();
    if (now - lastCrtPointerDownTime < 50) return;
    lastCrtPointerDownTime = now;
    handleCrtInteraction(e);
  }, { passive: true });

  crtScreen.addEventListener('click', (e) => {
    // Allow keyboard-synthesized clicks (detail === 0) or fallback clicks without recent pointerdown
    const now = performance.now();
    if (e.detail === 0 || now - lastCrtPointerDownTime > 500) {
      handleCrtInteraction(e);
    }
  });

  crtScreen.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      triggerCrtPrimaryAction();
    }
  });
}

// Mini CRT Global Keyboard Shortcuts: [Space] Action, [1-4] ROM Select, [R] Retry
// Only active while the CRT console is visible in the viewport or focused so Space scrolls normally elsewhere.
window.addEventListener('keydown', (e) => {
  const targetTag = (e.target && e.target.tagName) || '';
  const modal = document.getElementById('retro-modal-backdrop');
  const isModalOpen = Boolean(modal && modal.classList.contains('open'));
  const hubEl = document.getElementById('atelier-hub');
  const isFocusInsideCrt = Boolean(hubEl && e.target && hubEl.contains(e.target));
  const shellApi = window.CornerNeighborShell;

  const canHandle = shellApi && typeof shellApi.shouldHandleCrtShortcut === 'function'
    ? shellApi.shouldHandleCrtShortcut({
        isCrtVisible,
        isModalOpen,
        isFocusInsideCrt,
        targetTag,
        isContentEditable: Boolean(e.target && e.target.isContentEditable),
        hasModifier: Boolean(e.ctrlKey || e.altKey || e.metaKey),
      })
    : (!isModalOpen && !(e.ctrlKey || e.altKey || e.metaKey) && (isCrtVisible || isFocusInsideCrt));

  if (!canHandle) return;

  const key = e.key;
  // Space: CRT Mini Game Action
  if (e.code === 'Space' || key === ' ') {
    if (!['BUTTON', 'A'].includes(targetTag)) {
      e.preventDefault();
      triggerCrtPrimaryAction();
      return;
    }
  }

  // [1-4] ROM Select
  if (key === '1' || key === '2' || key === '3' || key === '4') {
    const romMap = { '1': 'brake', '2': 'mirror', '3': 'mikiri', '4': 'duel' };
    const cartId = romMap[key];
    if (cartId) {
      e.preventDefault();
      const targetBtn = document.querySelector(`.mini-cart-item[data-cart="${cartId}"]`);
      switchCartridge(cartId, targetBtn || undefined);
      document.querySelectorAll('.mini-cart-item').forEach((item) => {
        item.setAttribute('aria-pressed', item.getAttribute('data-cart') === cartId ? 'true' : 'false');
      });
    }
    return;
  }

  // [R] Retry / Reset
  if (key === 'r' || key === 'R') {
    e.preventDefault();
    if (activeCart === 'brake') {
      resetBrakeMini();
    } else if (activeCart === 'mirror') {
      resetMirrorMini();
    } else if (activeCart === 'mikiri') {
      resetMikiriMini();
    } else if (activeCart === 'duel') {
      resetDuelMini();
    }
    play8BitSound('select');
    announceA11y('ゲームをリトライしました');
    showRetroToast(`🔄 [RETRY] ゲームをリセットしました`);
    return;
  }
});

// Mini CRT Canvas Renderer Loop
function drawMiniCrtFrame() {
  if (!miniCrtCtx) return;
  const ctx = miniCrtCtx;
  const W = 320;
  const H = 200;
  crtAnimTime++;

  // Static noise during cartridge swap
  if (crtNoiseTimer > 0) {
    crtNoiseTimer--;
    ctx.save();
    ctx.fillStyle = '#06070d';
    ctx.fillRect(0, 0, 640, 400);
    for (let y = 0; y < 400; y += 8) {
      for (let x = 0; x < 640; x += 8) {
        if (Math.random() < 0.22) {
          const v = Math.floor(Math.random() * 180);
          ctx.fillStyle = `rgb(${v}, ${v + 25}, ${v + 45})`;
          ctx.fillRect(x, y, 8, 8);
        }
      }
    }
    ctx.restore();
    return;
  }

  ctx.save();
  try {
    ctx.clearRect(0, 0, 640, 400);

  // Apply screen shake if active (e.g. on sword strikes or crashes)
  if (mikiriScreenShake > 0) {
    const shakeMag = mikiriScreenShake * 2;
    mikiriScreenShake--;
    ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
  }

  // Base 2x scale: Keeps sprites/pixel-art at retro integer scale while rendering text at high-DPI vector resolution!
  ctx.scale(2, 2);

  ctx.fillStyle = '#0a0c18';
  ctx.fillRect(0, 0, W, H);

  // ====================================================
  // A. BRAKE MINI SCENE (スクロール＆プログレスバー搭載チキンレース)
  // ==========================================
  if (activeCart === 'brake') {
    // Camera smooth follow (leads the car so the player can anticipate ahead)
    const targetCamX = Math.max(0, brakeCarX - 70);
    brakeCameraX += (targetCamX - brakeCameraX) * 0.22;

    // Deep night sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 155);
    skyGrad.addColorStop(0, '#04060d');
    skyGrad.addColorStop(0.65, '#0b1122');
    skyGrad.addColorStop(1, '#151d38');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, 155);

    // Gentle distant crescent moon (positioned safely in open sky between HUD and prompt box)
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.arc(220, 52, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#090f20'; // crescent cutout
    ctx.beginPath();
    ctx.arc(217, 50, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Distant mountain spires (far parallax layer)
    const bgScrollFar = (brakeCameraX * 0.04) % 160;
    ctx.fillStyle = '#0c1020';
    ctx.beginPath();
    ctx.moveTo(0, 155);
    for (let mx = -bgScrollFar - 40; mx < W + 80; mx += 80) {
      ctx.lineTo(mx, 155);
      ctx.lineTo(mx + 30, 110);
      ctx.lineTo(mx + 55, 128);
      ctx.lineTo(mx + 80, 155);
    }
    ctx.closePath();
    ctx.fill();

    // City skyline (mid parallax layer)
    const bgScroll1 = (brakeCameraX * 0.12) % 210;
    ctx.fillStyle = '#11172a';
    for (let bx = -bgScroll1 - 40; bx < W + 80; bx += 70) {
      ctx.fillRect(bx, 78, 42, 77);
      ctx.fillRect(bx + 32, 64, 28, 91);
    }

    // Calm, deterministic lit windows (ZERO strobing! Warm amber & soft cyan)
    for (let bx = -bgScroll1 - 40; bx < W + 80; bx += 70) {
      // Building 1 windows
      for (let wy = 84; wy < 145; wy += 12) {
        for (let wx = bx + 6; wx < bx + 36; wx += 9) {
          const hash = Math.abs(Math.sin(Math.floor(wx * 12.9898 + wy * 78.233)) * 43758.5453);
          const val = hash - Math.floor(hash);
          if (val > 0.68) {
            ctx.fillStyle = val > 0.85 ? 'rgba(251, 191, 36, 0.45)' : 'rgba(56, 189, 248, 0.35)';
            ctx.fillRect(wx, wy, 3, 3);
          }
        }
      }
      // Building 2 windows
      for (let wy = 72; wy < 145; wy += 12) {
        for (let wx = bx + 36; wx < bx + 56; wx += 8) {
          const hash = Math.abs(Math.sin(Math.floor(wx * 39.349 + wy * 11.233)) * 23421.631);
          const val = hash - Math.floor(hash);
          if (val > 0.72) {
            ctx.fillStyle = val > 0.88 ? 'rgba(251, 191, 36, 0.40)' : 'rgba(148, 163, 184, 0.35)';
            ctx.fillRect(wx, wy, 2.5, 3);
          }
        }
      }
    }

    // Overhead sodium highway street lamps (passing overhead when driving)
    const lampSpacing = 160;
    const lampScroll = (brakeCameraX) % lampSpacing;
    for (let lx = -lampScroll; lx < W + 40; lx += lampSpacing) {
      // Lamp pole
      ctx.fillStyle = '#242b42';
      ctx.fillRect(lx + 8, 118, 2.5, 37);
      // Lamp head arm
      ctx.fillRect(lx + 8, 116, 12, 2.5);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lx + 16, 118.5, 4, 1.5);
      // Sodium glow cone onto road
      const lampCone = ctx.createRadialGradient(lx + 18, 120, 2, lx + 18, 165, 35);
      lampCone.addColorStop(0, 'rgba(254, 240, 138, 0.12)');
      lampCone.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = lampCone;
      ctx.beginPath();
      ctx.moveTo(lx + 16, 120);
      ctx.lineTo(lx - 12, 175);
      ctx.lineTo(lx + 48, 175);
      ctx.closePath();
      ctx.fill();
    }

    const cliffScreenX = BRAKE_CLIFF_X - brakeCameraX;
    const roadEndX = Math.min(W, Math.max(0, cliffScreenX));

    // Road surface (only up to cliff edge!)
    if (roadEndX > 0) {
      ctx.fillStyle = '#181b2a';
      ctx.fillRect(0, 155, roadEndX, 45);
      ctx.strokeStyle = '#2d334d';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 155);
      ctx.lineTo(roadEndX, 155);
      ctx.stroke();

      // Speed road dashes (moves only with camera, static at start!)
      const stripeOffset = (brakeCameraX) % 32;
      ctx.fillStyle = '#3b4263';
      for (let sx = -stripeOffset; sx < roadEndX; sx += 32) {
        ctx.fillRect(sx, 175, 14, 3);
      }
    }

    // Cliff Warning Hazard Stripes (Checker pattern at edge)
    if (cliffScreenX >= 0 && cliffScreenX <= W + 10) {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cliffScreenX - 8, 155, 8, 45);
      ctx.fillStyle = '#fef08a';
      for (let wy = 155; wy < 200; wy += 8) {
        ctx.fillRect(cliffScreenX - 8, wy, 8, 4);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cliffScreenX - 1, 155, 2, 45);
    }

    // Abyss beneath cliff
    if (cliffScreenX < W) {
      const abyssStart = Math.max(0, cliffScreenX);
      ctx.fillStyle = '#05070f';
      ctx.fillRect(abyssStart, 155, W - abyssStart, 45);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
      ctx.fillRect(abyssStart, 155, Math.min(8, W - abyssStart), 45);
    }

    // Roadside signboards rushing past
    ctx.font = '8px "Share Tech Mono", monospace';
    ctx.textAlign = 'center';
    brakeSignboards.forEach(sb => {
      const sbScreenX = sb.x - brakeCameraX;
      if (sbScreenX >= -60 && sbScreenX <= W + 60) {
        // Post
        ctx.fillStyle = '#64748b';
        ctx.fillRect(sbScreenX + 18, 120, 3, 35);
        // Board
        const isDanger = sb.x > 2000;
        ctx.fillStyle = isDanger ? '#7f1d1d' : '#1e293b';
        ctx.fillRect(sbScreenX - 10, 102, 60, 18);
        ctx.strokeStyle = isDanger ? '#ef4444' : '#38bdf8';
        ctx.lineWidth = 1;
        ctx.strokeRect(sbScreenX - 10, 102, 60, 18);
        ctx.fillStyle = isDanger ? '#fef08a' : '#f8fafc';
        ctx.fillText(sb.text, sbScreenX + 20, 114);
      }
    });

    // Road distance marks on asphalt (50m, 20m, 10m, 5m, 1m)
    const groundMarkers = [
      { dist: 50, x: BRAKE_CLIFF_X - 14 - (50 * 20) },
      { dist: 20, x: BRAKE_CLIFF_X - 14 - (20 * 20) },
      { dist: 10, x: BRAKE_CLIFF_X - 14 - (10 * 20) },
      { dist: 5,  x: BRAKE_CLIFF_X - 14 - (5 * 20) },
      { dist: 1,  x: BRAKE_CLIFF_X - 14 - (1 * 20) }
    ];
    groundMarkers.forEach(gm => {
      const gx = gm.x - brakeCameraX;
      if (gx >= 0 && gx <= roadEndX) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(gx, 155, 1.5, 7);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 8.5px "Share Tech Mono", monospace';
        ctx.fillText(`${gm.dist}m`, gx, 169);
      }
    });

    // Real-time Distance to Cliff
    const currentDistM = Math.max(0, (BRAKE_CLIFF_X - 14 - brakeCarX) / 20);

    // Update Car Physics
    if (brakePhase === 'accel') {
      brakeSpeed = Math.min(10.5, brakeSpeed + 0.14);
      brakeCarX += brakeSpeed;
      brakeTilt = 0.03; // Slight squat
    } else if (brakePhase === 'braking') {
      brakeCarX += brakeSpeed;
      brakeSpeed = Math.max(0, brakeSpeed - 0.22);
      brakeTilt = -0.09; // Forward nose dive!
      // Record tire skid mark
      if (brakeSpeed > 0.4 && brakeCarX < BRAKE_CLIFF_X - 10) {
        brakeSkidMarks.push({
          x: brakeCarX - 10,
          y: 168,
          len: Math.max(3, brakeSpeed * 1.5)
        });
        if (brakeSkidMarks.length > 70) brakeSkidMarks.shift();
      }
      // Spawn friction sparks
      if (brakeSpeed > 0.4) {
        for (let s = 0; s < 3; s++) {
          brakeSparks.push({
            x: brakeCarX - 8,
            y: 153,
            vx: -2.0 - Math.random() * 3.0,
            vy: -Math.random() * 2.5,
            life: 12
          });
        }
      }
      if (brakeSpeed <= 0) {
        // Evaluated Stop
        if (brakeCarX <= BRAKE_CLIFF_X - 14) {
          brakePhase = 'stopped';
          brakeTilt = 0;
          const dist = ((BRAKE_CLIFF_X - 14 - brakeCarX) / 20).toFixed(2);
          brakeDistance = parseFloat(dist);
          if (brakeDistance >= 0 && brakeDistance < brakeBest) {
            brakeBest = brakeDistance;
            saveCrtScore('cn_crt_best_brake', brakeBest);
            triggerCrtNewRecord('brake', `★ NEW RECORD! ${brakeBest.toFixed(2)}m ★`);
          }
          if (brakeDistance <= 0.30) {
            brakeVerdict = `👑 神技！ 残り ${brakeDistance}m (RANK S+)`;
            play8BitSound('coin');
          } else if (brakeDistance <= 0.80) {
            brakeVerdict = `🏆 職人芸！ 残り ${brakeDistance}m (RANK A)`;
            play8BitSound('coin');
          } else if (brakeDistance <= 2.00) {
            brakeVerdict = `👍 ナイス制動！ 残り ${brakeDistance}m (RANK B)`;
            play8BitSound('select');
          } else {
            brakeVerdict = `🐔 チキンストップ！ 残り ${brakeDistance}m (RANK C)`;
          }
          setCrtOsdAction(`★ 停止成功！ 記録: ${brakeDistance.toFixed(2)}m [画面クリックで再挑戦]`);
          const playBtn = document.getElementById('btn-mini-play-full');
          if (playBtn) playBtn.classList.add('pulse-glow');
        }
      }
    }

    // Falling off cliff check
    if ((brakePhase === 'accel' || brakePhase === 'braking') && brakeCarX > BRAKE_CLIFF_X - 14) {
      brakePhase = 'fell';
      play8BitSound('sword');
      brakeVerdict = '💥 転落！！ CRASH & BURN!!';
      mikiriScreenShake = 10;
      setCrtOsdAction('CLICK TO RETRY 🔄');
    }

    if (brakePhase === 'fell') {
      brakeCarX += 1.8;
      brakeCarY += 3.8; // Plunge into abyss
      brakeFallRotation += 0.22; // Spin out!
      if (Math.random() < 0.6) {
        brakeSparks.push({
          x: brakeCarX + (Math.random() - 0.5) * 12,
          y: brakeCarY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 2,
          vy: -1.5 - Math.random() * 2,
          life: 14
        });
      }
    }

    // Tire Skid Marks (in screen coordinates)
    ctx.fillStyle = '#0e101a';
    brakeSkidMarks.forEach(sm => {
      const smX = sm.x - brakeCameraX;
      if (smX >= -50 && smX <= W + 50) {
        ctx.fillRect(smX, sm.y, sm.len, 2);
      }
    });

    // Render Sparks
    brakeSparks.forEach(sp => {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life--;
      const spX = sp.x - brakeCameraX;
      if (spX >= -20 && spX <= W + 20) {
        ctx.fillStyle = sp.life % 2 === 0 ? '#fde047' : '#ea580c';
        ctx.fillRect(spX, sp.y, 2.5, 2.5);
      }
    });
    brakeSparks = brakeSparks.filter(sp => sp.life > 0);

    // Draw Cyber Sports Car at screen coords
    const carScreenX = brakeCarX - brakeCameraX;
    const carScreenY = brakeCarY;
    if (carScreenY < H + 40 && carScreenX >= -40 && carScreenX <= W + 40) {
      ctx.save();
      ctx.translate(carScreenX + 14, carScreenY + 9);
      if (brakePhase === 'fell') {
        ctx.rotate(brakeFallRotation);
      } else {
        ctx.rotate(brakeTilt);
      }

      // Chassis
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-14, -1, 28, 9);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-8, -7, 16, 7);
      // Windshield
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-2, -6, 7, 4);
      // Headlight beam
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(12, 0, 3, 3);
      if (brakePhase === 'ready' || brakePhase === 'accel' || brakePhase === 'braking') {
        ctx.fillStyle = brakePhase === 'ready' ? 'rgba(254, 240, 138, 0.16)' : 'rgba(254, 240, 138, 0.28)';
        ctx.beginPath();
        ctx.moveTo(15, 1);
        ctx.lineTo(52, -5);
        ctx.lineTo(52, 14);
        ctx.closePath();
        ctx.fill();
      }
      // Wheels
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-10, 6, 6, 4);
      ctx.fillRect(5, 6, 6, 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-8, 7, 2, 2);
      ctx.fillRect(7, 7, 2, 2);
      // Rear Spoiler
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-14, -6, 4, 6);

      ctx.restore();
    }

    // ==========================================
    // TOP PROGRESS BAR & COURSE MAP
    // ==========================================
    const barX = 42;
    const barY = 20;
    const barW = 236;
    const barH = 5;

    // Track Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX, barY, barW, barH);

    // Danger zone on progress bar (last 20%)
    const dangerBarStart = barX + barW * 0.80;
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.fillRect(dangerBarStart, barY, barW * 0.20, barH);

    // Fill gradient
    const progressRatio = Math.min(1.0, Math.max(0, brakeCarX / BRAKE_CLIFF_X));
    const grad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    grad.addColorStop(0, '#00f5ff');
    grad.addColorStop(0.7, '#eab308');
    grad.addColorStop(1, '#ef4444');
    ctx.fillStyle = grad;
    ctx.fillRect(barX, barY, barW * progressRatio, barH);

    // Cliff flag at end
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(barX + barW - 1, barY - 3, 2, barH + 6);
    ctx.font = 'bold 7.5px "Share Tech Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ef4444';
    ctx.fillText('CLIFF ⚠️', barX + barW, barY - 6);

    // Moving car marker on progress bar
    const markerX = barX + barW * progressRatio;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#00f5ff';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(markerX, barY + barH / 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Danger alert pulse when remaining < 20m
    if (currentDistM < 20 && brakePhase !== 'fell' && brakePhase !== 'stopped') {
      if (Math.floor(crtAnimTime / 5) % 2 === 0) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(barX - 2, barY - 2, barW + 4, barH + 4);
      }
    }

    // Top HUD (BEST, DISTANCE, SPEED) — cleanly spaced below progress bar
    ctx.font = 'bold 9.5px "Share Tech Mono", monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'left';
    ctx.fillText(`BEST: ${brakeBest.toFixed(2)}m`, 10, 39);

    ctx.fillStyle = currentDistM < 1.0 ? '#ff2a85' : (currentDistM < 15 ? '#eab308' : '#38bdf8');
    ctx.textAlign = 'center';
    ctx.fillText(`DIST: ${currentDistM.toFixed(2)}m`, 160, 39);

    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'right';
    ctx.fillText(`SPEED: ${(brakeSpeed * 12).toFixed(0)} km/h`, W - 10, 39);

    const touchUi = isTouchPrimaryUi();

    // Verdict Display
    if (brakeVerdict) {
      ctx.textAlign = 'center';
      ctx.font = 'bold 13.5px "DotGothic16", sans-serif';
      if (brakePhase === 'stopped') {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#050713';
        ctx.fillText(brakeVerdict, 160.5, 80.5);
        ctx.fillStyle = brakeDistance <= 0.30 ? '#fde047' : (brakeDistance <= 0.80 ? '#38bdf8' : '#e2e8f0');
        ctx.fillText(brakeVerdict, 160, 80);

        ctx.font = 'bold 10.5px "DotGothic16", sans-serif';
        ctx.fillStyle = '#00f5ff';
        ctx.fillText(touchUi ? '画面タップで再挑戦 🔄' : '画面クリックで再挑戦 🔄', 160, 108);
      } else if (brakePhase === 'fell') {
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#050713';
        ctx.fillText(brakeVerdict, 160.5, 86.5);
        ctx.fillStyle = '#ef4444';
        ctx.fillText(brakeVerdict, 160, 86);
        ctx.font = '9.5px "DotGothic16", sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(touchUi ? '画面タップでリトライ 🔄' : '画面クリックでリトライ 🔄', 160, 107);
      }
    }

    // Ready and Acceleration Guidance Prompts (Calm, non-strobing)
    if (brakePhase === 'ready') {
      ctx.textAlign = 'center';
      ctx.font = 'bold 11px "DotGothic16", sans-serif';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
      ctx.fillRect(46, 62, 228, 26);
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.65)';
      ctx.lineWidth = 1;
      ctx.strokeRect(46, 62, 228, 26);

      ctx.fillStyle = '#00f5ff';
      ctx.fillText(
        touchUi ? '▶ 画面タップでアクセル全開 ◀' : '▶ クリック または SPACE でアクセル全開 ◀',
        160,
        79
      );
      ctx.font = '9px "DotGothic16", sans-serif';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(
        touchUi ? 'もう一度タップして崖の手前ギリギリで急停止！' : 'もう一度押して崖の手前ギリギリで急停止！',
        160,
        104
      );
    } else if (brakePhase === 'accel') {
      ctx.textAlign = 'center';
      ctx.font = 'bold 11.5px "DotGothic16", sans-serif';
      ctx.fillStyle = '#ef4444';
      ctx.fillText(
        touchUi ? '⚡ もう一度タップで急ブレーキ！ ⚡' : '⚡ もう一度クリック / SPACE で急ブレーキ！ ⚡',
        160,
        80
      );
    }
  }

  // ====================================================
  // B. LUMEN MIRROR MINI SCENE (多段ステージ＆高質感光学パズル)
  // ==========================================
  else if (activeCart === 'mirror') {
    const curStg = MIRROR_STAGES[mirrorStage] || MIRROR_STAGES[1];

    // Rooftop skyline
    ctx.fillStyle = '#0f1322';
    ctx.fillRect(25, 95, 45, 105);
    ctx.fillRect(95, 80, 55, 120);
    ctx.fillRect(175, 100, 65, 100);
    ctx.fillRect(255, 85, 50, 115);

    // Soft Moon (positioned cleanly below Stage HUD)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(285, 48, 10, 0, Math.PI * 2);
    ctx.fill();

    // Stage Title HUD
    ctx.font = '9px "Share Tech Mono", monospace';
    ctx.fillStyle = '#00f5ff';
    ctx.textAlign = 'left';
    ctx.fillText(curStg.title, 10, 16);
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText(`STAGE ${mirrorStage}/3 (BEST: ${mirrorBestStage > 0 ? '0' + mirrorBestStage : '--'})`, W - 10, 16);

    // Obstacle barrier blocks
    curStg.blocks.forEach(b => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      // Hazard Hatching
      ctx.strokeStyle = '#334155';
      ctx.beginPath();
      for (let hx = b.x - b.h; hx < b.x + b.w; hx += 6) {
        ctx.moveTo(Math.max(b.x, hx), b.y);
        ctx.lineTo(Math.min(b.x + b.w, hx + b.h), b.y + b.h);
      }
      ctx.stroke();
    });

    // Laser Source Emitter
    const em = curStg.emitter;
    ctx.fillStyle = '#1e2438';
    ctx.fillRect(em.x - 12, em.y - 7, 24, 14);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1;
    ctx.strokeRect(em.x - 12, em.y - 7, 24, 14);
    ctx.fillStyle = '#00f5ff';
    ctx.fillRect(em.x + 8, em.y - 3, 5, 6);
    ctx.font = '7px "Share Tech Mono", monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'left';
    ctx.fillText('EMIT', em.x - 10, em.y - 9);

    // Mirrors (Sleek optical plate with pivot rings)
    currentMirrors.forEach(m => {
      // Pivot ring
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 11, 0, Math.PI * 2);
      ctx.stroke();

      // Crosshair ticks
      ctx.fillStyle = '#334155';
      ctx.fillRect(m.x - 1, m.y - 13, 2, 4);
      ctx.fillRect(m.x - 1, m.y + 9, 2, 4);
      ctx.fillRect(m.x - 13, m.y - 1, 4, 2);
      ctx.fillRect(m.x + 9, m.y - 1, 4, 2);

      // Sleek optical mirror plate (24px long, 3.5px thick)
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate((m.angle * Math.PI) / 180);
      // Silver glass core
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-2, -12, 4, 24);
      // Cyan optical reflective coating edge
      ctx.fillStyle = '#00f5ff';
      ctx.fillRect(0, -11, 1.5, 22);
      ctx.restore();

      // Compact angle tag
      ctx.font = '8px "Share Tech Mono", monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'center';
      const tagY = m.y > 100 ? m.y + 20 : m.y - 14;
      ctx.fillText(`${m.id.toUpperCase()}:${m.angle}°`, m.x, tagY);
    });

    // Target Prism
    const pr = curStg.prism;
    ctx.save();
    ctx.translate(pr.x, pr.y);
    if (mirrorSolved) {
      ctx.rotate(crtAnimTime * 0.05);
    }
    const prRad = mirrorSolved ? 10 + Math.sin(crtAnimTime * 0.2) * 1.5 : 8;
    ctx.fillStyle = mirrorSolved ? '#ff2a9d' : '#1e293b';
    ctx.strokeStyle = mirrorSolved ? '#ffffff' : '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let a = 0; a < 6; a++) {
      const ang = (a * Math.PI) / 3;
      const px = Math.cos(ang) * prRad;
      const py = Math.sin(ang) * prRad;
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Prism label
    ctx.font = '7px "Share Tech Mono", monospace';
    ctx.fillStyle = mirrorSolved ? '#ff2a9d' : '#94a3b8';
    ctx.textAlign = 'center';
    ctx.fillText('PRISM', pr.x, pr.y + 18);

    // Alignment check
    const isAligned = currentMirrors.every(m => m.angle === m.target);
    if (isAligned && !mirrorSolved) {
      mirrorSolved = true;
      mirrorSolvedAnim = 30;
      if (mirrorStage > mirrorBestStage) {
        mirrorBestStage = mirrorStage;
        saveCrtScore('cn_crt_best_mirror', mirrorBestStage);
        triggerCrtNewRecord('mirror', `★ NEW RECORD! STG.0${mirrorBestStage} CLEAR ★`);
      } else {
        play8BitSound('coin');
        showRetroToast('🌟 [LUMEN MIRROR] — 光学回路開通！結晶覚醒！');
      }
      setCrtOsdAction(
        mirrorStage < 3 ? '★ CLEAR! CLICK FOR NEXT STAGE ➔' : '★ 全面制覇！ 本編はこちら (FULL PLAY) ▸'
      );
      const playBtn = document.getElementById('btn-mini-play-full');
      if (playBtn) playBtn.classList.add('pulse-glow');
    }

    // Draw Laser Beam
    ctx.strokeStyle = '#00f5ff';
    ctx.shadowColor = '#00f5ff';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(em.x + 10, em.y);

    if (mirrorStage === 1) {
      const m1 = currentMirrors[0];
      ctx.lineTo(m1.x, m1.y);
      if (m1.angle === 135) {
        ctx.lineTo(pr.x, pr.y);
      } else {
        ctx.lineTo(m1.x, 10); // Reflect UP into sky
      }
    } else if (mirrorStage === 2) {
      const m1 = currentMirrors[0];
      const m2 = currentMirrors[1];
      ctx.lineTo(m1.x, m1.y);
      if (m1.angle === 135) {
        ctx.lineTo(m2.x, m2.y);
        if (m2.angle === 135) {
          ctx.lineTo(pr.x, pr.y);
        } else {
          ctx.lineTo(20, m2.y); // Reflect LEFT into wall
        }
      } else {
        ctx.lineTo(m1.x, 10);
      }
    } else if (mirrorStage === 3) {
      const m1 = currentMirrors[0];
      const m2 = currentMirrors[1];
      const m3 = currentMirrors[2];
      ctx.lineTo(m1.x, m1.y);
      if (m1.angle === 135) {
        ctx.lineTo(m2.x, m2.y);
        if (m2.angle === 135) {
          ctx.lineTo(m3.x, m3.y);
          if (m3.angle === 45) {
            ctx.lineTo(pr.x, pr.y);
          } else {
            ctx.lineTo(m3.x, 190); // Reflect DOWN into ground
          }
        } else {
          ctx.lineTo(20, m2.y);
        }
      } else {
        ctx.lineTo(m1.x, 10);
      }
    }
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Solved Prism Particles
    if (mirrorSolved) {
      if (Math.random() < 0.5) {
        mirrorGlowParticles.push({
          x: pr.x,
          y: pr.y,
          vx: (Math.random() - 0.5) * 3,
          vy: (Math.random() - 0.5) * 3,
          life: 18
        });
      }
    }
    mirrorGlowParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.fillStyle = p.life % 2 === 0 ? '#ff2a9d' : '#00f5ff';
      ctx.fillRect(p.x, p.y, 2, 2);
    });
    mirrorGlowParticles = mirrorGlowParticles.filter(p => p.life > 0);

    // Clear Banner / Instructions
    if (mirrorSolved) {
      ctx.textAlign = 'center';
      ctx.font = 'bold 14px "DotGothic16", sans-serif';
      ctx.shadowBlur = 0;
      if (mirrorStage < 3) {
        ctx.fillStyle = '#050713';
        ctx.fillText(`★ STAGE 0${mirrorStage} CLEAR! ★`, 160.5, 88.5);
        ctx.fillStyle = '#fde047';
        ctx.fillText(`★ STAGE 0${mirrorStage} CLEAR! ★`, 160, 88);

        ctx.font = '10.5px "DotGothic16", sans-serif';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText(formatCrtLabel(`画面クリックで STAGE 0${mirrorStage + 1} へ ➔`), 160, 114);
      } else {
        ctx.fillStyle = '#050713';
        ctx.fillText('👑 ALL STAGES CLEARED!! 👑', 160.5, 78.5);
        ctx.fillStyle = '#fde047';
        ctx.fillText('👑 ALL STAGES CLEARED!! 👑', 160, 78);

        // "本編はこちら" CTA banner on canvas (only on final all clear!)
        ctx.fillStyle = '#0b0f19';
        ctx.fillRect(50, 93, 220, 22);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(50, 93, 220, 22);
        ctx.font = 'bold 11px "DotGothic16", sans-serif';
        ctx.fillStyle = '#fde047';
        ctx.fillText('▶ 本編はこちら (全ステージ完全版) ◀', 160, 108);

        ctx.font = '9px "DotGothic16", sans-serif';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText(formatCrtLabel('全ステージ完全攻略！ クリックで最初へ 🔄'), 160, 126);
      }
    } else {
      const mirrorHint = formatCrtLabel('鏡 (M1~M3) をクリックして光を水晶へ導け！');
      ctx.textAlign = 'center';
      ctx.font = 'bold 9.5px "DotGothic16", sans-serif';
      ctx.fillStyle = '#050713';
      ctx.fillText(mirrorHint, 160.5, 105.5);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(mirrorHint, 160, 105);
    }
  }

  // ====================================================
  // C. MIKIRI ISSEN MINI ARENA (超反応・居合バトル)
  // ==========================================
  else if (activeCart === 'mikiri') {
    // Blood Moon
    ctx.fillStyle = mikiriPhase === 'hit' ? '#38bdf8' : (mikiriPhase === 'rival_hit' ? '#ef4444' : '#fef08a');
    ctx.beginPath();
    ctx.arc(160, 38, 20, 0, Math.PI * 2);
    ctx.fill();

    // Screen Flash on trigger
    if (mikiriFlash > 0) {
      mikiriFlash--;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillRect(0, 0, W, H);
    }

    // Night Ground
    ctx.fillStyle = '#141728';
    ctx.fillRect(0, 145, W, 55);

    // Swaying Grass / Reeds (Stationary tranquil silhouette to prevent distraction)
    ctx.strokeStyle = '#22283e';
    ctx.lineWidth = 1.5;
    for (let gx = 10; gx < W; gx += 16) {
      const sway = Math.sin(gx) * 2;
      ctx.beginPath();
      ctx.moveTo(gx, 145);
      ctx.lineTo(gx + sway, 125);
      ctx.stroke();
    }

    // Torii gate silhouette
    ctx.fillStyle = '#221833';
    ctx.fillRect(142, 86, 36, 4);
    ctx.fillRect(146, 90, 5, 55);
    ctx.fillRect(169, 90, 5, 55);

    // Top Streak Counter HUD
    ctx.font = '10px "Share Tech Mono", monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'left';
    ctx.fillText(`STREAK: ${mikiriStreak} WINS`, 12, 20);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText(`BEST: ${mikiriBest} WINS`, W - 12, 20);

    const pBreath = Math.floor(crtAnimTime / 20) % 2;

    // Samurai 1 (Player, Left)
    if (mikiriPhase === 'rival_hit') {
      // Player defeated & collapsed
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(55, 142, 28, 10);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(47, 138, 9, 8);
      ctx.font = '10px "DotGothic16", sans-serif';
      ctx.fillStyle = '#ef4444';
      ctx.textAlign = 'center';
      ctx.fillText('無念…', 65, 132);
    } else if (mikiriPhase === 'hit') {
      // Player lunged forward in victory stance
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(130, 116, 18, 34);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(133, 106, 10, 10);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(130, 102, 18, 6);
      // Katana extended through rival
      ctx.strokeStyle = '#00f5ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(148, 126);
      ctx.lineTo(195, 126);
      ctx.stroke();
    } else {
      // Normal stance
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(70, 116 + pBreath, 16, 34 - pBreath);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(73, 106 + pBreath, 10, 10);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(70, 102 + pBreath, 16, 6);
      // Player Katana Blade in ready position
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(86, 126);
      ctx.lineTo(106, 112);
      ctx.stroke();
    }

    // Samurai 2 (Rival, Right)
    if (mikiriPhase === 'hit') {
      // Rival sliced down
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(230, 138, 30, 12);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(256, 134, 10, 10);
    } else if (mikiriPhase === 'rival_hit') {
      // Rival lunged forward slashing player!
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(145, 116, 18, 34);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(148, 106, 10, 10);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(145, 102, 18, 6);
      // Red Rival Katana Blade slashing down
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(145, 120);
      ctx.lineTo(95, 135);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(234, 116 + pBreath, 16, 34 - pBreath);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(237, 106 + pBreath, 10, 10);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(234, 102 + pBreath, 16, 6);
      // Rival Blade
      ctx.beginPath();
      ctx.moveTo(234, 126);
      ctx.lineTo(214, 112);
      ctx.stroke();
    }

    // Dynamic Neon Slash Line & Cherry Blossoms
    if (mikiriSlashAnim > 0) {
      mikiriSlashAnim--;
      if (mikiriPhase === 'rival_hit') {
        // Red enemy slash arc
        ctx.strokeStyle = '#ef4444';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 14;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(240, 100);
        ctx.lineTo(40, 150);
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else {
        // Cyan player slash arc
        ctx.strokeStyle = '#00f5ff';
        ctx.shadowColor = '#00f5ff';
        ctx.shadowBlur = 14;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(60, 160);
        ctx.lineTo(270, 90);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Falling Sakura Petals
        ctx.fillStyle = '#f472b6';
        for (let p = 0; p < 8; p++) {
          ctx.fillRect(140 + (p * 23 + crtAnimTime) % 100, 70 + (p * 17) % 70, 3, 2);
        }
      }
    }

    // Game State Display
    ctx.textAlign = 'center';
    if (mikiriPhase === 'waiting') {
      // Centered, static, NO dots, NO sway, razor sharp!
      ctx.font = 'bold 15px "DotGothic16", sans-serif';
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#050713';
      ctx.fillText('心を研ぎ澄ませ', 160.5, 92.5);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText('心を研ぎ澄ませ', 160, 92);
    } else if (mikiriPhase === 'trigger') {
      // Sudden clean switch to 斬, NO ！！, NO 『 』, razor sharp
      ctx.font = 'bold 44px "DotGothic16", sans-serif';
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#4a0420';
      ctx.fillText('斬', 161, 95);
      ctx.fillStyle = '#ff2a85';
      ctx.fillText('斬', 160, 94);
    } else if (mikiriPhase === 'hit') {
      ctx.shadowBlur = 0;
      ctx.font = 'bold 13.5px "DotGothic16", sans-serif';
      ctx.fillStyle = '#022c22';
      ctx.fillText(`★ 一閃成功！ ${mikiriReactionTime}秒 ${mikiriRank}`, 160.5, 74.5);
      ctx.fillStyle = '#22c55e';
      ctx.fillText(`★ 一閃成功！ ${mikiriReactionTime}秒 ${mikiriRank}`, 160, 74);

      // Clean streak summary & next challenger prompt
      ctx.font = 'bold 11px "DotGothic16", sans-serif';
      ctx.fillStyle = '#00f5ff';
      ctx.fillText(`連勝記録: ${mikiriStreak} 人斬り！`, 160, 102);

      ctx.font = '9.5px "DotGothic16", sans-serif';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(formatCrtLabel('画面クリックで次の刺客へ ➔'), 160, 122);
    } else if (mikiriPhase === 'rival_hit') {
      ctx.shadowBlur = 0;
      ctx.font = 'bold 16px "DotGothic16", sans-serif';
      ctx.fillStyle = '#050713';
      ctx.fillText('💥 相手の一閃！無念…【敗北】', 160.5, 80.5);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('💥 相手の一閃！無念…【敗北】', 160, 80);
      ctx.font = '10px "DotGothic16", sans-serif';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(formatCrtLabel('連勝リセット / CLICK TO RETRY 🔄'), 160, 102);
    } else if (mikiriPhase === 'early') {
      ctx.shadowBlur = 0;
      ctx.font = 'bold 16px "DotGothic16", sans-serif';
      ctx.fillStyle = '#050713';
      ctx.fillText('早すぎた！【切腹】', 160.5, 95.5);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('早すぎた！【切腹】', 160, 95);
    }
  }

  // ====================================================
  // D. POCKET DUEL MINI SCENE
  // ==========================================
  else if (activeCart === 'duel') {
    ctx.fillStyle = '#10121d';
    ctx.fillRect(0, 0, W, H);

    if (Math.random() < 0.04 || duelClashAnim > 0) {
      ctx.fillStyle = 'rgba(192, 132, 252, 0.28)';
      ctx.fillRect(0, 0, W, H);
    }

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.4)';
    ctx.lineWidth = 1;
    for (let r = 0; r < 20; r++) {
      const rx = (r * 37 + crtAnimTime * 4) % W;
      const ry = (r * 19 + crtAnimTime * 8) % H;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 2, ry + 8);
      ctx.stroke();
    }

    // Top Streak & Best HUD
    ctx.font = '10px "Share Tech Mono", monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'left';
    ctx.fillText(`STREAK: ${duelStreak} WINS`, 12, 20);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText(`BEST: ${duelBest} WINS`, W - 12, 20);

    // Cyber duelists
    ctx.fillStyle = '#00f5ff';
    ctx.fillRect(90, 120, 20, 40);
    ctx.fillStyle = '#ff2a9d';
    ctx.fillRect(210, 120, 20, 40);

    if (duelClashAnim > 0) {
      duelClashAnim--;
      // Lightning bolt clash between duelists
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(110, 140);
      ctx.lineTo(145, 128);
      ctx.lineTo(170, 148);
      ctx.lineTo(210, 136);
      ctx.stroke();
    }

    ctx.font = '12px "DotGothic16", sans-serif';
    ctx.fillStyle = duelVerdict ? '#fde047' : '#c084fc';
    ctx.textAlign = 'center';
    ctx.fillText(
      duelVerdict || (isTouchPrimaryUi() ? '世界の端っこで火花散る [タップで対決]' : '世界の端っこで火花散る [CLICK/SPACEで対決]'),
      160,
      80
    );
  }

  // ====================================================
  // NEW RECORD! RETRO CELEBRATION OVERLAY
  // ====================================================
  if (crtNewRecordAnim.timer > 0 && crtNewRecordAnim.cart === activeCart) {
    crtNewRecordAnim.timer--;
    if (Math.floor(crtAnimTime / 5) % 2 === 0) {
      ctx.save();
      const bw = 240;
      const bh = 24;
      const bx = 160 - bw / 2;
      const by = 48;
      ctx.fillStyle = 'rgba(15, 20, 35, 0.94)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);

      // Golden pixel corners
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx - 2, by - 2, 4, 4);
      ctx.fillRect(bx + bw - 2, by - 2, 4, 4);
      ctx.fillRect(bx - 2, by + bh - 2, 4, 4);
      ctx.fillRect(bx + bw - 2, by + bh - 2, 4, 4);

      // Banner text
      ctx.textAlign = 'center';
      ctx.font = 'bold 11px "DotGothic16", sans-serif';
      ctx.fillStyle = '#050713';
      ctx.fillText(crtNewRecordAnim.text, 160.5, by + 16.5);
      ctx.fillStyle = '#fde047';
      ctx.fillText(crtNewRecordAnim.text, 160, by + 16);
      ctx.restore();
    }
  }
  } finally {
    ctx.restore();
  }
}

// IntersectionObserver + Page Visibility to fully pause rAF when off-screen or hidden
let isHeroVisible = true;
let isCrtVisible = false;
let rafId = null;

function shouldAnimate() {
  if (document.hidden) return false;
  if (modalBackdrop && modalBackdrop.classList.contains('open')) return false;
  const renderHero = window.isHeroVisible !== undefined ? window.isHeroVisible : isHeroVisible;
  return Boolean(renderHero || isCrtVisible);
}

function syncAnimationLoop() {
  if (shouldAnimate()) {
    if (rafId === null) {
      rafId = requestAnimationFrame(animateScene);
    }
  } else if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

if ('IntersectionObserver' in window) {
  const heroEl = document.getElementById('hero-pixel-canvas');
  if (heroEl) {
    new IntersectionObserver((entries) => {
      isHeroVisible = entries[0].isIntersecting;
      syncAnimationLoop();
    }, { threshold: 0.05 }).observe(heroEl);
  }
  const crtEl = document.getElementById('mini-crt-canvas');
  if (crtEl) {
    new IntersectionObserver((entries) => {
      isCrtVisible = entries[0].isIntersecting;
      syncAnimationLoop();
    }, { threshold: 0.05 }).observe(crtEl);
  }
}

document.addEventListener('visibilitychange', syncAnimationLoop);
window.syncHomeAnimationLoop = syncAnimationLoop;

// Sync CRT idle action text for touch vs desktop viewports (including resize/rotation)
function syncCrtIdleOsdAction() {
  const osdAct = document.getElementById('crt-osd-action');
  if (!osdAct) return;
  if (activeCart === 'brake' && brakePhase === 'ready') {
    setCrtOsdAction('CLICK TO ACCEL! 🏎️');
  } else if (activeCart === 'mirror' && !mirrorSolved) {
    setCrtOsdAction('CLICK MIRRORS TO REFLECT 💎');
  } else if (activeCart === 'duel' && !duelVerdict) {
    setCrtOsdAction('CLICK FOR LIGHTNING ⚡');
  } else if (osdAct.textContent) {
    osdAct.textContent = formatCrtLabel(osdAct.textContent);
  }
}
syncCrtIdleOsdAction();
window.addEventListener('resize', syncCrtIdleOsdAction);

const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
function prefersReducedMotion() {
  return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
}
if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
  reducedMotionQuery.addEventListener('change', () => {
    if (typeof syncAnimationLoop === 'function') syncAnimationLoop();
  });
}

// Initial immediate draw
if (typeof drawHeroPixelScene === 'function') {
  try { drawHeroPixelScene(0); } catch (err) { console.error('Hero scene initial draw:', err); }
}
if (typeof drawMiniCrtFrame === 'function') {
  try { drawMiniCrtFrame(); } catch (err) { console.error('Mini CRT initial draw:', err); }
}

let lastCrtFrameTime = 0;
let lastHeroFrameTime = 0;
function animateScene(now) {
  rafId = null;
  if (!shouldAnimate()) return;

  const t = now || performance.now();
  const reduced = prefersReducedMotion();
  const renderHero = window.isHeroVisible !== undefined ? window.isHeroVisible : isHeroVisible;
  if (!reduced && renderHero && typeof drawHeroPixelScene === 'function') {
    // Throttle ambient hero pixel-art scene to ~30fps to reduce mobile CPU/battery usage
    if (window.__heroCustomTime !== undefined || (t - lastHeroFrameTime >= 33)) {
      lastHeroFrameTime = t;
      const timeToUse = window.__heroCustomTime !== undefined ? window.__heroCustomTime : t;
      drawHeroPixelScene(timeToUse);
    }
  }
  if (isCrtVisible && typeof drawMiniCrtFrame === 'function') {
    if (t - lastCrtFrameTime >= 15.5) {
      lastCrtFrameTime = t;
      drawMiniCrtFrame();
    }
  }
  if (!reduced || isCrtVisible) {
    rafId = requestAnimationFrame(animateScene);
  }
}
syncAnimationLoop();
