// ==========================================
// 1. LOGIKA LAMA: NAMA PACAR & ELEMEN DASAR
// ==========================================
const savedName = localStorage.getItem("namaPacar");
const logoTitle = document.querySelector(".logo h1");

if (savedName && logoTitle) {
    logoTitle.textContent = savedName;
}

const leafContainer = document.querySelector(".love-leaves");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const countdownBox = document.querySelector(".countdown");
const popup = document.getElementById("popup");
const music = document.getElementById("music");

const colors = [
    "#e60046",
    "#f20d55",
    "#ff1744",
    "#ff245f",
    "#ff3975",
    "#ff4f86",
    "#ff6495",
    "#ff79a5",
    "#ff91b5",
    "#ffabc4"
];

function createTreeLeaves() {
    if (!leafContainer) return;

    leafContainer.innerHTML = "";

    const totalLeaves = 670;
    const positions = [];

    function insideHeart(x, y) {
        return Math.pow(x * x + y * y - 1, 3) - x * x * Math.pow(y, 3) <= 0;
    }

    while (positions.length < totalLeaves) {
        const x = Math.random() * 3.2 - 1.6;
        const y = Math.random() * 2.7 - 1.35;

        if (insideHeart(x, y)) {
            const left = ((x + 1.6) / 3.2) * 100;
            const top = ((1.35 - y) / 2.7) * 100;
            positions.push({ left, top });
        }
    }

    positions.sort((a, b) => a.top - b.top);
    const fragment = document.createDocumentFragment();

    positions.forEach((position, index) => {
        const heart = document.createElement("div");
        heart.className = "love";
        heart.innerHTML = "♥";
        heart.style.left = `${position.left}%`;
        heart.style.top = `${position.top}%`;

        let size;
        if (Math.random() < 0.15) {
            size = Math.random() * 12 + 40;
        } else if (Math.random() < 0.5) {
            size = Math.random() * 10 + 30;
        } else {
            size = Math.random() * 8 + 24;
        }

        heart.style.fontSize = `${size}px`;
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];

        const rotation = Math.random() * 20 - 10;
        const scale = 0.9 + Math.random() * 0.2;

        heart.style.setProperty("--rotation", `${rotation}deg`);
        heart.style.setProperty("--scale", scale);
        heart.style.animationDelay = `${index * 0.004}s`;

        fragment.appendChild(heart);

        setTimeout(() => {
            if (heart.dataset.blasted !== "true") {
                heart.classList.add("alive");
            }
        }, 300);
    });

    leafContainer.appendChild(fragment);
}

createTreeLeaves();


// ==========================================
// 2. BAGIAN BARU (SERING DIUBAH): TARGET WAKTU
// ==========================================
// Mode tes 20 detik dari sekarang: Date.now() + 20 * 1000
// Ganti ke tanggal asli kalau sudah selesai tes, misal:
// new Date("2027-06-02T00:00:00").getTime()
const TARGET_TIME = new Date("2027-06-02T00:00:00").getTime()


// ==========================================
// 3. BAGIAN BARU: MENYATU -> MEROKET -> MELEDAK -> JATUH -> HAMBURAN FULL LAYAR
// ==========================================
let hasTriggeredChain = false;
let startedBeforeTarget = Date.now() < TARGET_TIME;
let ambientSpreadTimer = null;

function ensurePartyBanner() {
    if (!countdownBox) return null;
    let banner = countdownBox.querySelector(".party-banner");
    if (!banner) {
        banner = document.createElement("div");
        banner.className = "party-banner";
        banner.textContent = "🎉 Waktunya tiba! Happy Birthday Yaya! 🎂✨";
        countdownBox.appendChild(banner);
    }
    return banner;
}

ensurePartyBanner();

function setCountdown(days, hours, minutes, seconds) {
    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
}

function spawnShockwave(xPercent = 64, yPercent = 28) {
    if (document.hidden) return;
    requestAnimationFrame(() => {
        const ring = document.createElement("div");
        ring.className = "blast-ring";
        ring.style.setProperty("--rx", `${xPercent}%`);
        ring.style.setProperty("--ry", `${yPercent}%`);
        document.body.appendChild(ring);
        ring.addEventListener("animationend", () => ring.remove(), { once: true });
    });
}

