// ==========================================
// FANCLUB RECORDS - SEARCH SYSTEM
// ==========================================

const searchInput = document.getElementById("search-input");

const searchResults = document.getElementById("search-results");

// ==========================================
// SEARCH CATALOGUE
// ==========================================

function searchCatalogue() {

    const query = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    // EMPTY SEARCH

    if (query === "") {

        searchResults.innerHTML = `
            <p>Search for your favourite artist or album.</p>
        `;

        return;

    }

    // FIND MATCHING ALBUMS

    const matches = drops.filter(function (drop) {

        if (!isArtistRevealed(drop)) return false;

        const artist = (drop.artist || "").toLowerCase();

        const album = isDropLive(drop)
            ? (drop.album || "").toLowerCase()
            : "";

        return artist.includes(query) ||
               album.includes(query);

    });

    // NO RESULTS

    if (matches.length === 0) {

        searchResults.innerHTML = `
            <div class="coming-soon">
                <h2>NO RESULTS FOUND</h2>
                <p>Try searching for something else.</p>
            </div>
        `;

        return;

    }

    // DISPLAY SEARCH RESULTS

    matches.forEach(function (drop) {

        const live = isDropLive(drop);

        const card = document.createElement("div");

        card.className = "search-result-card";

        // ALBUM COVER

        if (live) {

            const image = document.createElement("img");

            image.src = drop.image;
            image.alt = drop.album + " album cover";

            card.appendChild(image);

        } else {

            const placeholder = document.createElement("div");

            placeholder.className = "coming-soon";

            placeholder.innerHTML = `
                <h2>COMING SOON</h2>
            `;

            card.appendChild(placeholder);

        }

        // ARTIST NAME

        const artist = document.createElement("h2");

        artist.textContent = drop.artist;

        card.appendChild(artist);

        // ALBUM NAME

        const album = document.createElement("p");

        album.textContent = live
            ? drop.album
            : "UPCOMING DROP";

        card.appendChild(album);

        // PERMANENT ALBUM ID

        const link = document.createElement("a");

        link.href = `album.html?id=${encodeURIComponent(drop.id)}`;

        link.className = "collection-btn";

        link.textContent = live
            ? "VIEW ALBUM →"
            : "VIEW DROP →";

        card.appendChild(link);

        searchResults.appendChild(card);

    });

}

// ==========================================
// LIVE SEARCH
// ==========================================

searchInput.addEventListener("input", searchCatalogue);

// INITIAL SEARCH STATE

searchCatalogue();