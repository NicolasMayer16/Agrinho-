// Scroll suave

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", function(e) {

    e.preventDefault();

    const section = document.querySelector(this.getAttribute("href"));

    section.scrollIntoView({
      behavior: "smooth"
    });

  });

});


// Animação ao rolar

const cards = document.querySelectorAll(".card");
const timelineItems = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

    }

  });

});

[...cards, ...timelineItems].forEach(item => {

  item.style.opacity = "0";
  item.style.transform = "translateY(50px)";
  item.style.transition = "1s";

  observer.observe(item);

});