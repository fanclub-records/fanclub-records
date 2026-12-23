const topButton = document.createElement("button");

topButton.id = "back-to-top";
topButton.textContent = "↑ TOP";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    topButton.classList.toggle("show", window.scrollY > 300);
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});