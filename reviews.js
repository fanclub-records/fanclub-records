// ==========================================
// FANCLUB RECORDS - CUSTOMER REVIEWS
// ==========================================

let selectedRating = 0;

let reviews = JSON.parse(
    localStorage.getItem("albumReviews")
) || {};


// ==========================================
// GET REVIEWS
// ==========================================

function getReviews(id) {

    return reviews[id] || [];

}

function getAverageRating(id) {

    const albumReviews = getReviews(id);

    if (albumReviews.length === 0) {
        return "No ratings yet";
    }

    const total = albumReviews.reduce(
        (sum, review) => sum + review.rating,
        0
    );

    return (total / albumReviews.length).toFixed(1);

}


// ==========================================
// SELECT STAR RATING
// ==========================================

function selectRating(rating) {

    selectedRating = rating;

    document.querySelectorAll(".review-star")
        .forEach((star, index) => {

            star.textContent =
                index < rating ? "★" : "☆";

        });

}


// ==========================================
// SUBMIT REVIEW
// ==========================================

function submitReview(id) {

    const input = document.getElementById(
        "review-text"
    );

    if (!input) return;

    if (selectedRating === 0) {

        alert("Please select a rating!");
        return;

    }

    if (!input.value.trim()) {

        alert("Please write a review!");
        return;

    }

    if (!reviews[id]) {

        reviews[id] = [];

    }

    reviews[id].push({

        rating: selectedRating,
        text: input.value.trim()

    });

    localStorage.setItem(
        "albumReviews",
        JSON.stringify(reviews)
    );

    selectedRating = 0;

    const reviewContainer = document.querySelector(
        ".quick-view-reviews"
    );

    if (reviewContainer) {

        reviewContainer.innerHTML = displayReviews(id);

    }

}


// ==========================================
// ESCAPE REVIEW TEXT
// ==========================================

function escapeReviewText(text) {

    const element = document.createElement("div");

    element.textContent = text;

    return element.innerHTML;

}


// ==========================================
// DISPLAY REVIEWS
// ==========================================

function displayReviews(id) {

    const albumReviews = getReviews(id);

    let html = `

        <h3>CUSTOMER REVIEWS</h3>

        <p>Rating: ${getAverageRating(id)}</p>

        <p>${albumReviews.length} reviews</p>

        <div class="review-stars">

    `;

    for (let i = 1; i <= 5; i++) {

        html += `

            <button type="button"
                    class="review-star"
                    aria-label="Rate ${i} out of 5 stars"
                    onclick="selectRating(${i})">

                ☆

            </button>

        `;

    }

    html += `

        </div>

        <textarea id="review-text"
                  placeholder="Write your review...">
        </textarea>

        <button type="button"
                class="submit-review-btn"
                data-album-id="${id}">

            ★ SUBMIT REVIEW

        </button>

    `;

    albumReviews.forEach(review => {

        const stars = "★".repeat(review.rating);

        html += `

            <div class="customer-review">

                <strong>${stars}</strong>

                <p>${escapeReviewText(review.text)}</p>

            </div>

        `;

    });

    return html;

}


// ==========================================
// REVIEW SUBMIT BUTTON
// ==========================================

document.addEventListener("click", function(event) {

    const button = event.target.closest(
        ".submit-review-btn"
    );

    if (!button) return;

    submitReview(button.dataset.albumId);

});