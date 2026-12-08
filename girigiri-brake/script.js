/**
 * ギリギリ・ブレーキ！ - Refactored Main Script
 *
 * [Architecture Overview]
 * - Config: 定数やゲームの基本設定
 * - AudioManager: Web Audio APIを用いた動的サウンド生成の管理
 * - UIManager: DOM操作と画面遷移、アニメーションの管理
 * - ParticleSystem: パーティクル（火花など）の物理演算と描画
 * - GameController: メインのゲームループ、状態遷移、入力判定を統括
 */

const CONFIG = {
    LOGICAL_WIDTH: 1000,
    LOGICAL_HEIGHT: 600,
    GROUND_Y: 450,
    CLIFF_X: 12000,
    BASE_ACC: 950,
    BASE_FRIC: 1900,
    DANGER_DISTANCE_PX: 5000,
    PLAYER_SIZE: 46,
    PLAYER_WIDTH: 118
};

const STATE = { START: 0, READY: 1, RUNNING: 2, BRAKING: 3, RESULT: 4, FALLING: 5 };

const WEATHERS = [
    { name: '☀️ NORMAL', acc: 1.0, fric: 1.0, color: '#fff' },
    { name: '💨 TAILWIND (追い風)', acc: 1.3, fric: 0.8, color: '#00f2fe' },
    { name: '🌪️ HEADWIND (向かい風)', acc: 0.8, fric: 1.2, color: '#ffb347' },
    { name: '🌧️ RAIN (滑る)', acc: 0.9, fric: 0.55, color: '#7dd3fc' }
];

// ==========================================
// AudioManager
// ==========================================
class AudioManager {
    constructor() {
        this.audioCtx = null;
        this.skidOscillator = null;
        this.skidGain = null;
        this.skidIsRain = false;
        this.isMuted = false;
        try {
            this.isMuted = localStorage.getItem('katakata-minigames-mute') === 'true';
        } catch (_) {
            this.isMuted = false;
        }
    }

    setMuted(muted) {
        this.isMuted = muted;
        try {
            localStorage.setItem('katakata-minigames-mute', String(muted));
        } catch (_) {
            // Storage may be blocked in restricted contexts.
        }
        if (muted) {
            this.stopSkid();
        }
    }

    init() {
        if (this.isMuted) return;
        if (!this.audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            try {
                this.audioCtx = new AudioContextClass();
            } catch (_) {
                this.audioCtx = null;
                return;
            }
        }
        if (this.audioCtx.state === 'suspended') {
            try {
                const resumeResult = this.audioCtx.resume();
                if (resumeResult && typeof resumeResult.catch === 'function') {
                    resumeResult.catch(() => {});
                }
            } catch (_) {}
        }
    }

    _createOscillator(type, freq) {
        if (this.isMuted) return null;
        if (!this.audioCtx) return null;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        osc.onended = () => {
            try { osc.disconnect(); gain.disconnect(); } catch (_) {}
        };
        return { osc, gain };
    }

    playStart() {
        if (this.isMuted || !this.audioCtx) return;
        const nodes = this._createOscillator('square', 150);
        if (!nodes) return;
        const now = this.audioCtx.currentTime;
        const { osc, gain } = nodes;
        osc.frequency.exponentialRampToValueAtTime(500, now + 0.5);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.51);
    }

    playFall() {
        if (this.isMuted || !this.audioCtx) return;
        const nodes = this._createOscillator('triangle', 200);
        if (!nodes) return;
        const now = this.audioCtx.currentTime;
        const { osc, gain } = nodes;
        osc.frequency.exponentialRampToValueAtTime(20, now + 1);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.015);
        gain.gain.linearRampToValueAtTime(0, now + 1);
        osc.start(now);
        osc.stop(now + 1.01);
    }

    playSuccess() {
        if (this.isMuted || !this.audioCtx) return;
        const nodes = this._createOscillator('sine', 523.25);
        if (!nodes) return;
        const now = this.audioCtx.currentTime;
        const { osc, gain } = nodes;
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        osc.frequency.setValueAtTime(1046.50, now + 0.3);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.015);
        gain.gain.linearRampToValueAtTime(0, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.61);
    }

    playSkidStart(weather) {
        if (this.isMuted) return;
        if (!this.audioCtx || this.skidOscillator) return;
        const now = this.audioCtx.currentTime;
        const isRain = weather?.name.includes('RAIN');
        this.skidIsRain = isRain;
        
        const primaryFreq = isRain ? 360 : 850;
        const secondaryFreq = isRain ? 720 : 1700;
        const primaryGain = isRain ? 0.035 : 0.06;
        const secondaryGain = isRain ? 0.012 : 0.03;

        const nodes = this._createOscillator(isRain ? 'triangle' : 'sawtooth', primaryFreq);
        if (!nodes) return;
        const { osc, gain } = nodes;
        const osc2 = this.audioCtx.createOscillator();
        const gain2 = this.audioCtx.createGain();
        osc2.type = isRain ? 'sine' : 'triangle';
        osc2.frequency.setValueAtTime(secondaryFreq, now);
        
        osc2.connect(gain2);
        gain2.connect(this.audioCtx.destination);
        osc2.onended = () => {
            try { osc2.disconnect(); gain2.disconnect(); } catch (_) {}
        };
        
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(primaryGain, now + 0.015);
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(secondaryGain, now + 0.015);
        
        osc.start(now);
        osc2.start(now);
        
        this.skidOscillator = osc;
        this.skidOscillator2 = osc2;
        this.skidGain = gain;
        this.skidGain2 = gain2;
    }

    updateSkid(speed) {
        if (this.skidOscillator && speed > 0 && this.audioCtx) {
            const now = this.audioCtx.currentTime;
            // 速度低下に合わせて摩擦ピッチがキキーと変化するよう動的に制御
            const baseFreq = this.skidIsRain
                ? Math.max(160, (speed / 2000) * 260 + 160)
                : Math.max(250, (speed / 2000) * 600 + 250);
            
            const vibrato = this.skidIsRain ? Math.sin(now * 28) * 8 : Math.sin(now * 60) * 20;
            this.skidOscillator.frequency.setValueAtTime(baseFreq + vibrato, now);
            
            if (this.skidOscillator2) {
                const multiplier = this.skidIsRain ? 1.55 : 2;
                this.skidOscillator2.frequency.setValueAtTime((baseFreq * multiplier) + vibrato, now);
            }
        }
    }

    stopSkid() {
        if (this.skidOscillator && this.audioCtx) {
            const now = this.audioCtx.currentTime;
            this.skidGain.gain.cancelScheduledValues(now);
            this.skidGain.gain.setValueAtTime(this.skidGain.gain.value, now);
            this.skidGain.gain.linearRampToValueAtTime(0, now + 0.1);
            this.skidOscillator.stop(now + 0.11);
            this.skidOscillator = null;
            this.skidGain = null;
            this.skidIsRain = false;
            
            if (this.skidOscillator2) {
                this.skidGain2.gain.cancelScheduledValues(now);
                this.skidGain2.gain.setValueAtTime(this.skidGain2.gain.value, now);
                this.skidGain2.gain.linearRampToValueAtTime(0, now + 0.1);
                this.skidOscillator2.stop(now + 0.11);
                this.skidOscillator2 = null;
                this.skidGain2 = null;
            }
        }
    }
}

