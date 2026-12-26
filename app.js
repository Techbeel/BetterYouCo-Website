console.log("BetterYou Co Loaded Successfully 🚀");
// SERVICES TOGGLE
function toggleService(card) {
    card.classList.toggle("active");
}

// REVIEW SLIDER
let currentIndex = 0;
const container = document.getElementById("reviewContainer");
const cards = document.querySelectorAll(".review-card");

function moveSlide(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = cards.length - 1;
    }

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    container.style.transform = `translateX(-${currentIndex * 100}%)`;
}
