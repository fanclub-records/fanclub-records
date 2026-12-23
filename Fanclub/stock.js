// ==========================================
// FANCLUB RECORDS - STOCK SYSTEM
// ==========================================

// ==========================================
// GET STOCK
// ==========================================

function getStock() {

    return JSON.parse(
        localStorage.getItem("fanclubStock") || "{}"
    );

}

// ==========================================
// SAVE STOCK
// ==========================================

function saveStock(stock) {

    localStorage.setItem(
        "fanclubStock",
        JSON.stringify(stock)
    );

}

// ==========================================
// GET AVAILABLE STOCK
// ==========================================

function getAvailableStock(id, originalStock) {

    const stock = getStock();

    return stock[id] ?? originalStock;

}

// ==========================================
// DEDUCT STOCK
// ==========================================

function deductStock(orderId, items) {

    const confirmedOrders = JSON.parse(
        localStorage.getItem("confirmedOrders") || "[]"
    );

    if (confirmedOrders.includes(orderId)) {

        alert("This order has already been confirmed!");

        return false;

    }

    const stock = getStock();

    const quantities = {};

    // Check all products before deducting anything.

    for (const item of items) {

        if (
            !item.id ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {

            return false;

        }

        const available = getAvailableStock(
            item.id,
            item.stock
        );

        quantities[item.id] =
            (quantities[item.id] || 0) + item.quantity;

        if (quantities[item.id] > available) {

            alert("Not enough stock!");

            return false;

        }

    }

    // Deduct confirmed quantities.

    for (const item of items) {

        const available = stock[item.id] ?? item.stock;

        stock[item.id] = available - item.quantity;

    }

    saveStock(stock);

    confirmedOrders.push(orderId);

    localStorage.setItem(
        "confirmedOrders",
        JSON.stringify(confirmedOrders)
    );

    return true;

}