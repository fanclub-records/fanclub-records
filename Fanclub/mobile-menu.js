document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector("nav");

    if (!nav) return;

    const menuButton = document.createElement("button");

    menuButton.className = "mobile-menu-btn";
    menuButton.textContent = "☰ MENU";
    menuButton.setAttribute("aria-expanded", "false");

    nav.prepend(menuButton);

    menuButton.addEventListener("click", function () {

        const isOpen = nav.classList.toggle("menu-open");

        menuButton.textContent = isOpen ? "✕ CLOSE" : "☰ MENU";

        menuButton.setAttribute("aria-expanded", isOpen);

    });

});