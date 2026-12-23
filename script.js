// ==========================================
// FANCLUB RECORDS - SHOPPING CART
// ==========================================

function getCart() {

    return JSON.parse(
        localStorage.getItem("fanclubCart") || "[]"
    );

}

function saveCart(cart) {

    localStorage.setItem(
        "fanclubCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id, name, price, image, stock) {

    const cart = getCart();

    const available = getAvailableStock(id, stock);

    const existing = cart.find(
        item => item.id === id
    );

    if (available <= 0) {

        alert("This item is sold out!");

        return;

    }

    if (existing) {

        if (existing.quantity >= available) {

            alert("Maximum available stock reached!");

            return;

        }

        existing.quantity++;

    } else {

        cart.push({

            id: id,
            name: name,
            price: Number(price),
            image: image,
            quantity: 1,
            stock: stock

        });

    }

    saveCart(cart);

    window.location.href = "cart.html";

}

// ==========================================
// REMOVE FROM CART
// ==========================================

function removeFromCart(id) {

    const cart = getCart().filter(
        item => item.id !== id
    );

    saveCart(cart);

    displayCart();

}

// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(id, amount) {

    let cart = getCart();

    const item = cart.find(
        item => item.id === id
    );

    if (!item) return;

    const available = getAvailableStock(
        item.id,
        item.stock
    );

    if (
        amount > 0 &&
        item.quantity + amount > available
    ) {

        alert("Maximum available stock reached!");

        return;

    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(
            item => item.id !== id
        );

    }

    saveCart(cart);

    displayCart();

}

// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const container =
        document.getElementById("cart-items");

    const totalDisplay =
        document.getElementById("cart-total");

    if (!container || !totalDisplay) return;

    const cart = getCart();

    let total = 0;

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML =
            "<h2>Your cart is empty!</h2>";

    }

    cart.forEach(function (item) {

        total += Number(item.price) * item.quantity;

        const card = document.createElement("div");

        card.className = "cart-item";

        card.innerHTML = `

            <img>

            <div>

                <h3></h3>

                <p class="cart-price"></p>

                <button class="decrease-qty">
                    −
                </button>

                <span class="quantity"></span>

                <button class="increase-qty">
                    +
                </button>

                <button class="remove-item">
                    REMOVE
                </button>

            </div>

        `;

        const image = card.querySelector("img");

        image.src = item.image;
        image.alt = item.name;

        card.querySelector("h3").textContent =
            item.name;

        card.querySelector(".quantity").textContent =
            item.quantity;

        card.querySelector(".cart-price").textContent =
            "₹" + Number(item.price).toLocaleString("en-IN");

        card.querySelector(".decrease-qty")
            .addEventListener("click", function () {

                changeQuantity(item.id, -1);

            });

        card.querySelector(".increase-qty")
            .addEventListener("click", function () {

                changeQuantity(item.id, 1);

            });

        card.querySelector(".remove-item")
            .addEventListener("click", function () {

                removeFromCart(item.id);

            });

        container.appendChild(card);

    });

    totalDisplay.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");

}

// ==========================================
// LIVE CART COUNTER
// ==========================================

function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(function (total, item) {

        return total + item.quantity;

    }, 0);

    document.querySelectorAll(".cart-count")
        .forEach(function (element) {

            element.textContent = count;

        });

}

