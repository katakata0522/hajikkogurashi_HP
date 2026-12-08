// Kanji Slicer & Merge (漢字スライサー・マージ)
// Version: v1.7.0
// Core Game Logic

// Virtual coordinate space (maintains consistency across all screens)
const V_WIDTH = 400;
const V_HEIGHT = 640;

// Game margins
const WALL_MARGIN = 15;
const FLOOR_MARGIN = 20;
const DEAD_LINE = 145;
const DROP_HEIGHT = 80;

// Physics parameters
const GRAVITY = 0.35;
const AIR_RESISTANCE = 0.99;
const RESTITUTION = 0.15; // Bounce bounce factor (low for stability)
const FLOOR_FRICTION = 0.95;
const MAX_VELOCITY = 16.0; // Speed cap guard against physical tunneling

// Robust LocalStorage Wrapper to prevent crashes in private mode or webviews
const safeStorage = {
    getItem(key, fallback = null) {
        try {
            const val = localStorage.getItem(key);
            return val !== null ? val : fallback;
        } catch (e) {
            return fallback;
        }
    },
    setItem(key, value) {
        try {
            localStorage.setItem(key, String(value));
            return true;
        } catch (e) {
            return false;
        }
    }
};

// Kanji Database (Tiers, Colors, Glows)
const KANJI_DATA = {
    // Tier 1 (Base)
    '木': { tier: 1, color: '#4ab97a', glow: '#2e7d32', read: 'もく' },
    '日': { tier: 1, color: '#f5c242', glow: '#f57f17', read: 'にち' },
    '月': { tier: 1, color: '#42bcf5', glow: '#0288d1', read: 'げつ' },
    '人': { tier: 1, color: '#f0f0f0', glow: '#9e9e9e', read: 'じん' },
    '女': { tier: 1, color: '#f576ba', glow: '#c2185b', read: 'じょ' },
    '子': { tier: 1, color: '#76f0f5', glow: '#0097a7', read: 'し' },
    '山': { tier: 1, color: '#a8764a', glow: '#5d4037', read: 'さん' },
    '石': { tier: 1, color: '#949ca8', glow: '#455a64', read: 'せき' },
    '門': { tier: 1, color: '#7676f5', glow: '#303f9f', read: 'もん' },
    '口': { tier: 1, color: '#f57a42', glow: '#e64a19', read: 'こう' },
    '火': { tier: 1, color: '#f54a4a', glow: '#d32f2f', read: 'か' },
    '水': { tier: 1, color: '#3182ce', glow: '#2b4365', read: 'すい' },
    '小': { tier: 1, color: '#a0aec0', glow: '#4a5568', read: 'しょう' },
    '田': { tier: 1, color: '#b7791f', glow: '#744210', read: 'でん' },
    '土': { tier: 1, color: '#9c4221', glow: '#6b2d15', read: 'ど' },
    
    // Tier 2 (Compounds)
    '林': { tier: 2, color: '#68d391', glow: '#2f855a', read: 'りん' },
    '明': { tier: 2, color: '#faf089', glow: '#b7791f', read: 'めい' },
    '休': { tier: 2, color: '#81e6d9', glow: '#2c7a7b', read: 'きゅう' },
    '好': { tier: 2, color: '#fbb6ce', glow: '#b83280', read: 'こう' },
    '岩': { tier: 2, color: '#cbd5e0', glow: '#4a5568', read: 'がん' },
    '間': { tier: 2, color: '#b794f4', glow: '#553c9a', read: 'かん' },
    '問': { tier: 2, color: '#90cdf4', glow: '#2b6cb0', read: 'もん' },
    '炎': { tier: 2, color: '#fc8181', glow: '#9b2c2c', read: 'えん' },
    '回': { tier: 2, color: '#fbd38d', glow: '#dd6b20', read: 'かい' },
    '朋': { tier: 2, color: '#90cdf4', glow: '#2b6cb0', read: 'ほう' },
    '肖': { tier: 2, color: '#e2e8f0', glow: '#718096', read: 'しょう' },
    '里': { tier: 2, color: '#dd6b20', glow: '#9c4221', read: 'り' },
    '果': { tier: 2, color: '#48bb78', glow: '#22543d', read: 'か' },
    
    // Tier 3
    '森': { tier: 3, color: '#48bb78', glow: '#22543d', read: 'しん' },
    '消': { tier: 3, color: '#319795', glow: '#1d4044', read: 'しょう' },
    '淡': { tier: 3, color: '#718096', glow: '#2d3748', read: 'たん' },

    // Tier 4 (Idioms - New for erasing puzzle)
    '森林': { tier: 4, color: '#2f855a', glow: '#1a5235', read: 'しんりん' },
    '山林': { tier: 4, color: '#38a169', glow: '#22543d', read: 'さんりん' },
    '明日': { tier: 4, color: '#dd6b20', glow: '#9c4221', read: 'あした' },
    '明月': { tier: 4, color: '#faf089', glow: '#b7791f', read: 'めいげつ' },
    '休日': { tier: 4, color: '#81e6d9', glow: '#2c7a7b', read: 'きゅうじつ' },
    '門人': { tier: 4, color: '#7676f5', glow: '#303f9f', read: 'もんじん' },
    '人間': { tier: 4, color: '#805ad5', glow: '#553c9a', read: 'にんげん' },
    '岩石': { tier: 4, color: '#cbd5e0', glow: '#4a5568', read: 'がんせき' },
    '岩山': { tier: 4, color: '#a8764a', glow: '#5d4037', read: 'いわやま' },
    '火炎': { tier: 4, color: '#e53e3e', glow: '#742a2a', read: 'かえん' },
    '炎山': { tier: 4, color: '#fc8181', glow: '#9b2c2c', read: 'えんざん' },
    '好日': { tier: 4, color: '#fbb6ce', glow: '#b83280', read: 'こうじつ' },
    '好人': { tier: 4, color: '#fbb6ce', glow: '#b83280', read: 'こうじん' },
    '人口': { tier: 4, color: '#f0f0f0', glow: '#9e9e9e', read: 'じんこう' },
    '火口': { tier: 4, color: '#f54a4a', glow: '#d32f2f', read: 'かこう' },
    '火山': { tier: 4, color: '#e53e3e', glow: '#9b2c2c', read: 'かざん' },
    '消火': { tier: 4, color: '#e53e3e', glow: '#d32f2f', read: 'しょうか' },
    '淡水': { tier: 4, color: '#3182ce', glow: '#2b4365', read: 'たんすい' },
    '水田': { tier: 4, color: '#38a169', glow: '#22543d', read: 'すいでん' },
    '里山': { tier: 4, color: '#b7791f', glow: '#744210', read: 'さとやま' },
    '山水': { tier: 4, color: '#3182ce', glow: '#2b4365', read: 'さんすい' },
    '土木': { tier: 4, color: '#9c4221', glow: '#6b2d15', read: 'どぼく' },
    '里人': { tier: 4, color: '#805ad5', glow: '#553c9a', read: 'さとびと' },
    '土石': { tier: 4, color: '#9c4221', glow: '#6b2d15', read: 'どせき' },
    '田口': { tier: 4, color: '#b7791f', glow: '#744210', read: 'たぐち' }
};

const TIER1_KANJI = ['木', '日', '月', '人', '女', '子', '山', '石', '門', '口', '火', '水', '小', '田', '土'];
const TIER2_KANJI = ['林', '明', '休', '好', '岩', '間', '問', '炎', '回', '朋', '肖', '里', '果'];

