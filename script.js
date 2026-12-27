// ==========================================
// 1. EFECTO DE NIEVE CON CANVAS
// ==========================================
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const snowflakes = Array.from({ length: 120 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 3 + 1,
    speedY: Math.random() * 1.5 + 0.5,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.7 + 0.3
}));

function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Actualizar posición
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        // Reiniciar copo cuando sale de la pantalla
        if (flake.y > height) {
            flake.y = -flake.radius;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(drawSnow);
}

drawSnow();

// ==========================================
// 2. CUENTA REGRESIVA PARA NAVIDAD
// ==========================================
function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const container = document.getElementById('countdown-container');

    // Si hoy es 25 de diciembre (el mes 11 en JS es diciembre)
    if (now.getMonth() === 11 && now.getDate() === 25) {
        container.innerHTML = '<div class="christmas-today">✨ ¡Hoy es Navidad! Disfruta en familia ✨</div>';
        return;
    }

    // Calcular la próxima Navidad
    let nextChristmas = new Date(currentYear, 11, 25);
    if (now > nextChristmas) {
        nextChristmas = new Date(currentYear + 1, 11, 25);
    }

    const diff = nextChristmas - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ==========================================
// 3. CUENTA REGRESIVA PARA AÑO NUEVO
// ==========================================
function updateNewYearCountdown() {
    const now = new Date();
    const newYear = new Date(now.getFullYear() + 1, 0, 1);
    const diff = newYear.getTime() - now.getTime();

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('anio-objetivo').textContent = String(newYear.getFullYear());
    document.getElementById('dias').textContent = String(days).padStart(2, '0');
    document.getElementById('horas').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutos').textContent = String(minutes).padStart(2, '0');
    document.getElementById('segundos').textContent = String(seconds).padStart(2, '0');

    const message = document.getElementById('mensaje-festivo');
    message.textContent = now.getMonth() === 0 && now.getDate() === 1
        ? '🎉 ¡Feliz Año Nuevo! Que sea un año maravilloso.'
        : '¡Prepárate para celebrar!';
}

updateNewYearCountdown();
setInterval(updateNewYearCountdown, 1000);

// ==========================================
// 4. GENERADOR DE DESEOS NAVIDEÑOS
// ==========================================
const wishes = [
    "✨ Que la paz y el amor llenen cada rincón de tu hogar.",
    "🌟 Que todos tus sueños y metas se cumplan este nuevo año.",
    "🥂 Salud, alegría y muchos momentos inolvidables junto a los tuyos.",
    "🎁 El mejor regalo de Navidad es compartir tiempo con quienes amas.",
    "❄️ Que nunca falte una sonrisa en tu mesa esta noche."
];

const giftBtn = document.getElementById('gift-btn');
const wishText = document.getElementById('wish-text');

giftBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * wishes.length);
    wishText.style.opacity = 0;
    
    setTimeout(() => {
        wishText.textContent = wishes[randomIndex];
        wishText.style.opacity = 1;
    }, 150);
});
// ==========================================
// 5. PLAYLIST DE MÚSICA NAVIDEÑA
// ==========================================
const playlist = [
    { title: "Jingle Bells", src: "musica/Jingle203.mp3" },
    { title: "We Wish You a Merry Christmas", src: "musica/We-Wish-You.mp3" },
    { title: "Noche de Paz (Silent Night)", src: "musica/Silent-Night.mp3" },
    { title: "Deck the Halls", src: "musica/Deck-the-Halls.mp3"},
];

let currentSongIndex = 0;
let isPlaying = false;
let playRequestPending = false;
let waitingForGesture = false;

const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const songTitle = document.getElementById('song-title');

function loadSong(index) {
    const song = playlist[index];
    audioPlayer.src = song.src;
    songTitle.textContent = song.title;
}

function playSong() {
    if (playRequestPending) return;

    playRequestPending = true;
    audioPlayer.play()
        .then(() => {
            playRequestPending = false;
            isPlaying = true;
            playBtn.textContent = '⏸️';
            songTitle.textContent = playlist[currentSongIndex].title;
            document.removeEventListener('pointerdown', resumeAfterGesture);
            document.removeEventListener('keydown', resumeAfterGesture);
            waitingForGesture = false;
        })
        .catch(error => {
            playRequestPending = false;
            if (error.name === 'NotAllowedError') {
                songTitle.textContent = 'Toca o haz clic en la página para activar la música';
                isPlaying = false;
                playBtn.textContent = '▶️';
                if (!waitingForGesture) {
                    document.addEventListener('pointerdown', resumeAfterGesture);
                    document.addEventListener('keydown', resumeAfterGesture);
                    waitingForGesture = true;
                }
                return;
            }

            console.error("Error al reproducir:", error);
            songTitle.textContent = "❌ Error: revisa el nombre del archivo";
            isPlaying = false;
            playBtn.textContent = '▶️';
        });
}

