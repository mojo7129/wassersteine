// computerstimme "jeder braucht jeden", spricht ueber der musik
const stimme = document.getElementById('stimme');
let stimmeAktiv = false;
let lautstaerke = 0.5;

// solange die stimme spricht, ist die musik halb so laut
function lautstaerkeSetzen() {
    audio.volume = stimmeAktiv ? lautstaerke / 2 : lautstaerke;
    stimme.volume = lautstaerke;
}

// ab: startstelle in sekunden
function stimmeAn(ab = 0) {
    stimmeAktiv = true;
    lautstaerkeSetzen();
    stimme.currentTime = ab;
    stimme.play().catch(() => {});
}

function stimmeAus() {
    stimmeAktiv = false;
    lautstaerkeSetzen();
    stimme.pause();
    playerAktualisieren();
}

lautstaerkeSetzen();
