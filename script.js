// BOTÃO PRINCIPAL

const btn = document.getElementById("btnSaibaMais");

btn.addEventListener("click", () => {

    const historia = document.getElementById("historia");

    historia.scrollIntoView({
        behavior: "smooth"
    });

});

// ANIMAÇÃO DOS CARDS

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";

    setTimeout(() => {

        card.style.transition = "1s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 200);

});