// Idiom Recipes (A + B collisions erase instantly. Avoids overlap with RECIPES)
const IDIOM_RECIPES = [
    { a: '木', b: '森', result: '森林' },
    { a: '林', b: '森', result: '森林' },
    { a: '山', b: '林', result: '山林' },
    { a: '明', b: '日', result: '明日' },
    { a: '明', b: '月', result: '明月' },
    { a: '休', b: '日', result: '休日' },
    { a: '門', b: '人', result: '門人' },
    { a: '人', b: '間', result: '人間' },
    { a: '岩', b: '石', result: '岩石' },
    { a: '岩', b: '山', result: '岩山' },
    { a: '火', b: '炎', result: '火炎' },
    { a: '炎', b: '山', result: '炎山' },
    { a: '好', b: '日', result: '好日' },
    { a: '好', b: '人', result: '好人' },
    { a: '人', b: '口', result: '人口' },
    { a: '火', b: '口', result: '火口' },
    { a: '火', b: '山', result: '火山' },
    { a: '消', b: '火', result: '消火' },
    { a: '淡', b: '水', result: '淡水' },
    { a: '水', b: '田', result: '水田' },
    { a: '里', b: '山', result: '里山' },
    { a: '山', b: '水', result: '山水' },
    { a: '土', b: '木', result: '土木' },
    { a: '里', b: '人', result: '里人' },
    { a: '土', b: '石', result: '土石' },
    { a: '田', b: '口', result: '田口' },
];

// Merge Recipes
const RECIPES = [
    { a: '木', b: '木', result: '林', tier: 2 },
    { a: '林', b: '木', result: '森', tier: 3 },
    { a: '日', b: '月', result: '明', tier: 2 },
    { a: '人', b: '木', result: '休', tier: 2 },
    { a: '女', b: '子', result: '好', tier: 2 },
    { a: '山', b: '石', result: '岩', tier: 2 },
    { a: '門', b: '日', result: '間', tier: 2 },
    { a: '門', b: '口', result: '問', tier: 2 },
    { a: '火', b: '火', result: '炎', tier: 2 },
    { a: '口', b: '口', result: '回', tier: 2 },
    { a: '月', b: '月', result: '朋', tier: 2 },
    
    // Package A & B
    { a: '小', b: '月', result: '肖', tier: 2 },
    { a: '田', b: '土', result: '里', tier: 2 },
    { a: '木', b: '田', result: '果', tier: 2 },
    { a: '水', b: '肖', result: '消', tier: 3 },
    { a: '水', b: '炎', result: '淡', tier: 3 },
];

// Decomposition mappings for Slicing
const DECOMPOSITIONS = {
    '林': ['木', '木'],
    '森': ['林', '木'],
    '明': ['日', '月'],
    '休': ['人', '木'],
    '好': ['女', '子'],
    '岩': ['山', '石'],
    '間': ['門', '日'],
    '問': ['門', '口'],
    '炎': ['火', '火'],
    '回': ['口', '口'],
    '朋': ['月', '月'],
    
    // Package A & B
    '肖': ['小', '月'],
    '里': ['田', '土'],
    '果': ['木', '田'],
    '消': ['水', '肖'],
    '淡': ['水', '炎']
};

// Radii based on Tier
function getRadiusForTier(tier) {
    if (tier === 1) return 24;
    if (tier === 2) return 38;
    return 54; // Tier 3
}

// Canonical recipe indexes: collision order does not change the result.
function recipePairKey(a, b) {
    return a <= b ? `${a}\u0000${b}` : `${b}\u0000${a}`;
}

const IDIOM_RECIPE_MAP = new Map(
    IDIOM_RECIPES.map((recipe) => [recipePairKey(recipe.a, recipe.b), recipe])
);
const MERGE_RECIPE_MAP = new Map(
    RECIPES.map((recipe) => [recipePairKey(recipe.a, recipe.b), recipe])
);
const IDIOM_RECIPE_BY_RESULT = new Map();
const IDIOM_RECIPES_BY_RESULT = new Map();
for (const recipe of IDIOM_RECIPES) {
    if (!IDIOM_RECIPE_BY_RESULT.has(recipe.result)) {
        IDIOM_RECIPE_BY_RESULT.set(recipe.result, recipe);
    }
    if (!IDIOM_RECIPES_BY_RESULT.has(recipe.result)) {
        IDIOM_RECIPES_BY_RESULT.set(recipe.result, []);
    }
    IDIOM_RECIPES_BY_RESULT.get(recipe.result).push(recipe);
}

// Sketchy Zen-style brush circle (円相 Enso)
function drawEnsoCircle(ctx, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    
    // Draw 2 overlapping sketchy strokes with slight noise
    for (let j = 0; j < 2; j++) {
        ctx.lineWidth = j === 0 ? 2.5 : 1.0;
        ctx.beginPath();
        const steps = 28;
        // Leave a tiny gap at the end (Zen circle)
        const startAngle = -Math.PI / 2 + (j * 0.05); // slight offset for second stroke
        const endAngle = startAngle + Math.PI * 2 * 0.95;
        
        for (let i = 0; i <= steps; i++) {
            const ratio = i / steps;
            const angle = startAngle + (endAngle - startAngle) * ratio;
            
            // Radial jitter noise
            const radialNoise = Math.sin(angle * 5) * 0.6 + Math.cos(angle * 11) * 0.3;
            const currentRadius = r + radialNoise;
            
            const x = Math.cos(angle) * currentRadius;
            const y = Math.sin(angle) * currentRadius;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
    }
    ctx.restore();
}

// Sound Synthesizer via Web Audio API
class SoundSynth {
    constructor() {
        this.ctx = null;
        const globalMute = safeStorage.getItem('katakata-minigames-mute', 'false') === 'true';
        this.enabled = !globalMute;
        this.compressor = null;
        this.lastPlayTimes = {};

        // Cross-tab / cross-window audio mute synchronization
        window.addEventListener('storage', (e) => {
            if (e.key === 'katakata-minigames-mute') {
                this.enabled = (e.newValue !== 'true');
                this.updateButtonUI();
            }
        });
    }

    updateButtonUI() {
        const btnSound = document.getElementById('btn-sound');
        if (btnSound) {
            btnSound.textContent = this.enabled ? '🔊' : '🔇';
            btnSound.setAttribute('aria-label', `音声を切替 (現在: ${this.enabled ? 'ON' : 'OFF'})`);
            btnSound.setAttribute('aria-pressed', String(this.enabled));
        }
    }

    suspend() {
        if (this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        try {
            const ctx = new AudioContext();
            const compressor = ctx.createDynamicsCompressor();
            compressor.threshold.setValueAtTime(-15, ctx.currentTime);
            compressor.knee.setValueAtTime(30, ctx.currentTime);
            compressor.ratio.setValueAtTime(12, ctx.currentTime);
            compressor.attack.setValueAtTime(0.003, ctx.currentTime);
            compressor.release.setValueAtTime(0.25, ctx.currentTime);
            compressor.connect(ctx.destination);
            this.ctx = ctx;
            this.compressor = compressor;
        } catch (_) {
            this.ctx = null;
            this.compressor = null;
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        safeStorage.setItem('katakata-minigames-mute', String(!this.enabled));
        this.updateButtonUI();
        return this.enabled;
    }

    _cleanupOnEnd(osc, nodes) {
        osc.onended = () => {
            for (const node of nodes) {
                try { node.disconnect(); } catch (_) {}
            }
        };
    }

    play(type) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }

        const now = this.ctx.currentTime;
        
        // Concurrency limit (debounce) to prevent ear-splitting volume stacking
        const lastPlay = this.lastPlayTimes[type] || 0;
        if (now - lastPlay < 0.05 && (type === 'bounce' || type === 'drop')) {
            return;
        }
        this.lastPlayTimes[type] = now;
        
        const dest = this.compressor || this.ctx.destination;
        
        if (type === 'drop') {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(dest);

            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.08, now + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

            this._cleanupOnEnd(osc, [osc, gain]);
            osc.start(now);
            osc.stop(now + 0.09);
        }
        else if (type === 'bounce') {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(dest);

            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(45, now + 0.1);

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.12, now + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

            this._cleanupOnEnd(osc, [osc, gain]);
            osc.start(now);
            osc.stop(now + 0.11);
        }
        else if (type === 'slice_hard') {
            // Heavy sword blade / wooden impact sound
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const filter = this.ctx.createBiquadFilter();
            
            osc.type = 'sawtooth';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(600, now);
            filter.frequency.exponentialRampToValueAtTime(120, now + 0.08);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(dest);

            const pitch = 220 + (Math.random() - 0.5) * 40;
            osc.frequency.setValueAtTime(pitch, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.1, now + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

            this._cleanupOnEnd(osc, [osc, filter, gain]);
            osc.start(now);
            osc.stop(now + 0.095);
        }
        else if (type === 'slice_split') {
            // Whoosh slash + glass ring
            const oscWhoosh = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const gainWhoosh = this.ctx.createGain();
            oscWhoosh.type = 'triangle';
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(800, now);
            oscWhoosh.connect(filter);
            filter.connect(gainWhoosh);
            gainWhoosh.connect(dest);
            
            oscWhoosh.frequency.setValueAtTime(500, now);
            oscWhoosh.frequency.exponentialRampToValueAtTime(120, now + 0.12);

            gainWhoosh.gain.setValueAtTime(0.0001, now);
            gainWhoosh.gain.linearRampToValueAtTime(0.12, now + 0.004);
            gainWhoosh.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
            
            this._cleanupOnEnd(oscWhoosh, [oscWhoosh, filter, gainWhoosh]);
            oscWhoosh.start(now);
            oscWhoosh.stop(now + 0.13);

            // Chime split
            const oscRing = this.ctx.createOscillator();
            const gainRing = this.ctx.createGain();
            oscRing.type = 'sine';
            oscRing.connect(gainRing);
            gainRing.connect(dest);

            oscRing.frequency.setValueAtTime(1200, now);
            oscRing.frequency.exponentialRampToValueAtTime(1800, now + 0.2);

            gainRing.gain.setValueAtTime(0.0001, now);
            gainRing.gain.linearRampToValueAtTime(0.06, now + 0.004);
            gainRing.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

            this._cleanupOnEnd(oscRing, [oscRing, gainRing]);
            oscRing.start(now);
            oscRing.stop(now + 0.21);
        }
        else if (type === 'merge') {
            // Traditional Koto harp sound (C major scale chimes)
            const notes = [261.63, 329.63, 392.00, 523.25];
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                const filter = this.ctx.createBiquadFilter();
                
                osc.type = 'triangle';
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(700, now + idx * 0.04);

                osc.connect(filter);
                filter.connect(gain);
                gain.connect(dest);

                osc.frequency.setValueAtTime(freq, now + idx * 0.04);
                osc.frequency.exponentialRampToValueAtTime(freq * 0.97, now + idx * 0.04 + 0.35);

                gain.gain.setValueAtTime(0.0001, now + idx * 0.04);
                gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.04 + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.4);

                this._cleanupOnEnd(osc, [osc, filter, gain]);
                osc.start(now + idx * 0.04);
                osc.stop(now + idx * 0.04 + 0.45);
            });
        }
        else if (type === 'mission_clear') {
            // Elegant jingle
            const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.connect(gain);
                gain.connect(dest);

                osc.frequency.setValueAtTime(freq, now + idx * 0.07);

                gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
                gain.gain.linearRampToValueAtTime(0.1, now + idx * 0.07 + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.4);

                this._cleanupOnEnd(osc, [osc, gain]);
                osc.start(now + idx * 0.07);
                osc.stop(now + idx * 0.07 + 0.5);
            });
        }
        else if (type === 'gameover') {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(500, now);
            filter.frequency.exponentialRampToValueAtTime(80, now + 1.2);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(dest);

            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(60, now + 1.2);

            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.12, now + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

            this._cleanupOnEnd(osc, [osc, filter, gain]);
            osc.start(now);
            osc.stop(now + 1.22);
        }
    }
}

