
const toast = document.getElementById("toast");


// Show notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);

}


// Post Job Button
const postJobBtn = document.getElementById("postJobBtn");

postJobBtn.addEventListener("click", function () {

    showToast("سيتم فتح صفحة نشر وظيفة قريبًا.");

});


// Invite Candidates
const inviteButtons = document.querySelectorAll(".invite-btn");

inviteButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const candidateName =
            this.closest("tr").querySelector(".candidate-name").textContent;

        showToast("تم اختيار " + candidateName + " لدعوته للمقابلة.");

    });

});


// Meeting Button
const meetingBtn = document.getElementById("meetingBtn");

meetingBtn.addEventListener("click", function () {

    showToast("رابط الاجتماع غير متاح حاليًا.");

});


// AI Link
const aiLink = document.getElementById("aiLink");

aiLink.addEventListener("click", function (event) {

    event.preventDefault();

    showToast("سيتم فتح نظام الفرز الذكي قريبًا.");

});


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


// Company Name
const savedCompany = localStorage.getItem("companyData");

if (savedCompany) {
    const companyData = JSON.parse(savedCompany);

    document.getElementById("navCompanyName").textContent =
        companyData.companyName;

    document.getElementById("welcomeCompany").textContent =
        "مرحباً، " + companyData.companyName;
}

