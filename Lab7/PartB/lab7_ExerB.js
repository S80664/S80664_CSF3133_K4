// ==========================================
// 1. Dynamic Form Progress Bar (25% per field)
// ==========================================
const formFields = document.querySelectorAll(".form-field");
const progressBar = document.getElementById("formProgress");
const progressStatus = document.getElementById("progressStatus");

// Function to recalculate completed fields and update progress bar
function updateProgress() {
    let filledCount = 0;

    // Count how many required fields have non-empty values
    for (let i = 0; i < formFields.length; i++) {
        if (formFields[i].value.trim() !== "") {
            filledCount++;
        }
    }

    // Each of the 4 fields contributes 25%
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.innerHTML = percentage + "%";

    // Display message when all fields are completed (100%)
    if (percentage === 100) {
        progressStatus.innerHTML = "Ready to submit!";
        progressStatus.style.color = "#16a34a";
    } else {
        progressStatus.innerHTML = "Fill in all 4 fields to complete registration.";
        progressStatus.style.color = "#334155";
    }
}

// Listen for typing ('input') and dropdown selection ('change') on all fields
for (let i = 0; i < formFields.length; i++) {
    formFields[i].addEventListener("input", updateProgress);
    formFields[i].addEventListener("change", updateProgress);
}

// ==========================================
// 2. Coach Contact Button Interaction
// ==========================================
const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {
    alert("Contact Coach Wan Afiq Naufal at: afiq.kampusfit@umt.edu.my");
});

// ==========================================
// 3. Form Submission Confirmation
// ==========================================
const membershipForm = document.getElementById("membershipForm");

membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const memberName = document.getElementById("fullName").value.trim();
    const selectedActivity = document.getElementById("activity").value;

    alert("Thank you, " + memberName + "! Your registration for " + selectedActivity + " has been submitted.");

    // Reset form and progress bar after submission
    membershipForm.reset();
    updateProgress();
});