const soundSynth = new SoundSynth();

// Game State variables
let bodies = [];
let particles = [];
let slashTrail = [];
let floatingTexts = [];
let shockwaves = [];
let shakeIntensity = 0;
let flashAlpha = 0;
let touchStartX = 0;
let touchStartY = 0;
let lastMergeTime = 0;
let chainCount = 0;
let slicesInSwipe = 0;

function spawnFloatingText(x, y, text, color = '#ffffff') {
    const clampedX = Math.max(76, Math.min(V_WIDTH - 76, x));
    floatingTexts.push({
        x: clampedX,
        y: y,
        vy: -1.2,
        text: text,
        color: color,
        alpha: 1,
        decay: 0.02
    });
}

function spawnIdiomFloatingText(x, y, text, color) {
    const clampedX = Math.max(54, Math.min(V_WIDTH - 54, x));
    floatingTexts.push({
        x: clampedX,
        y: y,
        vy: -0.8,
        text: text,
        color: color,
        alpha: 1,
        decay: 0.012,
        isIdiom: true
    });
}

// Discovered Kanji tracking (Encyclopedia)
let discoveredKanji = [];
try {
    const raw = safeStorage.getItem('kanjislicer_discovered', '[]');
    discoveredKanji = JSON.parse(raw);
    if (!Array.isArray(discoveredKanji)) discoveredKanji = [];
} catch (e) {
    discoveredKanji = [];
}

const VALID_IDIOMS = [
    '森林', '山林', '明日', '明月', '休日', '門人', 
    '人間', '岩石', '岩山', '火炎', '炎山', '好日', 
    '好人', '人口', '火口', '火山', '消火', '淡水', 
    '水田', '里山', '山水', '土木', '里人', '土石', '田口'
];
discoveredKanji = [...new Set(discoveredKanji.filter(k => VALID_IDIOMS.includes(k)))];
safeStorage.setItem('kanjislicer_discovered', JSON.stringify(discoveredKanji));

let hasUnsavedDiscoveries = false;

function saveDiscoveredKanji() {
    if (!hasUnsavedDiscoveries) return;
    if (safeStorage.setItem('kanjislicer_discovered', JSON.stringify(discoveredKanji))) {
        hasUnsavedDiscoveries = false;
    }
}

let score = 0;
let bestScore = 0;
let currentMission = '林';
let currentKanji = '木';
let nextKanji = '木';

let previewX = V_WIDTH / 2;
let dropCooldown = 0;
let isDraggingPreview = false;
let isSlicing = false;
let isPaused = false;
let gameOverCounter = 0;
let isGameOver = false;
let activePointerId = null;
let lastPointerPoint = null;
let modalReturnFocus = null;

// Elements
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const bestScoreEl = document.getElementById('best-score');
const missionKanjiEl = document.getElementById('mission-kanji');
const missionReadingEl = document.getElementById('mission-reading');
const nextPreviewEl = document.getElementById('next-preview');
const btnSound = document.getElementById('btn-sound');
const btnPause = document.getElementById('btn-pause');
const pauseModal = document.getElementById('pause-modal');
const btnResume = document.getElementById('btn-resume');
const btnPauseRestart = document.getElementById('btn-pause-restart');
const dictGrid = document.getElementById('dictionary-grid');
const deadLineAlert = document.getElementById('dead-line-alert');
const gameoverModal = document.getElementById('gameover-modal');
const finalScoreEl = document.getElementById('final-score');
const btnRestart = document.getElementById('btn-restart');

// Load Best Score
bestScore = parseInt(safeStorage.getItem('kanjislicer_best', '0'), 10) || 0;
bestScoreEl.textContent = bestScore;

// Canvas Sizing and high-DPI uniform scaling
let canvasScale = 1;
let canvasOffsetX = 0;
let canvasOffsetY = 0;

function resize() {
    handleCancel();
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    
    const scaleX = canvas.width / V_WIDTH;
    const scaleY = canvas.height / V_HEIGHT;
    // Uniform scale prevents shape distortion (oval circles)
    canvasScale = Math.min(scaleX, scaleY);
    canvasOffsetX = (canvas.width - V_WIDTH * canvasScale) / 2;
    canvasOffsetY = (canvas.height - V_HEIGHT * canvasScale) / 2;
    
    ctx.translate(canvasOffsetX, canvasOffsetY);
    ctx.scale(canvasScale, canvasScale);
}
window.addEventListener('resize', resize);
resize();

// Helper: Get Base Components of a Kanji (Idiom components decomposition)
function getBaseComponents(kanji) {
    if (kanji.length === 2) {
        return [
            ...getBaseComponents(kanji[0]),
            ...getBaseComponents(kanji[1])
        ];
    }
    if (TIER1_KANJI.includes(kanji)) return [kanji];
    const decomp = DECOMPOSITIONS[kanji];
    if (!decomp) return [kanji];
    return [
        ...getBaseComponents(decomp[0]),
        ...getBaseComponents(decomp[1])
    ];
}

