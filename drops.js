// ==========================================
// FANCLUB RECORDS — OFFICIAL CATALOGUE
// JANUARY & FEBRUARY 2027
// ==========================================

// Create a scheduled artist drop

function createDrop(
    number, artist, album,
    artistImage, albumImage,
    reveal, release, formats
) {

    return {

        id: `drop-${String(number).padStart(3, "0")}`,

        artist: artist,

        album: album,

        artistImage: `images/${artistImage}`,

        image: `images/${albumImage}`,

        revealDate: `${reveal}T00:00:00+05:30`,

        releaseDate: `${release}T12:00:00+05:30`,

        formats: formats.map(function(item) {

            return {
                type: item[0],
                name: item[1],
                price: item[2],
                stock: 1
            };

        })

    };

}

// ==========================================
// MASTER CATALOGUE
// ==========================================

const drops = [

    // ======================================
    // JANUARY — WEEK 1
    // REVEAL: JANUARY 4
    // ======================================

    createDrop(
        1,
        "Oasis",
        "(What's the Story) Morning Glory?",
        "oasis.jpg",
        "morning-glory.jpg",
        "2027-01-04",
        "2027-01-07",
        [
            ["vinyl", "Remastered Trifold Heavyweight 2xLP", 5999],
            ["vinyl", "30th Anniversary Deluxe Clear Vinyl 3xLP", 9999],
            ["cd", "Remastered CD", 2999],
            ["vinyl", "Singles Box", 12999],
            ["vinyl", "Live at Knebworth 1996 — Trifold Heavyweight 3xLP", 7199]
        ]
    ),

    createDrop(
        2,
        "Linkin Park",
        "Hybrid Theory",
        "linkinpark.jpg",
        "hybrid-theory.jpg",
        "2027-01-04",
        "2027-01-08",
        [
            ["vinyl", "Gatefold LP [Reissue]", 4100],
            ["vinyl", "Limited Gatefold Translucent Yellow Vinyl LP [Reissue]", 4500],
            ["vinyl", "20th Anniversary Edition 4xLP + Inserts", 14999]
        ]
    ),

    createDrop(
        3,
        "Kanye West",
        "Graduation",
        "kanye.jpg",
        "graduation.jpg",
        "2027-01-04",
        "2027-01-09",
        [
            ["cd", "CD", 2999]
        ]
    ),

    createDrop(
        4,
        "Pink Floyd",
        "The Dark Side of the Moon",
        "pinkfloyd.jpg",
        "dark-side-of-the-moon.jpg",
        "2027-01-04",
        "2027-01-10",
        [
            ["vinyl", "50th Anniversary Gatefold 180g Vinyl LP + Poster", 5399],
            ["cd", "50th Anniversary Edition CD", 2999],
            ["vinyl", "50th Anniversary 2023 Remastered Gatefold 180g Vinyl LP + Posters + Sticker", 9999],
            ["vinyl", "Live at Wembley — Gatefold Heavyweight Vinyl LP + Posters", 7999]
        ]
    ),

    // ======================================
    // JANUARY — WEEK 2
    // REVEAL: JANUARY 11
    // ======================================

    createDrop(
        5,
        "Daft Punk",
        "Discovery",
        "daft-punk.jpg",
        "discovery.jpg",
        "2027-01-11",
        "2027-01-14",
        [
            ["vinyl", "Reissue Gatefold 2xLP", 5199],
            ["cd", "CD", 2999]
        ]
    ),

    createDrop(
        6,
        "Red Hot Chili Peppers",
        "Californication",
        "rhcp.jpg",
        "californication.jpg",
        "2027-01-11",
        "2027-01-15",
        [
            ["vinyl", "Reissue Gatefold 2xLP + Insert", 5199],
            ["vinyl", "25th Anniversary Red & Blue Vinyl Edition 2xLP", 9999],
            ["cd", "CD", 2999],
            ["vinyl", "Around the World Special Edition Yellow Vinyl LP", 4199]
        ]
    ),

    createDrop(
        7,
        "Tyler, The Creator",
        "Chromakopia",
        "tyler.jpg",
        "chromakopia.jpg",
        "2027-01-11",
        "2027-01-16",
        [
            ["cd", "CD", 3999],
            ["vinyl", "Gatefold White Vinyl 2xLP in Embossed Sleeve", 6499]
        ]
    ),

    createDrop(
        8,
        "Michael Jackson",
        "Thriller",
        "michael-jackson.jpg",
        "thriller.jpg",
        "2027-01-11",
        "2027-01-17",
        [
            ["vinyl", "Reissue Limited Gatefold Red & Black Marbled Vinyl LP", 4199],
            ["vinyl", "Gatefold Heavyweight Vinyl LP", 4999],
            ["vinyl", "Diamond Celebration Picture Disc LP", 5399],
            ["vinyl", "25th Anniversary Edition Gatefold LP", 7399],
            ["cd", "25th Anniversary Edition CD + DVD — Jewel Case + Book", 6899],
            ["vinyl", "Special Edition Limited Numbered Lathe Cut 180g Audiophile Vinyl LP in Slipcase", 24999]
        ]
    ),

    // ======================================
    // JANUARY — WEEK 3
    // REVEAL: JANUARY 18
    // ======================================

    createDrop(
        9,
        "Gorillaz",
        "Gorillaz",
        "gorillaz-artist.jpg",
        "gorillaz.jpg",
        "2027-01-18",
        "2027-01-21",
        [
            ["vinyl", "Half Speed Remastered Limited Camouflage Green, Brown & Black Vinyl 2xLP", 7199],
            ["cassette", "Reissue Cassette — Indie Exclusive", 4199],
            ["vinyl", "Gatefold 2xLP", 7099],
            ["cd", "CD", 2999]
        ]
    ),

    createDrop(
        10,
        "Radiohead",
        "OK Computer",
        "radiohead.jpg",
        "ok-computer.jpg",
        "2027-01-18",
        "2027-01-22",
        [
            ["vinyl", "Gatefold 2xLP", 5199],
            ["vinyl", "OKNOTOK 1997–2017 Gatefold 180g Vinyl 3xLP", 7199],
            ["cd", "CD", 2999],
            ["vinyl", "OKNOTOK 1997–2017 Deluxe 3xLP Box Set + Cassette + Hardcover Book + Notebook + Sketchbook + MP3 Code", 25000]
        ]
    ),

    createDrop(
        11,
        "The Strokes",
        "The New Abnormal",
        "the-strokes.jpg",
        "the-new-abnormal.jpg",
        "2027-01-18",
        "2027-01-23",
        [
            ["vinyl", "LP", 5699]
        ]
    ),

    createDrop(
        12,
        "The Beatles",
        "Abbey Road",
        "the-beatles.jpg",
        "abbey-road.jpg",
        "2027-01-18",
        "2027-01-24",
        [
            ["vinyl", "50th Anniversary Edition Heavyweight Vinyl LP", 5199],
            ["cd", "50th Anniversary Edition CD", 3999]
        ]
    ),

    // ======================================
    // JANUARY — WEEK 4
    // REVEAL: JANUARY 25
    // ======================================

    createDrop(
        13,
        "Nirvana",
        "Nevermind",
        "nirvana.jpg",
        "nevermind.jpg",
        "2027-01-25",
        "2027-01-28",
        [
            ["vinyl", "180g Vinyl LP", 5999],
            ["cd", "20th Anniversary Remaster CD", 2999],
            ["cd", "30th Anniversary Edition 2xCD", 4199],
            ["vinyl", "30th Anniversary Edition Limited 180g Vinyl 8xLP + 7-inch Box Set + 40-page Hardcover Photobook", 35000]
        ]
    ),

    createDrop(
        14,
        "Green Day",
        "American Idiot",
        "green-day.jpg",
        "american-idiot.jpg",
        "2027-01-25",
        "2027-01-29",
        [
            ["vinyl", "Gatefold 2xLP", 5199],
            ["cd", "20th Anniversary Edition 4xCD + 2xBlu-ray Box Set with Obi Strip", 7999],
            ["vinyl", "Gatefold Coloured Vinyl 2xLP", 8999],
            ["vinyl", "2xLP", 9999]
        ]
    ),

    createDrop(
        15,
        "AC/DC",
        "Back in Black",
        "acdc.jpg",
        "back-in-black.jpg",
        "2027-01-25",
        "2027-01-30",
        [
            ["vinyl", "50th Anniversary Edition Gold Vinyl LP + Insert", 6199],
            ["vinyl", "LP", 5499],
            ["vinyl", "80g Vinyl LP in Embossed Sleeve", 5499],
            ["vinyl", "50th Anniversary Edition Limited Black & White Vinyl LP", 7999]
        ]
    ),

    createDrop(
        16,
        "Crystal Castles",
        "Crystal Castles",
        "crystal-castles-artist.jpg",
        "crystal-castles.jpg",
        "2027-01-25",
        "2027-01-31",
        [
            ["vinyl", "2xLP", 6199]
        ]
    ),

    // ======================================
    // FEBRUARY — WEEK 1
    // REVEAL: FEBRUARY 1
    // ======================================

    createDrop(
        17,
        "Weezer",
        "Blue Album",
        "weezer.jpg",
        "blue-album.jpg",
        "2027-02-01",
        "2027-02-04",
        [
            ["vinyl", "30th Anniversary Super Deluxe 180g Vinyl 4xLP + 10-inch + 7-inch Box Set + Poster + Zine + Sticker Sheet + Photo Cards + Dice + Badge", 30000],
            ["vinyl", "Reissue 180g Vinyl LP + Insert + MP3 Download Code", 5199]
        ]
    ),

    createDrop(
        18,
        "The Offspring",
        "Americana",
        "the-offspring.jpg",
        "americana.jpg",
        "2027-02-01",
        "2027-02-05",
        [
            ["vinyl", "Reissue Gatefold Heavyweight Vinyl LP", 5199]
        ]
    ),

    createDrop(
        19,
        "Rage Against the Machine",
        "Rage Against the Machine",
        "rage.jpg",
        "rage-against-the-machine.jpg",
        "2027-02-01",
        "2027-02-06",
        [
            ["vinyl", "Heavyweight Vinyl LP", 5199]
        ]
    ),

    createDrop(
        20,
        "Guns N' Roses",
        "Appetite for Destruction",
        "guns-n-roses.jpg",
        "appetite-for-destruction.jpg",
        "2027-02-01",
        "2027-02-07",
        [
            ["vinyl", "Remastered Gatefold 180g Vinyl 2xLP — Side 4 Hologram Etched + Inserts + MP3 Download Code", 9999],
            ["vinyl", "LP", 6199]
        ]
    ),

    // ======================================
    // FEBRUARY — WEEK 2
    // REVEAL: FEBRUARY 8
    // ======================================

    createDrop(
        21,
        "Blink-182",
        "Take Off Your Pants and Jacket",
        "blink182.jpg",
        "take-off-your-pants-and-jacket.jpg",
        "2027-02-08",
        "2027-02-11",
        [
            ["vinyl", "Reissue Gatefold 180g Vinyl LP + MP3 Download Code", 7199]
        ]
    ),

    createDrop(
        22,
        "Blur",
        "Parklife",
        "blur.jpg",
        "parklife.jpg",
        "2027-02-08",
        "2027-02-12",
        [
            ["vinyl", "Gatefold 2xLP", 9999],
            ["cd", "CD", 2999]
        ]
    ),

    createDrop(
        23,
        "The Killers",
        "Hot Fuss",
        "the-killers.jpg",
        "hot-fuss.jpg",
        "2027-02-08",
        "2027-02-13",
        [
            ["vinyl", "Heavyweight Vinyl LP", 4199]
        ]
    ),

    createDrop(
        24,
        "My Chemical Romance",
        "The Black Parade",
        "mcr.jpg",
        "the-black-parade.jpg",
        "2027-02-08",
        "2027-02-14",
        [
            ["vinyl", "20th Anniversary Edition Limited Concrete Grey Vinyl LP + Insert", 6999],
            ["vinyl", "20th Anniversary Deluxe Edition Gatefold Baby Pink Vinyl LP in Slipcase — Indie Exclusive", 11999],
            ["cd", "20th Anniversary Edition CD", 3999],
            ["vinyl", "Gatefold LP + One-Sided LP", 6199],
            ["vinyl", "Reissue Picture Disc LP in Die-Cut Sleeve", 6999],
            ["vinyl", "The Black Parade Is Dead! — Reissue Gatefold 2xLP + Insert", 6999],
            ["cd", "The Black Parade Is Dead! — CD + DVD", 3999],
            ["vinyl", "Living with Ghosts — 10th Anniversary Edition Trifold 3xLP (Side 4 Etched)", 9999],
            ["cd", "CD", 2999],
            ["vinyl", "20th Anniversary Edition Limited 180g Audiophile Vinyl 2xLP + Insert", 32000]
        ]
    ),

    // ======================================
    // FEBRUARY — WEEK 3
    // REVEAL: FEBRUARY 15
    // ======================================

    createDrop(
        25,
        "Deftones",
        "Diamond Eyes",
        "deftones.jpg",
        "diamond-eyes.jpg",
        "2027-02-15",
        "2027-02-18",
        [
            ["vinyl", "LP", 5999]
        ]
    ),

    createDrop(
        26,
        "Metallica",
        "Master of Puppets",
        "metallica.jpg",
        "master-of-puppets.jpg",
        "2027-02-15",
        "2027-02-19",
        [
            ["vinyl", "Reissue 180g Vinyl LP + Insert", 5999],
            ["vinyl", "Heavyweight Vinyl LP + Insert", 6499]
        ]
    ),

    createDrop(
        27,
        "Black Eyed Peas",
        "Monkey Business",
        "black-eyed-peas.jpg",
        "monkey-business.jpg",
        "2027-02-15",
        "2027-02-20",
        [
            ["vinyl", "180g Vinyl 2xLP + MP3 Download Code", 9999]
        ]
    ),

    createDrop(
        28,
        "Soundgarden",
        "Superunknown",
        "soundgarden.jpg",
        "superunknown.jpg",
        "2027-02-15",
        "2027-02-21",
        [
            ["vinyl", "Remastered Gatefold 2xLP", 5999]
        ]
    ),

    // ======================================
    // FEBRUARY — WEEK 4
    // REVEAL: FEBRUARY 22
    // ======================================

    createDrop(
        29,
        "Eminem",
        "The Eminem Show",
        "eminem.jpg",
        "the-eminem-show.jpg",
        "2027-02-22",
        "2027-02-25",
        [
            ["vinyl", "2xLP", 5999]
        ]
    ),

    createDrop(
        30,
        "Wu-Tang Clan",
        "Enter the Wu-Tang (36 Chambers)",
        "wu-tang-clan.jpg",
        "36-chambers.jpg",
        "2027-02-22",
        "2027-02-26",
        [
            ["vinyl", "LP", 5499],
            ["vinyl", "Yellow Vinyl LP", 5499]
        ]
    ),

    createDrop(
        31,
        "Arctic Monkeys",
        "AM",
        "arctic-monkeys.jpg",
        "am.jpg",
        "2027-02-22",
        "2027-02-27",
        [
            ["vinyl", "Gatefold LP", 5999]
        ]
    ),

    createDrop(
        32,
        "Sum 41",
        "All Killer No Filler",
        "sum41.jpg",
        "all-killer-no-filler.jpg",
        "2027-02-22",
        "2027-02-28",
        [
            ["vinyl", "Reissue Limited Translucent Purple & Red Vinyl LP", 6999],
            ["cd", "25th Anniversary Edition CD", 3999]
        ]
    )

];

