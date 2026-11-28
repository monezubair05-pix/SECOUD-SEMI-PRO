
const searchInput = document.getElementById("searchInput");
const jobSearch = document.getElementById("jobSearch");
const searchBtn = document.getElementById("searchBtn");

const jobCards = document.querySelectorAll(".job-card");
const noResults = document.getElementById("noResults");

const locationFilters = document.querySelectorAll(".location-filter");
const typeFilters = document.querySelectorAll(".type-filter");

const salaryFilter = document.getElementById("salaryFilter");
const highMatch = document.getElementById("highMatch");

const resetBtn = document.getElementById("resetBtn");

const toast = document.getElementById("toast");


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Search and Filter Jobs
function filterJobs() {

    const searchValue = (
        searchInput.value + " " + jobSearch.value
    ).toLowerCase().trim();

    const selectedLocations = Array.from(locationFilters)
        .filter(input => input.checked)
        .map(input => input.value);

    const selectedTypes = Array.from(typeFilters)
        .filter(input => input.checked)
        .map(input => input.value);

    const selectedSalary = salaryFilter.value;

    let visibleJobs = 0;

    jobCards.forEach(function (card) {

        const jobText = card.innerText.toLowerCase();

        const jobLocation = card.dataset.location;
        const jobType = card.dataset.type;

        const matchText = card.querySelector(".match").textContent;
        const matchValue = parseInt(matchText);

        const salaryText = card.querySelector(".salary").textContent;
        const salaryValue = parseInt(salaryText);

        const matchesSearch =
            jobText.includes(searchValue);

        const matchesLocation =
            selectedLocations.length === 0 ||
            selectedLocations.some(location =>
                jobLocation.includes(location)
            );

        const matchesType =
            selectedTypes.length === 0 ||
            selectedTypes.includes(jobType);

        const matchesSalary =
            selectedSalary === "all" ||
            salaryValue >= Number(selectedSalary);

        const matchesScore =
            !highMatch.checked || matchValue >= 85;

        const showJob =
            matchesSearch &&
            matchesLocation &&
            matchesType &&
            matchesSalary &&
            matchesScore;

        card.style.display = showJob ? "block" : "none";

        if (showJob) {
            visibleJobs++;
        }

    });

    noResults.style.display =
        visibleJobs === 0 ? "block" : "none";

}


// Search Inputs
searchInput.addEventListener("input", filterJobs);

jobSearch.addEventListener("input", filterJobs);

searchBtn.addEventListener("click", filterJobs);


// Filters
locationFilters.forEach(function (filter) {

    filter.addEventListener("change", filterJobs);

});

typeFilters.forEach(function (filter) {

    filter.addEventListener("change", filterJobs);

});

salaryFilter.addEventListener("change", filterJobs);

highMatch.addEventListener("change", filterJobs);


// Reset Filters
resetBtn.addEventListener("click", function () {

    searchInput.value = "";
    jobSearch.value = "";

    locationFilters.forEach(function (filter) {
        filter.checked = false;
    });

    typeFilters.forEach(function (filter) {
        filter.checked = false;
    });

    salaryFilter.value = "all";
    highMatch.checked = false;

    filterJobs();

    showToast("تم إعادة ضبط الفلاتر.");

});


// Job Details Buttons
const detailsButtons = document.querySelectorAll(".details-btn");

detailsButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const jobName =
            this.closest(".job-card").querySelector("h3").textContent;

        showToast("سيتم فتح تفاصيل وظيفة: " + jobName);

    });

});


// Initial Search
filterJobs();