// Generate Next Kanji dynamically influenced by the current mission
function generateNextKanji() {
    const bases = getBaseComponents(currentMission);
    
    // 50% chance of supplying a core component needed for the active mission
    if (Math.random() < 0.5 && bases.length > 0) {
        return bases[Math.floor(Math.random() * bases.length)];
    } else {
        // Otherwise, pick a random base kanji
        return TIER1_KANJI[Math.floor(Math.random() * TIER1_KANJI.length)];
    }
}

// Choose a New Mission (Pulling from valid 2-character idioms)
function chooseNewMission() {
    const pool = VALID_IDIOMS;
    let oldMission = currentMission;
    
    // Select new random mission, different from current
    do {
        currentMission = pool[Math.floor(Math.random() * pool.length)];
    } while (currentMission === oldMission && pool.length > 1);
    
    missionKanjiEl.textContent = currentMission;
    
    // Render Rubies for accessibility and educational aids
    const read = KANJI_DATA[currentMission].read;
    const recipes = IDIOM_RECIPES_BY_RESULT.get(currentMission) || [];
    let formulaStr = '';
    if (recipes.length > 0) {
        const joined = recipes.map(r => `${r.a} ＋ ${r.b}`).join('・');
        formulaStr = ` | ${joined} で作ろう！`;
    }
    if (missionReadingEl) {
        missionReadingEl.textContent = `読み：${read}${formulaStr}`;
    }
    
    // Update active drop queue based on new mission base components
    currentKanji = generateNextKanji();
    nextKanji = generateNextKanji();
    nextPreviewEl.textContent = nextKanji;
}

let scorePopTimer = null;

// Add Score
function addScore(pts) {
    score += pts;
    scoreEl.textContent = score;
    
    // Trigger UI micro-animation pop
    const scoreBox = document.querySelector('.score-box');
    if (scoreBox) {
        scoreBox.classList.add('pop');
        if (scorePopTimer) clearTimeout(scorePopTimer);
        scorePopTimer = setTimeout(() => {
            scoreBox.classList.remove('pop');
            scorePopTimer = null;
        }, 150);
    }

    if (score > bestScore) {
        bestScore = score;
        bestScoreEl.textContent = bestScore;
        safeStorage.setItem('kanjislicer_best', bestScore);
    }
}

// Spawn Particles
function spawnParticles(x, y, color, count, isGolden = false) {
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + (isGolden ? 1 : 2);
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - (isGolden ? 1.5 : 0.5),
            radius: Math.random() * 3 + (isGolden ? 2 : 1),
            color: color,
            alpha: 1,
            decay: Math.random() * 0.02 + 0.015,
            gravity: isGolden ? -0.02 : 0.12 // Golden floats up
        });
    }
}

// Check and resolve recipe merges
let bodiesToSpawn = [];
function checkMerge(c1, c2) {
    if (c1.toDelete || c2.toDelete) return;
    
    // 1. Idiom Recipes check (Priority 1: Erase on match)
    const idiomRecipe = IDIOM_RECIPE_MAP.get(recipePairKey(c1.kanji, c2.kanji));
    
    if (idiomRecipe) {
        c1.toDelete = true;
        c2.toDelete = true;
        
        const midX = (c1.x + c2.x) / 2;
        const midY = (c1.y + c2.y) / 2;
        const newIdiom = idiomRecipe.result;
        const idiomColor = KANJI_DATA[newIdiom].color;
        const isMission = (newIdiom === currentMission);
        
        // Track discovered idiom
        if (!discoveredKanji.includes(newIdiom)) {
            discoveredKanji.push(newIdiom);
            hasUnsavedDiscoveries = true;
            spawnFloatingText(midX, midY - 35, '新熟語解放！', '#eb5e28');
        }
        
        // Spawn idiom explosion particles
        spawnParticles(midX, midY, idiomColor, 16);
        
        // Dynamic combo chain check (within 1.2 seconds)
        const now = Date.now();
        if (now - lastMergeTime < 1200) {
            chainCount++;
        } else {
            chainCount = 1;
        }
        lastMergeTime = now;
        
        // Screen Shake & Shockwave effects
        shakeIntensity = Math.min(shakeIntensity + 8, 14);
        shockwaves.push({
            x: midX,
            y: midY,
            r: 10,
            maxR: 90,
            color: idiomColor,
            alpha: 1,
            speed: 3.5
        });

        // Floating Zen-brush style idiom popup text
        spawnIdiomFloatingText(midX, midY, newIdiom, idiomColor);

        // Check if this fulfills the mission
        if (isMission) {
            const basePoints = 120;
            const finalPoints = basePoints * chainCount;
            
            flashAlpha = 0.35; // Screen flash burst
            soundSynth.play('mission_clear');
            spawnParticles(midX, midY, '#ffd700', 36, true); // Golden sparks
            addScore(finalPoints);
            
            if (chainCount > 1) {
                spawnFloatingText(midX, midY - 25, `${chainCount}連鎖！お題達成 +${finalPoints}`, '#ffd700');
            } else {
                spawnFloatingText(midX, midY - 25, `お題達成！ +${finalPoints}`, '#ffd700');
            }
            chooseNewMission();
        } else {
            // Normal idiom erase (not the active mission - trash cleaner)
            const basePoints = 40;
            const finalPoints = basePoints * chainCount;
            
            soundSynth.play('mission_clear'); // Play pleasant chime
            addScore(finalPoints);
            
            if (chainCount > 1) {
                spawnFloatingText(midX, midY - 25, `${chainCount}連鎖！ +${finalPoints}`, '#ffd700');
            } else {
                spawnFloatingText(midX, midY - 25, `+${finalPoints}`, idiomColor);
            }
        }
        return; // Early return to avoid secondary single Kanji merging
    }
    
    // 2. Normal Merge Recipes check (Priority 2: Merge into higher tier circle)
    const recipe = MERGE_RECIPE_MAP.get(recipePairKey(c1.kanji, c2.kanji));
    
    if (recipe) {
        c1.toDelete = true;
        c2.toDelete = true;
        
        const midX = (c1.x + c2.x) / 2;
        const midY = (c1.y + c2.y) / 2;
        const newKanji = recipe.result;
        const newTier = recipe.tier;
        const newRadius = getRadiusForTier(newTier);
        
        // Spawn particles
        spawnParticles(midX, midY, KANJI_DATA[newKanji].color, 12);
        
        // Dynamic combo chain check (within 1.2 seconds)
        const now = Date.now();
        if (now - lastMergeTime < 1200) {
            chainCount++;
        } else {
            chainCount = 1;
        }
        lastMergeTime = now;
        
        // Screen Shake & Shockwave effects
        shakeIntensity = Math.min(shakeIntensity + (newTier === 3 ? 9 : 4.5), 14);
        shockwaves.push({
            x: midX,
            y: midY,
            r: 10,
            maxR: newRadius * 2.2,
            color: KANJI_DATA[newKanji].color,
            alpha: 1,
            speed: 3.0
        });

        // Spawn the compound circle
        const basePoints = newTier * 10;
        const finalPoints = basePoints * chainCount;
        
        bodiesToSpawn.push({
            x: midX,
            y: midY,
            vx: (c1.vx + c2.vx) / 2,
            vy: (c1.vy + c2.vy) / 2 - 1.5, // slight pop up
            radius: newRadius,
            kanji: newKanji,
            tier: newTier,
            color: KANJI_DATA[newKanji].color,
            angle: 0,
            angularVelocity: (Math.random() - 0.5) * 0.1,
            mass: newRadius,
            mergeCooldown: 12,
            age: 0,
            toDelete: false
        });
        
        addScore(finalPoints);
        soundSynth.play('merge');
        
        if (chainCount > 1) {
            spawnFloatingText(midX, midY - 15, `${chainCount}連鎖！ +${finalPoints}`, '#ffd700');
        } else {
            spawnFloatingText(midX, midY - 15, `+${finalPoints}`, KANJI_DATA[newKanji].color);
        }
    }
}