function burstAt(xPercent, yPercent, count = 10) {
    if (document.hidden) return;
    const emojis = ["🎉", "🎊", "❤️", "💖", "💗", "✨", "🎂", "🌸", "⭐", "🎈", "💝", "🥳"];

    requestAnimationFrame(() => {
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const el = document.createElement("span");
            el.className = "chain-spark";
            el.textContent = emojis[i % emojis.length];

            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
            const dist = 110 + Math.random() * 220;
            const stx = `${Math.cos(angle) * dist}px`;
            const sty = `${Math.sin(angle) * dist - 40}px`;
            const srot = `${Math.floor((Math.random() - 0.5) * 720)}deg`;
            const ssize = `${18 + Math.floor(Math.random() * 14)}px`;
            const sdur = `${1.15 + Math.random() * 0.75}s`;

            el.style.setProperty("--sx", `${xPercent}%`);
            el.style.setProperty("--sy", `${yPercent}%`);
            el.style.setProperty("--stx", stx);
            el.style.setProperty("--sty", sty);
            el.style.setProperty("--srot", srot);
            el.style.setProperty("--ssize", ssize);
            el.style.setProperty("--sdur", sdur);

            el.addEventListener("animationend", () => el.remove(), { once: true });
            fragment.appendChild(el);
        }

        document.body.appendChild(fragment);
    });
}

function spawnFallingLeaves(xPercent = 64, yPercent = 28, total = 8) {
    if (document.hidden) return;
    requestAnimationFrame(() => {
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < total; i++) {
            const leaf = document.createElement("div");
            leaf.className = "falling-leaf";
            leaf.textContent = "♥";

            const fx = Math.min(92, Math.max(8, xPercent + (Math.random() - 0.5) * 34));
            const fy = Math.min(60, Math.max(10, yPercent + (Math.random() - 0.5) * 18));
            const fsize = `${18 + Math.floor(Math.random() * 12)}px`;
            const fcolor = colors[Math.floor(Math.random() * colors.length)];
            const fsway = `${Math.floor((Math.random() - 0.5) * 80)}px`;
            const ffall = `${280 + Math.floor(Math.random() * 220)}px`;
            const fdur = `${1.9 + Math.random() * 0.9}s`;

            leaf.style.setProperty("--fx", `${fx}%`);
            leaf.style.setProperty("--fy", `${fy}%`);
            leaf.style.setProperty("--fsize", fsize);
            leaf.style.setProperty("--fcolor", fcolor);
            leaf.style.setProperty("--fsway", fsway);
            leaf.style.setProperty("--ffall", ffall);
            leaf.style.setProperty("--fdur", fdur);
            leaf.style.animationDelay = `${Math.random() * 0.3}s`;

            leaf.addEventListener("animationend", () => leaf.remove(), { once: true });
            fragment.appendChild(leaf);
        }

        document.body.appendChild(fragment);
    });
}

function spawnFullScreenScatter(total = 14, staggerMs = 70) {
    const items = ["♥", "💖", "💗", "✨", "🎉", "🎊", "🌸", "💕", "⭐"];

    for (let i = 0; i < total; i++) {
        setTimeout(() => {
            if (document.hidden) return;
            const el = document.createElement("div");
            el.className = "screen-scatter";

            const symbol = items[i % items.length];
            el.textContent = symbol;

            const scx = `${2 + Math.random() * 96}%`;
            const scsize = `${16 + Math.floor(Math.random() * 14)}px`;
            const scsway = `${Math.floor((Math.random() - 0.5) * 110)}px`;
            const scdur = `${2.4 + Math.random() * 1.4}s`;

            el.style.setProperty("--scx", scx);
            el.style.setProperty("--scsize", scsize);
            el.style.setProperty("--scsway", scsway);
            el.style.setProperty("--scdur", scdur);

            if (symbol === "♥") {
                el.style.setProperty("--sccolor", colors[Math.floor(Math.random() * colors.length)]);
            }

            el.addEventListener("animationend", () => el.remove(), { once: true });
            document.body.appendChild(el);
        }, i * staggerMs);
    }
}

function lockLeavesAfterBlast() {
    document.querySelectorAll(".love-leaves .love").forEach((leaf) => {
        leaf.dataset.blasted = "true";
        leaf.classList.remove("alive");
        leaf.classList.remove("leaf-rocket");
        leaf.classList.remove("leaf-burst-out");
    });
}

