/**
 * 限界！ステルスサボタージュ - Audited & Refactored Precision Script
 */

const CONFIG = {
    LOGICAL_WIDTH: 600,
    LOGICAL_HEIGHT: 800,
    MIN_WARNING_TIME: 400,
    DOUBLE_TURN_DELAY_MIN: 500,
    DOUBLE_TURN_DELAY_MAX: 800,
    DOUBLE_TURN_WARNING_MIN: 500,
    DOUBLE_TURN_WARNING_MAX: 650,
    SAFE_SLACK_AFTER_LOOK_MS: 450
};

const STATE = { START: 0, PLAYING: 1, GAMEOVER: 2 };
const BOSS = { AWAY: 0, WARNING: 1, LOOKING: 2 };

// Best score state with in-memory fallback
let memoryBestScore = null;

function readBestScore() {
    try {
        const rawScore = localStorage.getItem('stealth_best_score');
        if (rawScore === null) return memoryBestScore;
        const bestScore = Number.parseInt(rawScore, 10);
        const valid = Number.isFinite(bestScore) && bestScore > 0 ? bestScore : null;
        if (valid !== null) memoryBestScore = valid;
        return memoryBestScore;
    } catch (error) {
        console.warn('ベストスコアの読み込みに失敗しました。インメモリにフォールバックします。', error);
        return memoryBestScore;
    }
}

function writeBestScore(score) {
    memoryBestScore = score;
    try {
        localStorage.setItem('stealth_best_score', String(score));
        return true;
    } catch (error) {
        console.warn('ベストスコアの保存に失敗しました。インメモリで維持します。', error);
        return false;
    }
}

// ==========================================
// AudioManager (Synced with Game Loop & Master Gain)
// ==========================================
class AudioManager {
    constructor() {
        this.audioCtx = null;
        this.masterGain = null;
        this.isWorking = false;
        this.isSlacking = false;
        this.isMuted = false;
        try {
            this.isMuted = localStorage.getItem('katakata-minigames-mute') === 'true';
        } catch (_) {
            this.isMuted = false;
        }
        this.soundTimer = 0;
    }

    setMuted(muted) {
        this.isMuted = muted;
        try {
            localStorage.setItem('katakata-minigames-mute', String(muted));
        } catch (e) {
            /* ignore storage block */
        }
    }

    init() {
        if (!this.audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                try {
                    const audioCtx = new AudioContextClass();
                    const masterGain = audioCtx.createGain();
                    masterGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
                    masterGain.connect(audioCtx.destination);
                    this.audioCtx = audioCtx;
                    this.masterGain = masterGain;
                } catch (_) {
                    this.audioCtx = null;
                    this.masterGain = null;
                    return;
                }
            }
        }
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            try {
                const resumeResult = this.audioCtx.resume();
                if (resumeResult && typeof resumeResult.catch === 'function') {
                    resumeResult.catch(() => {});
                }
            } catch (_) {
                // Audio is optional; keep the game playable when resume is blocked.
            }
        }
    }

    _createOscillator(type, freq) {
        if (this.isMuted || !this.audioCtx) return null;
        try {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
            osc.onended = () => {
                try {
                    osc.disconnect();
                    gain.disconnect();
                } catch (_) {
                    // Ignore disconnect errors after context teardown.
                }
            };
            return { osc, gain };
        } catch (e) {
            return null;
        }
    }

    playEffect(type) {
        if (this.isMuted || !this.audioCtx) return;
        const now = this.audioCtx.currentTime;

        if (type === 'warning') {
            const audioNode = this._createOscillator('square', 880);
            if (!audioNode) return;
            const { osc, gain } = audioNode;
            osc.frequency.setValueAtTime(1760, now + 0.1);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.1, now + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.31);
        } else if (type === 'look') {
            const audioNode = this._createOscillator('triangle', 100);
            if (!audioNode) return;
            const { osc, gain } = audioNode;
            osc.frequency.exponentialRampToValueAtTime(40, now + 0.2);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.3, now + 0.006);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.21);
        } else if (type === 'gameover') {
            const audioNode = this._createOscillator('sawtooth', 100);
            if (!audioNode) return;
            const { osc, gain } = audioNode;
            osc.frequency.exponentialRampToValueAtTime(10, now + 1.0);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.5, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
            osc.start(now);
            osc.stop(now + 1.01);
        } else if (type === 'type') {
            const audioNode = this._createOscillator('square', 1200 + Math.random() * 400);
            if (!audioNode) return;
            const { osc, gain } = audioNode;
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.05, now + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.055);
        } else if (type === 'coin') {
            const audioNode = this._createOscillator('sine', 1200 + Math.random() * 200);
            if (!audioNode) return;
            const { osc, gain } = audioNode;
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.05, now + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.11);
        }
    }

    updateAudio(dt) {
        if (this.isMuted) return;
        this.soundTimer += dt;
        if (this.isSlacking) {
            if (this.soundTimer >= 0.1) {
                this.playEffect('coin');
                this.soundTimer = 0;
            }
        } else if (this.isWorking) {
            if (this.soundTimer >= 0.15) {
                this.playEffect('type');
                this.soundTimer = 0;
            }
        }
    }

    setPlayerState(isSlacking, isBossLooking, isGameOver) {
        if (isGameOver) {
            this.isWorking = false;
            this.isSlacking = false;
        } else {
            this.isSlacking = isSlacking;
            this.isWorking = !isSlacking && !isBossLooking;
        }
    }
}

// ==========================================
// UIManager
// ==========================================
class UIManager {
    constructor() {
        this.startScreen = document.getElementById('start-screen');
        this.resultScreen = document.getElementById('result-screen');
        this.scoreHud = document.getElementById('score-hud');
        this.hintText = document.getElementById('hint-text');
        this.bgFever = document.getElementById('bg-fever');
        
        this.stressHud = document.getElementById('stress-hud');
        this.stressBarFill = document.getElementById('stress-bar-fill');

        this.scoreValueEl = document.getElementById('score-value');
        this.finalScoreEl = document.getElementById('final-score');
        this.bestScoreValueEl = document.getElementById('best-score-value');
        this.newRecordBadge = document.getElementById('new-record-badge');
        this.rankTextEl = document.getElementById('rank-text');
        this.shareBtn = document.getElementById('share-btn');
        this.shareFeedbackTimer = null;
        this.gameOverTimer = null;

        this.darkModeToggle = document.getElementById('dark-mode-toggle');
        this.darkModeLabel = document.querySelector('.dark-mode-label');
        this.lastScore = 0;

        this.initDarkMode();
    }

