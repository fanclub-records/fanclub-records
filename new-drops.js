// ==========================================
// FANCLUB RECORDS — WEEKLY NEW DROPS
// ==========================================

const weeklyGrid = document.getElementById("new-drops-grid");

function displayWeeklyDrops() {

    if (!weeklyGrid) return;

    const now = new Date();

    const upcoming = [...drops]
        .filter(drop => new Date(drop.releaseDate) > now)
        .sort((a, b) =>
            new Date(a.releaseDate) - new Date(b.releaseDate)
        );

    weeklyGrid.innerHTML = "";

    if (upcoming.length === 0) {
        weeklyGrid.innerHTML = "<p>No upcoming drops.</p>";
        return;
    }

    // Select only one week's reveal group
    const revealDate = upcoming[0].revealDate;

    const weeklyDrops = upcoming
        .filter(drop => drop.revealDate === revealDate)
        .slice(0, 4);

    weeklyDrops.forEach(drop => {

        const revealed = now >= new Date(drop.revealDate);

        const card = document.createElement("div");

        card.className = "weekly-drop-card";

        card.innerHTML = `
            <div class="weekly-drop-image
                ${revealed ? "" : "mystery"}">

                ${revealed
                    ? `<img src="${drop.artistImage}"
                            alt="${drop.artist}">`
                    : `<span class="mystery-symbol">?</span>`
                }

            </div>

            <div class="weekly-drop-info">

                <span class="weekly-badge">
                    ${revealed ? "REVEALED" : "MYSTERY DROP"}
                </span>

                <h2>
                    ${revealed ? drop.artist : "Mystery Artist"}
                </h2>

                <p class="weekly-timer"
                   data-release="${drop.releaseDate}">
                </p>

            </div>
        `;

        weeklyGrid.appendChild(card);
    });

    updateWeeklyTimers();
}

function updateWeeklyTimers() {

    document.querySelectorAll(".weekly-timer")
        .forEach(timer => {

        const remaining =
            new Date(timer.dataset.release).getTime()
            - Date.now();

        if (remaining <= 0) {
            timer.textContent = "LIVE NOW";
            return;
        }

        const days = Math.floor(remaining / 86400000);
        const hours = Math.floor(remaining / 3600000) % 24;
        const minutes = Math.floor(remaining / 60000) % 60;
        const seconds = Math.floor(remaining / 1000) % 60;

        timer.textContent =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    });
}

displayWeeklyDrops();

setInterval(updateWeeklyTimers, 1000);