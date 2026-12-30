const audio = document.getElementById('bgMusic');
const button = document.getElementById('musicButton');
const slideshow = document.querySelector('.slideshow-container');
const slides = document.querySelectorAll('.slide');
let slideIndex = -1;
let slideInterval;


function showSlides() {
    slides.forEach(slide => slide.style.display = 'none');
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display = 'block';
}

// musik, links und diashow starten: per button oder per klick aufs logo
const linkleiste = document.querySelector('.linkleiste');
let gestartet = false;
// ohne <source> in der index.html ist die musik abgeschaltet
const musikAn = audio.querySelector('source') !== null;

function starten() {
    if (gestartet) return;
    gestartet = true;
    if (musikAn) audio.play().catch(() => {});
    button.style.display = 'none';
    slideshow.style.display = 'block';  // Slideshow anzeigen
    linkleiste.style.display = 'flex'; // linkleiste anzeigen

    document.getElementById('dreiButton').classList.add('blink');
    // Slideshow starten
    showSlides(); // erste Anzeige
    slideInterval = setInterval(showSlides, 1000);
}

button.addEventListener('click', starten);
