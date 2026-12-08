const hamburguer = document.querySelector(".hamburguer");
const navlinks = document.querySelector(".nav-links");
const linksMenu = document.querySelectorAll(".nav-links a");
const anoAtual = document.querySelector("#current-year");

function fecharMenu() {
    if (!hamburguer || !navlinks ) return;

    navlinks.classList.remove("active");
    hamburguer.setAttribute("aria-expanded", "false");
    hamburguer.setAttribute("aria-label", "Abrir menu");

    document.body.classList.remove("menu-open");

}

if (hamburguer && navlinks) {
    hamburguer.addEventListener("click", () => {
        const menuAberto =
        hamburguer.getAttribute("aria-expanded") === "true";

        hamburguer.setAttribute("aria-expanded", String(!menuAberto));

        hamburguer.setAttribute(
            "aria-label",
            menuAberto ? "Abrir menu" : "Fechar menu"
        );

        navlinks.classList.toggle("active", !menuAberto);

        document.body.classList.toggle("menu-open", !menuAberto);
    
    });

    linksMenu.forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768){
            fecharMenu();
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fecharMenu();
        }
    });

    if (anoAtual) {
        anoAtual.textContent = new Date().getFullYear();
    }
}