    initDarkMode() {
        let savedDark = false;
        try {
            savedDark = localStorage.getItem('stealth-slacker-darkmode') === 'true';
        } catch (_) {
            savedDark = false;
        }
        if (this.darkModeToggle) {
            this.darkModeToggle.checked = savedDark;
            this.applyDarkMode(savedDark);
            
            if (this.darkModeLabel) {
                this.darkModeLabel.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.darkModeToggle.checked = !this.darkModeToggle.checked;
                    this.applyDarkMode(this.darkModeToggle.checked);
                });
            }
            this.darkModeToggle.addEventListener('change', (e) => {
                this.applyDarkMode(e.target.checked);
            });
        }
    }

    applyDarkMode(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        this.syncScoreColor(this.lastScore, isDark);
        try {
            localStorage.setItem('stealth-slacker-darkmode', String(isDark));
        } catch (e) {
            /* ignore storage block */
        }
    }

    syncScoreColor(score, isDark = document.body.classList.contains('dark-mode')) {
        if (!this.scoreValueEl) return;
        if (score > 10000) {
            const chaosLevel = Math.min((score - 10000) / 100000, 1);
            const startRgb = isDark ? [238, 238, 238] : [17, 17, 17];
            const endRgb = [255, 51, 102];
            const r = Math.round(startRgb[0] + (endRgb[0] - startRgb[0]) * chaosLevel);
            const g = Math.round(startRgb[1] + (endRgb[1] - startRgb[1]) * chaosLevel);
            const b = Math.round(startRgb[2] + (endRgb[2] - startRgb[2]) * chaosLevel);
            this.scoreValueEl.style.color = `rgb(${r}, ${g}, ${b})`;
        } else {
            this.scoreValueEl.style.color = 'var(--border-color)';
        }
    }

    startGameUI() {
        clearTimeout(this.gameOverTimer);
        this.gameOverTimer = null;
        this.lastScore = 0;
        if (this.startScreen) this.startScreen.classList.remove('active');
        if (this.resultScreen) this.resultScreen.classList.remove('active');
        if (this.scoreHud) this.scoreHud.classList.remove('hidden');
        if (this.stressHud) this.stressHud.classList.remove('hidden');
        if (this.hintText) this.hintText.classList.remove('hidden');
        if (this.scoreValueEl) {
            this.scoreValueEl.innerText = '0';
            this.scoreValueEl.style.transform = 'scale(1)';
            this.scoreValueEl.style.color = 'var(--border-color)';
        }
        if (this.bgFever) this.bgFever.style.animationDuration = '10s';
        this.updateStress(0);
    }

    setSlacking(isSlacking) {
        if (!this.bgFever) return;
        if (isSlacking) {
            this.bgFever.classList.add('active');
            if (this.hintText) this.hintText.classList.add('hidden');
        } else {
            this.bgFever.classList.remove('active');
        }
    }

    updateScore(score) {
        this.lastScore = score;
        if (!this.scoreValueEl) return;
        const currentVal = Math.floor(score);
        this.scoreValueEl.innerText = currentVal;
        
        if (score > 10000) {
            const chaosLevel = Math.min((score - 10000) / 100000, 1);
            const scale = 1 + (chaosLevel * 0.5);
            this.scoreValueEl.style.transform = `scale(${scale}) rotate(${(Math.random() - 0.5) * 10 * chaosLevel}deg)`;
            this.syncScoreColor(score);
            
            if (this.bgFever) {
                const duration = Math.max(1, 10 - (chaosLevel * 9));
                this.bgFever.style.animationDuration = `${duration}s`;
            }
        }
    }

    updateStress(stress) {
        const value = Math.min(100, Math.max(0, stress));
        if (this.stressBarFill) {
            this.stressBarFill.style.width = `${value}%`;
            if (value >= 80) {
                this.stressBarFill.classList.add('danger');
            } else {
                this.stressBarFill.classList.remove('danger');
            }
        }
        if (this.stressHud) {
            this.stressHud.setAttribute('aria-valuenow', Math.floor(value));
        }
    }

    showGameOver(score, bestScore, isNewRecord, reason) {
        if (this.bgFever) this.bgFever.classList.remove('active');
        if (this.hintText) this.hintText.classList.add('hidden');
        if (this.scoreHud) this.scoreHud.classList.add('hidden');
        if (this.stressHud) this.stressHud.classList.add('hidden');
        
        let rank = "";
        if (score < 1000) rank = "模範的社畜";
        else if (score < 5000) rank = "真面目か！";
        else if (score < 10000) rank = "こっそりスマホ民";
        else if (score < 20000) rank = "窓際族のエース";
        else if (score < 30000) rank = "給料泥棒";
        else if (score < 50000) rank = "プロニート";
        else if (score < 75000) rank = "息をするようにサボる者";
        else if (score < 100000) rank = "伝説のサボり魔";
        else if (score < 150000) rank = "社長より偉い平社員";
        else rank = "会社を裏で牛耳る者";

        if (this.resultScreen) {
            const titleEl = this.resultScreen.querySelector('.result-title');
            if (titleEl) {
                if (reason === 'karoushi') {
                    titleEl.innerHTML = "GAME OVER<br><span class=\"sub-title\">（過労で倒れた！）</span>";
                } else {
                    titleEl.innerHTML = "YOU'RE FIRED!!<br><span class=\"sub-title\">（見つかった！）</span>";
                }
            }
        }

        if (this.finalScoreEl) this.finalScoreEl.innerText = Math.floor(score);
        if (this.rankTextEl) this.rankTextEl.innerText = rank;
        if (this.bestScoreValueEl) this.bestScoreValueEl.innerText = bestScore !== null ? Math.floor(bestScore) : '--';
        
        if (this.newRecordBadge) {
            if (isNewRecord) {
                this.newRecordBadge.classList.remove('hidden');
            } else {
                this.newRecordBadge.classList.add('hidden');
            }
        }

        clearTimeout(this.gameOverTimer);
        this.gameOverTimer = setTimeout(() => {
            this.gameOverTimer = null;
            if (this.resultScreen) this.resultScreen.classList.add('active');
        }, 300);
    }

    showShareFeedback(message = 'コピーしました！') {
        if (!this.shareBtn) return;
        clearTimeout(this.shareFeedbackTimer);
        const defaultText = this.shareBtn.dataset.defaultText || this.shareBtn.textContent;
        this.shareBtn.dataset.defaultText = defaultText;
        this.shareBtn.textContent = message;
        this.shareBtn.classList.add('copied');
        this.shareFeedbackTimer = setTimeout(() => {
            this.shareBtn.textContent = defaultText;
            this.shareBtn.classList.remove('copied');
        }, 1800);
    }
}