// Slice detection: Segment-Circle Intersection Check
function checkLineCircleIntersection(A, B, C, r) {
    let ab_x = B.x - A.x;
    let ab_y = B.y - A.y;
    let ac_x = C.x - A.x;
    let ac_y = C.y - A.y;
    
    let ab_len_sq = ab_x * ab_x + ab_y * ab_y;
    if (ab_len_sq === 0) {
        let dist = Math.sqrt(ac_x * ac_x + ac_y * ac_y);
        return dist <= r;
    }
    
    let t = (ac_x * ab_x + ac_y * ab_y) / ab_len_sq;
    t = Math.max(0, Math.min(1, t)); // clamp to line segment
    
    let closest_x = A.x + t * ab_x;
    let closest_y = A.y + t * ab_y;
    
    let dx = C.x - closest_x;
    let dy = C.y - closest_y;
    let dist_sq = dx * dx + dy * dy;
    
    return dist_sq <= r * r;
}

// Perform Slicing on a Body
function sliceBody(body, p1, p2) {
    if (body.tier === 1) {
        // Tier 1 is indestructible. Apply simple push bounce
        const dx = body.x - (p1.x + p2.x) / 2;
        const dy = body.y - (p1.y + p2.y) / 2;
        const len = Math.sqrt(dx*dx + dy*dy) || 1;
        
        body.vx += (dx / len) * 2;
        body.vy += (dy / len) * 2 - 1;
        const knockSpeed = Math.hypot(body.vx, body.vy);
        if (knockSpeed > MAX_VELOCITY) {
            body.vx = (body.vx / knockSpeed) * MAX_VELOCITY;
            body.vy = (body.vy / knockSpeed) * MAX_VELOCITY;
        }
        body.angularVelocity = (Math.random() - 0.5) * 0.3;
        
        soundSynth.play('slice_hard');
        spawnParticles(body.x, body.y, '#949ca8', 4);
        return;
    }
    
    // Tier 2 & 3 gets sliced!
    body.toDelete = true;
    soundSynth.play('slice_split');
    
    // Track multi-slice combo in a single swipe
    slicesInSwipe++;
    shakeIntensity = Math.min(shakeIntensity + 5.0, 13);
    
    if (slicesInSwipe > 1) {
        const comboText = slicesInSwipe === 2 ? '二連斬！' : (slicesInSwipe === 3 ? '三連斬！' : '神速連斬！');
        spawnFloatingText(body.x, body.y - 25, comboText, '#ffffff');
        addScore(slicesInSwipe * 5); // Combo bonus score!
    }
    
    const decomp = DECOMPOSITIONS[body.kanji];
    if (decomp) {
        // Calculate slash normal
        let sx = p2.x - p1.x;
        let sy = p2.y - p1.y;
        let len = Math.sqrt(sx*sx + sy*sy) || 1;
        let nx = -sy / len;
        let ny = sx / len;
        
        // Spawn component 1 & 2
        const c1Kanji = decomp[0];
        const c2Kanji = decomp[1];
        
        const r1 = getRadiusForTier(KANJI_DATA[c1Kanji].tier);
        const r2 = getRadiusForTier(KANJI_DATA[c2Kanji].tier);
        
        // Push apart perpendicularly to slash line
        const pushX = nx * body.radius * 0.45;
        const pushY = ny * body.radius * 0.45;
        
        const spawnComponent = (kanji, rx, px, py, dir) => {
            const clampedX = Math.max(WALL_MARGIN + rx, Math.min(V_WIDTH - WALL_MARGIN - rx, body.x + px * dir));
            const clampedY = Math.min(V_HEIGHT - FLOOR_MARGIN - rx, body.y + py * dir);
            bodiesToSpawn.push({
                x: clampedX,
                y: clampedY,
                vx: body.vx + nx * dir * 2.8,
                vy: body.vy + ny * dir * 2.8 - 1.2, // slight pop up
                radius: rx,
                kanji: kanji,
                tier: KANJI_DATA[kanji].tier,
                color: KANJI_DATA[kanji].color,
                angle: Math.random() * Math.PI,
                angularVelocity: dir * 0.25,
                mass: rx,
                mergeCooldown: 50, // high cooldown frames to let them separate
                age: 0,
                toDelete: false
            });
        };
        
        spawnComponent(c1Kanji, r1, pushX, pushY, 1);
        spawnComponent(c2Kanji, r2, pushX, pushY, -1);
        
        // Spatter particles (ink splat theme)
        spawnParticles(body.x, body.y, '#1c1c1e', 18);
        spawnParticles(body.x, body.y, KANJI_DATA[body.kanji].color, 8);
    }
}

// Input Helpers
function getVirtualCoords(e) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0 || canvasScale <= 0) {
        return { x: previewX, y: DROP_HEIGHT };
    }
    const touch = e.touches && Array.from(e.touches).find(item => item.identifier === activePointerId);
    const clientX = e.clientX !== undefined ? e.clientX : (touch ? touch.clientX : 0);
    const clientY = e.clientY !== undefined ? e.clientY : (touch ? touch.clientY : 0);
    
    // Convert DOM client coordinates to High-DPI physical canvas space
    const canvasPxX = (clientX - rect.left) * (canvas.width / rect.width);
    const canvasPxY = (clientY - rect.top) * (canvas.height / rect.height);
    
    // Transform physical canvas pixels into virtual resolution space (V_WIDTH x V_HEIGHT)
    const x = (canvasPxX - canvasOffsetX) / canvasScale;
    const y = (canvasPxY - canvasOffsetY) / canvasScale;
    return { x, y };
}

// Only the pointer that began a gesture may move, drop, or cancel it.
function matchesActivePointer(e) {
    if (activePointerId === null) return false;
    if (e.pointerId !== undefined) return e.pointerId === activePointerId;
    if (e.changedTouches) {
        return Array.from(e.changedTouches).some(touch => touch.identifier === activePointerId);
    }
    return activePointerId === 'mouse';
}

// Mouse/Touch Listeners
function handleStart(e) {
    if (isGameOver || isPaused || activePointerId !== null) return;
    if (e.isPrimary === false || (e.button !== undefined && e.button !== 0)) return;
    activePointerId = e.pointerId !== undefined ? e.pointerId :
        (e.changedTouches ? e.changedTouches[0].identifier : 'mouse');
    if (e.cancelable) e.preventDefault();
    canvas.focus({ preventScroll: true });
    soundSynth.init(); // Initialize audio context on first tap
    soundSynth.resume();

    // Lock pointer stream to canvas for ultra-smooth responsiveness
    if (e.target && e.target.setPointerCapture && e.pointerId !== undefined) {
        try { e.target.setPointerCapture(e.pointerId); } catch (err) {}
    }
    
    const coords = getVirtualCoords(e);
    lastPointerPoint = coords;
    touchStartX = coords.x;
    touchStartY = coords.y;
    
    // Only initiate drag preview if tap is near previewX and in upper zone
    const distToPreview = Math.abs(coords.x - previewX);
    if (coords.y <= DEAD_LINE - 10 && distToPreview < 65) {
        if (dropCooldown === 0) {
            isDraggingPreview = true;
            previewX = Math.max(WALL_MARGIN + getRadiusForTier(1), Math.min(V_WIDTH - WALL_MARGIN - getRadiusForTier(1), coords.x));
        } else {
            // Release pointer lock during drop cooldown so the user is not stuck unresponsive
            activePointerId = null;
            lastPointerPoint = null;
            if (e.target && e.target.releasePointerCapture && e.pointerId !== undefined) {
                try { e.target.releasePointerCapture(e.pointerId); } catch (_) {}
            }
            return;
        }
    } else {
        // Slash zone interaction
        isSlicing = true;
        slicesInSwipe = 0; // reset combo count for this swipe
        slashTrail = [{ x: coords.x, y: coords.y, age: 0 }];
    }
}

