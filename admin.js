// ==========================================
// FANCLUB RECORDS - ADMIN DASHBOARD
// ==========================================

let orderItems = [];

// ==========================================
// DISPLAY ADMIN STOCK
// ==========================================

function displayAdminStock() {

    const container = document.getElementById("admin-stock");

    container.innerHTML = "";

    drops.forEach(function (drop) {

        if (!drop.formats) return;

        drop.formats.forEach(function (format, formatIndex) {

            const id = getProductId(drop, formatIndex);

            const available = getAvailableStock(
                id,
                format.stock
            );

            const card = document.createElement("div");

            card.className = "admin-stock-card";

            card.innerHTML = `
                <h2></h2>

                <p class="stock-album"></p>

                <p class="stock-format"></p>

                <p>Available stock: ${available}</p>

                <input type="number"
                       min="0"
                       step="1"
                       value="${available}">

                <button class="collection-btn">
                    UPDATE STOCK
                </button>
            `;

            card.querySelector("h2").textContent =
                drop.artist;

            card.querySelector(".stock-album").textContent =
                drop.album;

            card.querySelector(".stock-format").textContent =
                `Format: ${format.name}`;

            const input = card.querySelector("input");

            const button = card.querySelector("button");

            button.addEventListener("click", function () {

                const quantity = Number(input.value);

                if (
                    input.value === "" ||
                    !Number.isInteger(quantity) ||
                    quantity < 0
                ) {

                    alert("Enter a valid quantity!");

                    return;

                }

                const stock = getStock();

                stock[id] = quantity;

                saveStock(stock);

                displayAdminStock();

                displayOrderProducts();

                updateDashboardStats();

            });

            container.appendChild(card);

        });

    });

    if (!container.children.length) {

        container.textContent = "No products added yet.";

    }

}

// ==========================================
// ORDER PRODUCT SELECTOR
// ==========================================

function displayOrderProducts() {

    const container = document.getElementById("order-items");

    container.innerHTML = "";

    const products = [];

    drops.forEach(function (drop) {

        if (!isDropLive(drop)) return;

        if (!drop.formats) return;

        drop.formats.forEach(function (format, formatIndex) {

            const id = getProductId(drop, formatIndex);

            const available = getAvailableStock(
                id,
                format.stock
            );

            if (available <= 0) return;

            products.push({

                id: id,

                name:
                    `${drop.artist} - ${drop.album} (${format.name})`,

                stock: available

            });

        });

    });

    const select = document.createElement("select");

    select.innerHTML = `
        <option value="">Select product</option>
    `;

    products.forEach(function (product, index) {

        const option = document.createElement("option");

        option.value = index;

        option.textContent =
            `${product.name} (${product.stock} available)`;

        select.appendChild(option);

    });

    const quantity = document.createElement("input");

    quantity.type = "number";
    quantity.min = "1";
    quantity.step = "1";
    quantity.value = "1";

    const addButton = document.createElement("button");

    addButton.className = "collection-btn";

    addButton.textContent = "ADD ITEM";

    const orderList = document.createElement("div");

    orderList.id = "admin-order-list";

    container.appendChild(select);
    container.appendChild(quantity);
    container.appendChild(addButton);
    container.appendChild(orderList);

    addButton.addEventListener("click", function () {

        if (select.value === "") {

            alert("Select a product!");

            return;

        }

        const product = products[Number(select.value)];

        const qty = Number(quantity.value);

        if (!Number.isInteger(qty) || qty < 1) {

            alert("Enter a valid quantity!");

            return;

        }

        const existing = orderItems.find(
            item => item.id === product.id
        );

        const totalQty =
            (existing ? existing.quantity : 0) + qty;

        const available = getAvailableStock(
            product.id,
            product.stock
        );

        if (totalQty > available) {

            alert("Not enough stock!");

            return;

        }

        if (existing) {

            existing.quantity = totalQty;

        } else {

            orderItems.push({

                id: product.id,
                name: product.name,
                stock: product.stock,
                quantity: qty

            });

        }

        displayOrderList();

        select.value = "";

        quantity.value = "1";

    });

    displayOrderList();

}