function startRocketGatherAndLaunch(rocketDurationMs = 3000) {
    const leaves = Array.from(document.querySelectorAll(".love-leaves .love"));
    if (!leafContainer || leaves.length === 0) return;

    const containerRect = leafContainer.getBoundingClientRect();
    const gatherX = containerRect.width * 0.5;
    const gatherY = containerRect.height * 0.52;
    const maxAnimated = 160;
    const step = Math.max(1, Math.floor(leaves.length / maxAnimated));

    requestAnimationFrame(() => {
        leaves.forEach((leaf, idx) => {
            if (leaf.dataset.blasted === "true") return;

            leaf.classList.remove("alive");
            leaf.classList.remove("leaf-burst-out");
            leaf.classList.remove("leaf-rocket");

            if (idx % step !== 0) {
                leaf.dataset.skipRocket = "true";
                leaf.style.opacity = "0";
                return;
            }

            leaf.dataset.skipRocket = "false";
            const leftPct = parseFloat(leaf.style.left) || 50;
            const topPct = parseFloat(leaf.style.top) || 50;
            const leafX = (leftPct / 100) * containerRect.width;
            const leafY = (topPct / 100) * containerRect.height;

            const gx = `${(gatherX - leafX + (Math.random() - 0.5) * 18).toFixed(1)}px`;
            const gy = `${(gatherY - leafY + (Math.random() - 0.5) * 18).toFixed(1)}px`;
            const launchY = `${(210 + Math.random() * 65).toFixed(1)}px`;
            const driftX = `${((Math.random() - 0.5) * 28).toFixed(1)}px`;
            const launchRot = `${((Math.random() - 0.5) * 35).toFixed(1)}deg`;

            leaf.dataset.gx = gx;
            leaf.dataset.gy = gy;
            leaf.dataset.launchY = launchY;
            leaf.dataset.driftX = driftX;

            leaf.style.setProperty("--gx", gx);
            leaf.style.setProperty("--gy", gy);
            leaf.style.setProperty("--launch-y", launchY);
            leaf.style.setProperty("--drift-x", driftX);
            leaf.style.setProperty("--launch-rot", launchRot);
            leaf.style.setProperty("--rocket-dur", `${rocketDurationMs}ms`);
            leaf.classList.add("leaf-rocket");
        });
    });
}

function explodeRocketLeaves(burstDurationMs = 1150) {
    const leaves = document.querySelectorAll(".love-leaves .love");

    requestAnimationFrame(() => {
        leaves.forEach((leaf, index) => {
            if (leaf.dataset.blasted === "true" || leaf.dataset.skipRocket === "true") {
                leaf.dataset.blasted = "true";
                return;
            }

            const gxNum = parseFloat(leaf.dataset.gx) || 0;
            const gyNum = parseFloat(leaf.dataset.gy) || 0;
            const driftXNum = parseFloat(leaf.dataset.driftX) || 0;
            const launchYNum = parseFloat(leaf.dataset.launchY) || 230;

            const originX = `${(gxNum + driftXNum).toFixed(1)}px`;
            const originY = `${(gyNum - launchYNum).toFixed(1)}px`;

            const angle = (Math.PI * 2 * index) / Math.max(leaves.length, 1) + (Math.random() - 0.5) * 0.65;
            const force = 175 + Math.random() * 260;
            const bx = `${(Math.cos(angle) * force).toFixed(1)}px`;
            const by = `${(Math.sin(angle) * force - 20).toFixed(1)}px`;
            const brot = `${Math.floor((Math.random() - 0.5) * 720)}deg`;

            leaf.style.setProperty("--origin-x", originX);
            leaf.style.setProperty("--origin-y", originY);
            leaf.style.setProperty("--bx", bx);
            leaf.style.setProperty("--by", by);
            leaf.style.setProperty("--brot", brot);
            leaf.style.setProperty("--burst-dur", `${burstDurationMs}ms`);

            leaf.classList.remove("leaf-rocket");
            leaf.classList.remove("leaf-burst-out");
            leaf.classList.add("leaf-burst-out");
        });

        setTimeout(lockLeavesAfterBlast, burstDurationMs + 120);
    });
}

function startContinuousSpread() {
    if (ambientSpreadTimer) return;
    ambientSpreadTimer = setInterval(() => {
        if (document.hidden) return;
        const rx1 = 12 + Math.random() * 76;
        const ry1 = 14 + Math.random() * 72;
        burstAt(rx1, ry1, 5);
    }, 3200);
}

