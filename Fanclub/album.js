// ==========================================
// FANCLUB RECORDS - ALBUM DETAILS
// ==========================================

const albumDetails = document.getElementById("album-details");

const params = new URLSearchParams(window.location.search);

const albumId = params.get("id");

const selectedDrop = drops.find(
    drop => drop.id === albumId
);

// ==========================================
// DISPLAY ALBUM
// ==========================================

function displayAlbum() {

    if (!selectedDrop || !isDropLive(selectedDrop)) {

        albumDetails.innerHTML = `
            <div class="coming-soon">
                <h2>COMING SOON</h2>
            </div>
        `;

        return;

    }

    albumDetails.innerHTML = `
        <div class="album-detail">

            <div class="album-cover">
                <img class="album-artwork">
            </div>

            <div class="album-info">

                <h1 class="album-title"></h1>

                <h2 class="album-artist"></h2>

                <button id="wishlist-btn"
                        class="collection-btn">

                    ♡ ADD TO WISHLIST

                </button>

                <h3>SELECT FORMAT</h3>

                <div id="format-options"></div>

            </div>

        </div>

        <section id="related-albums"
                 class="related-albums">

            <span class="sticker">
                ★ EXPLORE MORE ★
            </span>

            <h2>MORE FROM THIS ARTIST</h2>

            <div id="related-grid"
                 class="album-grid">
            </div>

        </section>
    `;

    const cover = albumDetails.querySelector(".album-artwork");

    cover.src = selectedDrop.image;
    cover.alt = selectedDrop.album;

    albumDetails.querySelector(".album-title")
        .textContent = selectedDrop.album;

    albumDetails.querySelector(".album-artist")
        .textContent = selectedDrop.artist;

    const formatOptions =
        document.getElementById("format-options");

    selectedDrop.formats.forEach(function (format, index) {

        const productId = getProductId(
            selectedDrop,
            index
        );

        const available = getAvailableStock(
            productId,
            format.stock
        );

        const formatCard = document.createElement("div");

        formatCard.className = "format-option";

        const heading = document.createElement("h3");

        heading.textContent = format.name;

        const price = document.createElement("p");

        price.textContent =
            "₹" + Number(format.price).toLocaleString("en-IN");

        formatCard.appendChild(heading);
        formatCard.appendChild(price);

        if (available > 0) {

            const stockLabel = document.createElement("p");

            stockLabel.textContent = available + " in stock";

            const button = document.createElement("button");

            button.className = "add-to-cart";
            button.textContent = "ADD TO CART";

            button.addEventListener("click", function () {

                addToCart(
                    productId,
                    `${selectedDrop.album} - ${format.name}`,
                    format.price,
                    format.image || selectedDrop.image,
                    format.stock
                );

            });

            formatCard.appendChild(stockLabel);
            formatCard.appendChild(button);

        } else {

            const soldOut = document.createElement("p");

            soldOut.className = "sold-out";
            soldOut.textContent = "SOLD OUT";

            formatCard.appendChild(soldOut);

        }

        formatOptions.appendChild(formatCard);

    });

    displayRelatedAlbums();

}

// ==========================================
// MORE FROM THIS ARTIST
// ==========================================

function displayRelatedAlbums() {

    const relatedSection =
        document.getElementById("related-albums");

    const relatedGrid =
        document.getElementById("related-grid");

    if (!relatedSection || !relatedGrid) return;

    let relatedCount = 0;

    relatedGrid.innerHTML = "";

    drops.forEach(function (drop) {

        if (drop.id === albumId) return;

        if (!isDropLive(drop)) return;

        if (
            drop.artist.trim().toLowerCase() !==
            selectedDrop.artist.trim().toLowerCase()
        ) return;

        const card = document.createElement("div");

        card.className = "album-card";

        const image = document.createElement("img");

        image.src = drop.image;
        image.alt = drop.album;

        const title = document.createElement("h3");

        title.textContent = drop.album;

        const artist = document.createElement("p");

        artist.textContent = drop.artist;

        const link = document.createElement("a");

        link.href = `album.html?id=${encodeURIComponent(drop.id)}`;

        link.className = "collection-btn";

        link.textContent = "VIEW ALBUM →";

        card.append(image, title, artist, link);

        relatedGrid.appendChild(card);

        relatedCount++;

    });

    if (relatedCount === 0) {

        relatedSection.style.display = "none";

    }

}

// ==========================================
// RECENTLY VIEWED ALBUMS
// ==========================================

function saveRecentlyViewed() {

    if (!selectedDrop || !isDropLive(selectedDrop)) return;

    let recent = JSON.parse(
        localStorage.getItem("fanclubRecent") || "[]"
    );

    recent = recent.filter(id => id !== albumId);

    recent.unshift(albumId);

    recent = recent.slice(0, 4);

    localStorage.setItem(
        "fanclubRecent",
        JSON.stringify(recent)
    );

}

// ==========================================
// WISHLIST BUTTON
// ==========================================

function setupWishlist() {

    const wishlistButton =
        document.getElementById("wishlist-btn");

    if (!wishlistButton || !selectedDrop) return;

    let wishlist = JSON.parse(
        localStorage.getItem("fanclubWishlist") || "[]"
    );

    function updateWishlistButton() {

        const saved = wishlist.some(
            item => item.id === albumId
        );

        wishlistButton.textContent = saved
            ? "♥ SAVED TO WISHLIST"
            : "♡ ADD TO WISHLIST";

    }

    wishlistButton.addEventListener("click", function () {

        const exists = wishlist.some(
            item => item.id === albumId
        );

        if (exists) {

            wishlist = wishlist.filter(
                item => item.id !== albumId
            );

        } else {

            wishlist.push({

                id: albumId,

                name: selectedDrop.album,

                image: selectedDrop.image

            });

        }

        localStorage.setItem(
            "fanclubWishlist",
            JSON.stringify(wishlist)
        );

        updateWishlistButton();

    });

    updateWishlistButton();

}

// ==========================================
// INITIALISE ALBUM PAGE
// ==========================================

displayAlbum();

saveRecentlyViewed();

setupWishlist();