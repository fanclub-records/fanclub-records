// ==========================================
// FANCLUB RECORDS — LIVE RELEASES
// ==========================================

function displayLiveDrops() {

    const container =
        document.getElementById("live-grid") ||
        document.getElementById("live-drops-grid") ||
        document.getElementById("live-releases");

    if (!container) return;

    container.innerHTML = "";

    const liveDrops = drops.filter(function(drop) {
        return isDropLive(drop);
    });

    if (liveDrops.length === 0) {

        container.innerHTML = `
            <div class="coming-soon">
                <h2>NO LIVE DROPS YET</h2>
                <p>Stay tuned for our first release.</p>
            </div>
        `;

        return;
    }

    liveDrops.forEach(function(drop) {

        const index = drops.indexOf(drop);

        const card = document.createElement("div");

        card.className = "poster";

        card.innerHTML = `
            <img src="${drop.image}" alt="${drop.album}">

            <h3>${drop.album}</h3>

            <p>${drop.artist}</p>

            <span class="live-badge">LIVE NOW</span>
        `;

        card.style.cursor = "pointer";

        card.onclick = function() {
            window.location.href =
                `album.html?id=${index + 1}`;
        };

        container.appendChild(card);

    });

}

document.addEventListener("DOMContentLoaded", function() {
    displayLiveDrops();
});