function resumeAfterGesture(event) {
    if (event.target instanceof Element && event.target.closest('.music-player')) return;
    if (!isPlaying) playSong();
}

function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playBtn.textContent = '▶️';
}

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
    playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentSongIndex);
    playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
audioPlayer.addEventListener('ended', nextSong);

audioPlayer.addEventListener('error', () => {
    songTitle.textContent = `❌ No se encontró: ${playlist[currentSongIndex].src}`;
    isPlaying = false;
    playBtn.textContent = '▶️';
});

// ==========================================
// 6. FUEGOS ARTIFICIALES INTERACTIVOS
// ==========================================
const fireworksCanvas = document.getElementById('fireworks-canvas');
const fireworksContext = fireworksCanvas.getContext('2d');
const fireworksButton = document.getElementById('fireworks-button');
const fireworksStatus = document.getElementById('fireworks-status');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fireworksParticles = [];
let fireworksFrame = null;
let fireworksAudioContext = null;
let lastFireworksSoundTime = -1;

function resizeFireworksCanvas() {
    const pixelRatio = window.devicePixelRatio || 1;
    fireworksCanvas.width = Math.round(window.innerWidth * pixelRatio);
    fireworksCanvas.height = Math.round(window.innerHeight * pixelRatio);
    fireworksContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createFireworkBurst(x, y) {
    const particleCount = prefersReducedMotion ? 24 : 55;
    const life = prefersReducedMotion ? 0.45 : 1;
    const hue = Math.floor(Math.random() * 360);

    for (let index = 0; index < particleCount && fireworksParticles.length < 500; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1.2;

        fireworksParticles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life,
            hue,
            radius: Math.random() * 1.5 + 1
        });
    }
}

function animateFireworks() {
    fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let index = fireworksParticles.length - 1; index >= 0; index -= 1) {
        const particle = fireworksParticles[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.035;
        particle.vx *= 0.99;
        particle.life -= prefersReducedMotion ? 0.035 : 0.016;

        if (particle.life <= 0) {
            fireworksParticles.splice(index, 1);
            continue;
        }

        fireworksContext.globalAlpha = particle.life;
        fireworksContext.strokeStyle = `hsl(${particle.hue}, 100%, 65%)`;
        fireworksContext.lineWidth = particle.radius;
        fireworksContext.beginPath();
        fireworksContext.moveTo(particle.x, particle.y);
        fireworksContext.lineTo(particle.x - particle.vx * 2, particle.y - particle.vy * 2);
        fireworksContext.stroke();
    }

    fireworksContext.globalAlpha = 1;

    if (fireworksParticles.length) {
        fireworksFrame = requestAnimationFrame(animateFireworks);
    } else {
        fireworksFrame = null;
    }
}

function playFireworksSound() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) {
        console.error('Este navegador no admite Web Audio para reproducir el sonido de los fuegos artificiales.');
        fireworksStatus.textContent = 'Los fuegos artificiales se muestran, pero este navegador no admite su sonido.';
        return;
    }

    try {
        if (!fireworksAudioContext || fireworksAudioContext.state === 'closed') {
            fireworksAudioContext = new AudioContextConstructor();
        }
    } catch (error) {
        console.error('No se pudo crear el audio de los fuegos artificiales:', error);
        fireworksStatus.textContent = 'Los fuegos artificiales se muestran, pero no se pudo activar el sonido.';
        return;
    }

    const playSound = () => {
        const now = fireworksAudioContext.currentTime;
        if (now - lastFireworksSoundTime < 0.18) return;
        lastFireworksSoundTime = now;

        const whistle = fireworksAudioContext.createOscillator();
        const whistleVolume = fireworksAudioContext.createGain();
        whistle.type = 'sine';
        whistle.frequency.setValueAtTime(420, now);
        whistle.frequency.exponentialRampToValueAtTime(1250, now + 0.32);
        whistleVolume.gain.setValueAtTime(0.0001, now);
        whistleVolume.gain.exponentialRampToValueAtTime(0.035, now + 0.03);
        whistleVolume.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        whistle.connect(whistleVolume);
        whistleVolume.connect(fireworksAudioContext.destination);
        whistle.start(now);
        whistle.stop(now + 0.36);

        const burst = fireworksAudioContext.createOscillator();
        const burstVolume = fireworksAudioContext.createGain();
        burst.type = 'triangle';
        burst.frequency.setValueAtTime(160, now);
        burst.frequency.exponentialRampToValueAtTime(55, now + 0.16);
        burstVolume.gain.setValueAtTime(0.0001, now);
        burstVolume.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
        burstVolume.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        burst.connect(burstVolume);
        burstVolume.connect(fireworksAudioContext.destination);
        burst.start(now);
        burst.stop(now + 0.22);
    };

    if (fireworksAudioContext.state === 'suspended') {
        fireworksAudioContext.resume().then(playSound).catch(error => {
            console.error('No se pudo activar el sonido de los fuegos artificiales:', error);
            fireworksStatus.textContent = 'Los fuegos artificiales se muestran, pero no se pudo activar el sonido.';
        });
    } else {
        playSound();
    }
}

