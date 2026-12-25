// computerstimme "jeder braucht jeden", spricht ueber der musik
const stimme = document.getElementById('stimme');
let stimmeAktiv = false;
let lautstaerke = 0.5;

// solange die stimme spricht, ist die musik halb so laut
function lautstaerkeSetzen() {
    audio.volume = stimmeAktiv ? lautstaerke / 2 : lautstaerke;
    stimme.volume = lautstaerke;
}

function stimmeAn() {
    stimmeAktiv = true;
    lautstaerkeSetzen();
    stimme.currentTime = 0;
    stimme.play().catch(() => {});
}

function stimmeAus() {
    stimmeAktiv = false;
    lautstaerkeSetzen();
    stimme.pause();
}

lautstaerkeSetzen();
