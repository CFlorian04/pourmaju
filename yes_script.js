// 1. Musique synchronisée
window.addEventListener('load', () => {
    const audio = document.getElementById('victory-music');
    const savedTime = localStorage.getItem('musicTimestamp');
    if (savedTime) audio.currentTime = parseFloat(savedTime);
    audio.volume = 0.5;
    audio.play().catch(() => {
        document.body.addEventListener('click', () => audio.play(), {once: true});
    });
});

// 2. Pluie de cœurs (améliorée)
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    const items = ['❤️','💖','💝','🌹','🪱','🐸','🫦','🦒','🐼','💕'];
    heart.innerHTML = items[Math.floor(Math.random() * items.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 25 + 15 + 'px';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 50);

// --- CONFIGURATION DES DATES ---
const dateChat = new Date("2025-12-30T22:00:00"); // Date 1ère discussion
const dateMeet = new Date("2026-01-17T14:30:00"); // Date 1ère rencontre
const dateCouple = new Date("2026-02-06T08:00:00"); // Date officielle de couple
const dateHome = new Date("2028-01-01T12:00:00"); // Date officielle d'emménagement

function calculateTime(targetDate, elementId) {
    const now = new Date();
    const diff = now - targetDate;

    if (diff < 0) {
        document.getElementById(elementId).innerHTML = "À venir ! ✨";
        return;
    }

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365))
    const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 365);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (years == 0) {
        document.getElementById(elementId).innerHTML = `${days}j ${hours}h ${mins}m ${secs}s`;
    } else if (years == 1 ) {
        document.getElementById(elementId).innerHTML =  `${years}an ${days}j ${hours}h ${mins}m ${secs}s`;
    } else {
        document.getElementById(elementId).innerHTML =  `${years}ans ${days}j ${hours}h ${mins}m ${secs}s`;
    }
}

function updateAllTimers() {
    calculateTime(dateChat, 'timer-chat');
    calculateTime(dateMeet, 'timer-meet');
    calculateTime(dateCouple, 'timer-couple');
    calculateTime(dateHome, 'timer-home');
}

// Mise à jour toutes les secondes
setInterval(updateAllTimers, 1000);
updateAllTimers(); // Appel immédiat pour éviter le délai de 1s