// ==========================================
// FANCLUB RECORDS — TEST CATALOGUE
// ==========================================

const drops = [

    // OASIS
    {
        id: "drop-001",
        artist: "Oasis",
        album: "(What's the Story) Morning Glory?",
        image: "images/morning-glory.jpg",
        revealDate: "2026-01-01T00:00:00+05:30",
        releaseDate: "2026-01-01T00:00:00+05:30",

        formats: [
            {
                type: "vinyl",
                name: "Remastered Trifold Heavyweight 2xLP",
                price: 5999,
                stock: 1
            },
            {
                type: "vinyl",
                name: "30th Anniversary Deluxe Clear Vinyl 3xLP",
                price: 9999,
                stock: 1
            },
            {
                type: "cd",
                name: "Remastered CD",
                price: 2999,
                stock: 1
            },
            {
                type: "vinyl",
                name: "Singles Box",
                price: 12999,
                stock: 1
            },
            {
                type: "vinyl",
                name: "Live at Knebworth 1996 — Trifold Heavyweight 3xLP",
                price: 7199,
                stock: 1
            }
        ]
    },

    // LINKIN PARK
    {
        id: "drop-002",
        artist: "Linkin Park",
        album: "Hybrid Theory",
        image: "images/hybrid-theory.jpg",
        revealDate: "2026-01-01T00:00:00+05:30",
        releaseDate: "2026-01-01T00:00:00+05:30",

        formats: [
            {
                type: "vinyl",
                name: "Gatefold LP [Reissue]",
                price: 4100,
                stock: 1
            },
            {
                type: "vinyl",
                name: "Limited Gatefold Translucent Yellow Vinyl LP [Reissue]",
                price: 4500,
                stock: 1
            },
            {
                type: "vinyl",
                name: "20th Anniversary Edition 4xLP + Inserts",
                price: 14999,
                stock: 1
            }
        ]
    },

    // KANYE WEST
    {
        id: "drop-003",
        artist: "Kanye West",
        album: "Graduation",
        image: "images/graduation.jpg",
        revealDate: "2026-01-01T00:00:00+05:30",
        releaseDate: "2026-01-01T00:00:00+05:30",

        formats: [
            {
                type: "cd",
                name: "CD",
                price: 2999,
                stock: 1
            }
        ]
    },

    // PINK FLOYD — ONE COLLECTION
    {
        id: "drop-004",
        artist: "Pink Floyd",
        album: "The Dark Side of the Moon",
        image: "images/dark-side-of-the-moon.jpg",
        revealDate: "2026-01-01T00:00:00+05:30",
        releaseDate: "2026-01-01T00:00:00+05:30",

        formats: [
            {
                type: "vinyl",
                name: "50th Anniversary Gatefold 180g Vinyl LP + Poster",
                price: 5399,
                stock: 1
            },
            {
                type: "cd",
                name: "50th Anniversary Edition CD",
                price: 2999,
                stock: 1
            },
            {
                type: "vinyl",
                name: "50th Anniversary 2023 Remastered Gatefold 180g Vinyl LP + Posters + Sticker",
                price: 9999,
                stock: 1
            },
            {
                type: "vinyl",
                name: "Live at Wembley — Gatefold Heavyweight Vinyl LP + Posters",
                price: 7999,
                stock: 1
            }
        ]
    }

];

// ==========================================
// LOAD ADMIN-ADDED ALBUMS
// ==========================================

const savedDrops = JSON.parse(
    localStorage.getItem("fanclubSavedDrops")
) || [];

savedDrops.forEach(function (drop) {

    if (drop.id && !drops.some(item => item.id === drop.id)) {
        drops.push(drop);
    }

});

// ==========================================
// PRODUCT ID
// ==========================================

function getProductId(drop, formatIndex) {

    return `${drop.id}-format-${formatIndex}`;

}

// ==========================================
// ARTIST REVEAL
// ==========================================

function isArtistRevealed(drop) {

    return Date.now() >= new Date(drop.revealDate).getTime();

}

// ==========================================
// RELEASE STATUS
// ==========================================

function isDropLive(drop) {

    return isArtistRevealed(drop) &&
        Date.now() >= new Date(drop.releaseDate).getTime();

}

// ==========================================
// STOCK STATUS
// ==========================================

function hasStock(drop) {

    return drop.formats.some(function (format, index) {

        return getAvailableStock(
            getProductId(drop, index),
            format.stock
        ) > 0;

    });

}

// ==========================================
// FORMAT RELEASE DATE
// ==========================================

function formatDropDate(date) {

    return new Date(date).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    });

}