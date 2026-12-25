// oh!: klick aufs logo blendet links und diashow aus, "jeder braucht jeden"
// ein und laesst die stimme sprechen. noch ein klick wechselt zurueck.
// steht wie die hefte in der adresse (#oh), damit der zurueck-knopf geht
const logo = document.getElementById('logo');
const ohText = document.getElementById('ohText');
let ohOffen = false;

function ohZeigen(offen) {
    if (offen === ohOffen) return;
    ohOffen = offen;
    document.body.classList.toggle('oh', offen);
    ohText.hidden = !offen;
    if (offen) {
        stimmeAn();
    } else {
        stimmeAus();
    }
}

function ohAdresseLesen() {
    if (location.hash === '#oh' && !gestartet) {
        // ohne klick darf kein ton starten, also normal von vorne
        history.replaceState(null, '', location.pathname + location.search);
        return;
    }
    ohZeigen(location.hash === '#oh');
}

// ton direkt im klick starten, sonst blockt ihn der browser
logo.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    starten();
    ohZeigen(!ohOffen);
    location.hash = ohOffen ? 'oh' : '';
});

window.addEventListener('hashchange', ohAdresseLesen);
ohAdresseLesen();