// ==========================================
// UIManager
// ==========================================
class UIManager {
    constructor() {
        this.startScreen = document.getElementById('start-screen');
        this.hud = document.getElementById('hud');
        this.resultScreen = document.getElementById('result-screen');
        
        this.speedValue = document.getElementById('speed-value');
        this.statusText = document.getElementById('status-text');
        this.scoreValue = document.getElementById('score-value');
        this.bestScoreValue = document.getElementById('best-score-value');
        this.newRecordBadge = document.getElementById('new-record-badge');
        this.rankText = document.getElementById('rank-text');
        this.weatherValue = document.getElementById('weather-value');
        this.actionGuide = document.getElementById('action-guide');
        this.actionGuideKey = document.getElementById('action-guide-key');
        this.actionGuideText = document.getElementById('action-guide-text');
        this.toastEl = document.getElementById('toast');
        this.toastTimer = null;
        this.resultAnimId = null;
    }

    updateActionGuide(mode) {
        if (!this.actionGuide || !this.actionGuideKey || !this.actionGuideText) return;
        this.actionGuide.classList.remove('is-ready', 'is-running', 'is-braking');
        if (mode === 'running') {
            this.actionGuide.classList.add('is-running');
            this.actionGuideKey.textContent = 'TAP / SPACE NOW!';
            this.actionGuideText.textContent = '崖の手前でタップして急ブレーキ！';
        } else if (mode === 'braking') {
            this.actionGuide.classList.add('is-braking');
            this.actionGuideKey.textContent = 'FULL BRAKE';
            this.actionGuideText.textContent = '急減速中… 止まってくれ！！';
        } else {
            this.actionGuide.classList.add('is-ready');
            this.actionGuideKey.textContent = 'TAP / SPACE';
            this.actionGuideText.textContent = '画面タップで一気に急発進！';
        }
    }

    showToast(message) {
        if (!this.toastEl) return;
        this.toastEl.textContent = message;
        this.toastEl.classList.add('is-visible');
        if (this.toastTimer) clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            this.toastEl.classList.remove('is-visible');
            this.toastTimer = null;
        }, 1800);
    }

    cancelResultAnimation() {
        if (this.resultAnimId !== null) {
            cancelAnimationFrame(this.resultAnimId);
            this.resultAnimId = null;
        }
    }

    showStartScreen() {
        this.cancelResultAnimation();
        this.startScreen.classList.add('active');
        this.hud.classList.remove('active');
        this.resultScreen.classList.remove('active');
    }

    showHUD(weather) {
        this.cancelResultAnimation();
        this.startScreen.classList.remove('active');
        this.resultScreen.classList.remove('active');
        this.hud.classList.add('active');

        this.weatherValue.innerText = weather.name;
        this.weatherValue.style.color = weather.color;
        this.statusText.innerText = 'TAP TO GO!';
        this.statusText.className = 'status-text blink';
        this.statusText.style.color = '#ffd700';
        this.speedValue.innerText = '0';
        this.updateActionGuide('ready');
    }

    setStatusDanger() {
        this.statusText.innerText = 'DANGER!!';
        this.statusText.className = 'status-text';
        this.statusText.style.color = '#ff416c';
        this.updateActionGuide('running');
    }

    setStatusBrake() {
        this.statusText.innerText = 'BRAKE!!';
        this.statusText.style.color = '#ffd700';
        this.updateActionGuide('braking');
    }

    updateSpeed(speed) {
        this.speedValue.innerText = Math.floor(speed / 10);
    }

    showResult(distance, type, bestDist, isNewRecord) {
        this.cancelResultAnimation();
        this.hud.classList.remove('active');
        this.resultScreen.classList.add('active');
        this.rankText.className = 'rank-text';
        
        if (isNewRecord) {
            this.newRecordBadge.classList.remove('hidden');
        } else {
            this.newRecordBadge.classList.add('hidden');
        }
        this.bestScoreValue.innerText = bestDist !== null && bestDist !== undefined ? bestDist.toFixed(2) : '--';

        if (type === 'fall') {
            this.scoreValue.innerText = "落下";
            this.scoreValue.style.color = '#ff416c';
            document.querySelector('.score-unit').style.display = 'none';
            this.rankText.innerText = '大クラッシュ...';
            this.rankText.classList.add('rank-fall');
        } else {
            document.querySelector('.score-unit').style.display = 'inline-block';
            this.scoreValue.style.color = '#00f2fe';
            this.rankText.innerText = '計測中...';

            let current = distance + Math.min(50, Math.max(12, distance * 0.45));
            const step = (current - distance) / 30;
            
            const anim = () => {
                current -= step;
                if (current <= distance) {
                    current = distance;
                    this.scoreValue.innerText = current.toFixed(2);
                    this._setRankText(type);
                    this.resultAnimId = null;
                } else {
                    this.scoreValue.innerText = current.toFixed(2);
                    this.resultAnimId = requestAnimationFrame(anim);
                }
            };
            anim();
        }
    }

    _setRankText(type) {
        if (type === 'fall') return; // 落下時はshowResultで処理済み

        const dist = type; // processResultから距離(m)を直接受け取る
        const totalDist = (CONFIG.CLIFF_X - 20) / 100; // 全体距離(m)
        const percent = (dist / totalDist) * 100; // 残り距離の割合(%)

        this.rankText.className = 'rank-text'; // クラスリセット

        if (dist < 1.0) {
            this.rankText.innerText = '神回避！！🔥';
            this.rankText.classList.add('rank-perfect');
        } else if (dist < 3.0) {
            this.rankText.innerText = '崖際マスター🚗💨';
            this.rankText.classList.add('rank-perfect');
        } else if (percent < 5) {
            this.rankText.innerText = 'ブレーキ職人✨';
            this.rankText.classList.add('rank-success');
        } else if (percent < 12) {
            this.rankText.innerText = '攻めの一踏み⚡';
            this.rankText.classList.add('rank-success');
        } else if (percent < 25) {
            this.rankText.innerText = '勝負勘ドライバー🎯';
            this.rankText.classList.add('rank-success');
        } else if (percent < 40) {
            this.rankText.innerText = '余裕残しの完走🏁';
            this.rankText.classList.add('rank-success');
        } else if (percent < 60) {
            this.rankText.innerText = '堅実ブレーキ🛞';
            this.rankText.classList.add('rank-success');
        } else if (percent < 80) {
            this.rankText.innerText = 'ビビリ運転手🔰';
            this.rankText.classList.add('rank-chicken');
        } else {
            this.rankText.innerText = '歩いた方がマシ🐌';
            this.rankText.classList.add('rank-chicken');
        }
    }
}