// ==========================================
// GameController
// ==========================================
class GameController {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        this.container = document.getElementById('game-container');
        
        this.audio = new AudioManager();
        this.ui = new UIManager();

        this.gameState = STATE.START;
        this.bossState = BOSS.AWAY;
        this.bossTimer = 0;
        this.isFeint = false;
        
        this.currentWarningTime = 1000;
        this.doubleTurnPending = false;
        this.doubleTurnSetup = false;
        this.safeSlackingTimer = 0;
        
        this.isSlacking = false;
        this.score = 0;
        this.stress = 0;
        this.stressRate = 16;
        this.reliefRate = 40;

        this.animationId = null;
        this.lastTime = 0;
        this.floatingTexts = [];
        this.sweatParticles = [];
        this.screenShake = 0;
        this.gameOverTime = 0;
        this.dpr = 1;

        if (this.canvas) {
            this.initCanvas();
            this.bindEvents();
            this.draw();
        }
    }

    initCanvas() {
        window.addEventListener('resize', () => this.resizeCanvas());
        this.resizeCanvas();
    }

    resizeCanvas() {
        if (!this.container || !this.canvas || !this.ctx) return;
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        if (width <= 0 || height <= 0) return;

        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        const minLogicalHeight = 640;
        const naturalLogicalHeight = CONFIG.LOGICAL_WIDTH * (height / width);
        CONFIG.LOGICAL_HEIGHT = Math.max(minLogicalHeight, naturalLogicalHeight);

        this.canvas.width = CONFIG.LOGICAL_WIDTH * this.dpr;
        this.canvas.height = CONFIG.LOGICAL_HEIGHT * this.dpr;

        const scale = Math.min(width / CONFIG.LOGICAL_WIDTH, height / CONFIG.LOGICAL_HEIGHT);
        const displayWidth = CONFIG.LOGICAL_WIDTH * scale;
        const displayHeight = CONFIG.LOGICAL_HEIGHT * scale;
        const offsetX = Math.max(0, (width - displayWidth) / 2);
        const offsetY = Math.max(0, (height - displayHeight) / 2);

        Object.assign(this.canvas.style, {
            width: `${displayWidth}px`,
            height: `${displayHeight}px`,
            position: 'absolute',
            left: `${offsetX}px`,
            top: `${offsetY}px`,
            transform: 'none'
        });

        const uiLayer = document.getElementById('ui-layer');
        if (uiLayer) {
            Object.assign(uiLayer.style, {
                width: `${width}px`,
                height: `${height}px`,
                position: 'absolute',
                left: '0',
                top: '0',
                transform: 'none'
            });
        }
        if (this.gameState !== STATE.PLAYING) {
            this.draw();
        }
    }

    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    bindEvents() {
        const isUiControlEvent = (e) => e?.target?.closest?.('button, .dark-mode-container, .sound-mute-container, a, input, label');

        const handleDown = (e) => {
            if (isUiControlEvent(e)) return;
            if (e && e.cancelable) e.preventDefault();
            if (this.gameState !== STATE.PLAYING) return;
            this.startSlacking();
        };

        const handleUp = (e) => {
            if (isUiControlEvent(e)) return;
            if (this.gameState === STATE.PLAYING && this.isSlacking && e && e.cancelable) {
                e.preventDefault();
            }
            this.stopSlacking();
        };

        let lastTapTime = 0;
        const handleDoubleTap = () => {
            if (this.gameState === STATE.GAMEOVER) {
                const now = Date.now();
                // 400ms buffer after game over before double tap is allowed
                if (now - this.gameOverTime > 400 && now - lastTapTime < 300) {
                    this.startGame();
                }
                lastTapTime = now;
            }
        };

        if (this.container) {
            this.container.addEventListener('mousedown', handleDown);
            this.container.addEventListener('touchstart', handleDown, { passive: false });
            this.container.addEventListener('contextmenu', (e) => {
                if (this.gameState === STATE.PLAYING && e.cancelable) e.preventDefault();
            });
        }

        window.addEventListener('mouseup', (e) => { handleUp(e); if (!isUiControlEvent(e)) handleDoubleTap(); });
        window.addEventListener('touchend', (e) => {
            if (e.touches && e.touches.length > 0) return;
            handleUp(e);
            if (!isUiControlEvent(e)) handleDoubleTap();
        }, { passive: false });
        window.addEventListener('touchcancel', handleUp, { passive: false });
        document.documentElement.addEventListener('mouseleave', handleUp);

        window.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                const tag = e.target && e.target.tagName;
                const isInteractiveTarget = tag === 'BUTTON' || tag === 'INPUT' || tag === 'A' || tag === 'TEXTAREA' || tag === 'LABEL';
                if (this.gameState === STATE.START || (this.gameState === STATE.GAMEOVER && this.ui.resultScreen?.classList.contains('active'))) {
                    if (isInteractiveTarget || e.repeat) return;
                    if (e.cancelable) e.preventDefault();
                    this.startGame();
                    return;
                }
                if (e.code === 'Space') {
                    if (!isInteractiveTarget && e.cancelable) e.preventDefault();
                    if (this.gameState !== STATE.PLAYING) return;
                    if (!e.repeat) this.startSlacking();
                }
            }
        });
        window.addEventListener('keyup', (e) => {
            if (e.code === 'Space') {
                const tag = e.target && e.target.tagName;
                if (tag !== 'BUTTON' && tag !== 'INPUT') {
                    if (e.cancelable) e.preventDefault();
                }
                this.stopSlacking();
            }
        });

        window.addEventListener('blur', () => {
            if (this.gameState === STATE.PLAYING) {
                this.stopSlacking();
            }
        });
        document.addEventListener('visibilitychange', () => {
            this.lastTime = 0;
            if (document.hidden && this.gameState === STATE.PLAYING) {
                this.stopSlacking();
            }
        });

        const startBtn = document.getElementById('start-btn');
        const retryBtn = document.getElementById('retry-btn');
        const shareBtn = document.getElementById('share-btn');
        const menuBtn = document.getElementById('menu-btn');
        const menuBtnTitle = document.getElementById('menu-btn-title');
        const muteToggle = document.getElementById('sound-mute-toggle');
        const muteLabel = document.getElementById('sound-mute-label');

        const startWrapper = (e) => {
            e.stopPropagation();
            if (e.cancelable) e.preventDefault();
            this.startGame();
        };

        if (startBtn) {
            startBtn.addEventListener('click', startWrapper);
        }
        if (retryBtn) {
            retryBtn.addEventListener('click', startWrapper);
        }

        if (shareBtn) {
            shareBtn.addEventListener('click', (e) => this.shareResult(e));
        }
        
        const goMenu = (e) => {
            e.stopPropagation();
            window.location.href = '/minigames.html';
        };
        if (menuBtn) {
            menuBtn.addEventListener('click', goMenu);
        }
        if (menuBtnTitle) {
            menuBtnTitle.addEventListener('click', goMenu);
        }

        if (muteToggle) {
            muteToggle.checked = this.audio.isMuted;
            if (muteLabel) {
                muteLabel.textContent = this.audio.isMuted ? '音 OFF 🔇' : '音 ON 🔊';
            }
            muteToggle.addEventListener('change', (e) => {
                const isMuted = e.target.checked;
                this.audio.setMuted(isMuted);
                if (muteLabel) {
                    muteLabel.textContent = isMuted ? '音 OFF 🔇' : '音 ON 🔊';
                }
            });
            if (muteLabel) {
                muteLabel.addEventListener('click', (e) => {
                    e.preventDefault();
                    muteToggle.checked = !muteToggle.checked;
                    const isMuted = muteToggle.checked;
                    this.audio.setMuted(isMuted);
                    muteLabel.textContent = isMuted ? '音 OFF 🔇' : '音 ON 🔊';
                });
            }
        }
    }

    startSlacking() {
        if (this.gameState !== STATE.PLAYING) return;
        this.audio.init();
        this.isSlacking = true;
        this.ui.setSlacking(true);
        this.audio.setPlayerState(this.isSlacking, this.bossState === BOSS.LOOKING, false);
    }

    stopSlacking() {
        if (this.gameState !== STATE.PLAYING) return;
        this.isSlacking = false;
        this.ui.setSlacking(false);
        this.audio.setPlayerState(this.isSlacking, this.bossState === BOSS.LOOKING, false);
    }

    startGame() {
        this.audio.init();
        this.gameState = STATE.PLAYING;
        this.bossState = BOSS.AWAY;
        this.score = 0;
        this.stress = 0;
        this.doubleTurnPending = false;
        this.doubleTurnSetup = false;
        this.safeSlackingTimer = 0;
        this.bossTimer = this.getRandomInt(2000, 4000); 
        this.isSlacking = false;
        this.floatingTexts = [];
        this.sweatParticles = [];
        this.lastTime = 0;
        this.screenShake = 0;
        
        this.ui.startGameUI();
        this.audio.setPlayerState(false, false, false);

        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.animationId = requestAnimationFrame((t) => this.loop(t));
    }

    triggerGameOver(reason = 'found') {
        this.gameState = STATE.GAMEOVER;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        this.gameOverTime = Date.now();
        this.audio.setPlayerState(false, false, true);
        this.audio.playEffect('gameover');
        this.screenShake = 0;
        this.deathReason = reason;
        
        if (navigator.vibrate) {
            try { navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ }
        }
        
        const finalScore = Math.floor(this.score);
        let isNewRecord = false;
        let bestScore = readBestScore();

        if (finalScore > 0 && (bestScore === null || finalScore > bestScore)) {
            writeBestScore(finalScore);
            bestScore = finalScore;
            isNewRecord = true;
        }

        this.ui.showGameOver(this.score, bestScore, isNewRecord, reason);
        this.draw(); 
    }

    update(dt) {
        const dtMs = dt * 1000;
        this.audio.updateAudio(dt);

        if (this.screenShake > 0) {
            this.screenShake -= 50 * dt;
            if (this.screenShake < 0) this.screenShake = 0;
        }
        if (this.safeSlackingTimer > 0) {
            this.safeSlackingTimer = Math.max(0, this.safeSlackingTimer - dtMs);
        }

        // --- Stress Update ---
        if (this.isSlacking) {
            const oldStress = this.stress;
            this.stress -= this.reliefRate * dt;
            if (this.stress <= 0) {
                this.stress = 0;
                if (oldStress > 0) {
                    this.audio.playEffect('coin');
                    this.addFloatingText(CONFIG.LOGICAL_WIDTH / 2, CONFIG.LOGICAL_HEIGHT * 0.7 - 70, '✨ REFRESHED!!', 1.6);
                }
            }
        } else {
            const stressRate = this.safeSlackingTimer > 0 ? 0 : this.stressRate;
            this.stress += stressRate * dt;
            if (this.stress >= 100) {
                this.triggerGameOver('karoushi');
                return;
            }
        }
        this.ui.updateStress(this.stress);

        // --- Sweat Particles when Stress > 50 ---
        if (this.stress > 50 || (this.bossState === BOSS.WARNING && !this.isSlacking)) {
            if (Math.random() < 0.2) {
                this.sweatParticles.push({
                    x: CONFIG.LOGICAL_WIDTH / 2 + (Math.random() * 40 - 20),
                    y: CONFIG.LOGICAL_HEIGHT * 0.75 - 20,
                    vy: Math.random() * 80 + 40,
                    life: 0.6
                });
            }
        }

        for (let i = this.sweatParticles.length - 1; i >= 0; i--) {
            this.sweatParticles[i].y += this.sweatParticles[i].vy * dt;
            this.sweatParticles[i].life -= dt;
            if (this.sweatParticles[i].life <= 0) this.sweatParticles.splice(i, 1);
        }

        // --- Score & Chaos & Risk/Reward ---
        if (this.isSlacking) {
            let multiplier = 1;
            
            if (this.bossState === BOSS.WARNING) {
                const factor = this.currentWarningTime > 0
                    ? Math.max(0, Math.min(1, 1 - (this.bossTimer / this.currentWarningTime)))
                    : 1;
                multiplier = 2 + (factor * 8);
                
                if (Math.random() < 0.1) {
                    this.addFloatingText(
                        CONFIG.LOGICAL_WIDTH / 2 + (Math.random() * 200 - 100),
                        CONFIG.LOGICAL_HEIGHT * 0.7 - 50,
                        `x${Math.floor(multiplier)}!`,
                        1.5
                    );
                }
            }

            const scorePerSec = (Math.floor(this.score / 1000) + 10) * 60;
            this.score += scorePerSec * multiplier * dt;
            this.ui.updateScore(this.score);
            
            const chaosMultiplier = Math.max(1, this.score / 10000);
            if (Math.random() < 0.3 * (dtMs / 16.6) * chaosMultiplier) {
                this.addFloatingText(
                    CONFIG.LOGICAL_WIDTH / 2 + (Math.random() * 200 - 100),
                    CONFIG.LOGICAL_HEIGHT * 0.7 + (Math.random() * 100 - 50),
                    'ﾌヒﾋw',
                    1 + Math.random() * chaosMultiplier * 0.5
                );
            }
            if (this.score > 10000) {
                this.screenShake = Math.min((this.score / 10000) * 2, 10);
            }
        }

        // --- Boss AI ---
        this.bossTimer -= dtMs;
        
        if (this.bossState === BOSS.AWAY) {
            if (this.bossTimer <= 0) {
                const difficulty = Math.min(this.score / 50000, 1);

                if (this.doubleTurnPending) {
                    this.isFeint = false;
                    this.bossState = BOSS.WARNING;
                    this.currentWarningTime = this.getRandomInt(CONFIG.DOUBLE_TURN_WARNING_MIN, CONFIG.DOUBLE_TURN_WARNING_MAX);
                    this.bossTimer = this.currentWarningTime;
                    this.audio.playEffect('warning');
                    this.doubleTurnPending = false;
                } else {
                    const rand = Math.random();
                    if (rand < 0.15 + (difficulty * 0.15)) {
                        this.isFeint = true;
                        this.bossState = BOSS.WARNING;
                        this.currentWarningTime = Math.max(CONFIG.MIN_WARNING_TIME, 800 - (difficulty * 300));
                        this.bossTimer = this.currentWarningTime;
                        this.audio.playEffect('warning');
                    } else if (rand < 0.3 + (difficulty * 0.15) && difficulty > 0.1) {
                        this.isFeint = false;
                        this.doubleTurnSetup = true;
                        this.bossState = BOSS.WARNING;
                        this.currentWarningTime = Math.max(CONFIG.MIN_WARNING_TIME, 1000 - (difficulty * 500));
                        this.bossTimer = this.currentWarningTime;
                        this.audio.playEffect('warning');
                    } else {
                        this.isFeint = false;
                        const isFast = Math.random() < difficulty; 
                        this.bossState = BOSS.WARNING;
                        this.currentWarningTime = isFast ? Math.max(CONFIG.MIN_WARNING_TIME, 700 - (difficulty * 300)) : 1000 + Math.random() * 500;
                        this.bossTimer = this.currentWarningTime;
                        this.audio.playEffect('warning');
                    }
                }
            }
        } else if (this.bossState === BOSS.WARNING) {
            if (this.bossTimer <= 0) {
                if (this.isFeint) {
                    this.bossState = BOSS.AWAY;
                    this.bossTimer = this.getRandomInt(1000, 3000);
                    this.isFeint = false;
                } else {
                    this.bossState = BOSS.LOOKING;
                    this.bossTimer = this.getRandomInt(1000, 2500);
                    this.audio.playEffect('look');
                }
            }
        } else if (this.bossState === BOSS.LOOKING) {
            if (this.isSlacking) {
                this.triggerGameOver('found');
                return;
            }
            if (this.bossTimer <= 0) {
                this.bossState = BOSS.AWAY;
                this.safeSlackingTimer = CONFIG.SAFE_SLACK_AFTER_LOOK_MS;
                if (this.doubleTurnSetup) {
                    this.bossTimer = this.getRandomInt(CONFIG.DOUBLE_TURN_DELAY_MIN, CONFIG.DOUBLE_TURN_DELAY_MAX);
                    this.doubleTurnPending = true;
                    this.doubleTurnSetup = false;
                } else {
                    const nextAwayTime = Math.max(500, 3000 - (this.score / 50));
                    this.bossTimer = this.getRandomInt(nextAwayTime, nextAwayTime + 1500);
                }
            }
        }

        this.audio.setPlayerState(this.isSlacking, this.bossState === BOSS.LOOKING, false);

        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            this.floatingTexts[i].y -= 120 * dt;
            this.floatingTexts[i].life -= 1.2 * dt;
            if (this.floatingTexts[i].life <= 0) this.floatingTexts.splice(i, 1);
        }
    }

    addFloatingText(x, y, text, scale = 1.0) {
        if (this.floatingTexts.length >= 25) {
            this.floatingTexts.shift();
        }
        const safeX = Math.max(60, Math.min(CONFIG.LOGICAL_WIDTH - 60, x));
        this.floatingTexts.push({ x: safeX, y, text, scale, life: 1.0 });
    }

    draw() {
        if (!this.ctx) return;
        const ctx = this.ctx;
        const W = CONFIG.LOGICAL_WIDTH;
        const H = CONFIG.LOGICAL_HEIGHT;
        const now = Date.now();
        const isDark = document.body.classList.contains('dark-mode');

        ctx.save();
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        if (this.screenShake > 0) {
            ctx.translate((Math.random() - 0.5) * this.screenShake, (Math.random() - 0.5) * this.screenShake);
        }

        const horizon = H * 0.4;

        // --- オフィス背景（壁・窓・時計・観葉植物・床パース） ---
        const wallGrad = ctx.createLinearGradient(0, 0, 0, horizon);
        if (isDark) {
            wallGrad.addColorStop(0, '#12182b');
            wallGrad.addColorStop(1, '#1d2745');
        } else {
            wallGrad.addColorStop(0, '#fff4c2');
            wallGrad.addColorStop(1, '#f7d979');
        }
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, W, horizon);

        // 左側のオフィス窓（昼は青空と街並み、残業モードは夜景＋月）
        const winX = 24;
        const winY = Math.max(118, horizon - 172);
        const winW = 134;
        const winH = Math.min(118, Math.max(76, horizon - winY - 26));
        ctx.save();
        ctx.fillStyle = isDark ? '#0b1026' : '#87ceeb';
        ctx.strokeStyle = isDark ? '#475569' : '#1f2937';
        ctx.lineWidth = 4;
        ctx.fillRect(winX, winY, winW, winH);

        // 窓の外のビルシルエット
        ctx.fillStyle = isDark ? '#1e293b' : '#64a6bd';
        ctx.fillRect(winX + 10, winY + winH - 44, 26, 44);
        ctx.fillRect(winX + 42, winY + winH - 60, 32, 60);
        ctx.fillRect(winX + 80, winY + winH - 38, 22, 38);
        ctx.fillRect(winX + 106, winY + winH - 52, 22, 52);

        if (isDark) {
            // 残業モードの月とビルの明かり
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(winX + 26, winY + 22, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            for (let wy = winY + winH - 48; wy < winY + winH - 8; wy += 12) {
                ctx.fillRect(winX + 49, wy, 5, 6);
                ctx.fillRect(winX + 60, wy, 5, 6);
                ctx.fillRect(winX + 112, wy + 4, 5, 6);
            }
        } else {
            // 昼間の白い雲とブラインド
            ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
            ctx.beginPath();
            ctx.arc(winX + 34, winY + 24, 11, 0, Math.PI * 2);
            ctx.arc(winX + 47, winY + 22, 13, 0, Math.PI * 2);
            ctx.arc(winX + 60, winY + 25, 10, 0, Math.PI * 2);
            ctx.fill();
        }
        // ブラインドの横線と窓枠
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 2;
        for (let by = winY + 12; by < winY + winH; by += 14) {
            ctx.beginPath();
            ctx.moveTo(winX + 2, by);
            ctx.lineTo(winX + winW - 2, by);
            ctx.stroke();
        }
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#111111';
        ctx.lineWidth = 4;
        ctx.strokeRect(winX, winY, winW, winH);
        ctx.beginPath();
        ctx.moveTo(winX + winW / 2, winY);
        ctx.lineTo(winX + winW / 2, winY + winH);
        ctx.stroke();
        ctx.restore();

        // 右側の壁掛け時計
        const clockX = W - 76;
        const clockY = Math.max(150, horizon - 110);
        const clockR = 26;
        ctx.save();
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = isDark ? '#e2e8f0' : '#111111';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(clockX, clockY, clockR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const minuteAngle = ((now / 1500) % (Math.PI * 2)) - Math.PI / 2;
        const hourAngle = isDark ? -Math.PI * 0.15 : Math.PI * 0.4;
        ctx.strokeStyle = isDark ? '#f8fafc' : '#111111';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(clockX, clockY);
        ctx.lineTo(clockX + Math.cos(hourAngle) * 12, clockY + Math.sin(hourAngle) * 12);
        ctx.stroke();
        ctx.strokeStyle = '#ff3366';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(clockX, clockY);
        ctx.lineTo(clockX + Math.cos(minuteAngle) * 18, clockY + Math.sin(minuteAngle) * 18);
        ctx.stroke();
        ctx.restore();

        // 壁の巾木とパーティション装飾
        ctx.fillStyle = isDark ? '#0f172a' : '#d4a948';
        ctx.fillRect(0, horizon - 10, W, 10);

        // 右端の観葉植物シルエット
        const plantX = W - 46;
        ctx.save();
        ctx.fillStyle = isDark ? '#334155' : '#9a5b32';
        ctx.fillRect(plantX - 14, horizon - 26, 28, 26);
        ctx.fillStyle = isDark ? '#166534' : '#22a06b';
        ctx.beginPath();
        ctx.ellipse(plantX - 10, horizon - 42, 10, 18, -0.4, 0, Math.PI * 2);
        ctx.ellipse(plantX + 10, horizon - 40, 10, 18, 0.45, 0, Math.PI * 2);
        ctx.ellipse(plantX, horizon - 50, 9, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Floor（パース付きオフィス床タイル）
        const floorGrad = ctx.createLinearGradient(0, horizon, 0, H);
        if (isDark) {
            floorGrad.addColorStop(0, '#101628');
            floorGrad.addColorStop(1, '#090d18');
        } else {
            floorGrad.addColorStop(0, '#e3c46c');
            floorGrad.addColorStop(1, '#cfa94c');
        }
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, horizon, W, H - horizon);

        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(17, 17, 17, 0.1)';
        ctx.lineWidth = 1.5;
        // 横の床タイルライン
        for (let row = 1; row <= 6; row++) {
            const t = row / 6;
            const ty = horizon + (H - horizon) * (t * t);
            ctx.beginPath();
            ctx.moveTo(0, ty);
            ctx.lineTo(W, ty);
            ctx.stroke();
        }
        // 放射パースライン
        for (let col = -3; col <= 3; col++) {
            ctx.beginPath();
            ctx.moveTo(W / 2 + col * 58, horizon);
            ctx.lineTo(W / 2 + col * 185, H);
            ctx.stroke();
        }
        ctx.restore();

        // サボり中のコミック集中線（キャンバス背景越しにしっかり演出）
        if (this.isSlacking && this.gameState === STATE.PLAYING) {
            ctx.save();
            const feverCx = W / 2;
            const feverCy = H * 0.62;
            const spinRate = 0.00065 + Math.min(this.score / 100000, 1) * 0.0025;
            const baseAngle = now * spinRate;
            const rayCount = 16;
            const maxR = Math.hypot(W, H);
            ctx.fillStyle = isDark ? 'rgba(255, 51, 102, 0.12)' : 'rgba(255, 255, 255, 0.28)';
            for (let r = 0; r < rayCount; r++) {
                const a1 = baseAngle + (r * Math.PI * 2) / rayCount;
                const a2 = a1 + Math.PI / (rayCount * 2.2);
                ctx.beginPath();
                ctx.moveTo(feverCx, feverCy);
                ctx.lineTo(feverCx + Math.cos(a1) * maxR, feverCy + Math.sin(a1) * maxR);
                ctx.lineTo(feverCx + Math.cos(a2) * maxR, feverCy + Math.sin(a2) * maxR);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }

        // --- Boss ---
        const bossX = W / 2;
        const bossY = horizon - 50;
        const bossJitterX = this.bossState === BOSS.WARNING ? Math.sin(now * 0.085) * 4.5 : 0;
        const bossJitterY = this.bossState === BOSS.WARNING ? Math.cos(now * 0.11) * 1.8 : 0;

        // Boss Desk（重厚な管理職デスク＋マグカップ＋見える位置のBOSSプレート）
        ctx.fillStyle = isDark ? '#1e293b' : '#262626';
        ctx.fillRect(bossX - 126, bossY + 40, 252, 64);
        ctx.fillStyle = isDark ? '#334155' : '#3d3d3d';
        ctx.fillRect(bossX - 116, bossY + 45, 232, 10);
        // デスク上のマグカップと左側ネームプレート（胴体に隠れない位置）
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(bossX + 78, bossY + 26, 16, 16);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(bossX - 114, bossY + 64, 48, 16);
        ctx.fillStyle = '#111111';
        ctx.font = 'bold 11px "M PLUS Rounded 1c", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOSS', bossX - 90, bossY + 72);

        if (this.bossState === BOSS.AWAY) {
            ctx.fillStyle = '#555';
            ctx.beginPath(); ctx.arc(bossX, bossY, 40, 0, Math.PI * 2); ctx.fill();
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(bossX - 55, bossY + 40, 110, 80, 10); ctx.fill();
            } else {
                ctx.fillRect(bossX - 55, bossY + 40, 110, 80);
            }
        } else if (this.bossState === BOSS.WARNING) {
            // 振り返り前の震え予兆アニメーション
            const bx = bossX + bossJitterX;
            const by = bossY + bossJitterY;
            ctx.fillStyle = '#5f4b52';
            ctx.beginPath(); ctx.arc(bx, by, 40, 0, Math.PI * 2); ctx.fill();
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(bx - 55, by + 40, 110, 80, 10); ctx.fill();
            } else {
                ctx.fillRect(bx - 55, by + 40, 110, 80);
            }

            // コミック調ギザギザ集中バースト（! の背景）
            const burstX = bx + 68;
            const burstY = by - 38;
            const warningScale = 1 + Math.min(this.score / 25000, 0.75);
            const pulse = 1 + 0.1 * Math.sin(now * 0.04);
            const outerR = 38 * warningScale * pulse;
            const innerR = 21 * warningScale * pulse;

            ctx.save();
            ctx.fillStyle = '#ffeb3b';
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            const spikes = 12;
            for (let i = 0; i < spikes * 2; i++) {
                const rad = i % 2 === 0 ? outerR : innerR;
                const ang = (i * Math.PI) / spikes - Math.PI / 2;
                const px = burstX + Math.cos(ang) * rad;
                const py = burstY + Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#ff1744';
            ctx.shadowBlur = 18;
            ctx.shadowColor = '#ff3366';
            ctx.font = `900 ${Math.floor(62 * warningScale)}px "M PLUS Rounded 1c", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('!', burstX, burstY + 2);
            ctx.shadowBlur = 0;
            ctx.restore();
        } else if (this.bossState === BOSS.LOOKING) {
            ctx.fillStyle = '#111';
            ctx.beginPath(); ctx.arc(bossX, bossY, 40, 0, Math.PI * 2); ctx.fill();
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(bossX - 55, bossY + 40, 110, 80, 10); ctx.fill();
            } else {
                ctx.fillRect(bossX - 55, bossY + 40, 110, 80);
            }

            // 鋭い睨み目と眉
            ctx.fillStyle = '#ff3366';
            ctx.shadowBlur = 20;
            ctx.shadowColor = '#ff3366';
            ctx.beginPath(); ctx.ellipse(bossX - 15, bossY - 5, 12, 6, 0.2, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(bossX + 15, bossY - 5, 12, 6, -0.2, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#ff3366';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(bossX - 28, bossY - 18);
            ctx.lineTo(bossX - 5, bossY - 11);
            ctx.moveTo(bossX + 28, bossY - 18);
            ctx.lineTo(bossX + 5, bossY - 11);
            ctx.stroke();

            const alpha = this.gameState === STATE.GAMEOVER ? 0.6 : 0.2;
            ctx.fillStyle = `rgba(255, 51, 102, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(bossX, bossY);
            ctx.lineTo(bossX - 400, H);
            ctx.lineTo(bossX + 400, H);
            ctx.fill();

            if (this.gameState === STATE.GAMEOVER) {
                ctx.fillStyle = 'rgba(255, 51, 102, 0.3)';
                ctx.fillRect(0, 0, W, H);
            }
        }

        // --- Player ---
        const playerX = W / 2;
        const playerY = H * 0.75;

        // Player Desk
        ctx.fillStyle = isDark ? '#1e293b' : '#1f232c';
        if (typeof ctx.roundRect === 'function') {
            ctx.beginPath(); ctx.roundRect(playerX - 184, playerY + 50, 368, 150, 12); ctx.fill();
        } else {
            ctx.fillRect(playerX - 184, playerY + 50, 368, 150);
        }
        ctx.fillStyle = this.isSlacking ? '#ff3366' : '#33ccff';
        ctx.fillRect(playerX - 184, playerY + 50, 368, 6);

        if (this.isSlacking) {
            // サボり中：スマホ画面のカラフルな光と楽しげなポーズ
            ctx.fillStyle = '#ff3366';
            ctx.beginPath(); ctx.arc(playerX, playerY, 35, 0, Math.PI * 2); ctx.fill();
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(playerX - 45, playerY + 30, 90, 80, 15); ctx.fill();
            } else {
                ctx.fillRect(playerX - 45, playerY + 30, 90, 80);
            }

            // 満面の笑み
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(playerX - 12, playerY - 5, 6, Math.PI, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(playerX + 12, playerY - 5, 6, Math.PI, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(playerX, playerY + 8, 8, 0, Math.PI); ctx.fill();

            // 光るスマホ本体＋カラフルなゲーム画面
            ctx.fillStyle = '#ffffff';
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(playerX - 36, playerY + 14, 72, 38, 10); ctx.fill();
            } else {
                ctx.fillRect(playerX - 36, playerY + 14, 72, 38);
            }
            const phoneGrad = ctx.createLinearGradient(playerX - 28, playerY + 18, playerX + 28, playerY + 46);
            const hueShift = Math.floor((now / 15) % 360);
            phoneGrad.addColorStop(0, `hsl(${hueShift}, 95%, 60%)`);
            phoneGrad.addColorStop(0.5, `hsl(${(hueShift + 110) % 360}, 95%, 58%)`);
            phoneGrad.addColorStop(1, `hsl(${(hueShift + 220) % 360}, 95%, 62%)`);
            ctx.fillStyle = phoneGrad;
            ctx.fillRect(playerX - 28, playerY + 19, 56, 28);
            // スマホ画面内のミニ光点
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            const dotOffset = Math.sin(now * 0.012) * 12;
            ctx.fillRect(playerX - 18 + dotOffset, playerY + 26, 12, 8);
            ctx.fillRect(playerX + 6 - dotOffset * 0.5, playerY + 34, 14, 6);

            // 音符＆キラキラ演出
            if (now % 900 < 500) {
                ctx.fillStyle = '#ff3366';
                ctx.font = 'bold 26px "M PLUS Rounded 1c", sans-serif';
                ctx.fillText('♪', playerX + 48, playerY - 20);
                ctx.fillStyle = '#ffd700';
                ctx.font = 'bold 20px "M PLUS Rounded 1c", sans-serif';
                ctx.fillText('★', playerX - 50, playerY - 12);
            }

            ctx.strokeStyle = 'rgba(255, 51, 102, 0.52)';
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(playerX, playerY + 20, 80 + Math.random() * 10, 0, Math.PI * 2); ctx.stroke();

        } else {
            // 仕事中：真剣にPCをタイピングする姿勢＋緑のコード/スプレッドシート画面反射
            const typeBob = this.gameState === STATE.PLAYING ? Math.sin(now * 0.025) * 1.8 : 0;
            ctx.fillStyle = isDark ? '#94a3b8' : '#777';
            ctx.beginPath(); ctx.arc(playerX, playerY + 10 + typeBob, 35, 0, Math.PI * 2); ctx.fill();
            if (typeof ctx.roundRect === 'function') {
                ctx.beginPath(); ctx.roundRect(playerX - 45, playerY + 30, 90, 80, 15); ctx.fill();
            } else {
                ctx.fillRect(playerX - 45, playerY + 30, 90, 80);
            }

            // ノートPCのディスプレイ背面と画面の光
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.moveTo(playerX - 54, playerY + 28);
            ctx.lineTo(playerX + 54, playerY + 28);
            ctx.lineTo(playerX + 74, playerY + 82);
            ctx.lineTo(playerX - 74, playerY + 82);
            ctx.closePath();
            ctx.fill();

            // PC天板上の仕事中インジケーター（緑色のスプレッドシート風バー）
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(playerX - 38, playerY + 40, 76, 32);
            ctx.fillStyle = '#22c55e';
            const barPhase = Math.floor(now / 180) % 4;
            for (let l = 0; l < 4; l++) {
                const lw = 24 + ((l + barPhase) % 3) * 16;
                ctx.fillRect(playerX - 32, playerY + 45 + l * 6, lw, 3.5);
            }

            ctx.fillStyle = 'rgba(34, 197, 94, 0.14)';
            ctx.beginPath();
            ctx.moveTo(playerX - 42, playerY + 28);
            ctx.lineTo(playerX, playerY - 34);
            ctx.lineTo(playerX + 42, playerY + 28);
            ctx.fill();

            if ((this.bossState === BOSS.LOOKING && this.gameState !== STATE.GAMEOVER) || this.stress > 50) {
                ctx.fillStyle = '#33ccff';
                ctx.beginPath();
                ctx.ellipse(playerX + 45, playerY - 10, 6, 10, Math.PI / 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Sweat drops
        ctx.fillStyle = '#33ccff';
        for (let sp of this.sweatParticles) {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Floating texts
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let ft of this.floatingTexts) {
            ctx.globalAlpha = Math.max(0, ft.life);
            ctx.font = `bold ${Math.floor(24 * ft.scale)}px "M PLUS Rounded 1c"`;
            ctx.fillText(ft.text, ft.x, ft.y);
        }
        ctx.globalAlpha = 1.0;

        // 上司警告時（BOSS.WARNING）の画面端パルス赤ビネット（手元を見ていても即反応できる予兆）
        if (this.bossState === BOSS.WARNING && this.gameState === STATE.PLAYING) {
            const pulseAlpha = 0.22 + 0.18 * (0.5 + 0.5 * Math.sin(now * 0.035));
            const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.28, W / 2, H / 2, Math.max(W, H) * 0.68);
            vig.addColorStop(0, 'rgba(255, 23, 68, 0)');
            vig.addColorStop(1, `rgba(255, 23, 68, ${pulseAlpha.toFixed(2)})`);
            ctx.fillStyle = vig;
            ctx.fillRect(0, 0, W, H);

            ctx.strokeStyle = `rgba(255, 51, 102, ${(pulseAlpha + 0.35).toFixed(2)})`;
            ctx.lineWidth = 10;
            ctx.strokeRect(5, 5, W - 10, H - 10);
        }

        // High stress red vignette overlay
        if (this.stress > 75 && this.gameState === STATE.PLAYING) {
            const stressAlpha = ((this.stress - 75) / 25) * 0.25;
            ctx.fillStyle = `rgba(255, 0, 0, ${stressAlpha})`;
            ctx.fillRect(0, 0, W, H);
        }

        ctx.restore();
    }

    loop(timestamp) {
        if (!this.lastTime) this.lastTime = timestamp;
        let dt = (timestamp - this.lastTime) / 1000;
        if (dt > 0.1) dt = 0.1;
        this.lastTime = timestamp;

        if (this.gameState === STATE.PLAYING) {
            this.update(dt);
            this.draw();
            this.animationId = requestAnimationFrame((t) => this.loop(t));
        }
    }

    async shareResult(e) {
        if (e) {
            e.stopPropagation();
            if (e.cancelable) e.preventDefault();
        }
        
        let reasonText = "";
        if (this.deathReason === 'karoushi') {
            reasonText = "【死因：過労死】";
        } else if (this.score < 1000) {
            reasonText = "【死因：秒殺（即バレ）】";
        } else {
            const excuses = [
                "「これはですね、仕様のコンパイル待ちでして…」",
                "「いや、猫がキーボードに乗ってきまして…」",
                "「瞑想による生産性向上のアプローチです！」",
                "「画面のバグをデバッグしていただけです！」",
                "「気絶していました。」",
                "「息を止めて気配を消したつもりでした…」"
            ];
            reasonText = "言い訳：" + excuses[Math.floor(Math.random() * excuses.length)];
        }

        const rankName = this.ui.rankTextEl ? this.ui.rankTextEl.innerText : '社畜';
        const outcomeText = this.deathReason === 'karoushi' ? '過労で倒れました。' : 'バレてクビになりました。';
        const text = `上司の目を盗んで【${Math.floor(this.score)}】サボりました。${outcomeText} 称号：[${rankName}]\n${reasonText}`;
        const url = "https://hajikkoroom.xsrv.jp/stealth-slacker/";
        const hashtags = "限界ステルスサボタージュ,CornerNeighbor";
        const shareText = `${text}\n${url}\n#限界ステルスサボタージュ #CornerNeighbor`;
        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=${encodeURIComponent(hashtags)}`;

        if (navigator.share) {
            try {
                await navigator.share({ text: shareText, url });
                return;
            } catch (error) {
                if (error.name === 'AbortError') return;
            }
        }

        if (navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(shareText);
                this.ui.showShareFeedback();
                return;
            } catch (error) {
                /* fallback to tweet window */
            }
        }

        const shareWindow = window.open(tweetUrl, '_blank', 'noopener,noreferrer');
        if (shareWindow) shareWindow.opener = null;
    }
}

// ==========================================
// Initialization
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    new GameController();
});