function runChainExplosion(withSequence) {
    stopFloatingHearts();
    document.body.classList.add("after-time");
    ensurePartyBanner();
    setCountdown("00", "00", "00", "00");

    const title = document.querySelector(".countdown-title");
    if (title) {
        title.textContent = "¡Hoy es tu día! 💖";
    }

    if (withSequence) {
        triggerCelebrationSoundSequence();

        // 0ms: Daun menyatu lalu meluncur ke atas (3 detik)
        startRocketGatherAndLaunch(3000);

        // 3000ms: Meledak
        setTimeout(() => {
            document.body.classList.add("blast-spread");
            explodeRocketLeaves(1150);
            spawnShockwave(64, 24);
            burstAt(64, 24, 14);
            spawnFallingLeaves(64, 26, 8);
            spawnFullScreenScatter(14, 70);
        }, 3000);

        // 3700ms: Satu ledakan susulan ringan
        setTimeout(() => {
            burstAt(45, 55, 8);
        }, 3700);

        // 8000ms: Popup kartu ucapan muncul otomatis
        setTimeout(() => {
            if (popup && !popup.classList.contains("active")) {
                openGift();
            }
        }, 8000);
    } else {
        document.body.classList.add("blast-spread");
        lockLeavesAfterBlast();
        spawnShockwave(50, 45);
        burstAt(50, 45, 10);
    }

    startContinuousSpread();
}

function updateCountdown() {
    const now = Date.now();
    const distance = TARGET_TIME - now;

    if (distance <= 0) {
        if (!hasTriggeredChain) {
            hasTriggeredChain = true;
            runChainExplosion(startedBeforeTarget);
            startedBeforeTarget = false;
        }
        return;
    }

    const totalSeconds = Math.floor(distance / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setCountdown(days, hours, minutes, seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ==========================================
// 3B. BAGIAN BARU (SERING DIUBAH): SOUND EFEK KAMU
// ==========================================
const CUSTOM_SFX_FILE = "duar.mp3";

let sfxAudioContext = null;

function getSfxContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!sfxAudioContext) {
        sfxAudioContext = new AudioCtx();
    }
    if (sfxAudioContext.state === "suspended") {
        sfxAudioContext.resume().catch(() => {});
    }
    return sfxAudioContext;
}

function playPiuuuSound(durationSec = 0.42, startFreq = 340, endFreq = 1650, peakGain = 0.13) {
    const ctx = getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + durationSec * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
}

function playDuarrSound(intensity = 1, durationSec = 0.6) {
    const ctx = getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(145, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + durationSec);

    subGain.gain.setValueAtTime(0.34 * intensity, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + durationSec);

    const bufferSize = Math.floor(ctx.sampleRate * durationSec);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.7);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + durationSec);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.25 * intensity, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
}

function playFallbackSynthSequence() {
    playPiuuuSound(0.42, 340, 1650, 0.13);
    setTimeout(() => playDuarrSound(1.05, 0.65), 410);
    setTimeout(() => {
        playPiuuuSound(0.18, 480, 1300, 0.08);
        setTimeout(() => playDuarrSound(0.88, 0.52), 150);
    }, 640);
    setTimeout(() => {
        playPiuuuSound(0.16, 520, 1400, 0.08);
        setTimeout(() => playDuarrSound(0.95, 0.58), 140);
    }, 900);
}

function triggerCelebrationSoundSequence() {
    if (!CUSTOM_SFX_FILE) {
        playFallbackSynthSequence();
        return;
    }

    const customSfx = new Audio(CUSTOM_SFX_FILE);
    customSfx.volume = 0.85;
    customSfx.play().catch(() => {
        playFallbackSynthSequence();
    });
}


// ==========================================
// 4. LOGIKA LAMA: HATI MELAYANG & POPUP KADO
// ==========================================
const floatingColors = [
    "#ff1744",
    "#ff2f70",
    "#ff4081",
    "#ff80ab",
    "#ffb3cc",
    "#e91e63"
];

const symbols = [
    "♥",
    "❤",
    "💗",
    "💖",
    "💕"
];

const MAX_HEARTS = 10;
let floatingHeartCount = 0;

