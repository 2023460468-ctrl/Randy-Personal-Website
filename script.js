// Function for Time and Date
function updateClock() {
    const now = new Date();
    document.getElementById('datetime').innerHTML = now.toLocaleString();
}
setInterval(updateClock, 1000);
updateClock();

// Carousel
let slideIndex = 0;
const slides = document.getElementsByClassName("carousel-slide");

if (slides.length > 0) {
    showSlides(slideIndex);
}

function changeSlide(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    if (n >= slides.length) { slideIndex = 0; }
    if (n < 0) { slideIndex = slides.length - 1; }
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex].style.display = "block";
}