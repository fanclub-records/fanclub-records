// ==========================================
// FANCLUB RECORDS — ARTIST COLLECTIONS
// ==========================================

// Artist photos — change filenames if needed

const artistPhotos = {
    "Oasis": "images/oasis.jpg",
    "Linkin Park": "images/linkin-park.jpg",
    "Kanye West": "images/kanye-west.jpg",
    "Pink Floyd": "images/pink-floyd.jpg"
};

// ==========================================
// GROUP ALBUMS BY ARTIST
// ==========================================

function getArtistCollections() {

    const collections = new Map();

    drops.forEach(function (drop) {

        if (!collections.has(drop.artist)) {

            collections.set(drop.artist, []);

        }

        collections.get(drop.artist).push(drop);

    });

    return collections;

}

// ==========================================
// DISPLAY ARTIST POSTERS
// ==========================================

function displayCollections() {

    const grids = [
        document.getElementById("artists-grid"),
        document.getElementById("drops-grid")
    ];

    const collections = getArtistCollections();

    grids.forEach(function (grid) {

        if (!grid) return;

        grid.innerHTML = "";

        collections.forEach(function (albums, artist) {

            const firstAlbum = albums[0];

            const revealed = isArtistRevealed(firstAlbum);

            const live = albums.some(function (album) {
                return isDropLive(album);
            });

            const artistName = revealed
                ? artist
                : "???";

            const poster = document.createElement("div");

            poster.className = "poster";

            const title = document.createElement("h3");

            title.textContent = artistName.toUpperCase();

            poster.appendChild(title);

            // ARTIST PHOTO

            const artwork = document.createElement("div");

            artwork.className = "mystery-artwork";

            if (revealed) {

                const image = document.createElement("img");

                image.src = artistPhotos[artist] ||
                    "images/artist-placeholder.jpg";

                image.alt = artist;

                artwork.appendChild(image);

            } else {

                const question = document.createElement("span");

                question.textContent = "?";

                artwork.appendChild(question);

            }

            poster.appendChild(artwork);

            // COLLECTION STATUS

            const status = document.createElement("p");

            status.className = "drop-status";

            status.textContent = live
                ? "DROP LIVE"
                : revealed
                    ? "COMING SOON"
                    : "MYSTERY ARTIST";

            poster.appendChild(status);

            // COUNTDOWN

            const countdown = document.createElement("div");

            countdown.className = "countdown-box";

            const label = document.createElement("p");

            label.className = "countdown-label";

            label.textContent = live
                ? "RELEASED"
                : revealed
                    ? "RELEASE COUNTDOWN"
                    : "ARTIST REVEAL";

            countdown.appendChild(label);

            const timer = document.createElement("div");

            timer.className = "countdown-timer";

            timer.dataset.id = firstAlbum.id;

            countdown.appendChild(timer);

            poster.appendChild(countdown);

            // EXPLORE BUTTON

            const button = document.createElement("button");

            button.type = "button";

            button.className = "collection-btn";

            button.textContent = revealed
                ? "EXPLORE COLLECTION →"
                : "MYSTERY COLLECTION →";

            button.disabled = !revealed;

            poster.appendChild(button);

            // ALBUM LIST

            const albumList = document.createElement("div");

            albumList.className = "artist-album-list";

            albumList.hidden = true;

            if (revealed) {

                albums.forEach(function (album) {

                    const link = document.createElement("a");

                    link.href =
                        `album.html?id=${encodeURIComponent(album.id)}`;

                    link.className = "artist-album-link";

                    const cover = document.createElement("img");

                    cover.src = album.image;

                    cover.alt = album.album;

                    cover.style.width = "80px";
                    cover.style.height = "80px";
                    cover.style.objectFit = "cover";

                    const name = document.createElement("p");

                    name.textContent = album.album + " →";

                    link.appendChild(cover);
                    link.appendChild(name);

                    albumList.appendChild(link);

                });

                button.addEventListener("click", function () {

                    albumList.hidden = !albumList.hidden;

                    button.textContent = albumList.hidden
                        ? "EXPLORE COLLECTION →"
                        : "CLOSE COLLECTION ↑";

                });

            }

            poster.appendChild(albumList);

            grid.appendChild(poster);

        });

    });

    updateCountdowns();

}

// ==========================================
// COUNTDOWN TIMER
// ==========================================

function updateCountdowns() {

    document.querySelectorAll(".countdown-timer")
        .forEach(function (timer) {

            const drop = drops.find(function (item) {
                return item.id === timer.dataset.id;
            });

            if (!drop) return;

            if (isDropLive(drop)) {

                timer.textContent = "DROP LIVE";

                return;

            }

            const target = isArtistRevealed(drop)
                ? new Date(drop.releaseDate)
                : new Date(drop.revealDate);

            const remaining = target.getTime() - Date.now();

            if (remaining <= 0) {

                timer.textContent = "UPDATING...";

                return;

            }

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

            timer.textContent =
                `${days}D ${hours}H ${minutes}M ${seconds}S`;

        });

}

// ==========================================
// AUTOMATIC REFRESH
// ==========================================

let previousRevealState = null;

function refreshCollections() {

    const currentState = drops.map(function (drop) {

        return `${drop.id}-${isArtistRevealed(drop)}-${isDropLive(drop)}`;

    }).join(",");

    if (currentState !== previousRevealState) {

        previousRevealState = currentState;

        displayCollections();

    } else {

        updateCountdowns();

    }

}

document.addEventListener(
    "DOMContentLoaded",
    refreshCollections
);

setInterval(refreshCollections, 1000);