// ==========================================
// ParticleSystem
// ==========================================
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 6 + 2;
        this.speedX = (Math.random() - 0.5) * -300;
        this.speedY = (Math.random() - 1) * 150;
        this.life = 1.0;
        this.decay = Math.random() * 2.0 + 1.0;
    }
    update(dt) {
        this.x += this.speedX * dt;
        this.y += this.speedY * dt;
        this.life -= this.decay * dt;
        this.size *= Math.max(0, 1 - dt * 2);
    }
    draw(ctx, cameraX, screenShake) {
        if (this.life <= 0) return;
        const screenX = this.x - cameraX;
        if (screenX < 0 || screenX > CONFIG.LOGICAL_WIDTH) return;

        ctx.save();
        if (screenShake > 0) ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        ctx.globalAlpha = this.life;
        ctx.fillStyle = '#ffeb3b';
        ctx.beginPath();
        ctx.arc(screenX, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
    }
    addSpark(x, y) {
        this.particles.push(new Particle(x, y));
    }
    updateAndDraw(ctx, dt, cameraX, screenShake) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update(dt);
            p.draw(ctx, cameraX, screenShake);
            if (p.life <= 0) this.particles.splice(i, 1);
        }
    }
    clear() {
        this.particles = [];
    }
}

// ==========================================
// GameController
// ==========================================
class GameController {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container = document.getElementById('game-container');
        
        this.audio = new AudioManager();
        this.ui = new UIManager();
        this.particles = new ParticleSystem();

        this.state = STATE.START;
        this.lastTime = 0;
        this.animationId = null;
        this.fallAnimationId = null;

        this.weather = WEATHERS[0];
        this.cameraX = 0;
        this.screenShake = 0;
        this.resultDistance = 0;
        this.bestDistCache = null;
        this.bestDistCache = this.safeLoadBestDistance();
        this.dpr = 1;
        this.isPortrait = false;
        this.skidMarks = [];

        this.player = {
            x: 100,
            y: CONFIG.GROUND_Y - CONFIG.PLAYER_SIZE,
            speed: 0,
            width: CONFIG.PLAYER_WIDTH,
            height: CONFIG.PLAYER_SIZE,
            color: '#00f2fe',
            fallAngle: 0,
            wheelAngle: 0,
            pitch: 0
        };

