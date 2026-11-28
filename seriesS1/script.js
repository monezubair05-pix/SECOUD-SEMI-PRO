const searchInput = document.getElementById("searchInput");

const jobCards = document.querySelectorAll(".job-card");

const noResults = document.getElementById("noResults");


// Search Jobs

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    let visibleJobs = 0;

    jobCards.forEach(card => {

        const jobText = card.innerText.toLowerCase();

        if (jobText.includes(searchValue)) {

            card.style.display = "block";

            visibleJobs++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display =
        visibleJobs === 0 ? "block" : "none";

});


// Explore Jobs Button

document.getElementById("exploreBtn")
    .addEventListener("click", function () {

        document.querySelector(".jobs-section")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


// Learning Button

document.getElementById("learningBtn")
    .addEventListener("click", function () {

        alert("سيتم فتح مسار التعلم قريباً");

    });


// Progress Bar Animation

window.addEventListener("load", function () {

    const progress = 78;

    document.getElementById("progressFill")
        .style.width = progress + "%";

});