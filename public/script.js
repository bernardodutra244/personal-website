const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");

function mostrarMenu(aberto) {
  menu.textContent = aberto ? "Fechar menu" : "Menu";
  menu.setAttribute("aria-expanded", String(aberto));
  nav.classList.toggle("aberto", aberto);
}

menu.hidden = false;
menu.addEventListener("click", () => {
  const aberto = menu.getAttribute("aria-expanded") === "true";
  mostrarMenu(!aberto);
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && nav.classList.contains("aberto")) {
    mostrarMenu(false);
    menu.focus();
  }
});

function marcarSecao() {
  const destino = location.hash || "#inicio";
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === destino) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

nav.addEventListener("click", () => mostrarMenu(false));
window.addEventListener("hashchange", marcarSecao);
marcarSecao();
