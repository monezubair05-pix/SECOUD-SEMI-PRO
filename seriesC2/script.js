
const toast = document.getElementById("toast");


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);

}


// Add Job Button
const addJobBtn = document.getElementById("addJobBtn");

addJobBtn.addEventListener("click", function () {

    showToast("سيتم فتح صفحة نشر وظيفة قريبًا.");

});


// View Applicants Buttons
const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const jobName = this.closest(".job-card")
            .querySelector(".job-info h2").textContent;

        showToast("عرض المتقدمين لوظيفة: " + jobName);

    });

});


// Edit Job Buttons
const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const jobName = this.closest(".job-card")
            .querySelector(".job-info h2").textContent;

        showToast("سيتم تعديل وظيفة: " + jobName);

    });

});


// Search Jobs
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", filterJobs);


// Filter by Status
const statusFilter = document.getElementById("statusFilter");

statusFilter.addEventListener("change", filterJobs);


// Filter Function
function filterJobs() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const selectedStatus = statusFilter.value;

    const jobCards = document.querySelectorAll(".job-card");

    jobCards.forEach(function (card) {

        const jobText = card.textContent.toLowerCase();

        const jobStatus = card.dataset.status;

        const matchesSearch = jobText.includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" || jobStatus === selectedStatus;

        card.style.display =
            matchesSearch && matchesStatus ? "flex" : "none";

    });

}


// Navigation
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
const savedCompanyName = localStorage.getItem("companyName");

if (savedCompanyName) {

    document.getElementById("navCompanyName").textContent = savedCompanyName;

}