function handleMove(e) {
    if (isGameOver || isPaused || !matchesActivePointer(e)) return;
    if (e.cancelable) e.preventDefault();
    const coords = getVirtualCoords(e);
    
    if (isDraggingPreview) {
        // Only switch to slicing mode if the user deliberately drags downward into the play board
        const dy = coords.y - touchStartY;
        const dx = Math.abs(coords.x - touchStartX);
        if (coords.y > DEAD_LINE && dy > 32 && dy > dx * 1.2) {
            isDraggingPreview = false;
            isSlicing = true;
            slicesInSwipe = 0;
            slashTrail = [{ x: coords.x, y: coords.y, age: 0 }];
            lastPointerPoint = coords;
            return;
        }
        previewX = Math.max(WALL_MARGIN + getRadiusForTier(1), Math.min(V_WIDTH - WALL_MARGIN - getRadiusForTier(1), coords.x));
    } else if (isSlicing) {
        const lastPt = lastPointerPoint;
        if (lastPt) {
            const dist = Math.sqrt((coords.x - lastPt.x)**2 + (coords.y - lastPt.y)**2);
            if (dist > 3) {
                // Check slice intersections on all active bodies
                const p1 = { x: lastPt.x, y: lastPt.y };
                const p2 = { x: coords.x, y: coords.y };
                
                for (let body of bodies) {
                    if (!body.toDelete && checkLineCircleIntersection(p1, p2, body, body.radius)) {
                        sliceBody(body, p1, p2);
                    }
                }
                
                slashTrail.push({ x: coords.x, y: coords.y, age: 0 });
                lastPointerPoint = coords;
            }
        }
    }
}

function handleEnd(e) {
    if (!matchesActivePointer(e)) return;
    if (isPaused || isGameOver) {
        handleCancel();
        return;
    }
    if (e && e.cancelable) e.preventDefault();
    if (isDraggingPreview && dropCooldown === 0) {
        // Drop Kanji!
        const r = getRadiusForTier(1);
        bodies.push({
            x: previewX,
            y: DROP_HEIGHT,
            vx: 0,
            vy: 2.5,
            radius: r,
            kanji: currentKanji,
            tier: 1,
            color: KANJI_DATA[currentKanji].color,
            angle: 0,
            angularVelocity: 0,
            mass: r,
            mergeCooldown: 0,
            age: 0,
            toDelete: false
        });
        
        soundSynth.play('drop');
        dropCooldown = 40; // Cooldown frames (~0.66s)
        
        currentKanji = nextKanji;
        nextKanji = generateNextKanji();
        nextPreviewEl.textContent = nextKanji;
    }
    
    handleCancel();
}

function handleCancel(e) {
    if (e && !matchesActivePointer(e)) return;
    activePointerId = null;
    lastPointerPoint = null;
    isDraggingPreview = false;
    isSlicing = false;
    slashTrail = [];
}

if (window.PointerEvent) {
    canvas.addEventListener('pointerdown', handleStart);
    canvas.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleEnd);
    canvas.addEventListener('pointercancel', handleCancel);
    canvas.addEventListener('lostpointercapture', handleCancel);
} else {
    canvas.addEventListener('mousedown', handleStart);
    canvas.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    canvas.addEventListener('touchstart', handleStart, { passive: false });
    canvas.addEventListener('touchmove', handleMove, { passive: false });
    window.addEventListener('touchend', handleEnd);
    canvas.addEventListener('touchcancel', handleCancel);
}

window.addEventListener('blur', () => {
    handleCancel();
    if (!isGameOver && !isPaused) pauseGame();
});

// Modal state is shared by mouse, touch, keyboard, and interrupted play.
function showModal(modal, focusTarget) {
    if (!modalReturnFocus) modalReturnFocus = document.activeElement;
    modal.hidden = false;
    modal.classList.remove('hidden');
    document.getElementById('game-container').inert = true;
    focusTarget.focus({ preventScroll: true });
}

function hideModal(modal) {
    modal.hidden = true;
    modal.classList.add('hidden');
    document.getElementById('game-container').inert = false;
    const target = modalReturnFocus || canvas;
    modalReturnFocus = null;
    target.focus({ preventScroll: true });
}

function pauseGame() {
    if (isGameOver || isPaused) return;
    isPaused = true;
    handleCancel();
    soundSynth.suspend();
    saveDiscoveredKanji();
    updateDictionaryUI();
    btnPause.setAttribute('aria-expanded', 'true');
    showModal(pauseModal, btnResume);
}

function resumeGame() {
    if (!isPaused || isGameOver) return;
    isPaused = false;
    handleCancel();
    btnPause.setAttribute('aria-expanded', 'false');
    hideModal(pauseModal);
    soundSynth.resume();
}

// Keep native Space/Enter activation on buttons and links, ignore held keys.
window.addEventListener('keydown', (e) => {
    const modal = isGameOver ? gameoverModal : (isPaused ? pauseModal : null);
    if (modal && e.code === 'Tab') {
        const controls = Array.from(modal.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]'))
            .filter(el => typeof el.getClientRects !== 'function' || el.getClientRects().length > 0);
        if (!controls.length) {
            e.preventDefault();
            return;
        }
        const first = controls[0];
        const last = controls[controls.length - 1];
        const insideModal = typeof modal.contains === 'function'
            ? modal.contains(document.activeElement)
            : controls.includes(document.activeElement);
        if (!insideModal) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
        return;
    }
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (e.code === 'Space' && e.target.closest('button, a[href]')) return;

    if (e.code === 'Space' || e.code === 'KeyP') {
        e.preventDefault();
        if (isPaused) resumeGame();
        else pauseGame();
    } else if (e.code === 'KeyR') {
        e.preventDefault();
        restartGame();
    } else if (e.code === 'Escape' && isPaused) {
        e.preventDefault();
        resumeGame();
    }
});

btnSound.addEventListener('click', () => soundSynth.toggle());
soundSynth.updateButtonUI();

btnPause.addEventListener('click', pauseGame);
btnResume.addEventListener('click', resumeGame);
btnPauseRestart.addEventListener('click', restartGame);

// Get formula text for dictionary UI (Idiom style)
function getFormulaText(kanji) {
    const recipes = IDIOM_RECIPES_BY_RESULT.get(kanji);
    if (!recipes || recipes.length === 0) return '';
    return recipes.map(recipe => `${recipe.a} + ${recipe.b}`).join(' / ');
}

// Convert Hex to RGB helper for box shadow transparency
function hexToRgb(hex) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 255, 255';
}

// Initialize Dictionary skeleton once to avoid heavy garbage collection (GC) load
let isDictInitialized = false;
function initDictionarySkeleton() {
    if (isDictInitialized) return;
    dictGrid.innerHTML = '';
    
    const targetKanji = VALID_IDIOMS;
    targetKanji.forEach(k => {
        const card = document.createElement('div');
        card.className = 'recipe-card locked';
        card.setAttribute('data-kanji', k);
        
        const kanjiEl = document.createElement('div');
        kanjiEl.className = 'dict-kanji';
        kanjiEl.textContent = '??';
        
        const readingEl = document.createElement('div');
        readingEl.className = 'dict-reading';
        readingEl.textContent = '???';
        
        const formulaEl = document.createElement('div');
        formulaEl.className = 'dict-formula';
        formulaEl.textContent = getFormulaText(k);
        
        card.appendChild(kanjiEl);
        card.appendChild(readingEl);
        card.appendChild(formulaEl);
        dictGrid.appendChild(card);
    });
    isDictInitialized = true;
}

// Efficiently update dictionary card attributes and progress bar
function updateDictionaryUI() {
    initDictionarySkeleton();
    
    const unlockedCount = discoveredKanji.length;
    const totalCount = VALID_IDIOMS.length;
    const percent = Math.round((unlockedCount / totalCount) * 100);
    
    const progressTextEl = document.getElementById('dict-progress-text');
    const progressFillEl = document.getElementById('dict-progress-fill');
    if (progressTextEl) progressTextEl.textContent = `${unlockedCount} / ${totalCount} (${percent}%)`;
    if (progressFillEl) progressFillEl.style.width = `${percent}%`;
    
    const cards = dictGrid.querySelectorAll('.recipe-card');
    cards.forEach(card => {
        const k = card.getAttribute('data-kanji');
        const data = KANJI_DATA[k];
        if (!data) return;
        
        const isUnlocked = discoveredKanji.includes(k);
        const kanjiEl = card.querySelector('.dict-kanji');
        const readingEl = card.querySelector('.dict-reading');
        
        if (isUnlocked) {
            card.className = 'recipe-card unlocked';
            card.style.borderColor = data.color;
            card.style.boxShadow = `inset 0 0 10px rgba(${hexToRgb(data.color)}, 0.15)`;
            
            kanjiEl.textContent = k;
            kanjiEl.style.color = data.color;
            kanjiEl.style.textShadow = `0 0 8px ${data.glow}`;
            
            readingEl.textContent = `読み: ${data.read}`;
        } else {
            card.className = 'recipe-card locked';
            card.style.borderColor = '';
            card.style.boxShadow = '';
            
            kanjiEl.textContent = '??';
            kanjiEl.style.color = '';
            kanjiEl.style.textShadow = '';
            
            readingEl.textContent = '???';
        }
    });
}

