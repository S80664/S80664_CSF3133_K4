// =========================================================
// 1. Dynamic Footer Year
// =========================================================
const footerYear = document.getElementById("footerYear");
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

// =========================================================
// 2. Close Mobile Navigation Menu After Clicking a Link
// =========================================================
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarCollapse = document.getElementById("mainNav");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarCollapse.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        }
    });
});

// =========================================================
// 3. Highlight Active Navigation Link on Scroll
// =========================================================
const sections = document.querySelectorAll("header[id], section[id]");

window.addEventListener("scroll", function () {
    let currentSection = "home";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// =========================================================
// 4. Pre-select Room Type When Clicking Room "Book" Buttons
// =========================================================
const bookButtons = document.querySelectorAll(".book-room-btn");
const roomSelect = document.getElementById("roomType");

bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const chosenRoom = this.getAttribute("data-room");
        if (roomSelect && chosenRoom) {
            roomSelect.value = chosenRoom;
        }
    });
});

// Close Offer Modal & Pre-select Sea View Deluxe when claiming offer
const claimOfferBtn = document.getElementById("claimOfferBtn");
const offerModalEl = document.getElementById("offerModal");

if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", function () {
        const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
        if (modalInstance) {
            modalInstance.hide();
        }
        if (roomSelect) {
            roomSelect.value = "Sea View Deluxe";
        }
    });
}

// =========================================================
// 5. Bootstrap Form Validation & Success Alert
// =========================================================
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (bookingForm.checkValidity()) {
            const guestName = document.getElementById("fullName").value.trim();
            const chosenRoom = document.getElementById("roomType").value;
            alert("Thank you, " + guestName + "! Your booking enquiry for " + chosenRoom + " has been received.");

            bookingForm.reset();
            bookingForm.classList.remove("was-validated");
        } else {
            bookingForm.classList.add("was-validated");
        }
    });
}