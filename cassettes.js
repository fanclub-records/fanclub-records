// ==========================================
// FANCLUB RECORDS - CASSETTE COLLECTION
// ==========================================

const cassetteGrid = document.getElementById("cassette-grid");
const sortMenu = document.getElementById("sort-products");
const productCounter = document.getElementById("product-count");
const priceFilter = document.getElementById("price-filter");

function displayCassettes() {

    if (!cassetteGrid) return;

    cassetteGrid.innerHTML = "";

    let products = [];

    const selectedPrice = priceFilter
        ? priceFilter.value
        : "all";

    drops.forEach(drop => {

        if (!isDropLive(drop)) return;

        drop.formats.forEach((format, formatIndex) => {

            const productId = getProductId(
                drop,
                formatIndex
            );

            const available = getAvailableStock(
                productId,
                format.stock
            );

            if (format.type === "cassette" && available > 0) {

                products.push({
                    drop,
                    format,
                    formatIndex
                });

            }

        });

    });


    // ======================================
    // PRICE FILTER
    // ======================================

    if (selectedPrice === "under-2000") {

        products = products.filter(
            p => p.format.price < 2000
        );

    }

    if (selectedPrice === "2000-5000") {

        products = products.filter(p =>
            p.format.price >= 2000 &&
            p.format.price <= 5000
        );

    }

    if (selectedPrice === "5000-10000") {

        products = products.filter(p =>
            p.format.price > 5000 &&
            p.format.price <= 10000
        );

    }

    if (selectedPrice === "above-10000") {

        products = products.filter(
            p => p.format.price > 10000
        );

    }


    // ======================================
    // SORT PRODUCTS
    // ======================================

    const selectedSort = sortMenu
        ? sortMenu.value
        : "newest";

    if (selectedSort === "price-low") {

        products.sort(
            (a, b) => a.format.price - b.format.price
        );

    }

    if (selectedSort === "price-high") {

        products.sort(
            (a, b) => b.format.price - a.format.price
        );

    }

    if (selectedSort === "artist") {

        products.sort((a, b) =>
            a.drop.artist.localeCompare(b.drop.artist)
        );

    }

    if (selectedSort === "newest") {

        products.sort((a, b) =>
            new Date(b.drop.release) -
            new Date(a.drop.release)
        );

    }


    // ======================================
    // PRODUCT COUNT
    // ======================================

    if (productCounter) {

        productCounter.textContent =
            `${products.length} PRODUCTS AVAILABLE`;

    }


    // ======================================
    // EMPTY COLLECTION
    // ======================================

    if (products.length === 0) {

        const message = selectedPrice === "all"
            ? "COMING SOON"
            : "NO PRODUCTS IN THIS PRICE RANGE";

        cassetteGrid.innerHTML = `
            <div class="coming-soon">
                <h2>${message}</h2>
            </div>
        `;

        return;

    }


    // ======================================
    // DISPLAY PRODUCTS
    // ======================================

    products.forEach(({ drop, format }) => {

        const card = document.createElement("div");

        card.className = "album-card";

        card.innerHTML = `

            <a href="album.html?id=${encodeURIComponent(drop.id)}"
               class="album-card-link">

                <img src="${format.image || drop.image}"
                     alt="${drop.album}">

                <span class="stock-badge">IN STOCK</span>

                <h3>${drop.album}</h3>

                <p>${drop.artist}</p>

                <span class="format">${format.name}</span>

                <p class="price">
                    ₹${format.price.toLocaleString("en-IN")}
                </p>

            </a>

            <button class="quick-view-btn"
                    type="button">
                QUICK VIEW
            </button>

        `;

        card.querySelector(".quick-view-btn")
            .addEventListener("click", () => {

                openQuickView(drop.id);

            });

        cassetteGrid.appendChild(card);

    });

}


// ==========================================
// FILTER & SORT EVENTS
// ==========================================

if (sortMenu) {

    sortMenu.addEventListener("change", displayCassettes);

}

if (priceFilter) {

    priceFilter.addEventListener("change", displayCassettes);

}


// ==========================================
// INITIALISE
// ==========================================

displayCassettes();

setInterval(displayCassettes, 30000);