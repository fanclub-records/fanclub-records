// ==========================================
// FANCLUB RECORDS - ALBUM MANAGEMENT
// ==========================================

const albumForm = document.getElementById("add-album-form");
const savedAlbums = document.getElementById("saved-albums");
const albumStatus = document.getElementById("album-save-status");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

let editingIndex = -1;

// ==========================================
// GENERATE UNIQUE ALBUM ID
// ==========================================

function generateAlbumId() {

    return `drop-${Date.now()}-${Math.random()
        .toString(36).slice(2, 9)}`;

}

// ==========================================
// LOAD SAVED ALBUMS
// ==========================================

function loadSavedAlbums() {

    const albums = JSON.parse(
        localStorage.getItem("fanclubSavedDrops") || "[]"
    );

    // Give older albums an ID if they don't have one.

    let changed = false;

    albums.forEach(function (drop) {

        if (!drop.id) {

            drop.id = generateAlbumId();

            changed = true;

        }

    });

    if (changed) {

        localStorage.setItem(
            "fanclubSavedDrops",
            JSON.stringify(albums)
        );

    }

    return albums;

}

// ==========================================
// DISPLAY SAVED ALBUMS
// ==========================================

function displaySavedAlbums() {

    const albums = loadSavedAlbums();

    savedAlbums.innerHTML = "";

    if (albums.length === 0) {

        savedAlbums.textContent = "No albums added yet.";

        return;

    }

    albums.forEach(function (drop, index) {

        const row = document.createElement("div");

        row.className = "saved-album-row";

        const name = document.createElement("strong");

        name.textContent = `${drop.artist} — ${drop.album}`;

        const edit = document.createElement("button");

        edit.type = "button";
        edit.textContent = "EDIT";

        edit.addEventListener("click", function () {

            editAlbum(index);

        });

        const remove = document.createElement("button");

        remove.type = "button";
        remove.className = "delete-album-btn";
        remove.textContent = "DELETE";

        remove.addEventListener("click", function () {

            deleteAlbum(index);

        });

        row.append(name, edit, remove);

        savedAlbums.appendChild(row);

    });

}

// ==========================================
// EDIT ALBUM
// ==========================================

function editAlbum(index) {

    const drop = loadSavedAlbums()[index];

    if (!drop || !drop.formats.length) return;

    const format = drop.formats[0];

    editingIndex = index;

    document.getElementById("new-artist").value = drop.artist;
    document.getElementById("new-album").value = drop.album;
    document.getElementById("new-image").value = drop.image;
    document.getElementById("new-reveal").value = drop.reveal;
    document.getElementById("new-release").value = drop.release;
    document.getElementById("new-format").value = format.type;
    document.getElementById("new-price").value = format.price;
    document.getElementById("new-stock").value = format.stock;

    albumForm.querySelector("button[type='submit']")
        .textContent = "SAVE CHANGES";

    albumStatus.textContent = "Editing saved album.";

    cancelEditBtn.hidden = false;

    albumForm.scrollIntoView({
        behavior: "smooth"
    });

}

// ==========================================
// ADD OR UPDATE ALBUM
// ==========================================

albumForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const artist = document.getElementById("new-artist").value.trim();
    const album = document.getElementById("new-album").value.trim();
    const image = document.getElementById("new-image").value.trim();
    const reveal = document.getElementById("new-reveal").value;
    const release = document.getElementById("new-release").value;
    const type = document.getElementById("new-format").value;

    const price = Number(
        document.getElementById("new-price").value
    );

    const stock = Number(
        document.getElementById("new-stock").value
    );

    if (!artist || !album || !image || !reveal || !release || !type) {

        albumStatus.textContent = "Please complete all fields.";

        return;

    }

    if (release < reveal) {

        albumStatus.textContent =
            "Release cannot be before the reveal.";

        return;

    }

    if (!Number.isFinite(price) || price < 0 ||
        !Number.isInteger(stock) || stock < 0) {

        albumStatus.textContent =
            "Enter a valid price and stock quantity.";

        return;

    }

    const albums = loadSavedAlbums();

    const isEditing = editingIndex !== -1;

    if (isEditing && !albums[editingIndex]) {

        albumStatus.textContent = "Album not found.";

        return;

    }

    // Keep existing formats when editing.

    const formats = isEditing
        ? [...albums[editingIndex].formats]
        : [];

    formats[0] = {
        type: type,
        name: type.toUpperCase(),
        price: price,
        stock: stock
    };

    // Keep the original ID when editing.

    const updatedDrop = {

        id: isEditing
            ? albums[editingIndex].id
            : generateAlbumId(),

        artist,
        album,
        image,
        reveal,
        release,
        formats

    };

    if (isEditing) {

        albums[editingIndex] = updatedDrop;

    } else {

        albums.push(updatedDrop);

    }

    localStorage.setItem(
        "fanclubSavedDrops",
        JSON.stringify(albums)
    );

    albumStatus.textContent = isEditing
        ? "Album updated!"
        : "Album added!";

    editingIndex = -1;

    albumForm.reset();

    albumForm.querySelector("button[type='submit']")
        .textContent = "ADD ALBUM";

    cancelEditBtn.hidden = true;

    displaySavedAlbums();

    location.reload();

});

// ==========================================
// CANCEL EDITING
// ==========================================

cancelEditBtn.addEventListener("click", function () {

    editingIndex = -1;

    albumForm.reset();

    albumForm.querySelector("button[type='submit']")
        .textContent = "ADD ALBUM";

    albumStatus.textContent = "Editing cancelled.";

    cancelEditBtn.hidden = true;

});

// ==========================================
// DELETE ALBUM
// ==========================================

function deleteAlbum(index) {

    const albums = loadSavedAlbums();

    const drop = albums[index];

    if (!drop) return;

    const confirmed = confirm(
        `Delete ${drop.artist} — ${drop.album}?`
    );

    if (!confirmed) return;

    albums.splice(index, 1);

    localStorage.setItem(
        "fanclubSavedDrops",
        JSON.stringify(albums)
    );

    location.reload();

}

// ==========================================
// INITIALISE
// ==========================================

displaySavedAlbums();