// Game loop physics updates
function updatePhysics() {
    // 1. Gravity and velocity updates
    for (let body of bodies) {
        body.vy += GRAVITY;
        body.vx *= AIR_RESISTANCE;
        body.vy *= AIR_RESISTANCE;
        
        // Speed cap guard against physical tunneling
        const speed = Math.hypot(body.vx, body.vy);
        if (speed > MAX_VELOCITY) {
            body.vx = (body.vx / speed) * MAX_VELOCITY;
            body.vy = (body.vy / speed) * MAX_VELOCITY;
        }
        
        body.x += body.vx;
        body.y += body.vy;
        
        body.angle += body.angularVelocity;
        body.angularVelocity *= 0.96; // spin damping
        
        if (body.mergeCooldown > 0) body.mergeCooldown--;
        body.age++;
    }
    
    // 2. Boundary bounds constraints
    for (let body of bodies) {
        const floorY = V_HEIGHT - FLOOR_MARGIN - body.radius;
        if (body.y > floorY) {
            body.y = floorY;
            
            // Resting contact threshold to prevent endless micro-bounces and jitter sounds
            if (Math.abs(body.vy) < 1.1) {
                body.vy = 0;
            } else {
                body.vy = -body.vy * RESTITUTION;
                if (Math.abs(body.vy) > 0.5) {
                    soundSynth.play('bounce');
                }
            }
            
            body.vx *= FLOOR_FRICTION;
            if (Math.abs(body.vx) < 0.08) {
                body.vx = 0;
            }
            
            // Roll animation spin based on velocity
            body.angularVelocity = body.vx / body.radius;
        }
        
        const leftX = WALL_MARGIN + body.radius;
        if (body.x < leftX) {
            body.x = leftX;
            body.vx = -body.vx * RESTITUTION;
            if (Math.abs(body.vx) < 0.1) body.vx = 0;
            body.angularVelocity = -body.vy / body.radius * 0.15;
        }
        
        const rightX = V_WIDTH - WALL_MARGIN - body.radius;
        if (body.x > rightX) {
            body.x = rightX;
            body.vx = -body.vx * RESTITUTION;
            if (Math.abs(body.vx) < 0.1) body.vx = 0;
            body.angularVelocity = body.vy / body.radius * 0.15;
        }
    }
    
    // 3. Circle-to-circle collisions (4 passes for stability)
    for (let pass = 0; pass < 4; pass++) {
        for (let i = 0; i < bodies.length; i++) {
            for (let j = i + 1; j < bodies.length; j++) {
                const c1 = bodies[i];
                const c2 = bodies[j];
                
                if (c1.toDelete || c2.toDelete) continue;
                
                const dx = c2.x - c1.x;
                const dy = c2.y - c1.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                const minDist = c1.radius + c2.radius;
                
                if (dist < minDist) {
                    const overlap = minDist - dist;
                    const nx = dx / (dist || 1);
                    const ny = dy / (dist || 1);
                    
                    // Separate circles based on mass ratios
                    const totalMass = c1.mass + c2.mass;
                    const r1 = c2.mass / totalMass;
                    const r2 = c1.mass / totalMass;
                    
                    c1.x -= nx * overlap * r1;
                    c1.y -= ny * overlap * r1;
                    c2.x += nx * overlap * r2;
                    c2.y += ny * overlap * r2;
                    
                    // Relative velocities along normal
                    const rvx = c2.vx - c1.vx;
                    const rvy = c2.vy - c1.vy;
                    const velAlongNormal = rvx * nx + rvy * ny;
                    
                    if (velAlongNormal < 0) {
                        const impulse = -(1 + RESTITUTION) * velAlongNormal / (1/c1.mass + 1/c2.mass);
                        c1.vx -= (1/c1.mass) * impulse * nx;
                        c1.vy -= (1/c1.mass) * impulse * ny;
                        c2.vx += (1/c2.mass) * impulse * nx;
                        c2.vy += (1/c2.mass) * impulse * ny;
                        
                        // Apply tangent spin torque
                        const tx = -ny;
                        const ty = nx;
                        const rvt = rvx * tx + rvy * ty;
                        c1.angularVelocity += rvt * 0.005;
                        c2.angularVelocity -= rvt * 0.005;
                    }
                    
                    // Trigger Merge
                    if (c1.mergeCooldown === 0 && c2.mergeCooldown === 0) {
                        checkMerge(c1, c2);
                    }
                }
            }
        }
    }
    
    // Clean up deletes and spawn new ones
    bodies = bodies.filter(b => !b.toDelete);
    if (bodiesToSpawn.length > 0) {
        bodies.push(...bodiesToSpawn);
        bodiesToSpawn = [];
    }
}

// Dead Line Check (Game Over check)
function checkGameOver() {
    let overLimit = false;
    for (let body of bodies) {
        // Trigger alert only for settled items, aged past initial fall
        if (body.age > 80 && (body.y - body.radius < DEAD_LINE)) {
            overLimit = true;
            break;
        }
    }
    
    if (overLimit) {
        gameOverCounter++;
        deadLineAlert.hidden = false;
        deadLineAlert.classList.add('active');
        const remainingSec = Math.max(1, Math.ceil((180 - gameOverCounter) / 60));
        const warningText = `警告：溢れそう！ (${remainingSec}秒)`;
        if (deadLineAlert.textContent !== warningText) deadLineAlert.textContent = warningText;
        deadLineAlert.style.backgroundColor = `rgba(220, 38, 38, ${0.75 + (gameOverCounter / 180) * 0.25})`;
        if (gameOverCounter > 180) { // 3 seconds at 60fps
            triggerGameOver();
        }
    } else {
        gameOverCounter = 0;
        deadLineAlert.hidden = true;
        deadLineAlert.classList.remove('active');
        deadLineAlert.style.backgroundColor = '';
    }
}

// In-place array pruning helper to prevent 60 FPS GC garbage collection spikes
function pruneInPlace(arr, predicate) {
    let writeIndex = 0;
    for (let readIndex = 0; readIndex < arr.length; readIndex++) {
        const item = arr[readIndex];
        if (predicate(item)) {
            arr[writeIndex++] = item;
        }
    }
    arr.length = writeIndex;
}

function triggerGameOver() {
    if (isGameOver) return;
    handleCancel();
    isGameOver = true;
    saveDiscoveredKanji(); // Ensure discoveries are saved to localStorage on game over
    soundSynth.play('gameover');
    finalScoreEl.textContent = score;
    showModal(gameoverModal, btnRestart);
}

// Restart Game
function restartGame() {
    saveDiscoveredKanji();
    handleCancel();
    isPaused = false;
    btnPause.setAttribute('aria-expanded', 'false');
    pauseModal.hidden = true;
    pauseModal.classList.add('hidden');
    hideModal(gameoverModal);
    soundSynth.resume();
    bodiesToSpawn = [];
    lastMergeTime = 0;
    flashAlpha = 0;
    previewX = V_WIDTH / 2;
    bodies = [];
    particles = [];
    slashTrail = [];
    floatingTexts = [];
    shockwaves = [];
    shakeIntensity = 0;
    chainCount = 0;
    slicesInSwipe = 0;
    score = 0;
    scoreEl.textContent = 0;
    gameOverCounter = 0;
    isGameOver = false;
    dropCooldown = 0;
    deadLineAlert.hidden = true;
    deadLineAlert.classList.remove('active');
    deadLineAlert.style.backgroundColor = '';
    gameoverModal.classList.add('hidden');
    chooseNewMission();
}

btnRestart.addEventListener('click', restartGame);

