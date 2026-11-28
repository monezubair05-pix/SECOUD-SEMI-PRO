
const toast = document.getElementById("toast");


// Show Toast
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Schedule Meeting
const addMeetingBtn = document.getElementById("addMeetingBtn");

addMeetingBtn.addEventListener("click", function () {

    showToast("سيتم فتح نموذج جدولة مقابلة قريبًا.");

});


// Schedule Calendar
const scheduleBtn = document.getElementById("scheduleBtn");

scheduleBtn.addEventListener("click", function () {

    showToast("جدول المقابلات محدث.");

});


// Join Meeting
const joinMeetingBtn = document.getElementById("joinMeetingBtn");

joinMeetingBtn.addEventListener("click", function () {

    showToast("رابط الاجتماع غير متاح حاليًا.");

});


// Select Question
const questionItems = document.querySelectorAll(".question-item");

questionItems.forEach(function (question) {

    question.addEventListener("click", function () {

        questionItems.forEach(function (item) {

            item.classList.remove("selected");

        });

        this.classList.add("selected");

        showToast("تم اختيار السؤال.");

    });

});


// Generate Questions
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", function () {

    questionItems.forEach(function (question) {

        question.classList.remove("selected");

    });

    showToast("تم تحديث الأسئلة المقترحة.");

});


// Company Name
const savedCompanyName = localStorage.getItem("companyName");

if (savedCompanyName) {

    document.getElementById("navCompanyName").textContent = savedCompanyName;

}
