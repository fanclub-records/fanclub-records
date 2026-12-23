const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".collection-nav a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }

});