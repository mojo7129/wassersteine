// versteckt: in heft zwei auf seite 2 kann man die kaestchen ankreuzen.
// der browser merkt sich die kreuze, verschickt wird nichts
const kreuze = document.getElementById('kreuze');

function kreuzeAusrichten() {
    kreuze.style.left = `${viewerBild.offsetLeft}px`;
    kreuze.style.top = `${viewerBild.offsetTop}px`;
    kreuze.style.width = `${viewerBild.offsetWidth}px`;
    kreuze.style.height = `${viewerBild.offsetHeight}px`;
    kreuze.style.fontSize = `${viewerBild.offsetWidth}px`;
}

function kreuzeZeigen() {
    kreuze.hidden = !(heft === 'zwei' && seite === 2 && viewerBild.complete);
    if (!kreuze.hidden) kreuzeAusrichten();
}

// erst wenn das bild da ist, sonst liegen sie kurz auf der seite davor
viewerBild.addEventListener('load', kreuzeZeigen);
new ResizeObserver(kreuzeAusrichten).observe(viewerBild);
window.addEventListener('resize', kreuzeAusrichten);

kreuze.querySelectorAll('button').forEach(kasten => {
    // speicher kann gesperrt sein, z.b. im privaten modus. dann eben ohne merken
    try {
        if (localStorage.getItem(kasten.id)) kasten.setAttribute('aria-pressed', 'true');
    } catch {}

    kasten.addEventListener('click', () => {
        const an = kasten.getAttribute('aria-pressed') !== 'true';
        kasten.setAttribute('aria-pressed', an);
        try {
            if (an) {
                localStorage.setItem(kasten.id, 'x');
            } else {
                localStorage.removeItem(kasten.id);
            }
        } catch {}
    });
});

kreuzeZeigen();
