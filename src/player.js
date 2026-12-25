// mini player: pause/play und lautstaerke fuer die musik aus audio.js
const player = document.getElementById('player');
const playerPause = document.getElementById('playerPause');
const playerLeiser = document.getElementById('playerLeiser');
const playerLauter = document.getElementById('playerLauter');

// beschriftung folgt der musik, auch wenn z.B. das handy sie anhaelt
audio.addEventListener('play', () => {
    player.hidden = false;
    playerPause.textContent = '[pause]';
});

audio.addEventListener('pause', () => {
    playerPause.textContent = '[play]';
});

playerPause.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
});

function lautstaerkeAendern(schritt) {
    const neu = Math.round((audio.volume + schritt) * 10) / 10;
    audio.volume = Math.min(1, Math.max(0, neu));
    playerLeiser.disabled = audio.volume === 0;
    playerLauter.disabled = audio.volume === 1;
}

playerLeiser.addEventListener('click', () => lautstaerkeAendern(-0.1));
playerLauter.addEventListener('click', () => lautstaerkeAendern(0.1));
