// heft-viewer
// neues heft: seiten als src/hefte/<name>/01.webp, 02.webp ... ablegen,
// hier eine zeile dazu und in der linkleiste auf #<name> verlinken
const HEFTE = {
    eins: { seiten: 10, pdf: 'wassersteine_eins.pdf' },
    zwei: { seiten: 14, pdf: 'wassersteine_zwei.pdf' },
    drei: { seiten: 12, pdf: 'wassersteine_drei.pdf' },
};

const viewer = document.getElementById('viewer');
const viewerSeite = document.getElementById('viewerSeite');
const viewerBild = document.getElementById('viewerBild');
const viewerZahl = document.getElementById('viewerZahl');
const viewerPdf = document.getElementById('viewerPdf');
const viewerZurueck = document.getElementById('viewerZurueck');
const viewerVor = document.getElementById('viewerVor');

let heft = null;
let seite = 1;
let ausSeiteGeoeffnet = false;

function bildPfad(nummer) {
    return `src/hefte/${heft}/${String(nummer).padStart(2, '0')}.webp`;
}

function zeigeSeite(nummer) {
    const anzahl = HEFTE[heft].seiten;
    if (nummer < 1 || nummer > anzahl) return;
    seite = nummer;
    stimmeAus();
    // versteckt: auf "oh! jeder braucht jeden" spricht die stimme, sobald man
    // hinblaettert. nicht wenn jemand den ton auf pause gestellt hat
    if (heft === 'eins' && seite === 8 && !(musikAn && gestartet && audio.paused)) {
        stimmeAn(0.63); // stille am anfang der datei ueberspringen
    }
    document.getElementById('kreuze').hidden = true;
    viewerBild.src = bildPfad(seite);
    viewerBild.alt = `wassersteine ${heft}, seite ${seite}`;
    viewerZahl.textContent = `${seite}/${anzahl}`;
    viewerZurueck.disabled = seite === 1;
    viewerVor.disabled = seite === anzahl;
    viewerSeite.scrollTop = 0;
    // naechste seite schon mal laden
    if (seite < anzahl) new Image().src = bildPfad(seite + 1);
}

// das offene heft steht in der adresse (#eins), so schliesst auch
// der zurueck-knopf vom handy das heft statt die seite zu verlassen
function adresseLesen() {
    const name = location.hash.slice(1);
    if (Object.hasOwn(HEFTE, name)) {
        heft = name;
        viewerBild.removeAttribute('src');
        viewerPdf.href = HEFTE[heft].pdf;
        viewer.setAttribute('aria-label', `wassersteine ${heft}`);
        viewer.hidden = false;
        document.body.classList.add('lesen');
        zeigeSeite(1);
        viewer.focus();
    } else if (heft) {
        const link = document.querySelector(`.linkleiste a[href="#${heft}"]`);
        heft = null;
        stimmeAus();
        viewer.hidden = true;
        document.body.classList.remove('lesen');
        link.focus({ preventScroll: true });
    }
}

function schliessen() {
    if (ausSeiteGeoeffnet) {
        ausSeiteGeoeffnet = false;
        history.back();
    } else {
        history.replaceState(null, '', location.pathname + location.search);
        adresseLesen();
    }
}

document.querySelectorAll('.linkleiste a').forEach(link => {
    link.addEventListener('click', () => { ausSeiteGeoeffnet = true; });
});

viewerZurueck.addEventListener('click', () => zeigeSeite(seite - 1));
viewerVor.addEventListener('click', () => zeigeSeite(seite + 1));
document.getElementById('viewerZu').addEventListener('click', schliessen);

// linke bildhaelfte zurueck, rechte vor. nicht wenn reingezoomt ist
viewerBild.addEventListener('click', e => {
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    const r = viewerBild.getBoundingClientRect();
    zeigeSeite(e.clientX < r.left + r.width / 2 ? seite - 1 : seite + 1);
});

document.addEventListener('keydown', e => {
    if (!heft || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') zeigeSeite(seite - 1);
    if (e.key === 'ArrowRight') zeigeSeite(seite + 1);
    if (e.key === 'Escape') schliessen();
});

window.addEventListener('hashchange', adresseLesen);
adresseLesen();
