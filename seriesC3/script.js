
const candidates = document.querySelectorAll(".candidate-card");

const matchRange = document.getElementById("matchRange");
const rangeValue = document.getElementById("rangeValue");

const locationFilter = document.getElementById("locationFilter");

const skillFilters = document.querySelectorAll(".skill-filter");

const freshOnly = document.getElementById("freshOnly");

const applyBtn = document.getElementById("applyBtn");
const resetBtn = document.getElementById("resetBtn");

const emptyMessage = document.getElementById("emptyMessage");

const toast = document.getElementById("toast");


// Toast Message
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Update Range Value
matchRange.addEventListener("input", function () {

    rangeValue.textContent = this.value + "%";

});


// Apply Filters
function filterCandidates() {

    const minimumMatch = Number(matchRange.value);

    const selectedLocation = locationFilter.value;

    const selectedSkills = [];

    skillFilters.forEach(function (checkbox) {

        if (checkbox.checked) {

            selectedSkills.push(checkbox.value);

        }

    });

    let visibleCount = 0;

    candidates.forEach(function (candidate) {

        const match = Number(candidate.dataset.match);

        const location = candidate.dataset.location;

        const skills = candidate.dataset.skills.split(" ");

        const isNewGraduate =
            candidate.querySelector(".candidate-top p").textContent.includes("حديث");

        const matchesScore = match >= minimumMatch;

        const matchesLocation =
            selectedLocation === "all" ||
            location === selectedLocation;

        const matchesSkills = selectedSkills.every(function (skill) {

            return skills.includes(skill);

        });

        const matchesGraduate =
            !freshOnly.checked || isNewGraduate;

        const isVisible =
            matchesScore &&
            matchesLocation &&
            matchesSkills &&
            matchesGraduate;

        candidate.style.display = isVisible ? "block" : "none";

        if (isVisible) {

            visibleCount++;

        }

    });

    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";

    showToast("تم تحديث قائمة المرشحين.");

}


// Apply Button
applyBtn.addEventListener("click", filterCandidates);


// Reset Filters
resetBtn.addEventListener("click", function () {

    matchRange.value = 70;

    rangeValue.textContent = "70%";

    locationFilter.value = "all";

    skillFilters.forEach(function (checkbox) {

        checkbox.checked = false;

    });

    freshOnly.checked = false;

    filterCandidates();

});


// Invite Candidate
document.querySelectorAll(".invite-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const candidateName =
            this.closest(".candidate-card")
                .querySelector("h3").textContent;

        showToast("تم إرسال دعوة مقابلة تجريبية إلى " + candidateName);

    });

});


// View Candidate Profile
document.querySelectorAll(".view-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const candidateName =
            this.closest(".candidate-card")
                .querySelector("h3").textContent;

        showToast("سيتم فتح الملف الشخصي لـ " + candidateName);

    });

});


// Export Candidates
document.getElementById("exportBtn").addEventListener("click", function () {

    const visibleCandidates = [];

    candidates.forEach(function (candidate) {

        if (candidate.style.display !== "none") {

            const name = candidate.dataset.name;

            const match = candidate.dataset.match;

            visibleCandidates.push(name + " - " + match + "%");

        }

    });

    if (visibleCandidates.length === 0) {

        showToast("لا يوجد مرشحون لتصديرهم.");

        return;

    }

    const fileContent = "\uFEFF" + "اسم المرشح,نسبة التطابق\n" +
        visibleCandidates.join("\n");

    const file = new Blob([fileContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);

    link.download = "HirePath-Candidates.csv";

    link.click();

    URL.revokeObjectURL(link.href);

    showToast("تم تصدير قائمة المرشحين.");

});


// Company Name
const savedCompanyName = localStorage.getItem("companyName");

if (savedCompanyName) {

    document.getElementById("navCompanyName").textContent = savedCompanyName;

}
