// mini player: pause/play und lautstaerke fuer musik und stimme
const player = document.getElementById('player');
const playerPause = document.getElementById('playerPause');
const playerLeiser = document.getElementById('playerLeiser');
const playerLauter = document.getElementById('playerLauter');

// beschriftung folgt dem ton, auch wenn z.B. das handy ihn anhaelt
function playerAktualisieren() {
    const laeuft = !audio.paused || !stimme.paused;
    if (laeuft) player.hidden = false;
    // ohne musik gibt es nur etwas zu steuern, solange die stimme dran ist
    if (!musikAn && !stimmeAktiv) player.hidden = true;
    playerPause.textContent = laeuft ? '[pause]' : '[play]';
}

[audio, stimme].forEach(ton => {
    ton.addEventListener('play', playerAktualisieren);
    ton.addEventListener('pause', playerAktualisieren);
});

playerPause.addEventListener('click', () => {
    if (audio.paused && stimme.paused) {
        if (musikAn) audio.play();
        if (stimmeAktiv) stimme.play();
    } else {
        audio.pause();
        stimme.pause();
    }
});

function lautstaerkeAendern(schritt) {
    const neu = Math.round((lautstaerke + schritt) * 10) / 10;
    lautstaerke = Math.min(1, Math.max(0, neu));
    lautstaerkeSetzen();
    playerLeiser.disabled = lautstaerke === 0;
    playerLauter.disabled = lautstaerke === 1;
}

playerLeiser.addEventListener('click', () => lautstaerkeAendern(-0.1));
playerLauter.addEventListener('click', () => lautstaerkeAendern(0.1));
