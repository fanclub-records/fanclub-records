// ==========================================
// FANCLUB RECORDS — HOMEPAGE
// ONLY 4 WEEKLY ARTIST CARDS
// ==========================================

(function () {

    const grid = document.getElementById("artists-grid");

    if (!grid) return;

    function displayHomeArtists() {

        const now = Date.now();

        const upcoming = drops
            .filter(drop =>
                new Date(drop.releaseDate).getTime() > now
            )
            .sort((a, b) =>
                new Date(a.releaseDate) -
                new Date(b.releaseDate)
            );

        grid.innerHTML = "";

        if (upcoming.length === 0) {
            grid.innerHTML = "<p>More drops coming soon!</p>";
            return;
        }

        const currentWeek = upcoming[0].revealDate;

        const artists = upcoming
            .filter(drop => drop.revealDate === currentWeek)
            .slice(0, 4);

        artists.forEach(drop => {

            const revealed =
                now >= new Date(drop.revealDate).getTime();

            const card = document.createElement("div");

            card.className = "poster";

            card.innerHTML = `

                <div class="poster-image">

                    ${revealed
                        ? `<img src="${drop.artistImage}"
                                alt="${drop.artist}">`
                        : `<div class="home-mystery">?</div>`
                    }

                </div>

                <h2>
                    ${revealed ? drop.artist : "MYSTERY ARTIST"}
                </h2>

                <div class="drop-countdown"
                     data-date="${drop.releaseDate}"
                     data-reveal="${drop.revealDate}">
                </div>

            `;

            grid.appendChild(card);

        });

        updateCountdowns();
    }

    function updateCountdowns() {

        grid.querySelectorAll(".drop-countdown")
            .forEach(timer => {

                const now = Date.now();

                const reveal =
                    new Date(timer.dataset.reveal).getTime();

                const release =
                    new Date(timer.dataset.date).getTime();

                const target = now < reveal ? reveal : release;

                const remaining = target - now;

                if (remaining <= 0) {
                    timer.textContent = "LIVE NOW";
                    return;
                }

                const d = Math.floor(remaining / 86400000);
                const h = Math.floor(remaining / 3600000) % 24;
                const m = Math.floor(remaining / 60000) % 60;
                const s = Math.floor(remaining / 1000) % 60;

                const label = now < reveal
                    ? "REVEAL IN"
                    : "DROP IN";

                timer.textContent =
                    `${label}: ${d}D : ${h}H : ${m}M : ${s}S`;

            });
    }

    displayHomeArtists();

    setInterval(updateCountdowns, 1000);

    setInterval(displayHomeArtists, 60000);

})();
