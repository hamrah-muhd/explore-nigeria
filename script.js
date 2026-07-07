console.log("Welcome to Explore Nigeria Tourism Website!");

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        alert("Thanks for exploring Nigeria 🇳🇬");
    });
});