// ==========================================
// LOAD ADMIN-ADDED ALBUMS
// ==========================================

let savedDrops = [];

try {

    savedDrops = JSON.parse(
        localStorage.getItem("fanclubSavedDrops") || "[]"
    );

    if (!Array.isArray(savedDrops)) {
        savedDrops = [];
    }

} catch (error) {

    savedDrops = [];

}

savedDrops.forEach(function(drop) {

    if (
        drop.id &&
        !drops.some(function(item) {
            return item.id === drop.id;
        })
    ) {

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
// ARTIST REVEAL STATUS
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

    return drop.formats.some(function(format, index) {

        const productId = getProductId(drop, index);

        if (typeof getAvailableStock === "function") {

            return getAvailableStock(
                productId,
                format.stock
            ) > 0;

        }

        return format.stock > 0;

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
// ==========================================
// FANCLUB RECORDS — WEEKLY DROPS
// ==========================================

function getWeeklyDrops() {

    const now = new Date();

    const upcoming = drops.filter(function(drop) {
        return !isDropLive(drop);
    });

    if (upcoming.length === 0) {
        return [];
    }

    // Find the next week's reveal date
    const revealed = upcoming.filter(function(drop) {
        return new Date(drop.revealDate) <= now;
    });

    const firstDrop = revealed.length > 0
        ? revealed[0]
        : upcoming[0];

    const weeklyDate = firstDrop.revealDate;

    return upcoming.filter(function(drop) {
        return drop.revealDate === weeklyDate;
    });

}
// ==========================================
// GET CURRENT OR UPCOMING DROP WEEK
// ==========================================

function getWeeklyDrops() {

    const now = Date.now();

    const upcoming = drops
        .filter(drop =>
            new Date(drop.releaseDate).getTime() > now
        )
        .sort((a, b) =>
            new Date(a.releaseDate) - new Date(b.releaseDate)
        );

    if (upcoming.length === 0) return [];

    const firstReveal = upcoming[0].revealDate;

    return upcoming.filter(drop =>
        drop.revealDate === firstReveal
    );

}