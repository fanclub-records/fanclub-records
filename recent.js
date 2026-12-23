// ==========================================
// FANCLUB RECORDS - RECENTLY VIEWED
// ==========================================

const recentGrid = document.getElementById("recent-grid");

function displayRecent() {

    if (!recentGrid) return;

    recentGrid.innerHTML = "";

    const recent = JSON.parse(
        localStorage.getItem("fanclubRecent")
    ) || [];

    let count = 0;

    recent.forEach(function (albumId) {

        const drop = drops.find(function (item) {
            return item.id === albumId;
        });

        if (!drop || !isDropLive(drop)) return;

        const card = document.createElement("a");

        card.className = "album-card";

        card.href = `album.html?id=${encodeURIComponent(drop.id)}`;

        card.innerHTML = `
            <img src="${drop.image}" alt="${drop.album}">

            <div class="album-info">
                <h3>${drop.album}</h3>
                <p>${drop.artist}</p>
            </div>
        `;

        recentGrid.appendChild(card);

        count++;

    });

    if (count === 0) {

        recentGrid.innerHTML = `
            <div class="coming-soon">
                <h2>NOTHING HERE YET</h2>
                <p>Albums you view will appear here.</p>
                <a href="index.html">Explore Records</a>
            </div>
        `;

    }

}

function clearRecent() {

    localStorage.removeItem("fanclubRecent");

    displayRecent();

}

displayRecent();