// Render Call
function draw() {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, V_WIDTH, V_HEIGHT);
    ctx.clip();
    // Apply Screen Shake if active
    if (shakeIntensity > 0.1) {
        const dx = (Math.random() - 0.5) * shakeIntensity;
        const dy = (Math.random() - 0.5) * shakeIntensity;
        ctx.translate(dx, dy);
    }
    
    // 1. Draw grid backdrop (Subtle, calligraphy styled vibe)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 1;
    for (let x = 0; x < V_WIDTH; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, V_HEIGHT);
        ctx.stroke();
    }
    for (let y = 0; y < V_HEIGHT; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(V_WIDTH, y);
        ctx.stroke();
    }
    
    // Drop zone visual background header area
    ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
    ctx.fillRect(0, 0, V_WIDTH, DEAD_LINE - 25);
    
    // 2. Draw Drop Line & Dead Line
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, DEAD_LINE - 25);
    ctx.lineTo(V_WIDTH, DEAD_LINE - 25);
    ctx.stroke();
    
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)'; // Dead Line
    ctx.beginPath();
    ctx.moveTo(WALL_MARGIN, DEAD_LINE);
    ctx.lineTo(V_WIDTH - WALL_MARGIN, DEAD_LINE);
    ctx.stroke();
    ctx.setLineDash([]); // Reset dash
    
    // 3. Draw container boundaries
    ctx.fillStyle = '#1c1f26';
    ctx.fillRect(0, V_HEIGHT - FLOOR_MARGIN, V_WIDTH, FLOOR_MARGIN); // Floor
    ctx.fillRect(0, 0, WALL_MARGIN, V_HEIGHT); // Left wall
    ctx.fillRect(V_WIDTH - WALL_MARGIN, 0, WALL_MARGIN, V_HEIGHT); // Right wall
    
    // 4. Draw Guide line (when dragging preview)
    if (isDraggingPreview && dropCooldown === 0) {
        ctx.setLineDash([5, 8]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(previewX, DROP_HEIGHT);
        ctx.lineTo(previewX, V_HEIGHT - FLOOR_MARGIN);
        ctx.stroke();
        ctx.setLineDash([]);
    }
    
    // 5. Draw Preview Kanji
    if (dropCooldown === 0 && !isGameOver) {
        const data = KANJI_DATA[currentKanji];
        const r = getRadiusForTier(1);
        
        ctx.save();
        ctx.translate(previewX, DROP_HEIGHT);
        
        // Draw glow
        ctx.shadowColor = data.glow;
        ctx.shadowBlur = 8;
        ctx.fillStyle = 'rgba(25, 29, 38, 0.85)';
        ctx.strokeStyle = data.color;
        ctx.lineWidth = 2.5;
        
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow
        
        // Draw Text
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${r * 1.1}px 'Kaisei Decol', 'Noto Serif JP', serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(currentKanji, 0, 1);
        ctx.restore();
    }
    
    // 5.5 Draw Shockwaves
    for (let sw of shockwaves) {
        ctx.save();
        ctx.globalAlpha = sw.alpha;
        ctx.strokeStyle = sw.color;
        ctx.shadowColor = sw.color;
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }

    // 6. Draw Physics Bodies
    for (let body of bodies) {
        const data = KANJI_DATA[body.kanji];
        ctx.save();
        ctx.translate(body.x, body.y);
        ctx.rotate(body.angle);
        
        // Check if this body is causing a game-over warning alert
        const isWarning = body.age > 80 && (body.y - body.radius < DEAD_LINE);
        
        if (isWarning) {
            // Apply warning micro-shake and red glow aura
            const shake = Math.sin(Date.now() / 25) * 0.9;
            ctx.translate(shake, -shake);
            ctx.shadowColor = '#ef4444';
            ctx.shadowBlur = 14 + Math.sin(Date.now() / 60) * 4;
        } else {
            ctx.shadowColor = data.glow;
            ctx.shadowBlur = 10;
        }
        
        // Translucent parchment/glass background circle
        ctx.fillStyle = 'rgba(16, 18, 23, 0.82)';
        ctx.beginPath();
        ctx.arc(0, 0, body.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Sketchy Zen-style brush circle boundary
        drawEnsoCircle(ctx, body.radius, isWarning ? '#ef4444' : data.color);
        ctx.shadowBlur = 0; // Reset
        
        // Kanji character text (shifted slightly up)
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${body.radius * 1.05}px 'Kaisei Decol', 'Noto Serif JP', serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(body.kanji, 0, -body.radius * 0.12);
        
        // Furigana (Ruby) reading under the Kanji
        ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
        ctx.font = `bold ${body.radius * 0.34}px 'Noto Sans JP', sans-serif`;
        ctx.fillText(data.read, 0, body.radius * 0.45);
        
        ctx.restore();
    }
    
    // 7. Draw Fading Particles
    for (let p of particles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    
    // 8. Draw Swipe / Slash trail
    if (slashTrail.length > 1) {
        ctx.save();
        ctx.shadowColor = KANJI_DATA[currentMission].color;
        ctx.shadowBlur = 10;
        
        // Multi-layered glowing neon slash stroke
        for (let i = 1; i < slashTrail.length; i++) {
            const p1 = slashTrail[i - 1];
            const p2 = slashTrail[i];
            const ratio = i / slashTrail.length;
            
            ctx.strokeStyle = `rgba(255, 255, 255, ${ratio * 0.95})`;
            ctx.lineWidth = ratio * 6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
        }
        ctx.restore();
    }
    
    // 9. Draw Floating Texts
    for (let ft of floatingTexts) {
        ctx.save();
        ctx.globalAlpha = ft.alpha;
        if (ft.isIdiom) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
            ctx.shadowBlur = 8;
            
            // Draw background stroke (white border)
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.font = `bold 28px 'Kaisei Decol', 'Noto Serif JP', serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.strokeText(ft.text, ft.x, ft.y);
            
            // Draw actual text on top
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, ft.y);
        } else {
            ctx.fillStyle = ft.color;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
            ctx.shadowBlur = 6;
            ctx.font = "bold 16px 'Noto Sans JP', sans-serif";
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.restore();
    }
    // Clean floating text & particle rendering (No blinding full-screen flashes)
    ctx.restore(); // Restore screen shake save
}

// Update game mechanics loops
function update() {
    if (isPaused) return;
    
    if (!isGameOver) {
        updatePhysics();
        checkGameOver();
    }
    
    // Decay flash overlay
    if (flashAlpha > 0.005) {
        flashAlpha *= 0.86;
    } else {
        flashAlpha = 0;
    }

    // Decay screen shake
    if (shakeIntensity > 0.05) {
        shakeIntensity *= 0.88;
    } else {
        shakeIntensity = 0;
    }
    
    // Update shockwaves
    for (let sw of shockwaves) {
        sw.r += sw.speed;
        sw.alpha -= 0.035;
    }
    pruneInPlace(shockwaves, sw => sw.alpha > 0);
    
    // Update particles positions
    for (let p of particles) {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
    }
    pruneInPlace(particles, p => p.alpha > 0);
    
    // Update floating texts positions
    for (let ft of floatingTexts) {
        ft.y += ft.vy;
        ft.alpha -= ft.decay;
    }
    pruneInPlace(floatingTexts, ft => ft.alpha > 0);
    
    // Update slash trail aging
    for (let pt of slashTrail) {
        pt.age++;
    }
    pruneInPlace(slashTrail, pt => pt.age < 8);
    
    if (dropCooldown > 0) dropCooldown--;
}

// Tick Game Loop
let rafId = null;
function scheduleNextTick() {
    if (rafId !== null || document.hidden) return;
    rafId = requestAnimationFrame(tick);
}

function tick() {
    rafId = null;
    if (document.hidden) return;
    update();
    draw();
    scheduleNextTick();
}

// Switching apps must not keep playing or resume audio behind a pause dialog.
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (rafId !== null) {
            if (typeof cancelAnimationFrame === 'function') {
                cancelAnimationFrame(rafId);
            }
            rafId = null;
        }
        handleCancel();
        pauseGame();
        saveDiscoveredKanji();
        soundSynth.suspend();
    } else {
        scheduleNextTick();
    }
});

// Start Game Setup
chooseNewMission();
scheduleNextTick();
