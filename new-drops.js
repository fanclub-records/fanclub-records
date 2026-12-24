// ==========================================
// FANCLUB RECORDS — NEW DROPS
// ==========================================

const newDropsGrid =
    document.getElementById("new-drops-grid");

const colours = [
    "#FFD700",
    "#FF5252",
    "#70A9FF",
    "#8BD52C"
];

// ==========================================
// COUNTDOWN
// ==========================================

function getCountdown(targetDate) {

    const difference =
        new Date(targetDate) - new Date();

    if (difference <= 0) {
        return "LIVE NOW";
    }

    const days = Math.floor(
        difference / 86400000
    );

    const hours = Math.floor(
        (difference / 3600000) % 24
    );

    const minutes = Math.floor(
        (difference / 60000) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    return `${days}D ${hours}H ${minutes}M ${seconds}S`;
}

// ==========================================
// UPDATE COUNTDOWNS
// ==========================================

function updateCountdowns() {

    document.querySelectorAll(".drop-timer")
        .forEach(function(timer) {

            timer.textContent =
                getCountdown(timer.dataset.date);

        });

}

// ==========================================
// DISPLAY WEEKLY DROPS
// ==========================================

function displayNewDrops() {

    if (!newDropsGrid) return;

    newDropsGrid.innerHTML = "";

    const weeklyDrops = getWeeklyDrops();

    if (weeklyDrops.length === 0) {

        newDropsGrid.innerHTML = `
            <div class="coming-soon">
                <h2>COMING SOON</h2>
                <p>More drops coming soon.</p>
            </div>
        `;

        return;
    }

    weeklyDrops.forEach(function(drop, index) {

        const revealed = isArtistRevealed(drop);

        const live = isDropLive(drop);

        const card = document.createElement("div");

        card.className = "weekly-drop-card";

        card.style.backgroundColor =
            colours[index % colours.length];

        // ==================================
        // MYSTERY ARTIST
        // ==================================

        if (!revealed) {

            card.innerHTML = `

                <div class="weekly-drop-image mystery">

                    <span>?</span>

                </div>

                <div class="weekly-drop-info">

                    <span class="weekly-badge">
                        MYSTERY DROP
                    </span>

                    <h2>MYSTERY ARTIST</h2>

                    <p>Artist reveal in:</p>

                    <div class="weekly-timer">

                        <span class="drop-timer"
                            data-date="${drop.revealDate}">
                        </span>

                    </div>

                </div>

            `;

        }

        // ==================================
        // REVEALED ARTIST
        // ==================================

        else {

            card.innerHTML = `

                <div class="weekly-drop-image">

                    <img src="${drop.artistImage || drop.image}"
                         alt="${drop.artist}">

                </div>

                <div class="weekly-drop-info">

                    <span class="weekly-badge">
                        ${live ? "LIVE NOW" : "ARTIST REVEALED"}
                    </span>

                    <h2>${drop.artist}</h2>

                    <p>${drop.album}</p>

                    ${live ? `

                        <div class="weekly-timer">
                            AVAILABLE NOW
                        </div>

                    ` : `

                        <p>Drop starts in:</p>

                        <div class="weekly-timer">

                            <span class="drop-timer"
                                data-date="${drop.releaseDate}">
                            </span>

                        </div>

                    `}

                </div>

            `;

        }

        newDropsGrid.appendChild(card);

    });

    updateCountdowns();

}

// ==========================================
// INITIALISE
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayNewDrops();

        setInterval(updateCountdowns, 1000);

        setInterval(displayNewDrops, 60000);

    }
);