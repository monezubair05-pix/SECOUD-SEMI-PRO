
const searchInput = document.getElementById("searchInput");

const applicationCards = document.querySelectorAll(".application-card");

const filterButtons = document.querySelectorAll(".filter-btn");

const noResults = document.getElementById("noResults");

const learningBtn = document.getElementById("learningBtn");

const toast = document.getElementById("toast");

let currentFilter = "all";


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Filter Applications
function filterApplications() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleApplications = 0;

    applicationCards.forEach(function (card) {

        const cardText = (
            card.innerText + " " + card.dataset.search
        ).toLowerCase();

        const cardStatus = card.dataset.status;

        const matchesSearch = cardText.includes(searchValue);

        const matchesStatus =
            currentFilter === "all" ||
            cardStatus === currentFilter;

        const showCard = matchesSearch && matchesStatus;

        card.style.display = showCard ? "grid" : "none";

        if (showCard) {
            visibleApplications++;
        }

    });

    noResults.style.display =
        visibleApplications === 0 ? "block" : "none";

}


// Filter Buttons
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        currentFilter = this.dataset.status;

        filterApplications();

    });

});


// Search
searchInput.addEventListener("input", filterApplications);


// View Application Buttons
const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const applicationName =
            this.closest(".application-card")
                .querySelector("h3").textContent;

        showToast("تم اختيار الطلب: " + applicationName);

    });

});


// Learning Button
learningBtn.addEventListener("click", function () {

    showToast("سيتم فتح مسار تعلم Docker قريبًا.");

});


// Initial Display
filterApplications();
