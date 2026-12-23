// ==========================================
// FANCLUB RECORDS - QUICK VIEW
// ==========================================

const quickView = document.createElement("div");

quickView.id = "quick-view";

quickView.innerHTML = `
    <div class="quick-view-content">

        <button class="close-quick-view"
                aria-label="Close Quick View">✕</button>

        <div id="quick-view-details"></div>

    </div>
`;

document.body.appendChild(quickView);


// ==========================================
// OPEN QUICK VIEW
// ==========================================

function openQuickView(id) {

    const drop = drops.find(
        item => item.id === id
    );

    if (!drop || !isDropLive(drop)) return;

    const details = document.getElementById(
        "quick-view-details"
    );

    selectedRating = 0;

    let formatsHTML = "";

    drop.formats.forEach((format, formatIndex) => {

        const productId = getProductId(
            drop,
            formatIndex
        );

        const available = getAvailableStock(
            productId,
            format.stock
        );

        if (available > 0) {

            formatsHTML += `

                <div class="quick-view-format">

                    <strong>${format.name}</strong>

                    <span>
                        ₹${format.price.toLocaleString("en-IN")}
                    </span>

                </div>

                <button class="quick-add-cart"
                        data-format="${formatIndex}">

                    ADD ${format.name.toUpperCase()} TO CART

                </button>

            `;
        }

    });

    if (formatsHTML === "") {

        formatsHTML = "<p>OUT OF STOCK</p>";

    }

    details.innerHTML = `

        <img src="${drop.image}"
             alt="${drop.album}">

        <h2>${drop.album}</h2>

        <p>${drop.artist}</p>

        <h3>AVAILABLE FORMATS</h3>

        <div class="quick-view-formats">
            ${formatsHTML}
        </div>

        <a href="album.html?id=${encodeURIComponent(drop.id)}"
           class="quick-view-link">

            VIEW FULL ALBUM →

        </a>

        <a href="cart.html"
           class="quick-view-cart">

            VIEW CART 🛒

        </a>

        <button type="button"
                id="wishlist-btn-${drop.id}"
                class="quick-wishlist-btn">

            ${isWishlisted(drop.id)
                ? "♥ SAVED TO WISHLIST"
                : "♡ ADD TO WISHLIST"}

        </button>

        <div class="quick-view-reviews">
            ${displayReviews(drop.id)}
        </div>

    `;


    // ======================================
    // ADD TO CART BUTTONS
    // ======================================

    details.querySelectorAll(".quick-add-cart")
        .forEach(button => {

            button.addEventListener("click", () => {

                quickAddToCart(
                    drop.id,
                    Number(button.dataset.format)
                );

            });

        });


    // ======================================
    // WISHLIST BUTTON
    // ======================================

    document.getElementById(`wishlist-btn-${drop.id}`)
        .addEventListener("click", () => {

            toggleWishlist(
                drop.id,
                drop.album,
                drop.image
            );

        });

    quickView.classList.add("active");

}


// ==========================================
// QUICK ADD TO CART
// ==========================================

function quickAddToCart(id, formatIndex) {

    const drop = drops.find(
        item => item.id === id
    );

    if (!drop || !isDropLive(drop)) return;

    const format = drop.formats[formatIndex];

    if (!format) return;

    const productId = getProductId(
        drop,
        formatIndex
    );

    const available = getAvailableStock(
        productId,
        format.stock
    );

    if (available <= 0) return;

    addToCart(
        productId,
        `${drop.album} - ${format.name}`,
        format.price,
        format.image || drop.image,
        available
    );

    const button = quickView.querySelector(
        `.quick-add-cart[data-format="${formatIndex}"]`
    );

    if (button) {

        const originalText = button.textContent;

        button.textContent = "✓ ADDED TO CART";

        button.classList.add("added");

        setTimeout(() => {

            button.textContent = originalText;

            button.classList.remove("added");

        }, 1500);

    }

}


// ==========================================
// CLOSE QUICK VIEW
// ==========================================

function closeQuickView() {

    quickView.classList.remove("active");

}

quickView.querySelector(".close-quick-view")
    .addEventListener("click", closeQuickView);

quickView.addEventListener("click", function(event) {

    if (event.target === quickView) {

        closeQuickView();

    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeQuickView();

    }

});