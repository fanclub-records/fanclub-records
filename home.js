// FANCLUB RECORDS — HOMEPAGE

const artistPhotos = {
    "Oasis": "images/oasis.jpg",
    "Linkin Park": "images/linkin-park.jpg",
    "Kanye West": "images/kanye-west.jpg",
    "Pink Floyd": "images/pink-floyd.jpg"
};

function displayHome() {

    const container =
    document.getElementById("artists-grid");

    if (!container) return;

    container.innerHTML = "";

   getWeeklyDrops().slice(0, 4).forEach(function(drop) {

        const card = document.createElement("div");
        card.className = "poster";

        const revealed = isArtistRevealed(drop);
        const live = isDropLive(drop);

        if (!revealed) {

            card.innerHTML = `
                <div class="poster-image mystery-card">
                    <div class="mystery-symbol">?</div>
                </div>

                <h3>MYSTERY ARTIST</h3>

                <p>ARTIST REVEAL IN</p>

                <div class="drop-countdown"
                     data-date="${drop.revealDate}">
                </div>
            `;

        } else if (!live) {

            card.innerHTML = `
                <img src="${artistPhotos[drop.artist] || drop.image}"
                     alt="${drop.artist}">

                <h3>${drop.artist}</h3>

                <p>DROP IN</p>

                <div class="drop-countdown"
                     data-date="${drop.releaseDate}">
                </div>
            `;

        } else {

            card.innerHTML = `
                <img src="${drop.image}"
                     alt="${drop.album}">

                <h3>${drop.album}</h3>

                <p>${drop.artist}</p>

                <span class="live-badge">LIVE NOW</span>
            `;

            card.style.cursor = "pointer";

            card.onclick = function() {
                window.location.href =
                    `album.html?id=${index + 1}`;
            };
        }

        container.appendChild(card);
    });

    updateHomeCountdowns();
}

// COUNTDOWN TIMER

function updateHomeCountdowns() {

    document.querySelectorAll(".drop-countdown")
        .forEach(function(clock) {

            const target = new Date(
                clock.dataset.date
            ).getTime();

            const remaining = target - Date.now();

            if (remaining <= 0) {
                displayHome();
                return;
            }

            const d = Math.floor(remaining / 86400000);
            const h = Math.floor(remaining / 3600000) % 24;
            const m = Math.floor(remaining / 60000) % 60;
            const s = Math.floor(remaining / 1000) % 60;

            clock.textContent =
                `${d}D : ${h}H : ${m}M : ${s}S`;
        });
}

document.addEventListener("DOMContentLoaded", function() {

    displayHome();
    setInterval(updateHomeCountdowns, 1000);

});
