// ==========================================
// FANCLUB RECORDS - WISHLIST
// ==========================================

const wishlistGrid = document.getElementById("wishlist-grid");

function getWishlist() {

    return JSON.parse(
        localStorage.getItem("fanclubWishlist")
    ) || [];
}

function saveWishlist(wishlist) {

    localStorage.setItem(
        "fanclubWishlist",
        JSON.stringify(wishlist)
    );
}

function isWishlisted(id) {

    return getWishlist().some(item => item.id === id);
}

function addToWishlist(id, name, image) {

    const wishlist = getWishlist();

    if (isWishlisted(id)) return;

    wishlist.push({
        id: id,
        name: name,
        image: image
    });

    saveWishlist(wishlist);

    updateWishlistButton(id);
}

function removeFromWishlist(id) {

    const wishlist = getWishlist().filter(
        item => item.id !== id
    );

    saveWishlist(wishlist);

    displayWishlist();

    updateWishlistButton(id);
}

function toggleWishlist(id, name, image) {

    if (isWishlisted(id)) {

        removeFromWishlist(id);

    } else {

        addToWishlist(id, name, image);
    }
}

function updateWishlistButton(id) {

    const button = document.getElementById(
        `wishlist-btn-${id}`
    );

    if (!button) return;

    button.textContent = isWishlisted(id)
        ? "♥ SAVED TO WISHLIST"
        : "♡ ADD TO WISHLIST";
}

function displayWishlist() {

    if (!wishlistGrid) return;

    const wishlist = getWishlist();

    wishlistGrid.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistGrid.innerHTML = `
            <div class="coming-soon">
                <h2>YOUR WISHLIST IS EMPTY</h2>
                <p>Save your favourite albums for later.</p>
            </div>
        `;

        return;
    }

    wishlist.forEach(item => {

        const selectedDrop = drops.find(
            drop => drop.id === item.id
        );

        // Skip albums that no longer exist
        // or haven't been revealed yet.

        if (!selectedDrop) return;

        if (!isArtistRevealed(selectedDrop)) return;

        const card = document.createElement("div");

        card.className = "album-card";

        card.innerHTML = `
            <img
                src="${selectedDrop.image}"
                alt="${selectedDrop.album}"
            >

            <h3>${selectedDrop.album}</h3>

            <p>${selectedDrop.artist}</p>

            <a href="album.html?id=${encodeURIComponent(item.id)}">
                VIEW ALBUM
            </a>
        `;

        const button = document.createElement("button");

        button.className = "collection-btn";

        button.textContent = "REMOVE";

        button.addEventListener("click", () => {

            removeFromWishlist(item.id);

        });

        card.appendChild(button);

        wishlistGrid.appendChild(card);
    });

    if (wishlistGrid.children.length === 0) {

        wishlistGrid.innerHTML = `
            <div class="coming-soon">
                <h2>YOUR WISHLIST IS EMPTY</h2>
                <p>Save your favourite albums for later.</p>
            </div>
        `;
    }
}

if (wishlistGrid) {

    displayWishlist();
}