function createFloatingHeart(options = {}) {
    if (document.hidden || floatingHeartCount >= MAX_HEARTS) {
        return;
    }

    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = options.symbol || symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${options.left ?? Math.random() * 100}vw`;

    const size = options.size || Math.random() * 24 + 15;
    heart.style.fontSize = `${size}px`;
    heart.style.color = options.color || floatingColors[Math.floor(Math.random() * floatingColors.length)];

    const duration = options.duration || Math.random() * 6 + 6;
    heart.style.animationDuration = `${duration}s`;
    heart.style.opacity = options.opacity || Math.random() * 0.4 + 0.4;

    document.body.appendChild(heart);
    floatingHeartCount++;

    setTimeout(() => {
        heart.remove();
        floatingHeartCount--;
    }, (duration + 1) * 1000);
}

let heartInterval = null;

function startFloatingHearts() {
    if (heartInterval) return;

    setTimeout(() => {
        heartInterval = setInterval(() => {
            if (document.hidden || Math.random() > 0.45) {
                return;
            }
            createFloatingHeart();
        }, 1500);
    }, 2500);
}

function stopFloatingHearts() {
    if (heartInterval) {
        clearInterval(heartInterval);
        heartInterval = null;
    }
}

startFloatingHearts();

function heartExplosion(amount = 12) {
    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            if (document.hidden) return;
            const heart = document.createElement("div");
            heart.className = "gift-heart";
            heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
            heart.style.color = floatingColors[Math.floor(Math.random() * floatingColors.length)];
            heart.style.left = "50%";
            heart.style.top = "55%";

            const explosionSize = Math.random() * 16 + 20;
            heart.style.fontSize = `${explosionSize}px`;

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 250 + 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            heart.style.setProperty("--x", `${x}px`);
            heart.style.setProperty("--y", `${y}px`);

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 1500);
        }, i * 40);
    }
}

function openGift() {
    if (!popup) return;

    popup.classList.add("active");
    heartExplosion(12);
}

function closeGift() {
    if (!popup) return;
    popup.classList.remove("active");
}

if (popup) {
    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            closeGift();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeGift();
    }
});


// ==========================================
// 5. LOGIKA LAMA: PEMUTAR MUSIK & LOCALSTORAGE
// ==========================================
let musicPlaying = false;

function updateMusicButton(isPlaying) {
    const button = document.querySelector(".music-btn");
    if (!button) return;

    if (isPlaying) {
        button.classList.add("playing");
        button.innerHTML = "⏸️ <span>Musik</span>";
    } else {
        button.classList.remove("playing");
        button.innerHTML = "🎵 <span>Musik</span>";
    }
}

function playMusic() {
    if (!music) return;

    music.volume = 0.5;
    music.play()
        .then(() => {
            musicPlaying = true;
            localStorage.setItem("playMusic", "true");
            updateMusicButton(true);
        })
        .catch(() => {
            console.log("Menunggu interaksi pengguna.");
        });
}

function toggleMusic() {
    if (!music) return;

    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        localStorage.setItem("playMusic", "false");
        updateMusicButton(false);
    } else {
        playMusic();
    }
}

function startMusic() {
    if (!music) return;

    music.volume = 0.5;
    const savedTime = localStorage.getItem("musicTime");

    if (savedTime && !isNaN(parseFloat(savedTime))) {
        try {
            music.currentTime = parseFloat(savedTime);
        } catch (error) {}
    }

    if (localStorage.getItem("playMusic") === "true") {
        playMusic();
    }
}

if (music) {
    music.addEventListener("play", () => {
        musicPlaying = true;
        updateMusicButton(true);
    });

    music.addEventListener("pause", () => {
        musicPlaying = false;
        updateMusicButton(false);
    });

    music.addEventListener("ended", () => {
        musicPlaying = false;
        updateMusicButton(false);
    });

    setInterval(() => {
        if (!music.paused && !isNaN(music.currentTime)) {
            localStorage.setItem("musicTime", String(music.currentTime));
        }
    }, 1000);

    window.addEventListener("beforeunload", () => {
        if (!isNaN(music.currentTime)) {
            localStorage.setItem("musicTime", String(music.currentTime));
        }
    });

    window.addEventListener("load", () => {
        startMusic();
    });

    document.addEventListener("click", () => {
        if (!musicPlaying && localStorage.getItem("playMusic") === "true") {
            playMusic();
        }
    });
}