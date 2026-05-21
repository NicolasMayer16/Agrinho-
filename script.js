/* Configurações Ge// Aguarda o carregamento do documento
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Rolagem Suave para os Links da Navegação
    const links = document.querySelectorAll("nav ul li a, .btn");

    for (const link of links) {
        link.addEventListener("click", clickHandler);
    }

    function clickHandler(e) {
        e.preventDefault();
        const href = this.getAttribute("href");
        const offsetTop = document.querySelector(href).offsetTop;

        scroll({
            top: offsetTop - 80, // Desconto da altura do menu fixo
            behavior: "smooth"
        });
    }

    // 2. Animação de Surgimento (Fade-in) dos Itens da Linha do Tempo
    const timelineItems = document.querySelectorAll(".timeline-item");

    const itemInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
    };

    const hideScrollElement = (element) => {
        element.style.opacity = 0;
        element.style.transform = "translateY(40px)";
        element.style.transition = "all 0.6s ease-out";
    };

    const handleLevelAnimation = () => {
        timelineItems.forEach((el) => {
            if (itemInView(el, 1.1)) {
                displayScrollElement(el);
            } else {
                hideScrollElement(el);
            }
        });
    };

    // Inicializa escondendo os elementos para a animação rodar
    timelineItems.forEach((el) => hideScrollElement(el));

    // Executa ao rolar a página
    window.addEventListener("scroll", () => {
        handleLevelAnimation();
    });
    
    // Executa uma vez no início caso o usuário já comece no meio da página
    handleLevelAnimation();
});rais e Cores */
