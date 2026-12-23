// FANCLUB RECORDS — NEW DROPS

const liveGrid = document.getElementById("live-drops-grid");

function displayLiveDrops() {
    if (!liveGrid) return;

    liveGrid.innerHTML = "";

    const artists = new Map();

    drops.forEach(function (drop) {
        if (!artists.has(drop.artist)) {
            artists.set(drop.artist, []);
        }

        artists.get(drop.artist).push(drop);
    });

    artists.forEach(function (albums, artist) {
        const first = albums[0];
        const revealed = isArtistRevealed(first);

        const released = albums.filter(function (album) {
            return isDropLive(album);
        });

        const card = document.createElement("div");
        card.className = "poster";

        const title = document.createElement("h3");
        title.textContent = revealed ? artist.toUpperCase() : "???";
        card.appendChild(title);

        const artwork = document.createElement("div");
        artwork.className = "mystery-artwork";

        if (!revealed) {
            artwork.textContent = "?";
        } else {
            const image = document.createElement("img");

            if (released.length > 0) {
                image.src = released[0].image;
                image.alt = released[0].album + " cover";
            } else {
                image.src = artistPhotos[artist];
                image.alt = artist;
            }

            artwork.appendChild(image);
        }

        card.appendChild(artwork);

        const status = document.createElement("p");
        status.className = "drop-status";
        status.textContent = !revealed
            ? "MYSTERY ARTIST"
            : released.length
                ? "DROP LIVE"
                : "COMING SOON";

        card.appendChild(status);

        released.forEach(function (album) {
            const link = document.createElement("a");

            link.className = "collection-btn";
            link.href = `album.html?id=${encodeURIComponent(album.id)}`;
            link.textContent = album.album + " →";

            card.appendChild(link);
        });

        liveGrid.appendChild(card);
    });
}

displayLiveDrops();