// ==========================================
// DISPLAY SELECTED ORDER ITEMS
// ==========================================

function displayOrderList() {

    const list = document.getElementById("admin-order-list");

    list.innerHTML = "";

    orderItems.forEach(function (item, index) {

        const row = document.createElement("div");

        row.className = "admin-stock-card";

        const name = document.createElement("p");

        name.textContent =
            `${item.name} × ${item.quantity}`;

        const remove = document.createElement("button");

        remove.className = "collection-btn";

        remove.textContent = "REMOVE";

        remove.addEventListener("click", function () {

            orderItems.splice(index, 1);

            displayOrderList();

        });

        row.appendChild(name);

        row.appendChild(remove);

        list.appendChild(row);

    });

}

// ==========================================
// CONFIRM CUSTOMER ORDER
// ==========================================

function confirmCustomerOrder() {

    const status = document.getElementById("order-status");

    const orderId = document
        .getElementById("order-reference")
        .value.trim();

    if (!orderId) {

        status.textContent = "Enter an order reference!";

        return;

    }

    if (orderItems.length === 0) {

        status.textContent = "Add at least one product!";

        return;

    }

    // Check stock before confirming.

    for (const item of orderItems) {

        const available = getAvailableStock(
            item.id,
            item.stock
        );

        if (item.quantity > available) {

            status.textContent =
                `Not enough stock for ${item.name}.`;

            return;

        }

    }

    if (!deductStock(orderId, orderItems)) {

        status.textContent =
            "Order could not be confirmed. Check the order reference.";

        return;

    }

    const history = JSON.parse(
        localStorage.getItem("fanclubOrderHistory") || "[]"
    );

    history.unshift({

        reference: orderId,

        items: orderItems.map(item => ({

            id: item.id,
            name: item.name,
            quantity: item.quantity

        })),

        date: new Date().toISOString()

    });

    localStorage.setItem(
        "fanclubOrderHistory",
        JSON.stringify(history)
    );

    status.textContent =
        "Order confirmed! Stock updated successfully.";

    orderItems = [];

    document.getElementById("order-reference").value = "";

    displayAdminStock();

    displayOrderProducts();

    displayOrderHistory();

    updateDashboardStats();

}

// ==========================================
// ORDER HISTORY
// ==========================================

function displayOrderHistory() {

    const container = document.getElementById("order-history");

    if (!container) return;

    const history = JSON.parse(
        localStorage.getItem("fanclubOrderHistory") || "[]"
    );

    container.innerHTML = "";

    if (history.length === 0) {

        container.textContent = "No confirmed orders yet.";

        return;

    }

    history.forEach(function (order) {

        const card = document.createElement("div");

        card.className = "admin-stock-card";

        const heading = document.createElement("h3");

        heading.textContent = order.reference;

        const date = document.createElement("p");

        date.textContent = new Date(order.date)
            .toLocaleString("en-IN", {

                timeZone: "Asia/Kolkata"

            });

        card.appendChild(heading);

        card.appendChild(date);

        order.items.forEach(function (item) {

            const line = document.createElement("p");

            line.textContent =
                `${item.name} × ${item.quantity}`;

            card.appendChild(line);

        });

        container.appendChild(card);

    });

}

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateDashboardStats() {

    let totalProducts = 0;

    let totalStock = 0;

    drops.forEach(function (drop) {

        if (!drop.formats) return;

        drop.formats.forEach(function (format, formatIndex) {

            totalProducts++;

            const id = getProductId(drop, formatIndex);

            totalStock += Number(
                getAvailableStock(id, format.stock)
            ) || 0;

        });

    });

    const history = JSON.parse(
        localStorage.getItem("fanclubOrderHistory") || "[]"
    );

    document.getElementById("total-products")
        .textContent = totalProducts;

    document.getElementById("total-stock")
        .textContent = totalStock;

    document.getElementById("total-orders")
        .textContent = history.length;

}

// ==========================================
// INITIALISE DASHBOARD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    displayAdminStock();

    displayOrderProducts();

    displayOrderHistory();

    updateDashboardStats();

    const button = document.getElementById("confirm-order-btn");

    button.addEventListener("click", confirmCustomerOrder);

});