// ==========================================
// CHECKOUT SYSTEM
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    displayCart();

    updateCartCount();

    const form =
        document.getElementById("checkout-form");

    if (!form) return;

    const items =
        document.getElementById("checkout-items");

    const totalDisplay =
        document.getElementById("checkout-total");

    const result =
        document.getElementById("order-result");

    const submitButton =
        form.querySelector("button[type='submit']");

    const cart = getCart();

    let total = 0;

    // ======================================
    // EMPTY CART
    // ======================================

    if (cart.length === 0) {

        items.textContent = "Your cart is empty.";

        totalDisplay.textContent = "Total: ₹0";

        submitButton.disabled = true;

        return;

    }

    items.innerHTML = "";

    // ======================================
    // DISPLAY CHECKOUT ITEMS
    // ======================================

    cart.forEach(function (item) {

        const subtotal =
            Number(item.price) * item.quantity;

        total += subtotal;

        const line = document.createElement("p");

        line.textContent =
            item.name + " × " + item.quantity +
            " — ₹" + subtotal.toLocaleString("en-IN");

        items.appendChild(line);

    });

    totalDisplay.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");

    // ======================================
    // CREATE ORDER REQUEST
    // ======================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        result.innerHTML = "";

        const currentCart = getCart();

        if (currentCart.length === 0) {

            result.textContent = "Your cart is empty.";

            return;

        }

        // CHECK CURRENT STOCK

        for (const item of currentCart) {

            const available = getAvailableStock(
                item.id,
                item.stock
            );

            if (item.quantity > available) {

                result.textContent =
                    `Not enough stock for ${item.name}. ` +
                    "Please update your cart.";

                return;

            }

        }

        const name = document
            .getElementById("customer-name").value.trim();

        const phone = document
            .getElementById("customer-phone").value.trim();

        const email = document
            .getElementById("customer-email").value.trim();

        const address = document
            .getElementById("customer-address").value.trim();

        // ==================================
        // GENERATE ORDER REFERENCE
        // ==================================

        const orderId = "FC-" +
            Date.now().toString().slice(-8) + "-" +
            Math.floor(1000 + Math.random() * 9000);

        // ==================================
        // BUILD ORDER MESSAGE
        // ==================================

        let message =
            "FANCLUB RECORDS - ORDER REQUEST\n\n";

        message += "Order Reference: " + orderId + "\n\n";

        message += "Name: " + name + "\n";
        message += "Phone: " + phone + "\n";
        message += "Email: " + email + "\n";
        message += "Address: " + address + "\n\n";

        message += "ORDER DETAILS:\n\n";

        let orderTotal = 0;

        currentCart.forEach(function (item) {

            const subtotal =
                Number(item.price) * item.quantity;

            orderTotal += subtotal;

            message += item.name + " × " +
                item.quantity + "\n";

            message += "Product ID: " + item.id + "\n";

            message += "Subtotal: ₹" +
                subtotal.toLocaleString("en-IN") + "\n\n";

        });

        message += "Total: ₹" +
            orderTotal.toLocaleString("en-IN");

        // ==================================
        // ORDER REQUEST PREVIEW
        // ==================================

        const heading = document.createElement("h2");

        heading.textContent =
            "Order Request Ready — " + orderId;

        const note = document.createElement("p");

        note.textContent =
            "Copy your order request and paste it " +
            "into our Instagram DMs for confirmation.";

        const preview = document.createElement("textarea");

        preview.value = message;
        preview.readOnly = true;
        preview.rows = 14;

        // ==================================
        // COPY ORDER BUTTON
        // ==================================

        const copyButton = document.createElement("button");

        copyButton.type = "button";
        copyButton.className = "collection-btn";
        copyButton.textContent = "COPY ORDER";

        copyButton.addEventListener("click", async function () {

            try {

                await navigator.clipboard.writeText(message);

                copyButton.textContent = "COPIED!";

            } catch (error) {

                preview.focus();
                preview.select();

                copyButton.textContent = "PRESS CTRL+C";

            }

        });

        // ==================================
        // INSTAGRAM BUTTON
        // ==================================

        const instagramButton = document.createElement("a");

        instagramButton.href =
            "https://ig.me/m/fanclub.records";

        instagramButton.target = "_blank";

        instagramButton.rel = "noopener noreferrer";

        instagramButton.className = "collection-btn";

        instagramButton.textContent =
            "MESSAGE ON INSTAGRAM";

        // ==================================
        // DISPLAY ORDER REQUEST
        // ==================================

        result.appendChild(heading);
        result.appendChild(note);
        result.appendChild(preview);
        result.appendChild(copyButton);
        result.appendChild(instagramButton);

        result.scrollIntoView({
            behavior: "smooth"
        });

    });

});