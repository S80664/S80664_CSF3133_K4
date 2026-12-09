// ==========================================
// 1. Automatic Slideshow Section
// ==========================================
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Increment index and loop back to first slide if at the end
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide (0-based index)
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start the slideshow
showSlides();

// ==========================================
// 2. Volunteer Progress Bar & Reset Section
// ==========================================
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetBtn");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("statusMsg");

// Increase progress when "Join as Volunteer" is clicked
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.innerHTML = progress + "%";
    }

    // Display full message and disable Join button at 100%
    if (progress === 100) {
        statusMsg.innerHTML = "Registration full!";
        joinBtn.disabled = true;
    }
});

// Reset progress bar, message, and re-enable Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.innerHTML = "0%";
    statusMsg.innerHTML = "";
    joinBtn.disabled = false;
});

// ==========================================
// 3. Independent Collapsible FAQ Section
// ==========================================
const collapsibles = document.querySelectorAll(".collapsible");

// Loop through all FAQ buttons so each toggles independently
for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
}