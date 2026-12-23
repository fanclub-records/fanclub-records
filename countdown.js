// FANCLUB RECORDS — LAUNCH COUNTDOWN

document.addEventListener("DOMContentLoaded", function () {

    const banner = document.createElement("div");
    banner.id = "launch-countdown";

    banner.innerHTML = `
        <div class="countdown-heading">
            FANCLUB RECORDS — FIRST DROP
        </div>

        <div id="countdown-clock"></div>
    `;

    document.body.prepend(banner);

    const target = new Date(
        "2027-01-04T00:00:00+05:30"
    ).getTime();

    const clock = document.getElementById("countdown-clock");

    function updateCountdown() {

        const remaining = target - Date.now();

        if (remaining <= 0) {
            banner.style.display = "none";
            clearInterval(timer);
            return;
        }

        const days = Math.floor(remaining / 86400000);
        const hours = Math.floor(remaining / 3600000) % 24;
        const minutes = Math.floor(remaining / 60000) % 60;
        const seconds = Math.floor(remaining / 1000) % 60;

        clock.textContent =
            `${days}D : ${hours}H : ${minutes}M : ${seconds}S`;
    }

    const timer = setInterval(updateCountdown, 1000);

    updateCountdown();

});