        this.initCanvas();
        this.bindEvents();
        this.draw(); 
    }

    initCanvas() {
        window.addEventListener('resize', () => this.resizeCanvas());
        this.resizeCanvas();
    }

    resizeCanvas() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        if (width <= 0 || height <= 0) return;

        const windowAspect = width / height;
        this.isPortrait = windowAspect < 0.85;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        CONFIG.LOGICAL_WIDTH = this.isPortrait ? 680 : 1000;
        CONFIG.LOGICAL_HEIGHT = Math.max(540, Math.min(1650, Math.round(CONFIG.LOGICAL_WIDTH / windowAspect)));
        CONFIG.GROUND_Y = Math.round(CONFIG.LOGICAL_HEIGHT * (this.isPortrait ? 0.62 : 0.72));

        this.canvas.width = Math.round(CONFIG.LOGICAL_WIDTH * this.dpr);
        this.canvas.height = Math.round(CONFIG.LOGICAL_HEIGHT * this.dpr);

        if (this.player && this.state !== STATE.FALLING) {
            this.player.y = CONFIG.GROUND_Y - this.player.height;
        }

        const styles = {
            width: width + 'px',
            height: height + 'px',
            position: 'absolute',
            left: '0px',
            top: '0px',
            transform: 'none'
        };

        Object.assign(this.canvas.style, styles);
        if (this.state !== STATE.RUNNING && this.state !== STATE.BRAKING && this.state !== STATE.FALLING) {
            this.draw();
        }
    }

    bindEvents() {
        const handleInput = (e) => {
            if (this.state === STATE.START || this.state === STATE.RESULT) return; // 画面操作を受け付ける状態なら早期リターンしてボタンのclickを妨害しない
            if (e && e.target && e.target.closest && e.target.closest('button, a, label, input')) return;
            if (e) { e.stopPropagation(); e.preventDefault(); }
            if (this.state === STATE.READY) this.triggerRun();
            else if (this.state === STATE.RUNNING) this.triggerBrake();
        };

        // PointerEventsを利用して、タッチとクリックの重複発火（ゴーストタップ）を完全に防止
        this.container.addEventListener('pointerdown', handleInput);

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.audio.stopSkid();
                if (this.animationId) {
                    cancelAnimationFrame(this.animationId);
                    this.animationId = null;
                }
                this.lastTime = 0;
            } else {
                this.lastTime = 0;
                if (
                    !this.animationId &&
                    (this.state === STATE.READY || this.state === STATE.RUNNING || this.state === STATE.BRAKING)
                ) {
                    this.animationId = requestAnimationFrame((t) => this.loop(t));
                }
            }
        });

        // PC向け：スペースキーでの直感的なプレイ操作を追加
        window.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault(); // 画面スクロールを防止
                if (e.repeat) return;
                if (this.state === STATE.START || this.state === STATE.RESULT) {
                    this.startGame();
                } else if (this.state === STATE.READY || this.state === STATE.RUNNING) {
                    handleInput(e);
                }
            }
        });

        const startBtn = document.getElementById('start-btn');
        const retryBtn = document.getElementById('retry-btn');
        const shareBtn = document.getElementById('share-btn');
        const menuBtn = document.getElementById('menu-btn');
        const menuBtnTitle = document.getElementById('menu-btn-title');
        const muteToggle = document.getElementById('sound-mute-toggle');
        const muteLabel = document.getElementById('sound-mute-label');

        // ボタンのクリックイベントは click イベントのみで制御（モバイル・PC共に高レスポンスで動く）
        startBtn.addEventListener('click', (e) => this.startGame(e));
        retryBtn.addEventListener('click', (e) => this.startGame(e));
        shareBtn.addEventListener('click', (e) => this.shareResult(e));
        
        const goMenu = (e) => { e.stopPropagation(); window.location.href = '/minigames.html'; };
        menuBtn.addEventListener('click', goMenu);
        if (menuBtnTitle) {
            menuBtnTitle.addEventListener('click', goMenu);
        }

        // ミュート状態の初期反映とバインド
        const hudSoundBtn = document.getElementById('hud-sound-btn');
        const syncMuteUI = (isMuted) => {
            if (muteToggle) muteToggle.checked = isMuted;
            if (muteLabel) muteLabel.textContent = isMuted ? '音 OFF 🔇' : '音 ON 🔊';
            if (hudSoundBtn) {
                hudSoundBtn.textContent = isMuted ? '🔇' : '🔊';
                hudSoundBtn.classList.toggle('is-muted', isMuted);
                hudSoundBtn.title = isMuted ? '音声をONにする' : '音声をミュートする';
            }
        };

        syncMuteUI(this.audio.isMuted);

        if (muteToggle) {
            muteToggle.addEventListener('change', (e) => {
                const isMuted = e.target.checked;
                this.audio.setMuted(isMuted);
                syncMuteUI(isMuted);
            });
            if (muteLabel) {
                muteLabel.addEventListener('click', (e) => {
                    e.preventDefault();
                    const isMuted = !muteToggle.checked;
                    this.audio.setMuted(isMuted);
                    syncMuteUI(isMuted);
                });
            }
        }

        if (hudSoundBtn) {
            hudSoundBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const isMuted = !this.audio.isMuted;
                this.audio.setMuted(isMuted);
                syncMuteUI(isMuted);
            });
        }

        const hudMenuBtn = document.getElementById('hud-menu-btn');
        if (hudMenuBtn) {
            hudMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                this.returnToTitle();
            });
        }
    }

    returnToTitle() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        if (this.fallAnimationId) {
            cancelAnimationFrame(this.fallAnimationId);
            this.fallAnimationId = null;
        }
        this.audio.stopSkid();
        this.state = STATE.START;
        this.screenShake = 0;
        this.particles.clear();
        this.ui.showStartScreen();
        this.draw();
    }

    startGame(e) {
        if (e) { e.stopPropagation(); e.preventDefault(); }
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        if (this.fallAnimationId) {
            cancelAnimationFrame(this.fallAnimationId);
            this.fallAnimationId = null;
        }
        this.audio.stopSkid();
        this.audio.init();
        
        // --- ランダム要素の追加 ---
        // 崖までの距離を毎回ランダムに設定（10000px 〜 15000px）し、タイミングの暗記を防止
        CONFIG.CLIFF_X = Math.floor(Math.random() * 5000) + 10000;
        
        // 崖からの相対距離で看板を動的生成（ランダム距離対応）
        this.signboards = [
            { x: Math.max(0, CONFIG.CLIFF_X - 9000), text: 'あと 90m' },
            { x: Math.max(0, CONFIG.CLIFF_X - 6000), text: 'あと 60m' },
            { x: Math.max(0, CONFIG.CLIFF_X - 3000), text: 'あと 30m' },
            { x: Math.max(0, CONFIG.CLIFF_X - 1500), text: '⚠️ DANGER!' }
        ];

        this.weather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
        this.state = STATE.READY;
        this.player.x = 20;
        this.player.y = CONFIG.GROUND_Y - this.player.height; // 落下後の再スタート時に車が画面外に取り残されるバグを修正
        this.player.speed = 0;
        this.player.fallAngle = 0;
        this.player.wheelAngle = 0;
        this.player.pitch = 0;
        this.skidMarks = [];
        this.cameraX = 0;
        this.screenShake = 0;
        this.particles.clear();
        this.lastTime = 0;
        
        this.ui.showHUD(this.weather);
        this.draw();
        if (!document.hidden) {
            this.animationId = requestAnimationFrame((t) => this.loop(t));
        }
    }

    triggerRun() {
        this.audio.playStart();
        this.state = STATE.RUNNING;
        this.ui.setStatusDanger();
        if (!this.animationId && !document.hidden) {
            this.lastTime = 0;
            this.animationId = requestAnimationFrame((t) => this.loop(t));
        }
    }

    triggerBrake() {
        this.audio.playSkidStart(this.weather);
        this.state = STATE.BRAKING;
        this.ui.setStatusBrake();
    }

    triggerGameOverFall() {
        this.audio.stopSkid();
        this.audio.playFall();
        this.state = STATE.FALLING;
        this.screenShake = 20;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        if (this.fallAnimationId) {
            cancelAnimationFrame(this.fallAnimationId);
            this.fallAnimationId = null;
        }
        
        let fallSpeedY = 0;
        let fallSpeedX = this.player.speed > 200 ? this.player.speed : 200;
        let fallAngularVelocity = Math.min(5.5, Math.max(2.4, fallSpeedX / 900));
        this.lastTime = 0;
        
        const fallAnim = (timestamp) => {
            if (this.state !== STATE.FALLING) {
                this.fallAnimationId = null;
                return;
            }
            if(!this.lastTime) this.lastTime = timestamp;
            let dt = (timestamp - this.lastTime) / 1000;
            if (dt > 0.1) dt = 0.1; // タブ切り替え時のワープ落下を防止
            this.lastTime = timestamp;

            if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - 15 * dt);

            this.player.x += fallSpeedX * dt;
            this.player.y += fallSpeedY * dt;
            this.player.fallAngle += fallAngularVelocity * dt;
            fallAngularVelocity += 1.4 * dt;
            fallSpeedY += 1500 * dt;

            this.draw();
            
            if (this.player.y < CONFIG.LOGICAL_HEIGHT + 100) {
                this.fallAnimationId = requestAnimationFrame(fallAnim);
            } else {
                this.fallAnimationId = null;
                this.processResult('fall');
            }
        };
        this.fallAnimationId = requestAnimationFrame(fallAnim);
    }

    safeLoadBestDistance() {
        try {
            const stored = window.localStorage?.getItem('girigiri_best_distance');
            const parsed = stored ? parseFloat(stored) : null;
            if (Number.isFinite(parsed)) {
                this.bestDistCache = parsed;
                return parsed;
            }
            return this.bestDistCache;
        } catch (_) {
            return this.bestDistCache;
        }
    }

    safeSaveBestDistance(distanceMeter) {
        this.bestDistCache = distanceMeter;
        try {
            window.localStorage?.setItem('girigiri_best_distance', distanceMeter.toString());
            return true;
        } catch (_) {
            return false;
        }
    }

    processResult(type) {
        this.audio.stopSkid();
        this.state = STATE.RESULT;
        this.screenShake = 0;
        
        let isNewRecord = false;
        let bestDist = this.safeLoadBestDistance();

        if (type === 'fall') {
            this.ui.showResult(0, 'fall', bestDist, false);
            return;
        }

        const playerFrontX = this.player.x + this.player.width;
        const distancePixel = Math.max(0, CONFIG.CLIFF_X - playerFrontX);
        const distanceMeter = parseFloat((distancePixel / 100).toFixed(2));
        this.resultDistance = distanceMeter;
        this.lastResultType = distanceMeter;

        if (distanceMeter < 5.0) {
            this.audio.playSuccess();
            for (let i = 0; i < 24; i++) {
                this.particles.addSpark(this.player.x + this.player.width + (Math.random() * 20 - 10), this.player.y + this.player.height);
            }
        }

        // _setRankTextに直接距離(m)を渡して詳細な評価判定を行わせる
        let rankType = distanceMeter;

        if (bestDist === null || distanceMeter < bestDist) {
            this.safeSaveBestDistance(distanceMeter);
            bestDist = distanceMeter;
            isNewRecord = true;
        }

        this.ui.showResult(distanceMeter, rankType, bestDist, isNewRecord);
    }

    update(dt) {
        if (this.screenShake > 0) {
            this.screenShake -= 20 * dt;
            if (this.screenShake < 0) this.screenShake = 0;
        }

        if (this.state === STATE.RUNNING) {
            const acc = CONFIG.BASE_ACC * this.weather.acc;
            this.player.speed += acc * dt;
            this.player.x += this.player.speed * dt;
            this.player.wheelAngle += (this.player.speed * dt) / 14;
            const targetPitch = -Math.min(0.045, (this.player.speed / 3000) * 0.04);
            this.player.pitch += (targetPitch - this.player.pitch) * Math.min(1, 10 * dt);
            
            this.ui.updateSpeed(this.player.speed);

            // 速度に応じてカメラの先読み量を動的に変更（スピードが速いほど自車が画面左寄りに配置され、前方視野が大きく広がる）
            const lookAheadFactor = Math.min(0.18, (this.player.speed / 5000) * 0.15); // スピードに応じて最大15%視野を広げる
            const cameraPercent = (this.isPortrait ? 0.24 : 0.3) - lookAheadFactor; 
            const targetCameraX = Math.max(0, this.player.x - (CONFIG.LOGICAL_WIDTH * cameraPercent));
            // 急激なカメラジャンプを防ぎ、ダイナミックで滑らかな追従を実現
            this.cameraX += (targetCameraX - this.cameraX) * 8 * dt;

            const playerFrontX = this.player.x + this.player.width;
            if (playerFrontX > CONFIG.CLIFF_X) {
                this.triggerGameOverFall();
            }

        } else if (this.state === STATE.BRAKING) {
            const fric = CONFIG.BASE_FRIC * this.weather.fric;
            const prevX = this.player.x;
            this.player.speed -= fric * dt;
            if (this.player.speed < 0) this.player.speed = 0;
            
            this.player.x += this.player.speed * dt;
            this.player.wheelAngle += (this.player.speed * dt) / 22;
            const targetPitch = this.player.speed > 120 ? 0.085 : 0;
            this.player.pitch += (targetPitch - this.player.pitch) * Math.min(1, 14 * dt);
            this.ui.updateSpeed(this.player.speed);
            
            if (this.player.speed > 180) {
                this.skidMarks.push({ x1: prevX + 22, x2: this.player.x + 24 });
                if (this.skidMarks.length > 90) this.skidMarks.shift();
            }
            if (this.player.speed > 200) {
                this.screenShake = Math.min((this.player.speed / 1000) * 15, 15);
                this.particles.addSpark(this.player.x + 18, this.player.y + this.player.height - 2);
                if (Math.random() < 0.65) {
                    this.particles.addSpark(this.player.x + this.player.width - 24, this.player.y + this.player.height - 2);
                }
            }

            this.audio.updateSkid(this.player.speed);

            // ブレーキ中も減速に合わせて滑らかにカメラの先読み量を調整
            const lookAheadFactor = Math.min(0.18, (this.player.speed / 5000) * 0.15);
            const cameraPercent = (this.isPortrait ? 0.24 : 0.3) - lookAheadFactor;
            const targetCameraX = Math.max(0, this.player.x - (CONFIG.LOGICAL_WIDTH * cameraPercent));
            this.cameraX += (targetCameraX - this.cameraX) * 8 * dt;

            const playerFrontX = this.player.x + this.player.width;
            if (playerFrontX > CONFIG.CLIFF_X) {
                this.triggerGameOverFall();
            } else if (this.player.speed <= 0) {
                this.player.pitch = 0;
                this.processResult('success');
            }
        }
    }

    draw() {
        const ctx = this.ctx;
        const W = CONFIG.LOGICAL_WIDTH;
        const H = CONFIG.LOGICAL_HEIGHT;
        const groundY = CONFIG.GROUND_Y;

        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        // --- 空と夜空グラデーション（上下余白を活かしたサイバーナイト演出） ---
        const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        skyGrad.addColorStop(0, '#070a18');
        skyGrad.addColorStop(0.55, '#121b38');
        skyGrad.addColorStop(0.88, '#231942');
        skyGrad.addColorStop(1, '#3b1d4a');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, groundY);

        // 星空
        ctx.save();
        for (let i = 0; i < 36; i++) {
            const sx = ((i * 197 + 43) % W);
            const sy = ((i * 89 + 29) % Math.max(120, groundY - 170));
            const r = (i % 3 === 0) ? 1.8 : 1.1;
            const twinkle = 0.4 + 0.45 * Math.sin(Date.now() * 0.002 + i * 1.7);
            ctx.fillStyle = `rgba(220, 240, 255, ${twinkle.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        // 地平線のネオンサン / ムーン
        const sunRadius = this.isPortrait ? 95 : 85;
        const sunX = W * 0.5;
        const sunY = groundY - sunRadius * 0.72;
        const sunGrad = ctx.createLinearGradient(sunX, sunY - sunRadius, sunX, sunY + sunRadius);
        sunGrad.addColorStop(0, 'rgba(255, 214, 102, 0.55)');
        sunGrad.addColorStop(0.5, 'rgba(255, 65, 108, 0.42)');
        sunGrad.addColorStop(1, 'rgba(131, 56, 236, 0.08)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        if (this.screenShake > 0) {
            const dx = (Math.random() - 0.5) * this.screenShake;
            const dy = (Math.random() - 0.5) * this.screenShake;
            ctx.translate(dx, dy);
        }

        // --- 遠景マウンテン（パララックス1） ---
        ctx.fillStyle = '#11162b';
        const bgScrollX = (this.cameraX * 0.14) % 420;
        for (let i = -1; i < Math.ceil(W / 420) + 2; i++) {
            const x = i * 420 - bgScrollX;
            ctx.beginPath();
            ctx.moveTo(x, groundY);
            ctx.lineTo(x + 170, groundY - 210);
            ctx.lineTo(x + 340, groundY);
            ctx.fill();
        }

        // --- 中景サイバーシティ・スカイライン（パララックス2） ---
        const citySpacing = 440;
        const cityScroll = (this.cameraX * 0.3) % citySpacing;
        const buildings = [
            { dx: 12, w: 54, h: 125 },
            { dx: 74, w: 42, h: 86 },
            { dx: 124, w: 68, h: 158 },
            { dx: 202, w: 48, h: 105 },
            { dx: 260, w: 72, h: 140 },
            { dx: 344, w: 56, h: 94 }
        ];
        for (let tile = -1; tile < Math.ceil(W / citySpacing) + 2; tile++) {
            const baseX = tile * citySpacing - cityScroll;
            for (let b = 0; b < buildings.length; b++) {
                const bld = buildings[b];
                const bx = baseX + bld.dx;
                const by = groundY - bld.h;
                ctx.fillStyle = '#0c1224';
                ctx.fillRect(bx, by, bld.w, bld.h);
                ctx.fillStyle = b % 2 === 0 ? 'rgba(0, 242, 254, 0.28)' : 'rgba(255, 65, 108, 0.25)';
                ctx.fillRect(bx, by, bld.w, 2.5);
                // ビルの窓あかり
                ctx.fillStyle = b % 2 === 0 ? 'rgba(0, 242, 254, 0.16)' : 'rgba(255, 215, 0, 0.14)';
                for (let wy = by + 14; wy < groundY - 18; wy += 18) {
                    for (let wx = bx + 8; wx < bx + bld.w - 10; wx += 14) {
                        ctx.fillRect(wx, wy, 6, 8);
                    }
                }
            }
        }

        // --- 路面と高架・崖の構造（下部余白も立体的に演出） ---
        const cliffScreenX = CONFIG.CLIFF_X - this.cameraX;
        const roadDeckH = Math.min(120, Math.max(72, (H - groundY) * 0.28));
        const roadVisibleW = Math.max(0, Math.min(W, cliffScreenX));

        // 崖下の深い奈落グラデーション
        const abyssGrad = ctx.createLinearGradient(0, groundY, 0, H);
        abyssGrad.addColorStop(0, '#070812');
        abyssGrad.addColorStop(0.55, '#0b0a18');
        abyssGrad.addColorStop(1, '#1a0c24');
        ctx.fillStyle = abyssGrad;
        ctx.fillRect(0, groundY, W, H - groundY);

        if (roadVisibleW > 0) {
            // 道路アスファルト表面
            const roadGrad = ctx.createLinearGradient(0, groundY, 0, groundY + roadDeckH);
            roadGrad.addColorStop(0, '#161b2e');
            roadGrad.addColorStop(0.65, '#0e1220');
            roadGrad.addColorStop(1, '#090b14');
            ctx.fillStyle = roadGrad;
            ctx.fillRect(0, groundY, roadVisibleW, roadDeckH);

            // 高架下の崖岩肌・構造支柱
            const cliffBodyGrad = ctx.createLinearGradient(0, groundY + roadDeckH, 0, H);
            cliffBodyGrad.addColorStop(0, '#111526');
            cliffBodyGrad.addColorStop(1, '#06070d');
            ctx.fillStyle = cliffBodyGrad;
            ctx.fillRect(0, groundY + roadDeckH, roadVisibleW, H - (groundY + roadDeckH));

            // 構造ビームのパース支柱
            const pillarSpacing = 240;
            const pillarScroll = this.cameraX % pillarSpacing;
            ctx.fillStyle = 'rgba(0, 242, 254, 0.08)';
            for (let i = -1; i < Math.ceil(W / pillarSpacing) + 2; i++) {
                const px = i * pillarSpacing - pillarScroll;
                if (px + 28 < cliffScreenX) {
                    ctx.fillRect(px, groundY + roadDeckH, 24, H - (groundY + roadDeckH));
                    ctx.fillStyle = 'rgba(255, 65, 108, 0.16)';
                    ctx.fillRect(px, groundY + roadDeckH, 24, 6);
                    ctx.fillStyle = 'rgba(0, 242, 254, 0.08)';
                }
            }

            // 道路の破線センターライン
            const dashSpacing = 120;
            const dashScroll = this.cameraX % dashSpacing;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            for (let i = -1; i < Math.ceil(W / dashSpacing) + 2; i++) {
                const dx = i * dashSpacing - dashScroll;
                const drawW = Math.min(54, cliffScreenX - dx - 28);
                if (drawW > 0 && dx < cliffScreenX - 30) {
                    ctx.fillRect(dx, groundY + 26, drawW, 4);
                }
            }

            // パースペクティブのネオングリッドライン
            ctx.strokeStyle = 'rgba(0, 242, 254, 0.28)';
            ctx.lineWidth = 2;
            const lineScrollX = this.cameraX % 180;
            for (let i = 0; i < Math.ceil(W / 180) + 3; i++) {
                const x = i * 180 - lineScrollX;
                if (x < cliffScreenX) {
                    ctx.beginPath();
                    ctx.moveTo(x, groundY + 6);
                    ctx.lineTo(x - 75, groundY + roadDeckH);
                    ctx.stroke();
                }
            }

            // ブレーキ時のスキッドマーク（タイヤ痕）
            if (this.skidMarks.length > 0) {
                ctx.strokeStyle = 'rgba(10, 10, 14, 0.85)';
                ctx.lineWidth = 5;
                ctx.beginPath();
                for (let s = 0; s < this.skidMarks.length; s++) {
                    const m = this.skidMarks[s];
                    const sx1 = m.x1 - this.cameraX;
                    const sx2 = m.x2 - this.cameraX;
                    if (sx2 >= 0 && sx1 <= W) {
                        ctx.moveTo(sx1, groundY + 3);
                        ctx.lineTo(Math.min(cliffScreenX, sx2), groundY + 3);
                    }
                }
                ctx.stroke();
            }
        }

        // --- 崖と警告ゼブラゾーン ---
        if (cliffScreenX < W + 160) {
            // 崖手前の警告チェック（路上警戒帯）
            const warnStart = Math.max(0, cliffScreenX - 150);
            const warnW = Math.min(150, cliffScreenX - warnStart);
            if (warnW > 0 && cliffScreenX > 0) {
                ctx.save();
                ctx.beginPath();
                ctx.rect(warnStart, groundY, warnW, 18);
                ctx.clip();
                for (let sx = warnStart - 20; sx < cliffScreenX + 20; sx += 24) {
                    ctx.fillStyle = '#ffd700';
                    ctx.beginPath();
                    ctx.moveTo(sx, groundY);
                    ctx.lineTo(sx + 12, groundY);
                    ctx.lineTo(sx + 4, groundY + 18);
                    ctx.lineTo(sx - 8, groundY + 18);
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.restore();
            }

            if (cliffScreenX < W) {
                ctx.save();
                ctx.translate(cliffScreenX - 30, groundY);
                const stripeCount = Math.max(10, Math.round((H - groundY) / 28));
                const stripeHeight = (H - groundY) / stripeCount;
                for (let i = 0; i < stripeCount; i++) {
                    ctx.fillStyle = i % 2 === 0 ? '#ffd700' : '#1b1d28';
                    ctx.fillRect(0, i * stripeHeight, 30, stripeHeight);
                }
                ctx.restore();

                // 崖エッジのネオンレッド警告ライン
                ctx.shadowBlur = 18;
                ctx.shadowColor = '#ff416c';
                ctx.strokeStyle = '#ff416c';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(cliffScreenX, groundY);
                ctx.lineTo(cliffScreenX, H);
                ctx.stroke();
                ctx.shadowBlur = 0;
            }
        }

        // 地面トップのネオンエッジ
        ctx.strokeStyle = '#ff416c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(Math.min(W, cliffScreenX), groundY);
        ctx.stroke();

        // --- 看板 ---
        if (this.signboards) {
            for (let sign of this.signboards) {
                const signScreenX = sign.x - this.cameraX;
                if (signScreenX > -120 && signScreenX < W + 120) {
                    const isDangerSign = sign.text.includes('DANGER');
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(signScreenX - 5, groundY - 96, 10, 96);
                    ctx.fillStyle = isDangerSign ? '#2c0b16' : '#111827';
                    ctx.strokeStyle = isDangerSign ? '#ff416c' : '#00f2fe';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.roundRect(signScreenX - 66, groundY - 140, 132, 46, 8);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = isDangerSign ? '#ff416c' : '#ffffff';
                    ctx.font = 'bold 17px "M PLUS Rounded 1c", sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(sign.text, signScreenX, groundY - 117);
                }
            }
        }

        // --- 天候エフェクト描画（背景・雰囲気の可視化） ---
        if (this.weather.name.includes('RAIN')) {
            ctx.strokeStyle = 'rgba(174, 215, 255, 0.38)';
            ctx.lineWidth = 1.6;
            const rainTick = Date.now() * 0.55;
            for (let i = 0; i < 54; i++) {
                const seedX = (i * 193 + (i * i) * 31 + 47) % W;
                const seedY = (i * 271 + (i * i) * 19 + 83) % H;
                const x = ((seedX - rainTick * 0.45) % W + W) % W;
                const y = (seedY + rainTick * 1.45) % H;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x - 7, y + 22);
                ctx.stroke();
            }
        } else if (this.weather.name.includes('TAILWIND')) {
            ctx.strokeStyle = 'rgba(0, 242, 254, 0.2)';
            ctx.lineWidth = 1.5;
            const windSeed = (Date.now() / 10) % 500;
            for (let i = 0; i < 10; i++) {
                const x = ((i * 123) + windSeed * 4.8) % (W + 100) - 50;
                const y = (i * 83) % Math.max(160, groundY - 80) + 60;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + 82, y);
                ctx.stroke();
            }
        } else if (this.weather.name.includes('HEADWIND')) {
            ctx.strokeStyle = 'rgba(255, 179, 71, 0.2)';
            ctx.lineWidth = 1.5;
            const windSeed = (Date.now() / 10) % 500;
            for (let i = 0; i < 10; i++) {
                const x = W - (((i * 123) + windSeed * 4.8) % (W + 100)) + 50;
                const y = (i * 83) % Math.max(160, groundY - 80) + 60;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x - 82, y);
                ctx.stroke();
            }
        }

        // --- 崖距離インジケーター（プログレスバー：HUD直下に重ならず配置） ---
        if (this.state === STATE.RUNNING || this.state === STATE.BRAKING) {
            const barW = this.isPortrait ? Math.min(360, W - 210) : 420;
            const barX = Math.round((W - barW) / 2) + (this.isPortrait ? 32 : 20);
            const barY = this.isPortrait ? 270 : 175;
            const barH = 14;

            ctx.save();
            ctx.fillStyle = 'rgba(10, 12, 24, 0.85)';
            ctx.strokeStyle = 'rgba(0, 242, 254, 0.45)';
            ctx.lineWidth = 2;

            // 警告ゾーン判定（崖まで残り50m = 5000px 未満）
            const playerDistToCliff = CONFIG.CLIFF_X - (this.player.x + this.player.width);
            const isDangerZone = playerDistToCliff < CONFIG.DANGER_DISTANCE_PX;

            if (isDangerZone && this.state !== STATE.RESULT) {
                const flash = Math.sin(Date.now() / 60) > 0;
                ctx.strokeStyle = flash ? '#ff3333' : 'rgba(255, 51, 51, 0.35)';
                ctx.shadowColor = '#ff3333';
                ctx.shadowBlur = flash ? 14 : 0;
            }

            ctx.beginPath();
            ctx.roundRect(barX, barY, barW, barH, 6);
            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0;

            const totalTrack = CONFIG.CLIFF_X - 20;
            const currentProgress = Math.max(0, Math.min(1.0, (this.player.x - 20) / totalTrack));
            const fillW = barW * currentProgress;

            const progressGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
            progressGrad.addColorStop(0, '#00f2fe');
            progressGrad.addColorStop(0.7, '#ffd700');
            progressGrad.addColorStop(1.0, '#ff3333');
            ctx.fillStyle = progressGrad;

            ctx.beginPath();
            ctx.roundRect(barX, barY, fillW, barH, 6);
            ctx.fill();

            const indicatorX = barX + fillW;
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffffff';
            ctx.beginPath();
            ctx.arc(indicatorX, barY + barH / 2, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.fillStyle = '#ff3333';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('🏁', barX + barW + 10, barY + barH / 2);

            const distMeter = Math.max(0, parseFloat((playerDistToCliff / 100).toFixed(1)));
            ctx.fillStyle = isDangerZone ? '#ff4d6d' : '#ffffff';
            ctx.font = isDangerZone ? 'bold 14px Orbitron, sans-serif' : '14px Orbitron, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(`LIMIT ${distMeter.toFixed(1)}m`, barX - 12, barY + barH / 2);

            if (isDangerZone && this.state === STATE.RUNNING) {
                const dangerFlash = Math.sin(Date.now() / 60) > 0;
                if (dangerFlash) {
                    ctx.fillStyle = 'rgba(255, 51, 51, 0.96)';
                    ctx.font = `bold ${this.isPortrait ? 26 : 28}px Orbitron, sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.shadowColor = '#ff3333';
                    ctx.shadowBlur = 16;
                    ctx.fillText('⚠️ DANGER ZONE ⚠️', W / 2, groundY - 210);
                    ctx.shadowBlur = 0;
                }
            }

            ctx.restore();
        }

        ctx.restore(); // 画面揺れ解除

        // --- プレイヤー描画（大型化＆高精細サイバースポーツカー） ---
        ctx.save();
        if (this.screenShake > 0) {
            ctx.translate((Math.random() - 0.5) * this.screenShake, (Math.random() - 0.5) * this.screenShake);
        }

        const screenX = this.player.x - this.cameraX;
        const py = this.player.y;
        const pw = this.player.width;
        const ph = this.player.height;
        const cx = screenX + pw / 2;
        const cy = py + ph / 2;

        // 落下回転または加減速ピッチ角（ブレーキ時のノーズダイブ）
        const totalAngle = this.player.fallAngle || this.player.pitch || 0;
        if (totalAngle !== 0) {
            ctx.translate(cx, py + ph - 8);
            ctx.rotate(totalAngle);
            ctx.translate(-cx, -(py + ph - 8));
        }

        // 1. アンダーグロー（底面のネオン反射）
        const glowColor = this.state === STATE.BRAKING ? 'rgba(255, 65, 108, 0.34)' : 'rgba(0, 242, 254, 0.28)';
        ctx.fillStyle = glowColor;
        ctx.shadowBlur = 24;
        ctx.shadowColor = this.state === STATE.BRAKING ? '#ff416c' : '#00f2fe';
        ctx.beginPath();
        ctx.ellipse(cx, py + ph + 1, pw * 0.58, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // 2. ブレーキ時のテールライト残像ストリーク
        if (this.state === STATE.BRAKING && this.player.speed > 100) {
            const trailLen = Math.min(140, 35 + this.player.speed * 0.045);
            const trailGrad = ctx.createLinearGradient(screenX - trailLen, py + 18, screenX + 4, py + 18);
            trailGrad.addColorStop(0, 'rgba(255, 40, 80, 0)');
            trailGrad.addColorStop(1, 'rgba(255, 50, 90, 0.85)');
            ctx.fillStyle = trailGrad;
            ctx.fillRect(screenX - trailLen, py + 15, trailLen, 9);
        }

        // 3. リアスポイラー（GTウイング）
        ctx.strokeStyle = '#0891b2';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(screenX + 10, py + 18);
        ctx.lineTo(screenX + 4, py + 5);
        ctx.lineTo(screenX + 20, py + 4);
        ctx.stroke();
        ctx.fillStyle = '#ff416c';
        ctx.fillRect(screenX + 1, py + 3, 18, 4);

        // 4. メインボディ（メタリックグラデーションの流線型クーペ）
        const bodyGrad = ctx.createLinearGradient(screenX, py + 4, screenX, py + ph - 6);
        bodyGrad.addColorStop(0, '#7df9ff');
        bodyGrad.addColorStop(0.42, '#00d8f5');
        bodyGrad.addColorStop(0.75, '#0284c7');
        bodyGrad.addColorStop(1, '#0c4a6e');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(screenX + 6, py + ph - 7); // リア下部
        ctx.lineTo(screenX + 3, py + 21); // リアバンパー上
        ctx.lineTo(screenX + 14, py + 15); // リアデッキ
        ctx.quadraticCurveTo(screenX + 34, py + 3, screenX + 62, py + 5); // ルーフアーチ
        ctx.lineTo(screenX + 86, py + 19); // フロントガラス斜面
        ctx.lineTo(screenX + pw - 6, py + 23); // ロングノーズボンネット
        ctx.quadraticCurveTo(screenX + pw + 1, py + 28, screenX + pw, py + ph - 8); // フロントバンパー先端（厳密な判定位置）
        ctx.lineTo(screenX + pw - 8, py + ph - 6);
        ctx.closePath();
        ctx.fill();

        // ボディのシャープなエッジライン＆サイドエアインテーク
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(screenX + 12, py + 24);
        ctx.lineTo(screenX + pw - 8, py + 27);
        ctx.stroke();

        ctx.fillStyle = '#082f49';
        ctx.beginPath();
        ctx.moveTo(screenX + 36, py + 29);
        ctx.lineTo(screenX + 58, py + 27);
        ctx.lineTo(screenX + 53, py + 35);
        ctx.lineTo(screenX + 38, py + 35);
        ctx.closePath();
        ctx.fill();

        // 5. コックピットキャノピー（窓とハイライト反射）
        const glassGrad = ctx.createLinearGradient(screenX + 42, py + 7, screenX + 80, py + 22);
        glassGrad.addColorStop(0, '#0f172a');
        glassGrad.addColorStop(0.5, '#1e3a5f');
        glassGrad.addColorStop(1, '#38bdf8');
        ctx.fillStyle = glassGrad;
        ctx.beginPath();
        ctx.moveTo(screenX + 36, py + 18);
        ctx.quadraticCurveTo(screenX + 46, py + 8, screenX + 61, py + 8);
        ctx.lineTo(screenX + 80, py + 20);
        ctx.lineTo(screenX + 36, py + 20);
        ctx.closePath();
        ctx.fill();

        // 窓の斜めハイライト
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(screenX + 56, py + 9);
        ctx.lineTo(screenX + 63, py + 9);
        ctx.lineTo(screenX + 74, py + 19);
        ctx.lineTo(screenX + 67, py + 19);
        ctx.closePath();
        ctx.fill();

        // 6. フロントノーズ先端の精密マーカー（崖際判定位置がひと目で分かる）
        ctx.fillStyle = '#fff9c4';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#fff59d';
        ctx.beginPath();
        ctx.roundRect(screenX + pw - 7, py + 26, 7, 6, 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // 7. ホイールアーチ & 回転スポーク付きタイヤ（前後輪）
        const drawWheel = (wx, wy, radius) => {
            // タイヤハウスの影
            ctx.fillStyle = '#050811';
            ctx.beginPath();
            ctx.arc(wx, wy, radius + 2.5, Math.PI, Math.PI * 2);
            ctx.fill();

            // ゴムタイヤ
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(wx, wy, radius, 0, Math.PI * 2);
            ctx.fill();

            // ネオンリム
            ctx.strokeStyle = this.state === STATE.BRAKING ? '#ff416c' : '#00f2fe';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(wx, wy, radius - 3, 0, Math.PI * 2);
            ctx.stroke();

            // 回転するスポーク
            ctx.save();
            ctx.translate(wx, wy);
            ctx.rotate(this.player.wheelAngle);
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.6;
            for (let s = 0; s < 5; s++) {
                const a = (s * Math.PI * 2) / 5;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(Math.cos(a) * (radius - 4), Math.sin(a) * (radius - 4));
                ctx.stroke();
            }
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        };

        const wheelR = 11.5;
        drawWheel(screenX + 27, py + ph - wheelR + 1, wheelR);
        drawWheel(screenX + pw - 25, py + ph - wheelR + 1, wheelR);

        // 8. 前方ヘッドライト光線（READYでは淡く、RUNNINGでは強烈に照射）
        if (this.state === STATE.READY || this.state === STATE.RUNNING || this.state === STATE.BRAKING) {
            ctx.save();
            const beamLen = this.state === STATE.RUNNING ? 190 : 120;
            const beamAlpha = this.state === STATE.RUNNING ? 0.5 : 0.24;
            const grad = ctx.createLinearGradient(screenX + pw, py + 28, screenX + pw + beamLen, py + 32);
            grad.addColorStop(0, `rgba(255, 252, 200, ${beamAlpha})`);
            grad.addColorStop(1, 'rgba(255, 252, 200, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(screenX + pw, py + 25);
            ctx.lineTo(screenX + pw + beamLen, py + 8);
            ctx.lineTo(screenX + pw + beamLen, py + 52);
            ctx.lineTo(screenX + pw, py + 33);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        // 9. テールランプ発光（通常時は淡い赤、ブレーキ時は強烈な深紅グロー）
        ctx.fillStyle = this.state === STATE.BRAKING ? '#ff2a55' : 'rgba(255, 65, 108, 0.7)';
        if (this.state === STATE.BRAKING) {
            ctx.shadowBlur = 28;
            ctx.shadowColor = '#ff2a55';
        }
        ctx.beginPath();
        ctx.roundRect(screenX + 1, py + 18, 7, 8, 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
    }

    loop(timestamp) {
        if(!this.lastTime) this.lastTime = timestamp;
        let dt = (timestamp - this.lastTime) / 1000;
        if(dt > 0.1) dt = 0.1;
        this.lastTime = timestamp;

        if(this.state === STATE.RUNNING || this.state === STATE.BRAKING) {
            this.update(dt);
        }
        
        this.draw();
        // dtを渡してパーティクルを更新＆描画
        this.particles.updateAndDraw(this.ctx, dt, this.cameraX, this.screenShake);

        if (document.hidden || this.state === STATE.FALLING) {
            this.animationId = null;
            return;
        }

        if (this.state !== STATE.START && this.state !== STATE.RESULT) {
            this.animationId = requestAnimationFrame((t) => this.loop(t));
        } else {
            this.animationId = null;
        }
    }

    async shareResult(e) {
        e.stopPropagation();
        if (this.ui.resultAnimId !== null && typeof this.lastResultType === 'number') {
            this.ui.cancelResultAnimation();
            this.ui.scoreValue.innerText = this.resultDistance.toFixed(2);
            this.ui._setRankText(this.lastResultType);
        }
        const rankText = document.getElementById('rank-text').innerText;
        let text = "";
        if (rankText === '大クラッシュ...') {
            text = `【${this.weather.name}】あああああ！崖から落ちた…（チキン度 100%）`;
        } else {
            text = `【${this.weather.name}】崖っぷちでストップ！残り距離 ${this.resultDistance.toFixed(2)}m！！ [評価: ${rankText}]`;
        }
        const url = "https://hajikkoroom.xsrv.jp/girigiri-brake/";
        const hashtags = "CornerNeighbor,ギリギリブレーキ";
        const fullText = `${text} #CornerNeighbor #ギリギリブレーキ ${url}`;

        if (navigator.share) {
            try {
                await navigator.share({ title: 'ギリギリ・ブレーキ！', text: fullText, url });
                return;
            } catch (err) {
                if (err && err.name === 'AbortError') {
                    this.ui.showToast('共有をキャンセルしました');
                    return;
                }
            }
        }

        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(fullText);
                this.ui.showToast('結果をコピーしました');
                return;
            }
        } catch (_) {}

        const shareWindow = window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=${encodeURIComponent(hashtags)}`, '_blank', 'noopener,noreferrer');
        if (shareWindow) shareWindow.opener = null;
    }
}

// ==========================================
// Initialization
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    new GameController();
});