function launchFireworks() {
    const burstCount = prefersReducedMotion ? 1 : 3;

    for (let index = 0; index < burstCount; index += 1) {
        const x = window.innerWidth * (0.2 + Math.random() * 0.6);
        const y = window.innerHeight * (0.15 + Math.random() * 0.4);
        createFireworkBurst(x, y);
    }

    fireworksStatus.textContent = '¡Fuegos artificiales! Vuelve a tocar o hacer clic para lanzar más.';
    playFireworksSound();

    if (fireworksFrame === null) {
        fireworksFrame = requestAnimationFrame(animateFireworks);
    }
}

resizeFireworksCanvas();
window.addEventListener('resize', resizeFireworksCanvas);
fireworksButton.addEventListener('click', launchFireworks);

// ==========================================
// 7. REGALOS Y OBJETOS NAVIDEÑOS ANIMADOS
// ==========================================
const christmasItemsCanvas = document.getElementById('christmas-items-canvas');
const christmasItemsContext = christmasItemsCanvas.getContext('2d');
const christmasItemsButton = document.getElementById('christmas-items-button');
const christmasItemsStatus = document.getElementById('christmas-items-status');
const christmasItems = [];
const christmasEmojis = ['🎁', '⭐', '🔔', '❄️', '🧦', '🍭', '🎄', '🦌', '🧸'];
let christmasItemsFrame = null;
let christmasItemsLastDraw = 0;

function resizeChristmasItemsCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    christmasItemsCanvas.width = Math.round(window.innerWidth * pixelRatio);
    christmasItemsCanvas.height = Math.round(window.innerHeight * pixelRatio);
    christmasItemsContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function addChristmasItems() {
    const itemCount = prefersReducedMotion ? 4 : 8;

    for (let index = 0; index < itemCount && christmasItems.length < 24; index += 1) {
        christmasItems.push({
            emoji: christmasEmojis[Math.floor(Math.random() * christmasEmojis.length)],
            x: Math.random() * window.innerWidth,
            y: -Math.random() * 120 - 30,
            size: Math.random() * 12 + 24,
            speed: Math.random() * 2 + (prefersReducedMotion ? 2 : 3),
            sway: Math.random() * 1.2 - 0.6
        });
    }

    christmasItemsStatus.textContent = 'Regalos y adornos navideños en camino. Vuelve a tocar o hacer clic para lanzar más.';

    if (christmasItemsFrame === null) {
        christmasItemsFrame = requestAnimationFrame(animateChristmasItems);
    }
}

function animateChristmasItems(timestamp) {
    if (timestamp - christmasItemsLastDraw < 40) {
        christmasItemsFrame = requestAnimationFrame(animateChristmasItems);
        return;
    }

    christmasItemsLastDraw = timestamp;
    christmasItemsContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    christmasItemsContext.globalAlpha = prefersReducedMotion ? 0.8 : 1;
    christmasItemsContext.textAlign = 'center';
    christmasItemsContext.textBaseline = 'middle';

    for (let index = christmasItems.length - 1; index >= 0; index -= 1) {
        const item = christmasItems[index];
        item.y += item.speed;
        item.x += item.sway;

        if (item.y > window.innerHeight + item.size) {
            christmasItems.splice(index, 1);
            continue;
        }

        christmasItemsContext.font = `${item.size}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        christmasItemsContext.fillText(item.emoji, item.x, item.y);
    }
    christmasItemsContext.globalAlpha = 1;

    if (christmasItems.length) {
        christmasItemsFrame = requestAnimationFrame(animateChristmasItems);
    } else {
        christmasItemsFrame = null;
        christmasItemsLastDraw = 0;
    }
}

resizeChristmasItemsCanvas();
window.addEventListener('resize', resizeChristmasItemsCanvas);
christmasItemsButton.addEventListener('click', addChristmasItems);

audioPlayer.volume = 0.4;
loadSong(currentSongIndex);
playSong();

const recapVideo = document.getElementById('resumen-video');
if (recapVideo instanceof HTMLIFrameElement) {
    if (window.location.protocol === 'file:') {
        document.getElementById('aviso-video-local').hidden = false;
    } else {
        recapVideo.src = recapVideo.dataset.src;
    }
}