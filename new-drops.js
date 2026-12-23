// ==========================================
// FANCLUB RECORDS — NEW DROPS
// ==========================================

const newDropsGrid = document.getElementById(
    "new-drops-grid"
);

function displayNewDrops() {

    newDropsGrid.innerHTML = "";

    const now = Date.now();

    const upcomingDrops = drops.filter(drop => {

        return now < new Date(drop.releaseDate).getTime();

    });

    if (upcomingDrops.length === 0) {

        newDropsGrid.innerHTML = `
            <p>No upcoming drops right now.</p>
        `;

        return;
    }

    upcomingDrops.forEach(drop => {

        const revealed = isArtistRevealed(drop);

        const card = document.createElement("div");

        card.className = "poster";

        if (!revealed) {

            card.innerHTML = `

                <div class="mystery-art">
                    <span>?</span>
                </div>

                <h2>MYSTERY ARTIST</h2>

                <p>Artist Reveal In:</p>

                <div class="drop-countdown"
                     data-date="${drop.revealDate}">
                </div>

            `;

        } else {

            card.innerHTML = `

                <img src="${drop.image}"
                     alt="${drop.artist}">

                <h2>${drop.artist}</h2>

                <p>${drop.album}</p>

                <p>Dropping In:</p>

                <div class="drop-countdown"
                     data-date="${drop.releaseDate}">
                </div>

            `;
        }

        newDropsGrid.appendChild(card);

    });

    updateCountdowns();
}

function updateCountdowns() {

    document.querySelectorAll(".drop-countdown")
    .forEach(element => {

        const target = new Date(
            element.dataset.date
        ).getTime();

        const remaining = Math.max(
            0,
            target - Date.now()
        );

        const days = Math.floor(
            remaining / 86400000
        );

        const hours = Math.floor(
            remaining / 3600000
        ) % 24;

        const minutes = Math.floor(
            remaining / 60000
        ) % 60;

        const seconds = Math.floor(
            remaining / 1000
        ) % 60;

        element.textContent =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;

    });
}

displayNewDrops();

setInterval(displayNewDrops, 1000);